import {describe, expect, it} from 'vitest';
import {SimpleLanguageProvider} from '../../../src/languages/providers/shared.js';
import {OFFICIAL_PROVIDER_SPECS} from '../../../src/languages/provider-specs.js';

describe('java runtime paths', () => {
  it('uses a java workspace template and passes -data to jdtls', async () => {
    const spec = OFFICIAL_PROVIDER_SPECS.find(item => item.id === 'java');
    expect(spec).toBeDefined();
    expect(spec?.workspaceTemplate).toBe('java');
    expect(spec?.launchVariants?.[0]?.args).toContain('-data');
  });

  it('records the jdtls command with -data in commandsTried when handshake fails', async () => {
    const provider = new SimpleLanguageProvider(specFor('java'), {
      findExecutable: async command => {
        if (command === 'jdtls') {
          return '/opt/homebrew/bin/jdtls';
        }

        if (command === 'java') {
          return '/Users/hwwwww/.jenv/shims/java';
        }

        return undefined;
      },
      verifyHandshakeAttempt: async launchSpec => [
        {
          severity: 'blocking',
          code: 'handshake-failed',
          message: `${launchSpec.command} ${launchSpec.args.join(' ')}`
        }
      ]
    });

    const report = await provider.verify({});

    expect(report.commandsTried[0]).toContain('jdtls');
    expect(report.commandsTried[0]).toContain('-data');
  });
});

function specFor(id: string) {
  const spec = OFFICIAL_PROVIDER_SPECS.find(item => item.id === id);
  expect(spec).toBeDefined();
  return spec!;
}
