import {describe, expect, it} from 'vitest';
import {SimpleLanguageProvider} from '../../../src/languages/providers/shared.js';
import {OFFICIAL_PROVIDER_SPECS} from '../../../src/languages/provider-specs.js';

describe('typescript runtime paths', () => {
  it('fails early when tsserver is missing even if the lsp binary exists', async () => {
    const provider = new SimpleLanguageProvider(
      OFFICIAL_PROVIDER_SPECS.find(spec => spec.id === 'typescript')!,
      {
        findExecutable: async command => {
          if (command === 'typescript-language-server') {
            return '/usr/bin/typescript-language-server';
          }

          if (command === 'node') {
            return '/usr/bin/node';
          }

          return undefined;
        },
        verifyHandshakeAttempt: async () => []
      }
    );

    const report = await provider.verify({});

    expect(report.finalStatus).toBe('failed');
    expect(report.commandsTried).toEqual([]);
    expect(report.issues.map(issue => issue.code)).toContain('missing-tsserver');
  });
});
