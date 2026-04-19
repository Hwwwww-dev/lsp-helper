import {rm} from 'node:fs/promises';
import {describe, expect, it} from 'vitest';
import {WorkspaceFactory} from '../../src/infrastructure/workspace/workspace-factory.js';
import {createTestTempRoot} from './test-temp-root.js';

describe('focused workspace templates', () => {
  it('creates a python workspace with pyright config', async () => {
    const root = await createTestTempRoot();

    try {
      const factory = new WorkspaceFactory(root);
      const workspace = await factory.create('python');

      expect(workspace.files['pyrightconfig.json']).toContain('"pythonVersion": "3.11"');
      expect(workspace.files['src/main.py']).toContain('def greet');
    } finally {
      await rm(root, {recursive: true, force: true});
    }
  });

  it('creates a kotlin workspace with gradle files and source layout', async () => {
    const root = await createTestTempRoot();

    try {
      const factory = new WorkspaceFactory(root);
      const workspace = await factory.create('kotlin');

      expect(workspace.files['settings.gradle.kts']).toContain('rootProject.name = "app"');
      expect(workspace.files['build.gradle.kts']).toContain('kotlin("jvm")');
      expect(workspace.files['src/main/kotlin/App.kt']).toContain('fun main()');
    } finally {
      await rm(root, {recursive: true, force: true});
    }
  });

  it('creates a clangd workspace with compile commands', async () => {
    const root = await createTestTempRoot();

    try {
      const factory = new WorkspaceFactory(root);
      const workspace = await factory.create('clangd');

      expect(workspace.files['compile_commands.json']).toContain('"file": "main.c"');
      expect(workspace.files['compile_commands.json']).toContain('"clang"');
    } finally {
      await rm(root, {recursive: true, force: true});
    }
  });

  it('creates a java workspace without pom.xml or build.gradle', async () => {
    const root = await createTestTempRoot();

    try {
      const factory = new WorkspaceFactory(root);
      const workspace = await factory.create('java');

      expect(workspace.files['src/main/java/App.java']).toContain('class App');
      expect(workspace.files['pom.xml']).toBeUndefined();
      expect(workspace.files['build.gradle']).toBeUndefined();
      expect(workspace.files['build.gradle.kts']).toBeUndefined();
    } finally {
      await rm(root, {recursive: true, force: true});
    }
  });

  it('creates a ruby workspace with a minimal Ruby project layout', async () => {
    const root = await createTestTempRoot();

    try {
      const factory = new WorkspaceFactory(root);
      const workspace = await factory.create('ruby');

      expect(workspace.files.Gemfile).toBeUndefined();
      expect(workspace.files['lib/app.rb']).toContain('module App');
    } finally {
      await rm(root, {recursive: true, force: true});
    }
  });
});
