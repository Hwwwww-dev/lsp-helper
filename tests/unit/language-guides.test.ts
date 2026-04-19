import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import {buildGuideSections} from '../../src/ui/language-guides.js';
import {setLanguage} from '../../src/ui/i18n/index.js';

describe('language guides', () => {
  beforeEach(() => {
    setLanguage('zh');
  });

  afterEach(() => {
    setLanguage('en');
  });

  it('builds a TypeScript guide with Claude Code plugin steps and platform sections', () => {
    const sections = buildGuideSections('typescript', 'zh');
    const lines = sections.flatMap(section => section.lines);

    expect(lines).toContain('在 Claude Code 中执行: /plugin install typescript-lsp@claude-plugins-official');
    expect(sections.map(section => section.title)).toEqual(['介绍', 'Claude Code 插件安装', 'macOS / Linux / Windows']);
    expect(lines).toContain('npm install -g typescript-language-server typescript');
    expect(lines).toContain('参考: Claude Code Discover Plugins');
    expect(lines).toContain('https://docs.anthropic.com/en/docs/claude-code/discover-plugins');
    expect(lines).toContain('参考: typescript-language-server 官方文档');
    expect(lines).toContain('https://github.com/typescript-language-server/typescript-language-server');
  });

  it('returns different official install guidance for different languages', () => {
    const pythonLines = buildGuideSections('python', 'zh').flatMap(section => section.lines);
    const javaLines = buildGuideSections('java', 'zh').flatMap(section => section.lines);

    expect(pythonLines).toContain('方式 B：pipx install pyright');
    expect(javaLines).toContain('brew install jdtls（自动拉取 openjdk 依赖并进 PATH）');
    expect(javaLines.some(line => line.includes('snapshots 下载 tar.gz'))).toBe(true);
    expect(pythonLines).not.toEqual(javaLines);
  });

  it('merges only platforms that share the same install steps', () => {
    const clangdTitles = buildGuideSections('clangd', 'zh').map(section => section.title);
    const swiftTitles = buildGuideSections('swift', 'zh').map(section => section.title);

    expect(clangdTitles).toContain('macOS');
    expect(clangdTitles).toContain('Linux');
    expect(clangdTitles).toContain('Windows');
    expect(swiftTitles).toContain('macOS');
    expect(swiftTitles).toContain('Linux');
    expect(swiftTitles).toContain('Windows');
    expect(swiftTitles).not.toContain('macOS / Linux / Windows');
  });
});
