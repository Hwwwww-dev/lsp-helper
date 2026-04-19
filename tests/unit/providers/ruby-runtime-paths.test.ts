import {describe, expect, it} from 'vitest';
import {OFFICIAL_PROVIDER_SPECS} from '../../../src/languages/provider-specs.js';

describe('ruby runtime paths', () => {
  it('uses a ruby workspace template without creating an unlocked top-level bundle', () => {
    const spec = OFFICIAL_PROVIDER_SPECS.find(item => item.id === 'ruby');
    expect(spec).toBeDefined();
    expect(spec?.workspaceTemplate).toBe('ruby');
    expect(spec?.verifyCommands).toEqual(['ruby-lsp --version']);
    expect(spec?.prerequisites?.map(item => item.command)).toContain('ruby');
  });
});
