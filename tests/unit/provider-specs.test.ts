import {describe, expect, it} from 'vitest';
import {OFFICIAL_PROVIDER_SPECS} from '../../src/languages/provider-specs.js';

describe('focused provider specs', () => {
  it('uses the official launch settings for the five focused languages', () => {
    const typescript = requireSpec('typescript');
    const python = requireSpec('python');
    const clangd = requireSpec('clangd');
    const swift = requireSpec('swift');
    const kotlin = requireSpec('kotlin');

    expect(typescript.launchVariants?.map(variant => variant.args)).toContainEqual(['--stdio']);
    expect(typescript.prerequisites?.map(item => item.command)).toEqual(['node', 'tsserver']);

    expect(python.executableCandidates).toContain('pyright-langserver');
    expect(python.launchVariants?.map(variant => variant.args)).toContainEqual(['--stdio']);
    expect(python.prerequisites?.map(item => item.command)).toEqual(['node', 'python3']);
    expect(python.prerequisites?.find(item => item.command === 'python3')?.severity).toBe('warning');

    expect(clangd.launchVariants?.map(variant => variant.args)).toContainEqual(['--background-index']);
    expect(clangd.workspaceTemplate).toBe('clangd');

    expect(swift.executableCandidates).toEqual(expect.arrayContaining(['sourcekit-lsp', 'xcrun']));
    expect(swift.launchVariants?.some(variant => variant.executableCommands?.includes('xcrun'))).toBe(true);
    expect(swift.workspaceTemplate).toBe('swift');

    expect(kotlin.executableCandidates).toEqual(expect.arrayContaining(['kotlin-language-server', 'kotlin-lsp']));
    expect(kotlin.launchVariants?.map(variant => variant.args)).toEqual(
      expect.arrayContaining([[], ['--stdio']])
    );
    expect(kotlin.prerequisites?.map(item => item.command)).toEqual(['java']);
  });

  it('uses focused install steps for macos where package managers differ by language', () => {
    const typescript = requireSpec('typescript');
    const python = requireSpec('python');
    const swift = requireSpec('swift');
    const kotlin = requireSpec('kotlin');

    expect(typescript.installStepsByPlatform?.macos).toEqual([
      'npm install -g typescript typescript-language-server'
    ]);
    expect(python.installStepsByPlatform?.macos).toEqual([
      'npm install -g pyright'
    ]);
    expect(swift.installStepsByPlatform?.macos).toEqual([
      'xcode-select --install'
    ]);
    expect(kotlin.installStepsByPlatform?.macos).toEqual([
      'brew install JetBrains/utils/kotlin-lsp',
      'brew install openjdk@17'
    ]);
  });
});

function requireSpec(id: string) {
  const spec = OFFICIAL_PROVIDER_SPECS.find(item => item.id === id);
  expect(spec).toBeDefined();
  return spec!;
}
