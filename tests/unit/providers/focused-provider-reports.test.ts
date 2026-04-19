import {describe, expect, it} from 'vitest';
import type {LaunchSpec, VerificationIssue} from '../../../src/domain/base-language-provider.js';
import type {ProviderDependencies} from '../../../src/languages/providers/shared.js';
import {SimpleLanguageProvider} from '../../../src/languages/providers/shared.js';
import {OFFICIAL_PROVIDER_SPECS} from '../../../src/languages/provider-specs.js';

describe('focused provider reports', () => {
  it('includes install guidance when typescript is missing tsserver', async () => {
    const provider = createProvider('typescript', command => {
      if (command === 'typescript-language-server') {
        return '/usr/bin/typescript-language-server';
      }

      if (command === 'node') {
        return '/usr/bin/node';
      }

      return undefined;
    }, undefined);

    const report = await provider.verify({});

    expect(report.finalStatus).toBe('failed');
    expect(report.issues.map(issue => issue.code)).toContain('missing-tsserver');
    expect(report.installGuide?.steps.join('\n')).toContain('typescript-language-server');
  });

  it('marks python3 as warning but blocks on missing node for pyright', async () => {
    const provider = createProvider('python', command => {
      if (command === 'pyright-langserver') {
        return '/usr/bin/pyright-langserver';
      }

      return undefined;
    });

    const report = await provider.verify({});

    expect(report.finalStatus).toBe('failed');
    expect(report.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({code: 'missing-node', severity: 'blocking'}),
        expect.objectContaining({code: 'missing-python3', severity: 'warning'})
      ])
    );
  });

  it('records the attempted clangd command when handshake fails', async () => {
    const provider = createProvider(
      'clangd',
      command => (command === 'clangd' ? '/usr/bin/clangd' : undefined),
      async (launchSpec: LaunchSpec): Promise<VerificationIssue[]> => [
        {
          severity: 'blocking',
          code: 'handshake-failed',
          message: `failed: ${launchSpec.command} ${launchSpec.args.join(' ')}`
        }
      ]
    );

    const report = await provider.verify({});

    expect(report.finalStatus).toBe('failed');
    expect(report.commandsTried).toContain('clangd --background-index');
    expect(report.issues[0]?.message).toContain('--background-index');
  });
});

function createProvider(
  id: string,
  findExecutable: (command: string) => string | undefined,
  verifyHandshakeAttempt?: ProviderDependencies['verifyHandshakeAttempt']
) {
  const spec = OFFICIAL_PROVIDER_SPECS.find(item => item.id === id);
  expect(spec).toBeDefined();

  return new SimpleLanguageProvider(spec!, {
    findExecutable: async command => findExecutable(command),
    verifyHandshakeAttempt
  });
}
