import {describe, expect, it} from 'vitest';
import {createDefaultRegistry} from '../../../src/languages/default-registry.js';

describe('default provider registry', () => {
  it('contains all official language providers', () => {
    const registry = createDefaultRegistry({
      findExecutable: async () => undefined,
      verifyHandshakeAttempt: async () => []
    });

    expect(registry.list().map(provider => provider.definition.id)).toEqual([
      'clangd',
      'csharp',
      'go',
      'java',
      'kotlin',
      'lua',
      'php',
      'python',
      'ruby',
      'rust',
      'swift',
      'typescript'
    ]);
  });
});
