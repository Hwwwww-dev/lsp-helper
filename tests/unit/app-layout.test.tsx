import {afterEach, beforeEach, describe, expect, it} from 'vitest';
import {cleanup, render} from 'ink-testing-library';
import {App} from '../../src/ui/app.js';
import {createDefaultRegistry} from '../../src/languages/default-registry.js';
import {setLanguage} from '../../src/ui/i18n/index.js';

describe('App layout', () => {
  beforeEach(() => {
    setLanguage('zh');
  });

  afterEach(() => {
    setLanguage('en');
    cleanup();
  });

  it('shows a guide entry on the result panel and opens a dedicated guide page', async () => {
    const registry = createDefaultRegistry({findExecutable: async () => undefined});
    const app = render(<App registry={registry} />);
    const stdin = app.stdin as typeof app.stdin & {
      read(): string | null;
      ref(): void;
      unref(): void;
    };

    stdin.ref = () => {};
    stdin.unref = () => {};
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(app.lastFrame()).toContain('👉 查看指南');
    expect(app.lastFrame()).not.toContain('官方指南');
    expect(app.lastFrame()).not.toContain('clangd-lsp@claude-plugins-official');

    let reads = ['g'];
    stdin.read = () => reads.shift() ?? null;
    app.stdin.emit('readable');
    await new Promise(resolve => setTimeout(resolve, 0));
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(app.lastFrame()).toContain('官方指南');
    expect(app.lastFrame()).toContain('返回测试结果');
    expect(app.lastFrame()).toContain('clangd-lsp@claude-plugins-official');

    reads = ['b'];
    stdin.read = () => reads.shift() ?? null;
    app.stdin.emit('readable');
    await new Promise(resolve => setTimeout(resolve, 0));
    await new Promise(resolve => setTimeout(resolve, 0));

    expect(app.lastFrame()).toContain('👉 查看指南');
    expect(app.lastFrame()).not.toContain('返回测试结果');
  });
});
