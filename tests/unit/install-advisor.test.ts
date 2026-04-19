import {describe, expect, it} from 'vitest';
import {
  createInstallAdvisor,
  detectPlatform,
  type SupportedPlatform
} from '../../src/install/install-advisor.js';

describe('install advisor', () => {
  it('normalizes node platforms into supported platforms', () => {
    expect(detectPlatform('darwin')).toBe('macos');
    expect(detectPlatform('linux')).toBe('linux');
    expect(detectPlatform('win32')).toBe('windows');
  });

  it.each<SupportedPlatform>(['macos', 'linux', 'windows'])(
    'returns platform-specific install hints for %s',
    platform => {
      const advisor = createInstallAdvisor(platform);
      const guide = advisor.buildGuide({
        languageId: 'typescript',
        languageName: 'TypeScript',
        packages: ['typescript', 'typescript-language-server'],
        docs: [{title: 'TypeScript LSP', url: 'https://example.com/typescript-lsp'}],
        verifyCommands: ['typescript-language-server --version']
      });

      expect(guide.platform).toBe(platform);
      expect(guide.steps.length).toBeGreaterThan(0);
      expect(guide.verifyCommands).toContain('typescript-language-server --version');
      expect(guide.docs[0]?.title).toBe('TypeScript LSP');
    }
  );
});
