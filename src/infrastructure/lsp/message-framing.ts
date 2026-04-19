export type JsonRpcMessage = Record<string, unknown>;

export interface MessageParser {
  push(chunk: Buffer): void;
}

export function encodeMessage(message: JsonRpcMessage): string {
  const body = JSON.stringify(message);
  return `Content-Length: ${Buffer.byteLength(body, 'utf8')}\r\n\r\n${body}`;
}

export function createMessageParser(onMessage: (message: unknown) => void): MessageParser {
  let buffer = Buffer.alloc(0);

  return {
    push(chunk: Buffer): void {
      buffer = Buffer.concat([buffer, chunk]);

      while (true) {
        const headerEnd = buffer.indexOf('\r\n\r\n');
        if (headerEnd === -1) {
          return;
        }

        const header = buffer.subarray(0, headerEnd).toString('ascii');
        const lengthMatch = /^Content-Length:\s*(\d+)$/im.exec(header);
        if (!lengthMatch) {
          throw new Error('Invalid LSP message: missing Content-Length header');
        }

        const contentLength = Number(lengthMatch[1]);
        const bodyStart = headerEnd + 4;
        const bodyEnd = bodyStart + contentLength;
        if (buffer.length < bodyEnd) {
          return;
        }

        const body = buffer.subarray(bodyStart, bodyEnd).toString('utf8');
        buffer = buffer.subarray(bodyEnd);
        onMessage(JSON.parse(body) as unknown);
      }
    }
  };
}
