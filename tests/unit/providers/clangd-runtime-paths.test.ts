import {describe, expect, it} from 'vitest';
import {SimpleLanguageProvider} from '../../../src/languages/providers/shared.js';
import {OFFICIAL_PROVIDER_SPECS} from '../../../src/languages/provider-specs.js';

describe('clangd runtime paths', () => {
  it('reports the focused launch variant in commandsTried', async () => {
    const provider = new SimpleLanguageProvider(
      OFFICIAL_PROVIDER_SPECS.find(spec => spec.id === 'clangd')!,
      {
        findExecutable: async command => (command === 'clangd' ? '/usr/bin/clangd' : undefined),
        verifyHandshakeAttempt: async launchSpec => [
          {
            severity: 'blocking',
            code: 'handshake-failed',
            message: `failed: ${launchSpec.command} ${launchSpec.args.join(' ')}`
          }
        ]
      }
    );

    const report = await provider.verify({});

    expect(report.finalStatus).toBe('failed');
    expect(report.commandsTried).toContain('clangd --background-index');
  });
});
