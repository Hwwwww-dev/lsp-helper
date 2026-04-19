import {describe, expect, it} from 'vitest';
import {SimpleLanguageProvider} from '../../../src/languages/providers/shared.js';
import {OFFICIAL_PROVIDER_SPECS} from '../../../src/languages/provider-specs.js';
import type {LaunchSpec, VerificationIssue} from '../../../src/domain/base-language-provider.js';

describe('kotlin handshake variants', () => {
  it('tries the stdio launch mode before the socket default', async () => {
    const attempts: string[] = [];
    const provider = new SimpleLanguageProvider(requireSpec('kotlin'), {
      findExecutable: async command => {
        if (command === 'kotlin-lsp' || command === 'java') {
          return `/usr/bin/${command}`;
        }

        return undefined;
      },
      verifyHandshakeAttempt: async (launchSpec: LaunchSpec): Promise<VerificationIssue[]> => {
        attempts.push(`${launchSpec.command} ${launchSpec.args.join(' ')}`.trim());

        if (launchSpec.args.includes('--stdio')) {
          return [];
        }

        return [
          {
            severity: 'blocking',
            code: 'handshake-failed',
            message: 'server mode did not speak stdio'
          }
        ];
      }
    });

    const report = await provider.verify({});

    expect(report.finalStatus).toBe('passed');
    expect(attempts[0]).toBe('kotlin-lsp --stdio');
  });
});

function requireSpec(id: string) {
  const spec = OFFICIAL_PROVIDER_SPECS.find(item => item.id === id);
  expect(spec).toBeDefined();
  return spec!;
}
