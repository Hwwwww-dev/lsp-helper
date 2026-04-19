export type VerificationSeverity = 'blocking' | 'warning' | 'info';
export type VerificationStatus = 'passed' | 'failed';
export type VerificationPhase =
  | 'idle'
  | 'discovering'
  | 'checkingPrerequisites'
  | 'preparingWorkspace'
  | 'launchingServer'
  | 'handshaking'
  | 'passed'
  | 'failed';

export interface LanguageDefinition {
  id: string;
  displayName: string;
}

export interface VerificationIssue {
  severity: VerificationSeverity;
  code: string;
  message: string;
}

export interface VerificationDocLink {
  title: string;
  url: string;
}

export interface VerificationSuggestion {
  label: string;
  detail: string;
}

export interface VerificationReport {
  languageId: string;
  languageName: string;
  finalStatus: VerificationStatus;
  summary: string;
  issues: VerificationIssue[];
  evidence: string[];
  suggestions: VerificationSuggestion[];
  commandsTried: string[];
  docs: VerificationDocLink[];
  installGuide?: {
    platform: string;
    steps: string[];
    verifyCommands: string[];
    docs: VerificationDocLink[];
  };
}

export interface DetectedExecutable {
  command: string;
  resolvedPath: string;
}

export interface LaunchSpec {
  command: string;
  args: string[];
  cwd: string;
  rootUri: string;
  timeoutMs?: number;
}

export interface VerificationContext {
  executable?: DetectedExecutable;
  workspace?: CreatedWorkspace;
  launchSpec?: LaunchSpec;
  issues: VerificationIssue[];
}

export interface CreatedWorkspace {
  workspacePath: string;
  cleanup?: () => Promise<void>;
}

export abstract class BaseLanguageProvider {
  readonly definition: LanguageDefinition;

  protected constructor(definition: LanguageDefinition) {
    this.definition = definition;
  }

  async verify(input: {
    onPhaseChange?: (phase: VerificationPhase) => void;
  }): Promise<VerificationReport> {
    const context: VerificationContext = {
      issues: []
    };

    try {
      input.onPhaseChange?.('discovering');
      const executables = await this.detectExecutables(context);
      context.executable = executables[0];
      if (!context.executable) {
        context.issues.push({
          severity: 'blocking',
          code: 'missing-executable',
          message: `${this.definition.displayName} LSP executable was not found in PATH`
        });
        input.onPhaseChange?.('failed');
        return this.buildFailureReport(context);
      }

      input.onPhaseChange?.('checkingPrerequisites');
      const prerequisiteIssues = await this.checkPrerequisites(context);
      context.issues.push(...prerequisiteIssues);
      if (hasBlockingIssue(context.issues)) {
        input.onPhaseChange?.('failed');
        return this.buildFailureReport(context);
      }

      input.onPhaseChange?.('preparingWorkspace');
      context.workspace = await this.createWorkspace(context);
      input.onPhaseChange?.('launchingServer');
      context.launchSpec = await this.buildLaunchSpec(context.executable, context.workspace, context);

      input.onPhaseChange?.('handshaking');
      const handshakeIssues = await this.verifyHandshake(context.launchSpec, context);
      context.issues.push(...handshakeIssues);

      if (hasBlockingIssue(context.issues)) {
        input.onPhaseChange?.('failed');
        return this.buildFailureReport(context);
      }

      input.onPhaseChange?.('passed');
      return this.buildSuccessReport(context);
    } finally {
      // 临时工作区保留不删，方便用户检查 LSP 行为
    }
  }

  protected abstract detectExecutables(context: VerificationContext): Promise<DetectedExecutable[]>;
  protected abstract checkPrerequisites(context: VerificationContext): Promise<VerificationIssue[]>;
  protected abstract createWorkspace(context: VerificationContext): Promise<CreatedWorkspace>;
  protected abstract buildLaunchSpec(
    executable: DetectedExecutable,
    workspace: CreatedWorkspace,
    context: VerificationContext
  ): Promise<LaunchSpec>;
  protected abstract verifyHandshake(
    launchSpec: LaunchSpec,
    context: VerificationContext
  ): Promise<VerificationIssue[]>;
  protected abstract buildSuccessReport(context: VerificationContext): VerificationReport;
  protected abstract buildFailureReport(context: VerificationContext): VerificationReport;
}

function hasBlockingIssue(issues: VerificationIssue[]): boolean {
  return issues.some(issue => issue.severity === 'blocking');
}
