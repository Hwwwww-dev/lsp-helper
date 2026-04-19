import {spawn} from 'node:child_process';
import {createMessageParser, encodeMessage, type JsonRpcMessage} from './message-framing.js';

interface SessionClientOptions {
  command: string;
  args?: string[];
  cwd: string;
  rootUri: string;
  timeoutMs?: number;
}

interface VerificationResult {
  ok: boolean;
  initializeResult: unknown;
  messages: string[];
}

export class LspSessionClient {
  readonly #options: SessionClientOptions;

  constructor(options: SessionClientOptions) {
    this.#options = options;
  }

  async verify(): Promise<VerificationResult> {
    const child = spawn(this.#options.command, this.#options.args ?? [], {
      cwd: this.#options.cwd,
      stdio: 'pipe'
    });

    const messages: string[] = [];
    let nextId = 1;
    let initializeResult: unknown;
    const pending = new Map<number, {resolve: (value: unknown) => void; reject: (error: Error) => void}>();

    const parser = createMessageParser(message => {
      if (!isJsonRpcObject(message)) {
        return;
      }

      if (typeof message.id !== 'undefined') {
        const entry = pending.get(Number(message.id));
        if (!entry) {
          return;
        }

        pending.delete(Number(message.id));

        if ('error' in message && message.error) {
          entry.reject(new Error(`LSP request failed: ${JSON.stringify(message.error)}`));
          return;
        }

        entry.resolve(message.result);
      }
    });

    child.stdout.on('data', chunk => {
      parser.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    });

    child.stderr.on('data', chunk => {
      const text = Buffer.isBuffer(chunk) ? chunk.toString('utf8') : String(chunk);
      if (text.trim()) {
        messages.push(`stderr: ${text.trim()}`);
      }
    });

    child.on('error', error => {
      for (const entry of pending.values()) {
        entry.reject(error);
      }
      pending.clear();
    });

    const timeoutMs = this.#options.timeoutMs ?? 5_000;
    const timeout = setTimeout(() => {
      child.kill();
      for (const entry of pending.values()) {
        entry.reject(new Error(`LSP session timed out after ${timeoutMs}ms`));
      }
      pending.clear();
    }, timeoutMs);

    try {
      initializeResult = await this.#sendRequest(child, pending, nextId++, 'initialize', {
        processId: process.pid,
        clientInfo: {name: 'lsp-tools', version: '0.1.0'},
        rootUri: this.#options.rootUri,
        workspaceFolders: [
          {
            uri: this.#options.rootUri,
            name: this.#options.cwd.split('/').filter(Boolean).at(-1) ?? 'workspace'
          }
        ],
        capabilities: {}
      });
      messages.push('initialize response received');

      this.#sendNotification(child, 'initialized', {});
      messages.push('initialized notification sent');

      await this.#sendRequest(child, pending, nextId++, 'shutdown', null);
      messages.push('shutdown response received');

      this.#sendNotification(child, 'exit');
      messages.push('exit notification sent');

      await waitForExit(child);

      return {
        ok: true,
        initializeResult,
        messages
      };
    } finally {
      clearTimeout(timeout);
      child.kill();
    }
  }

  #sendRequest(
    child: ReturnType<typeof spawn>,
    pending: Map<number, {resolve: (value: unknown) => void; reject: (error: Error) => void}>,
    id: number,
    method: string,
    params: unknown
  ): Promise<unknown> {
    return new Promise((resolve, reject) => {
      pending.set(id, {resolve, reject});
      this.#write(child, {
        jsonrpc: '2.0',
        id,
        method,
        params
      });
    });
  }

  #sendNotification(child: ReturnType<typeof spawn>, method: string, params?: unknown): void {
    const message: JsonRpcMessage = {
      jsonrpc: '2.0',
      method
    };

    if (typeof params !== 'undefined') {
      message.params = params;
    }

    this.#write(child, message);
  }

  #write(child: ReturnType<typeof spawn>, message: JsonRpcMessage): void {
    if (!child.stdin) {
      throw new Error('LSP child process stdin is not available');
    }

    child.stdin.write(encodeMessage(message));
  }
}

function isJsonRpcObject(value: unknown): value is {id?: unknown; result?: unknown; error?: unknown} {
  return typeof value === 'object' && value !== null;
}

async function waitForExit(child: ReturnType<typeof spawn>): Promise<void> {
  await new Promise<void>((resolve, reject) => {
    child.once('exit', code => {
      if (code === 0 || code === null) {
        resolve();
        return;
      }

      reject(new Error(`LSP server exited with code ${code}`));
    });
    child.once('error', reject);
  });
}
