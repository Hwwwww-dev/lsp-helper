import {describe, expect, it} from 'vitest';
import {WorkspaceFactory} from '../../../src/infrastructure/workspace/workspace-factory.js';

describe('ruby installation behavior', () => {
  it('does not create a top-level Gemfile that forces ruby-lsp into an unlocked bundle path', async () => {
    const factory = new WorkspaceFactory('/tmp/lsp-tools-ruby-template-test');
    const workspace = await factory.create('ruby');

    expect(workspace.files.Gemfile).toBeUndefined();
    expect(workspace.files['lib/app.rb']).toContain('module App');
  });
});
