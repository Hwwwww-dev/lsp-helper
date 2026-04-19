import {mkdir, mkdtemp} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';

export async function createTestTempRoot(prefix = 'workspace-test-'): Promise<string> {
  const root = join(tmpdir(), 'lsp-tools');
  await mkdir(root, {recursive: true});
  return mkdtemp(join(root, prefix));
}
