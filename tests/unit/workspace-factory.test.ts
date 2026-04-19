import {rm} from 'node:fs/promises';
import {describe, expect, it} from 'vitest';
import {WorkspaceFactory} from '../../src/infrastructure/workspace/workspace-factory.js';
import {createTestTempRoot} from './test-temp-root.js';

describe('WorkspaceFactory', () => {
  it('creates a typescript workspace template', async () => {
    const root = await createTestTempRoot();

    try {
      const factory = new WorkspaceFactory(root);
      const workspace = await factory.create('typescript');

      expect(workspace.files['package.json']).toContain('"name": "lsp-tools-typescript-check"');
      expect(workspace.files['tsconfig.json']).toContain('"target": "ES2022"');
      expect(workspace.files['index.ts']).toContain('const greeting: string');
    } finally {
      await rm(root, {recursive: true, force: true});
    }
  });

  it('creates a clangd workspace template', async () => {
    const root = await createTestTempRoot();

    try {
      const factory = new WorkspaceFactory(root);
      const workspace = await factory.create('clangd');

      expect(workspace.files['main.c']).toContain('int main(void)');
      expect(workspace.files['compile_flags.txt']).toContain('-xc');
    } finally {
      await rm(root, {recursive: true, force: true});
    }
  });

  it('creates a swift workspace template', async () => {
    const root = await createTestTempRoot();

    try {
      const factory = new WorkspaceFactory(root);
      const workspace = await factory.create('swift');

      expect(workspace.files['Package.swift']).toContain('swift-tools-version');
      expect(workspace.files['Sources/App/main.swift']).toContain('print("hello")');
    } finally {
      await rm(root, {recursive: true, force: true});
    }
  });
});
