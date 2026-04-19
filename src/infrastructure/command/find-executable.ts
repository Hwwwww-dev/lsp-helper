import {access} from 'node:fs/promises';
import {constants} from 'node:fs';
import {delimiter, join} from 'node:path';

export async function findExecutable(command: string): Promise<string | undefined> {
  const searchPath = process.env.PATH ?? '';
  const extensions = process.platform === 'win32'
    ? (process.env.PATHEXT?.split(';').filter(Boolean) ?? ['.exe', '.cmd', '.bat'])
    : [''];

  for (const segment of searchPath.split(delimiter)) {
    if (!segment) {
      continue;
    }

    for (const extension of extensions) {
      const candidate = join(segment, `${command}${extension}`);
      try {
        await access(candidate, constants.X_OK);
        return candidate;
      } catch {
        // Ignore missing candidates and continue searching.
      }
    }
  }

  return undefined;
}
