import {describe, expect, it} from 'vitest';
import {LanguageRegistry} from '../../src/languages/language-registry.js';
import {SimpleLanguageProvider} from '../../src/languages/providers/shared.js';
import {runVerification} from '../../src/app/run-verification.js';

describe('runVerification', () => {
  it('uses the provider handshake path and returns ordered phases', async () => {
    const registry = new LanguageRegistry();
    registry.register(
      new SimpleLanguageProvider(
        {
          id: 'fake-lsp',
          displayName: 'Fake LSP',
          executableCandidates: ['fake-lsp'],
          packagesByPlatform: {
            macos: ['fake-lsp'],
            linux: ['fake-lsp'],
            windows: ['fake-lsp']
          },
          docs: [{title: 'Fake LSP', url: 'https://example.com/fake-lsp'}],
          verifyCommands: ['fake-lsp --version'],
          workspaceTemplate: 'typescript',
          launchVariants: [{args: ['--stdio']}]
        },
        {
          findExecutable: async () => '/usr/bin/fake-lsp',
          verifyHandshakeAttempt: async () => []
        }
      )
    );

    const result = await runVerification(registry, 'fake-lsp');

    expect(result.report.finalStatus).toBe('passed');
    expect(result.phases).toEqual([
      'discovering',
      'checkingPrerequisites',
      'preparingWorkspace',
      'launchingServer',
      'handshaking',
      'passed'
    ]);
  });
});
