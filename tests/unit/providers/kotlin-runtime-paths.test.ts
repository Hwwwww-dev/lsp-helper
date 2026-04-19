import {describe, expect, it} from 'vitest';
import {OFFICIAL_PROVIDER_SPECS} from '../../../src/languages/provider-specs.js';

describe('kotlin runtime paths', () => {
  it('uses a non-version verification command and preserves stdio fallback', () => {
    const spec = OFFICIAL_PROVIDER_SPECS.find(item => item.id === 'kotlin');
    expect(spec).toBeDefined();
    expect(spec?.verifyCommands).toEqual(['kotlin-lsp --help']);
    expect(spec?.launchVariants?.map(variant => variant.args)).toEqual(
      expect.arrayContaining([[], ['--stdio']])
    );
  });
});
