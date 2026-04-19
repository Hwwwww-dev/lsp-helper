import {access} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {describe, expect, it} from 'vitest';
import type {LaunchSpec, VerificationIssue} from '../../../src/domain/base-language-provider.js';
import {SimpleLanguageProvider} from '../../../src/languages/providers/shared.js';
import {OFFICIAL_PROVIDER_SPECS} from '../../../src/languages/provider-specs.js';

describe('temporary workspace retention', () => {
  it('creates workspaces under {TMP}/lsp-tools and keeps them after a successful verification', async () => {
    const provider = createProvider(async (launchSpec: LaunchSpec): Promise<VerificationIssue[]> => {
      expect(launchSpec.cwd.startsWith(join(tmpdir(), 'lsp-tools'))).toBe(true);
      return [];
    });

    const report = await provider.verify({});
    const workspacePath = extractWorkspacePath(report.evidence);

    expect(report.finalStatus).toBe('passed');
    await expect(access(workspacePath)).resolves.toBeUndefined();
  });

  it('keeps temporary workspaces after a failed verification too', async () => {
    const provider = createProvider(async (launchSpec: LaunchSpec): Promise<VerificationIssue[]> => [
      {
        severity: 'blocking',
        code: 'handshake-failed',
        message: `failed from ${launchSpec.cwd}`
      }
    ]);

    const report = await provider.verify({});
    const workspacePath = extractWorkspacePath(report.evidence);

    expect(report.finalStatus).toBe('failed');
    expect(workspacePath.startsWith(join(tmpdir(), 'lsp-tools'))).toBe(true);
    await expect(access(workspacePath)).resolves.toBeUndefined();
  });
});

function createProvider(verifyHandshakeAttempt: (launchSpec: LaunchSpec) => Promise<VerificationIssue[]>) {
  const spec = OFFICIAL_PROVIDER_SPECS.find(item => item.id === 'typescript');
  expect(spec).toBeDefined();

  return new SimpleLanguageProvider(spec!, {
    findExecutable: async command => {
      if (command === 'typescript-language-server' || command === 'node' || command === 'tsserver') {
        return `/usr/bin/${command}`;
      }

      return undefined;
    },
    verifyHandshakeAttempt
  });
}

function extractWorkspacePath(lines: string[]): string {
  const workspaceLine = lines.find(line => line.startsWith('Workspace: '));
  expect(workspaceLine).toBeDefined();
  return workspaceLine!.slice('Workspace: '.length);
}
