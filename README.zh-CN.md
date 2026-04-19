# lsp-helper

[English](./README.md) · 简体中文

一个基于 [Ink](https://github.com/vadimdemedes/ink) 的终端 UI 工具，帮你检查 [Claude Code 官方 LSP 插件](https://github.com/anthropics/claude-plugins-official/tree/main/plugins) 所依赖的 LSP 可执行文件在本机是否真的能用，并给出按平台的官方安装指南（含 PATH / 环境变量）。

## 能力

- 按语言列出官方 LSP Provider
- 检查可执行文件与前置工具链是否在 PATH
- 创建最小临时工作区（保留在 `$TMPDIR/lsp-tools/` 方便复查）
- 通过 `initialize → initialized → shutdown → exit` 真实握手判断 LSP 是否生效
- 失败 / 未安装时给出带 PATH 配置的官方安装指南

## 安装

一次性运行：

```bash
npx @hwwwww/lsp-helper
```

全局安装：

```bash
npm i -g @hwwwww/lsp-helper
lsp-helper
```

> 需要 Node.js ≥ 18。

## 语言

- 默认界面语言是 **英文**。
- 会话中按 `l` 键可切换语言（`en ↔ zh`）。
- 启动时可通过 `LSP_HELPER_LANG` 环境变量强制语言：

```bash
LSP_HELPER_LANG=zh lsp-helper
```

## 按键

| 键 | 作用 |
|:--|:--|
| `↑` / `↓` | 切换语言 |
| `Enter` | 执行校验 |
| `r` | 重试 |
| `g` | 打开官方指南 |
| `b` / `Esc` | 从指南返回 |
| `l` | 切换 UI 语言 |
| `q` | 退出 |

## 支持语言

`clangd` · `csharp` · `go` · `java` · `kotlin` · `lua` · `php` · `python` · `ruby` · `rust` · `swift` · `typescript`

每个语言附带针对 macOS / Linux / Windows 的官方安装步骤，包含 PATH / 环境变量配置提示。

## 开发

```bash
npm install
npm test         # vitest
npm run build    # tsc -> dist/
npm run dev      # tsx src/index.tsx
```

## License

MIT © [Hwwwww](https://github.com/Hwwwww-dev)
