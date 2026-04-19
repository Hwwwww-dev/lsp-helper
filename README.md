# lsp-helper

English · [简体中文](./README.zh-CN.md)

An [Ink](https://github.com/vadimdemedes/ink)-based terminal UI that verifies the LSP executables required by the [official Claude Code LSP plugins](https://github.com/anthropics/claude-plugins-official/tree/main/plugins), and shows platform-specific install guides (with PATH / environment hints).

## Features

- Lists every official LSP provider by language
- Detects the LSP executable and prerequisite toolchain on your PATH
- Creates a minimal temporary workspace (kept under `$TMPDIR/lsp-tools/` for inspection)
- Runs a real `initialize → initialized → shutdown → exit` handshake to confirm the server works
- Surfaces a per-platform install guide with PATH / env configuration when something is missing

## Install

One-shot run:

```bash
npx @hwwwww/lsp-helper
```

Global install:

```bash
npm i -g @hwwwww/lsp-helper
lsp-helper
```

> Requires Node.js ≥ 18.

## Language

- Default UI language is **English**.
- Toggle in-session with the `l` key (cycles `en ↔ zh`).
- Force a language on launch with the `LSP_HELPER_LANG` env var:

```bash
LSP_HELPER_LANG=zh lsp-helper
```

## Keys

| Key | Action |
|:--|:--|
| `↑` / `↓` | Move selection |
| `Enter` | Run verification |
| `r` | Retry |
| `g` | Open official guide |
| `b` / `Esc` | Back from guide |
| `l` | Toggle UI language |
| `q` | Quit |

## Supported languages

`clangd` · `csharp` · `go` · `java` · `kotlin` · `lua` · `php` · `python` · `ruby` · `rust` · `swift` · `typescript`

Each language ships with macOS / Linux / Windows install steps, including PATH / environment setup tips.

## Develop

```bash
npm install
npm test         # vitest
npm run build    # tsc -> dist/
npm run dev      # tsx src/index.tsx
```

## License

MIT © [Hwwwww](https://github.com/Hwwwww-dev)
