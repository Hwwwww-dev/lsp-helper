import {describe, expect, it} from 'vitest';
import {
  BaseLanguageProvider,
  type CreatedWorkspace,
  type DetectedExecutable,
  type LaunchSpec,
  type VerificationContext,
  type VerificationIssue,
  type VerificationReport
} from '../../src/domain/base-language-provider.js';

describe('BaseLanguageProvider', () => {
  it('runs the verification pipeline in order', async () => {
    const steps: string[] = [];
    const provider = new TestProvider({
      record(step) {
        steps.push(step);
      }
    });

    const report = await provider.verify({});

    expect(steps).toEqual([
      'detectExecutables',
      'checkPrerequisites',
      'createWorkspace',
      'buildLaunchSpec',
      'verifyHandshake',
      'buildReport'
    ]);
    expect(report.finalStatus).toBe('passed');
    expect(report.issues).toEqual([]);
  });

  it('stops early when a blocking issue is found during prerequisite checks', async () => {
    const steps: string[] = [];
    const provider = new TestProvider({
      record(step) {
        steps.push(step);
      },
      prerequisiteIssues: [
        {
          severity: 'blocking',
          code: 'missing-runtime',
          message: 'runtime is missing'
        }
      ]
    });

    const report = await provider.verify({});

    expect(steps).toEqual([
      'detectExecutables',
      'checkPrerequisites',
      'buildFailureReport'
    ]);
    expect(report.finalStatus).toBe('failed');
    expect(report.issues).toEqual([
      {
        severity: 'blocking',
        code: 'missing-runtime',
        message: 'runtime is missing'
      }
    ]);
  });
});

class TestProvider extends BaseLanguageProvider {
  readonly #options: {
    record(step: string): void;
    prerequisiteIssues?: VerificationIssue[];
  };

  constructor(options: {record(step: string): void; prerequisiteIssues?: VerificationIssue[]}) {
    super({
      id: 'test-language',
      displayName: 'Test Language'
    });
    this.#options = options;
  }

  protected override async detectExecutables(): Promise<DetectedExecutable[]> {
    this.#options.record('detectExecutables');
    return [{command: 'test-lsp', resolvedPath: '/usr/bin/test-lsp'}];
  }

  protected override async checkPrerequisites(): Promise<VerificationIssue[]> {
    this.#options.record('checkPrerequisites');
    return this.#options.prerequisiteIssues ?? [];
  }

  protected override async createWorkspace(): Promise<CreatedWorkspace> {
    this.#options.record('createWorkspace');
    return {workspacePath: '/tmp/test-language'};
  }

  protected override async buildLaunchSpec(
    executable: DetectedExecutable,
    workspace: CreatedWorkspace
  ): Promise<LaunchSpec> {
    this.#options.record('buildLaunchSpec');
    return {
      command: executable.resolvedPath,
      args: ['--stdio'],
      cwd: workspace.workspacePath,
      rootUri: `file://${workspace.workspacePath}`
    };
  }

  protected override async verifyHandshake(): Promise<VerificationIssue[]> {
    this.#options.record('verifyHandshake');
    return [];
  }

  protected override buildSuccessReport(context: VerificationContext): VerificationReport {
    this.#options.record('buildReport');
    return {
      languageId: this.definition.id,
      languageName: this.definition.displayName,
      finalStatus: 'passed',
      summary: 'ok',
      issues: context.issues,
      evidence: [],
      suggestions: [],
      commandsTried: [],
      docs: []
    };
  }

  protected override buildFailureReport(context: VerificationContext): VerificationReport {
    this.#options.record('buildFailureReport');
    return {
      languageId: this.definition.id,
      languageName: this.definition.displayName,
      finalStatus: 'failed',
      summary: 'failed',
      issues: context.issues,
      evidence: [],
      suggestions: [],
      commandsTried: [],
      docs: []
    };
  }
}
