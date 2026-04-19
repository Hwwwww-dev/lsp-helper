import {describe, expect, it} from 'vitest';
import {SimpleLanguageProvider} from '../../../src/languages/providers/shared.js';
import {OFFICIAL_PROVIDER_SPECS} from '../../../src/languages/provider-specs.js';

describe('python runtime paths', () => {
  it('keeps node as blocking and python3 as warning in the final report', async () => {
    const provider = new SimpleLanguageProvider(
      OFFICIAL_PROVIDER_SPECS.find(spec => spec.id === 'python')!,
      {
        findExecutable: async command => {
          if (command === 'pyright-langserver') {
            return '/usr/bin/pyright-langserver';
          }

          return undefined;
        },
        verifyHandshakeAttempt: async () => []
      }
    );

    const report = await provider.verify({});

    expect(report.finalStatus).toBe('failed');
    expect(report.issues).toEqual(
      expect.arrayContaining([
        expect.objectContaining({code: 'missing-node', severity: 'blocking'}),
        expect.objectContaining({code: 'missing-python3', severity: 'warning'})
      ])
    );
  });
});
