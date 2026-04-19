import type {SimpleProviderSpec} from './providers/shared.js';

export const OFFICIAL_PROVIDER_SPECS: SimpleProviderSpec[] = [
  {
    id: 'clangd',
    displayName: 'C / C++ (clangd)',
    executableCandidates: ['clangd'],
    packagesByPlatform: {
      macos: ['llvm'],
      linux: ['clangd'],
      windows: ['LLVM.LLVM']
    },
    docs: [{title: 'clangd LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/clangd-lsp'}],
    verifyCommands: ['clangd --version'],
    workspaceTemplate: 'clangd',
    launchVariants: [{args: ['--background-index']}]
  },
  {
    id: 'csharp',
    displayName: 'C# (csharp-lsp)',
    executableCandidates: ['csharp-ls', 'omnisharp'],
    packagesByPlatform: {
      macos: ['csharp-ls'],
      linux: ['csharp-ls'],
      windows: ['csharp-ls']
    },
    docs: [{title: 'csharp LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/csharp-lsp'}],
    verifyCommands: ['csharp-ls --version'],
    workspaceTemplate: 'typescript',
    launchVariants: [{args: []}]
  },
  {
    id: 'go',
    displayName: 'Go (gopls)',
    executableCandidates: ['gopls'],
    packagesByPlatform: {
      macos: ['gopls'],
      linux: ['gopls'],
      windows: ['gopls']
    },
    docs: [{title: 'gopls LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/gopls-lsp'}],
    verifyCommands: ['gopls version'],
    workspaceTemplate: 'typescript',
    launchVariants: [{args: []}],
    prerequisites: [{command: 'go', severity: 'blocking'}]
  },
  {
    id: 'java',
    displayName: 'Java (jdtls)',
    executableCandidates: ['jdtls'],
    packagesByPlatform: {
      macos: ['jdtls', 'openjdk'],
      linux: ['jdtls', 'openjdk-17-jdk'],
      windows: ['jdtls', 'Microsoft.OpenJDK.17']
    },
    docs: [{title: 'jdtls LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/jdtls-lsp'}],
    verifyCommands: ['jdtls --version'],
    workspaceTemplate: 'java',
    handshakeTimeoutMs: 10_000,
    launchVariants: [{args: ['-data', '__WORKSPACE__']}],
    prerequisites: [{command: 'java', severity: 'blocking'}]
  },
  {
    id: 'kotlin',
    displayName: 'Kotlin (kotlin-lsp)',
    executableCandidates: ['kotlin-language-server', 'kotlin-lsp'],
    packagesByPlatform: {
      macos: ['kotlin-lsp', 'openjdk'],
      linux: ['kotlin-lsp', 'openjdk-17-jdk'],
      windows: ['kotlin-lsp', 'Microsoft.OpenJDK.17']
    },
    installStepsByPlatform: {
      macos: ['brew install JetBrains/utils/kotlin-lsp', 'brew install openjdk@17']
    },
    docs: [{title: 'kotlin LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/kotlin-lsp'}],
    verifyCommands: ['kotlin-lsp --help'],
    workspaceTemplate: 'kotlin',
    handshakeTimeoutMs: 10_000,
    launchVariants: [{args: ['--stdio']}, {args: []}],
    prerequisites: [{command: 'java', severity: 'blocking'}]
  },
  {
    id: 'lua',
    displayName: 'Lua (lua-lsp)',
    executableCandidates: ['lua-language-server'],
    packagesByPlatform: {
      macos: ['lua-language-server'],
      linux: ['lua-language-server'],
      windows: ['lua-language-server']
    },
    docs: [{title: 'lua LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/lua-lsp'}],
    verifyCommands: ['lua-language-server --version'],
    workspaceTemplate: 'typescript',
    launchVariants: [{args: []}]
  },
  {
    id: 'php',
    displayName: 'PHP (php-lsp)',
    executableCandidates: ['intelephense', 'phpactor'],
    packagesByPlatform: {
      macos: ['intelephense'],
      linux: ['intelephense'],
      windows: ['intelephense']
    },
    docs: [{title: 'php LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/php-lsp'}],
    verifyCommands: ['intelephense --version'],
    workspaceTemplate: 'typescript',
    launchVariants: [{args: ['--stdio']}],
    prerequisites: [{command: 'php', severity: 'blocking'}]
  },
  {
    id: 'python',
    displayName: 'Python (pyright)',
    executableCandidates: ['pyright-langserver', 'pyright'],
    packagesByPlatform: {
      macos: ['pyright'],
      linux: ['pyright'],
      windows: ['pyright']
    },
    installStepsByPlatform: {
      macos: ['npm install -g pyright']
    },
    docs: [{title: 'pyright LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/pyright-lsp'}],
    verifyCommands: ['pyright-langserver --version'],
    workspaceTemplate: 'python',
    launchVariants: [{args: ['--stdio']}],
    prerequisites: [
      {command: 'node', severity: 'blocking'},
      {command: 'python3', severity: 'warning'}
    ]
  },
  {
    id: 'ruby',
    displayName: 'Ruby (ruby-lsp)',
    executableCandidates: ['ruby-lsp'],
    packagesByPlatform: {
      macos: ['ruby-lsp'],
      linux: ['ruby-lsp'],
      windows: ['ruby-lsp']
    },
    docs: [{title: 'ruby LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/ruby-lsp'}],
    verifyCommands: ['ruby-lsp --version'],
    workspaceTemplate: 'ruby',
    handshakeTimeoutMs: 10_000,
    launchVariants: [{args: []}],
    prerequisites: [{command: 'ruby', severity: 'blocking'}]
  },
  {
    id: 'rust',
    displayName: 'Rust (rust-analyzer)',
    executableCandidates: ['rust-analyzer'],
    packagesByPlatform: {
      macos: ['rust-analyzer'],
      linux: ['rust-analyzer'],
      windows: ['rust-analyzer']
    },
    docs: [{title: 'rust-analyzer LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/rust-analyzer-lsp'}],
    verifyCommands: ['rust-analyzer --version'],
    workspaceTemplate: 'typescript',
    launchVariants: [{args: []}],
    prerequisites: [{command: 'rustc', severity: 'blocking'}]
  },
  {
    id: 'swift',
    displayName: 'Swift (sourcekit-lsp)',
    executableCandidates: ['sourcekit-lsp', 'xcrun'],
    packagesByPlatform: {
      macos: ['xcode-select'],
      linux: ['sourcekit-lsp'],
      windows: ['Swift.Toolchain']
    },
    installStepsByPlatform: {
      macos: ['xcode-select --install']
    },
    docs: [{title: 'swift LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/swift-lsp'}],
    verifyCommands: ['sourcekit-lsp --version'],
    workspaceTemplate: 'swift',
    launchVariants: [{args: []}, {executableCommands: ['xcrun'], args: ['sourcekit-lsp']}],
    prerequisites: [{command: 'swift', severity: 'blocking'}]
  },
  {
    id: 'typescript',
    displayName: 'TypeScript (typescript-language-server)',
    executableCandidates: ['typescript-language-server'],
    packagesByPlatform: {
      macos: ['typescript', 'typescript-language-server'],
      linux: ['typescript', 'typescript-language-server'],
      windows: ['typescript', 'typescript-language-server']
    },
    installStepsByPlatform: {
      macos: ['npm install -g typescript typescript-language-server']
    },
    docs: [{title: 'typescript LSP', url: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/typescript-lsp'}],
    verifyCommands: ['typescript-language-server --version'],
    workspaceTemplate: 'typescript',
    launchVariants: [{args: ['--stdio']}],
    prerequisites: [
      {command: 'node', severity: 'blocking'},
      {command: 'tsserver', severity: 'blocking'}
    ]
  }
];
