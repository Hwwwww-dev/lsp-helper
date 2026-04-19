import {mkdir, mkdtemp, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {
  BaseLanguageProvider,
  type CreatedWorkspace,
  type DetectedExecutable,
  type LaunchSpec,
  type VerificationContext,
  type VerificationDocLink,
  type VerificationIssue,
  type VerificationReport
} from '../../domain/base-language-provider.js';
import {createInstallAdvisor, detectPlatform} from '../../install/install-advisor.js';
import {WorkspaceFactory} from '../../infrastructure/workspace/workspace-factory.js';
import {LspSessionClient} from '../../infrastructure/lsp/lsp-session-client.js';

export interface ProviderDependencies {
  findExecutable(command: string): Promise<string | undefined>;
  verifyHandshakeAttempt?(launchSpec: LaunchSpec): Promise<VerificationIssue[]>;
}

export interface SimpleProviderSpec {
  id: string;
  displayName: string;
  executableCandidates: string[];
  packagesByPlatform: {
    macos: string[];
    linux: string[];
    windows: string[];
  };
  installStepsByPlatform?: {
    macos?: string[];
    linux?: string[];
    windows?: string[];
  };
  docs: VerificationDocLink[];
  verifyCommands: string[];
  workspaceTemplate: string;
  handshakeTimeoutMs?: number;
  launchVariants?: Array<{
    executableCommands?: string[];
    args: string[];
    cwdFromWorkspace?: boolean;
  }>;
  prerequisites?: Array<{
    command: string;
    severity: VerificationIssue['severity'];
  }>;
}

export class SimpleLanguageProvider extends BaseLanguageProvider {
  readonly #spec: SimpleProviderSpec;
  readonly #dependencies: ProviderDependencies;

  constructor(spec: SimpleProviderSpec, dependencies: ProviderDependencies) {
    super({id: spec.id, displayName: spec.displayName});
    this.#spec = spec;
    this.#dependencies = dependencies;
  }

  protected override async detectExecutables(): Promise<DetectedExecutable[]> {
    for (const command of this.#spec.executableCandidates) {
      const resolvedPath = await this.#dependencies.findExecutable(command);
      if (resolvedPath) {
        return [{command, resolvedPath}];
      }
    }

    return [];
  }

  protected override async checkPrerequisites(): Promise<VerificationIssue[]> {
    const issues: VerificationIssue[] = [];

    for (const prerequisite of this.#spec.prerequisites ?? []) {
      const resolvedPath = await this.#dependencies.findExecutable(prerequisite.command);
      if (!resolvedPath) {
        issues.push({
          severity: prerequisite.severity,
          code: `missing-${prerequisite.command}`,
          message: `Required prerequisite command "${prerequisite.command}" was not found in PATH`
        });
      }
    }

    return issues;
  }

  protected override async createWorkspace(): Promise<CreatedWorkspace> {
    const tempRoot = join(tmpdir(), 'lsp-tools');
    await mkdir(tempRoot, {recursive: true});
    const root = await mkdtemp(join(tempRoot, `${this.definition.id}-`));
    const factory = new WorkspaceFactory(root);
    const workspace = await factory.create(this.#spec.workspaceTemplate);
    return {
      workspacePath: workspace.path,
      cleanup: async () => {
        await rm(root, {recursive: true, force: true});
      }
    };
  }

  protected override async buildLaunchSpec(
    executable: DetectedExecutable,
    workspace: CreatedWorkspace
  ): Promise<LaunchSpec> {
    const variant = this.#spec.launchVariants?.[0] ?? {args: ['--stdio'], cwdFromWorkspace: true};
    return {
      command: executable.command,
      args: variant.args.map(arg => (arg === '__WORKSPACE__' ? workspace.workspacePath : arg)),
      cwd: variant.cwdFromWorkspace === false ? process.cwd() : workspace.workspacePath,
      rootUri: `file://${workspace.workspacePath}`,
      timeoutMs: this.#spec.handshakeTimeoutMs
    };
  }

  protected override async verifyHandshake(launchSpec: LaunchSpec): Promise<VerificationIssue[]> {
    const variants = this.#spec.launchVariants ?? [{args: launchSpec.args, cwdFromWorkspace: true}];
    const seenErrors: string[] = [];

    for (const variant of variants) {
      const commands = variant.executableCommands ?? [launchSpec.command];

      for (const command of commands) {
        const attemptSpec: LaunchSpec = {
          command,
          args: variant.args,
          cwd: variant.cwdFromWorkspace === false ? process.cwd() : launchSpec.cwd,
          rootUri: launchSpec.rootUri,
          timeoutMs: this.#spec.handshakeTimeoutMs ?? 3_000
        };

        try {
          const issues = this.#dependencies.verifyHandshakeAttempt
            ? await this.#dependencies.verifyHandshakeAttempt(attemptSpec)
            : await verifyHandshakeAttempt(attemptSpec);

          if (!issues.some(issue => issue.severity === 'blocking')) {
            return [];
          }

          seenErrors.push(issues.map(issue => issue.message).join('; '));
        } catch (error) {
          seenErrors.push(error instanceof Error ? error.message : String(error));
        }
      }
    }

    return [
      {
        severity: 'blocking',
        code: 'handshake-failed',
        message: seenErrors[0] ?? 'LSP handshake failed'
      }
    ];
  }

  protected override buildSuccessReport(context: VerificationContext): VerificationReport {
    const platform = detectPlatform();
    const guide = createInstallAdvisor(platform).buildGuide({
      languageId: this.definition.id,
      languageName: this.definition.displayName,
      packages: this.#spec.packagesByPlatform[platform],
      explicitSteps: this.#spec.installStepsByPlatform?.[platform],
      docs: this.#spec.docs,
      verifyCommands: this.#spec.verifyCommands
    });

    return {
      languageId: this.definition.id,
      languageName: this.definition.displayName,
      finalStatus: 'passed',
      summary: `${this.definition.displayName} LSP handshake succeeded`,
      issues: context.issues,
      evidence: [
        `Executable: ${context.executable?.resolvedPath ?? 'unknown'}`,
        `Workspace: ${context.workspace?.workspacePath ?? 'unknown'}`
      ],
      suggestions: [],
      commandsTried: [
        `${context.launchSpec?.command ?? ''} ${(context.launchSpec?.args ?? []).join(' ')}`.trim()
      ],
      docs: this.#spec.docs,
      installGuide: guide
    };
  }

  protected override buildFailureReport(context: VerificationContext): VerificationReport {
    const platform = detectPlatform();
    const guide = createInstallAdvisor(platform).buildGuide({
      languageId: this.definition.id,
      languageName: this.definition.displayName,
      packages: this.#spec.packagesByPlatform[platform],
      explicitSteps: this.#spec.installStepsByPlatform?.[platform],
      docs: this.#spec.docs,
      verifyCommands: this.#spec.verifyCommands
    });

    return {
      languageId: this.definition.id,
      languageName: this.definition.displayName,
      finalStatus: 'failed',
      summary: `${this.definition.displayName} LSP is not ready`,
      issues: context.issues,
      evidence: [
        ...(context.executable ? [`Executable: ${context.executable.resolvedPath}`] : []),
        ...(context.workspace ? [`Workspace: ${context.workspace.workspacePath}`] : [])
      ],
      suggestions: guide.steps.map(step => ({label: 'Install', detail: step})),
      commandsTried: context.launchSpec
        ? [`${context.launchSpec.command} ${context.launchSpec.args.join(' ')}`.trim()]
        : [],
      docs: this.#spec.docs,
      installGuide: guide
    };
  }
}

async function verifyHandshakeAttempt(launchSpec: LaunchSpec): Promise<VerificationIssue[]> {
  const client = new LspSessionClient({
    command: launchSpec.command,
    args: launchSpec.args,
    cwd: launchSpec.cwd,
    rootUri: launchSpec.rootUri,
    timeoutMs: launchSpec.timeoutMs
  });

  try {
    await client.verify();
    return [];
  } catch (error) {
    return [
      {
        severity: 'blocking',
        code: 'handshake-failed',
        message: error instanceof Error ? error.message : String(error)
      }
    ];
  }
}
