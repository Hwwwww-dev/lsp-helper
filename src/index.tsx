import {render} from 'ink';
import {findExecutable} from './infrastructure/command/find-executable.js';
import {createDefaultRegistry} from './languages/default-registry.js';
import {App} from './ui/app.js';

const registry = createDefaultRegistry({
  findExecutable
});

render(<App registry={registry} />);
