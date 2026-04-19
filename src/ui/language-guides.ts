import type {Language} from './i18n/index.js';
import {t} from './i18n/index.js';

export interface GuideSection {
  title: string;
  lines: string[];
}

type GuidePlatform = 'macos' | 'linux' | 'windows';

interface BilingualStrings {
  en: string[];
  zh: string[];
}

interface BilingualString {
  en: string;
  zh: string;
}

interface PlatformGuide {
  label: string;
  steps: BilingualStrings;
  sourceLabel: BilingualString;
  sourceUrl: string;
}

interface LanguageGuideDefinition {
  summary: BilingualStrings;
  pluginId: string;
  pluginSourceUrl: string;
  lspSourceLabel: BilingualString;
  lspSourceUrl: string;
  platforms: Record<GuidePlatform, PlatformGuide>;
}

const CLAUDE_PLUGIN_SOURCE_LABEL = 'Claude Code Discover Plugins';
const CLAUDE_PLUGIN_SOURCE_URL = 'https://docs.anthropic.com/en/docs/claude-code/discover-plugins';

const LANGUAGE_GUIDES: Record<string, LanguageGuideDefinition> = {
  clangd: {
    summary: {
      en: [
        'clangd is the official LLVM C/C++ Language Server. The official Claude Code repository provides a plugin wrapper.',
        'Install the `clangd-lsp` plugin in Claude Code first, then install the clangd executable for your OS.'
      ],
      zh: [
        'clangd 是 LLVM 官方提供的 C / C++ Language Server，Claude Code 官方仓库提供了对应插件封装。',
        '先在 Claude Code 安装 `clangd-lsp` 插件，再按系统安装 clangd 可执行文件。'
      ]
    },
    pluginId: 'clangd-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/clangd-lsp',
    lspSourceLabel: {
      en: 'clangd official install docs',
      zh: 'clangd 官方安装文档'
    },
    lspSourceUrl: 'https://clangd.llvm.org/installation',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'brew install llvm',
            'llvm is keg-only; add it to PATH manually:',
            'export PATH="$(brew --prefix llvm)/bin:$PATH"',
            'Persist to ~/.zshrc',
            'Verify `clangd --version`'
          ],
          zh: [
            'brew install llvm',
            'llvm 是 keg-only，需要手工加入 PATH：',
            'export PATH="$(brew --prefix llvm)/bin:$PATH"',
            '建议写入 ~/.zshrc 持久化',
            '确认 `clangd --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Homebrew llvm', zh: 'Homebrew llvm'},
        sourceUrl: 'https://formulae.brew.sh/formula/llvm'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Ubuntu / Debian: sudo apt-get install -y clangd',
            'Other distros: see the official clang-tools / llvm package',
            'Verify `clangd --version`'
          ],
          zh: [
            'Ubuntu / Debian: sudo apt-get install -y clangd',
            '其他发行版参考官方 clang-tools / llvm 包',
            '确认 `clangd --version` 可执行'
          ]
        },
        sourceLabel: {en: 'clangd official install docs', zh: 'clangd 官方安装文档'},
        sourceUrl: 'https://clangd.llvm.org/installation'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Download the official LLVM installer',
            'Check "Add LLVM to system PATH" during install',
            'Open a new terminal and verify `clangd --version`'
          ],
          zh: [
            '下载官方 LLVM 安装器',
            '安装时勾选 "Add LLVM to system PATH"',
            '新开终端确认 `clangd --version` 可执行'
          ]
        },
        sourceLabel: {en: 'LLVM official releases', zh: 'LLVM 官方发布页'},
        sourceUrl: 'https://github.com/llvm/llvm-project/releases'
      }
    }
  },
  csharp: {
    summary: {
      en: [
        'The official Claude Code repository provides a `csharp-lsp` plugin; the underlying LSP executable is `csharp-ls`.',
        'Install the plugin first, then install `csharp-ls` or another compatible C# LSP.'
      ],
      zh: [
        'Claude Code 官方仓库提供 `csharp-lsp` 插件；底层 LSP 可执行文件可用 `csharp-ls`。',
        '先安装插件，再按系统安装 `csharp-ls` 或其他兼容 C# LSP。'
      ]
    },
    pluginId: 'csharp-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/csharp-lsp',
    lspSourceLabel: {
      en: 'csharp-ls official docs',
      zh: 'csharp-ls 官方文档'
    },
    lspSourceUrl: 'https://github.com/razzmatazz/csharp-language-server',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'Install .NET SDK first (brew install dotnet-sdk)',
            'dotnet tool install --global csharp-ls',
            'Add the dotnet global tools directory to PATH:',
            'export PATH="$HOME/.dotnet/tools:$PATH"',
            'Persist to ~/.zshrc',
            'Verify `csharp-ls --version`'
          ],
          zh: [
            '先安装 .NET SDK（brew install dotnet-sdk）',
            'dotnet tool install --global csharp-ls',
            '把 dotnet 全局工具目录加入 PATH：',
            'export PATH="$HOME/.dotnet/tools:$PATH"',
            '写入 ~/.zshrc 持久化',
            '确认 `csharp-ls --version` 可执行'
          ]
        },
        sourceLabel: {en: '.NET tool install guide', zh: '.NET tool 安装说明'},
        sourceUrl: 'https://learn.microsoft.com/dotnet/core/tools/global-tools'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Install .NET SDK (apt / dnf / official script)',
            'dotnet tool install --global csharp-ls',
            'export PATH="$HOME/.dotnet/tools:$PATH"',
            'Persist to ~/.bashrc',
            'Verify `csharp-ls --version`'
          ],
          zh: [
            '先安装 .NET SDK（apt / dnf / 官方脚本）',
            'dotnet tool install --global csharp-ls',
            'export PATH="$HOME/.dotnet/tools:$PATH"',
            '写入 ~/.bashrc 持久化',
            '确认 `csharp-ls --version` 可执行'
          ]
        },
        sourceLabel: {en: '.NET tool install guide', zh: '.NET tool 安装说明'},
        sourceUrl: 'https://learn.microsoft.com/dotnet/core/tools/global-tools'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Install .NET SDK (winget install Microsoft.DotNet.SDK.8)',
            'dotnet tool install --global csharp-ls',
            'Newer SDKs add %USERPROFILE%\\.dotnet\\tools to PATH automatically',
            'If not, add the directory to user PATH manually',
            'Open a new terminal and verify `csharp-ls --version`'
          ],
          zh: [
            '安装 .NET SDK（winget install Microsoft.DotNet.SDK.8）',
            'dotnet tool install --global csharp-ls',
            '新版 SDK 会把 %USERPROFILE%\\.dotnet\\tools 加入 PATH',
            '若未加入需手工把该目录加到用户 PATH',
            '新开终端确认 `csharp-ls --version` 可执行'
          ]
        },
        sourceLabel: {en: '.NET tool install guide', zh: '.NET tool 安装说明'},
        sourceUrl: 'https://learn.microsoft.com/dotnet/core/tools/global-tools'
      }
    }
  },
  go: {
    summary: {
      en: [
        'The official Claude Code repository provides a `gopls-lsp` plugin; the official Go language server is gopls.',
        'Install the plugin first, then install gopls via the official Go method.'
      ],
      zh: [
        'Claude Code 官方仓库提供 `gopls-lsp` 插件；Go 官方语言服务器是 gopls。',
        '先安装插件，再用 Go 官方方式安装 gopls。'
      ]
    },
    pluginId: 'gopls-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/gopls-lsp',
    lspSourceLabel: {
      en: 'gopls official docs',
      zh: 'gopls 官方文档'
    },
    lspSourceUrl: 'https://pkg.go.dev/golang.org/x/tools/gopls',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'Install Go first (brew install go or official pkg)',
            'go install golang.org/x/tools/gopls@latest',
            'gopls is installed to `$(go env GOPATH)/bin`; add it to PATH:',
            'export PATH="$PATH:$(go env GOPATH)/bin"',
            'Persist to ~/.zshrc',
            'Verify `gopls version`'
          ],
          zh: [
            '先安装 Go（brew install go 或官方 pkg）',
            'go install golang.org/x/tools/gopls@latest',
            'gopls 安装到 `$(go env GOPATH)/bin`，需加入 PATH：',
            'export PATH="$PATH:$(go env GOPATH)/bin"',
            '写入 ~/.zshrc 持久化',
            '确认 `gopls version` 可执行'
          ]
        },
        sourceLabel: {en: 'gopls official docs', zh: 'gopls 官方文档'},
        sourceUrl: 'https://pkg.go.dev/golang.org/x/tools/gopls'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Install Go (apt or official tar.gz)',
            'go install golang.org/x/tools/gopls@latest',
            'export PATH="$PATH:$(go env GOPATH)/bin"',
            'Persist to ~/.bashrc',
            'Verify `gopls version`'
          ],
          zh: [
            '先安装 Go（apt 或官方 tar.gz）',
            'go install golang.org/x/tools/gopls@latest',
            'export PATH="$PATH:$(go env GOPATH)/bin"',
            '写入 ~/.bashrc 持久化',
            '确认 `gopls version` 可执行'
          ]
        },
        sourceLabel: {en: 'gopls official docs', zh: 'gopls 官方文档'},
        sourceUrl: 'https://pkg.go.dev/golang.org/x/tools/gopls'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Install the official Go msi (adds Go to PATH automatically)',
            'go install golang.org/x/tools/gopls@latest',
            'Add %USERPROFILE%\\go\\bin to user PATH manually',
            'Open a new PowerShell and verify `gopls version`'
          ],
          zh: [
            '安装官方 Go msi（自动把 Go 加到 PATH）',
            'go install golang.org/x/tools/gopls@latest',
            '手工把 %USERPROFILE%\\go\\bin 加入用户 PATH',
            '新开 PowerShell 确认 `gopls version` 可执行'
          ]
        },
        sourceLabel: {en: 'gopls official docs', zh: 'gopls 官方文档'},
        sourceUrl: 'https://pkg.go.dev/golang.org/x/tools/gopls'
      }
    }
  },
  java: {
    summary: {
      en: [
        'The official Claude Code repository provides a `jdtls-lsp` plugin; the Java language server is Eclipse JDT Language Server.',
        'Install the plugin first, then prepare JDK 21+ and jdtls for your OS.'
      ],
      zh: [
        'Claude Code 官方仓库提供 `jdtls-lsp` 插件；Java 语言服务器通常使用 Eclipse JDT Language Server。',
        '先安装插件，再按系统准备 JDK 21+ 和 jdtls。'
      ]
    },
    pluginId: 'jdtls-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/jdtls-lsp',
    lspSourceLabel: {
      en: 'Eclipse JDT Language Server official repo',
      zh: 'Eclipse JDT Language Server 官方仓库'
    },
    lspSourceUrl: 'https://github.com/eclipse-jdtls/eclipse.jdt.ls',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'brew install jdtls (pulls openjdk dependency and adds it to PATH automatically)',
            'Set JAVA_HOME:',
            'export JAVA_HOME=$(/usr/libexec/java_home -v21)',
            'Persist to ~/.zshrc',
            'Verify `jdtls --version`'
          ],
          zh: [
            'brew install jdtls（自动拉取 openjdk 依赖并进 PATH）',
            '建议设置 JAVA_HOME：',
            'export JAVA_HOME=$(/usr/libexec/java_home -v21)',
            '写入 ~/.zshrc 持久化',
            '确认 `jdtls --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Homebrew jdtls', zh: 'Homebrew jdtls'},
        sourceUrl: 'https://formulae.brew.sh/formula/jdtls'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Install JDK 21+, export JAVA_HOME=/path/to/jdk21',
            'Install Python 3.9+ (needed by the jdtls startup script)',
            'Download tar.gz from official snapshots and extract to ~/.local/share/jdtls',
            'chmod +x ~/.local/share/jdtls/bin/jdtls',
            'export PATH="$HOME/.local/share/jdtls/bin:$PATH"',
            'Persist to ~/.bashrc',
            'Verify `jdtls --version`'
          ],
          zh: [
            '安装 JDK 21+，export JAVA_HOME=/path/to/jdk21',
            '安装 Python 3.9+（jdtls 启动脚本需要）',
            '从官方 snapshots 下载 tar.gz 并解压到 ~/.local/share/jdtls',
            'chmod +x ~/.local/share/jdtls/bin/jdtls',
            'export PATH="$HOME/.local/share/jdtls/bin:$PATH"',
            '写入 ~/.bashrc 持久化',
            '确认 `jdtls --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Eclipse JDT.LS releases', zh: 'Eclipse JDT.LS 发布页'},
        sourceUrl: 'https://download.eclipse.org/jdtls/snapshots/'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Install JDK 21+ and set JAVA_HOME system variable',
            'Install Python 3.9+ and ensure it is in PATH',
            'Download tar.gz from official snapshots, extract to C:\\tools\\jdtls',
            'Add C:\\tools\\jdtls\\bin to system PATH',
            'Open a new terminal and verify `jdtls.bat --version`'
          ],
          zh: [
            '安装 JDK 21+ 并设 JAVA_HOME 系统变量',
            '安装 Python 3.9+ 并确保在 PATH',
            '从官方 snapshots 下载 tar.gz，解压到 C:\\tools\\jdtls',
            '把 C:\\tools\\jdtls\\bin 加入系统 PATH',
            '新开终端确认 `jdtls.bat --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Eclipse JDT.LS releases', zh: 'Eclipse JDT.LS 发布页'},
        sourceUrl: 'https://download.eclipse.org/jdtls/snapshots/'
      }
    }
  },
  kotlin: {
    summary: {
      en: [
        'The official Claude Code repository provides a `kotlin-lsp` plugin; the official Kotlin language server project is Kotlin LSP.',
        'Install the plugin first, then install Kotlin LSP and JDK 17+.'
      ],
      zh: [
        'Claude Code 官方仓库提供 `kotlin-lsp` 插件；Kotlin 官方语言服务器项目是 Kotlin LSP。',
        '先安装插件，再按系统安装 Kotlin LSP 和 JDK 17+。'
      ]
    },
    pluginId: 'kotlin-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/kotlin-lsp',
    lspSourceLabel: {
      en: 'Kotlin LSP official repo',
      zh: 'Kotlin LSP 官方仓库'
    },
    lspSourceUrl: 'https://github.com/Kotlin/kotlin-lsp',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'brew install --cask temurin@17 (or another JDK 17+)',
            'brew install JetBrains/utils/kotlin-lsp',
            'brew adds kotlin-lsp to PATH automatically',
            'Verify `kotlin-lsp --help`'
          ],
          zh: [
            'brew install --cask temurin@17（或其他 JDK 17+）',
            'brew install JetBrains/utils/kotlin-lsp',
            'brew 自动把 kotlin-lsp 加入 PATH',
            '确认 `kotlin-lsp --help` 可执行'
          ]
        },
        sourceLabel: {en: 'Kotlin LSP official README', zh: 'Kotlin LSP 官方 README'},
        sourceUrl: 'https://github.com/Kotlin/kotlin-lsp'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Install JDK 17+ and ensure `java` is in PATH',
            'Download the zip from official releases, extract to ~/.local/share/kotlin-lsp',
            'chmod +x ~/.local/share/kotlin-lsp/kotlin-lsp.sh',
            'ln -s ~/.local/share/kotlin-lsp/kotlin-lsp.sh ~/.local/bin/kotlin-lsp',
            'Ensure ~/.local/bin is in PATH',
            'Verify `kotlin-lsp --help`'
          ],
          zh: [
            '安装 JDK 17+ 并确保 `java` 在 PATH',
            '从官方 releases 下载 zip，解压到 ~/.local/share/kotlin-lsp',
            'chmod +x ~/.local/share/kotlin-lsp/kotlin-lsp.sh',
            'ln -s ~/.local/share/kotlin-lsp/kotlin-lsp.sh ~/.local/bin/kotlin-lsp',
            '确保 ~/.local/bin 在 PATH',
            '确认 `kotlin-lsp --help` 可执行'
          ]
        },
        sourceLabel: {en: 'Kotlin LSP official releases', zh: 'Kotlin LSP 官方 releases'},
        sourceUrl: 'https://github.com/Kotlin/kotlin-lsp/releases'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Install JDK 17+ and set JAVA_HOME system variable',
            'Download the Windows zip from official releases, extract to C:\\tools\\kotlin-lsp',
            'Add C:\\tools\\kotlin-lsp to system PATH',
            'Open a new terminal and verify `kotlin-lsp.cmd --help`'
          ],
          zh: [
            '安装 JDK 17+ 并设 JAVA_HOME 系统变量',
            '从官方 releases 下载 Windows zip，解压到 C:\\tools\\kotlin-lsp',
            '把 C:\\tools\\kotlin-lsp 加入系统 PATH',
            '新开终端确认 `kotlin-lsp.cmd --help` 可执行'
          ]
        },
        sourceLabel: {en: 'Kotlin LSP official releases', zh: 'Kotlin LSP 官方 releases'},
        sourceUrl: 'https://github.com/Kotlin/kotlin-lsp/releases'
      }
    }
  },
  lua: {
    summary: {
      en: [
        'The official Claude Code repository provides a `lua-lsp` plugin; the common implementation is Lua Language Server.',
        'Install the plugin first, then install Lua Language Server for your OS.'
      ],
      zh: [
        'Claude Code 官方仓库提供 `lua-lsp` 插件；常用实现是 Lua Language Server。',
        '先安装插件，再按系统安装 Lua Language Server。'
      ]
    },
    pluginId: 'lua-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/lua-lsp',
    lspSourceLabel: {
      en: 'Lua Language Server official repo',
      zh: 'Lua Language Server 官方仓库'
    },
    lspSourceUrl: 'https://github.com/LuaLS/lua-language-server',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'brew install lua-language-server',
            'brew adds the binary to PATH automatically',
            'Verify `lua-language-server --version`'
          ],
          zh: [
            'brew install lua-language-server',
            'brew 自动把可执行文件加入 PATH',
            '确认 `lua-language-server --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Homebrew lua-language-server', zh: 'Homebrew lua-language-server'},
        sourceUrl: 'https://formulae.brew.sh/formula/lua-language-server'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Download the Linux tar.gz from official releases',
            'Extract to ~/.local/share/lua-language-server',
            'export PATH="$HOME/.local/share/lua-language-server/bin:$PATH"',
            'Persist to ~/.bashrc',
            'Verify `lua-language-server --version`'
          ],
          zh: [
            '从官方 releases 下载 Linux tar.gz',
            '解压到 ~/.local/share/lua-language-server',
            'export PATH="$HOME/.local/share/lua-language-server/bin:$PATH"',
            '写入 ~/.bashrc 持久化',
            '确认 `lua-language-server --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Lua Language Server official releases', zh: 'Lua Language Server 官方 releases'},
        sourceUrl: 'https://github.com/LuaLS/lua-language-server/releases'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Download the Windows zip from official releases',
            'Extract to %LOCALAPPDATA%\\lua-language-server',
            'setx PATH "%PATH%;%LOCALAPPDATA%\\lua-language-server\\bin"',
            'Open a new terminal and verify `lua-language-server --version`'
          ],
          zh: [
            '从官方 releases 下载 Windows zip',
            '解压到 %LOCALAPPDATA%\\lua-language-server',
            'setx PATH "%PATH%;%LOCALAPPDATA%\\lua-language-server\\bin"',
            '新开终端确认 `lua-language-server --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Lua Language Server official releases', zh: 'Lua Language Server 官方 releases'},
        sourceUrl: 'https://github.com/LuaLS/lua-language-server/releases'
      }
    }
  },
  php: {
    summary: {
      en: [
        'The official Claude Code repository provides a `php-lsp` plugin; the plugin typically depends on Intelephense.',
        'Install the plugin first, then install Node.js and Intelephense for your OS.'
      ],
      zh: [
        'Claude Code 官方仓库提供 `php-lsp` 插件；该插件通常依赖 Intelephense。',
        '先安装插件，再按系统安装 Node.js 与 Intelephense。'
      ]
    },
    pluginId: 'php-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/php-lsp',
    lspSourceLabel: {
      en: 'Intelephense official docs',
      zh: 'Intelephense 官方文档'
    },
    lspSourceUrl: 'https://intelephense.com/docs',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'brew install node (gets Node.js + npm)',
            'npm install -g intelephense',
            'npm global bin is in PATH by default',
            'Verify `intelephense --version`'
          ],
          zh: [
            'brew install node（获得 Node.js + npm）',
            'npm install -g intelephense',
            'npm 全局 bin 默认在 PATH',
            '确认 `intelephense --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Intelephense official docs', zh: 'Intelephense 官方文档'},
        sourceUrl: 'https://intelephense.com/docs'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Install Node.js',
            'npm install -g intelephense',
            'If you get EACCES errors, change the npm prefix:',
            'npm config set prefix ~/.npm-global',
            'export PATH="$HOME/.npm-global/bin:$PATH" and persist to ~/.bashrc',
            'Verify `intelephense --version`'
          ],
          zh: [
            '安装 Node.js',
            'npm install -g intelephense',
            '若遇 EACCES 改 npm prefix：',
            'npm config set prefix ~/.npm-global',
            'export PATH="$HOME/.npm-global/bin:$PATH" 并写入 ~/.bashrc',
            '确认 `intelephense --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Intelephense official docs', zh: 'Intelephense 官方文档'},
        sourceUrl: 'https://intelephense.com/docs'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Install Node.js (winget install OpenJS.NodeJS)',
            'npm install -g intelephense',
            '%APPDATA%\\npm is in PATH by default',
            'Open a new terminal and verify `intelephense --version`'
          ],
          zh: [
            '安装 Node.js（winget install OpenJS.NodeJS）',
            'npm install -g intelephense',
            '默认 PATH 已含 %APPDATA%\\npm',
            '新开终端确认 `intelephense --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Intelephense official docs', zh: 'Intelephense 官方文档'},
        sourceUrl: 'https://intelephense.com/docs'
      }
    }
  },
  python: {
    summary: {
      en: [
        'The official Claude Code repository provides a `pyright-lsp` plugin; the Pyright docs cover CLI / npm / pipx install.',
        'Install the plugin first, then install pyright or pyright-langserver for your OS.'
      ],
      zh: [
        'Claude Code 官方仓库提供 `pyright-lsp` 插件；Pyright 官方文档提供了 CLI / npm / pipx 安装方式。',
        '先安装插件，再按系统安装 pyright 或 pyright-langserver。'
      ]
    },
    pluginId: 'pyright-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/pyright-lsp',
    lspSourceLabel: {
      en: 'Pyright official docs',
      zh: 'Pyright 官方文档'
    },
    lspSourceUrl: 'https://github.com/microsoft/pyright#command-line',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'Option A: npm install -g pyright (npm global bin is in PATH by default)',
            'Option B: pipx install pyright',
            'First-time pipx use: pipx ensurepath',
            'Reopen the terminal for PATH changes to take effect',
            'Verify `pyright-langserver --version`'
          ],
          zh: [
            '方式 A：npm install -g pyright（npm 全局 bin 默认在 PATH）',
            '方式 B：pipx install pyright',
            'pipx 首次使用执行：pipx ensurepath',
            '重开终端让 PATH 生效',
            '确认 `pyright-langserver --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Pyright official docs', zh: 'Pyright 官方文档'},
        sourceUrl: 'https://github.com/microsoft/pyright#command-line'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Option A: npm install -g pyright',
            'Option B: pipx install pyright (run pipx ensurepath first)',
            'Reopen the terminal for PATH changes to take effect',
            'Verify `pyright-langserver --version`'
          ],
          zh: [
            '方式 A：npm install -g pyright',
            '方式 B：pipx install pyright（需先 pipx ensurepath）',
            '重开终端让 PATH 生效',
            '确认 `pyright-langserver --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Pyright official docs', zh: 'Pyright 官方文档'},
        sourceUrl: 'https://github.com/microsoft/pyright#command-line'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Option A: npm install -g pyright (%APPDATA%\\npm is in PATH by default)',
            'Option B: pipx install pyright && pipx ensurepath',
            'Open a new terminal and verify `pyright-langserver --version`'
          ],
          zh: [
            '方式 A：npm install -g pyright（默认 %APPDATA%\\npm 在 PATH）',
            '方式 B：pipx install pyright && pipx ensurepath',
            '新开终端确认 `pyright-langserver --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Pyright official docs', zh: 'Pyright 官方文档'},
        sourceUrl: 'https://github.com/microsoft/pyright#command-line'
      }
    }
  },
  ruby: {
    summary: {
      en: [
        'The official Claude Code repository provides a `ruby-lsp` plugin; the Ruby LSP docs explain gem installation.',
        'Install the plugin first, then install Ruby and `ruby-lsp` for your OS.'
      ],
      zh: [
        'Claude Code 官方仓库提供 `ruby-lsp` 插件；Ruby LSP 官方文档说明了 gem 安装方式。',
        '先安装插件，再按系统安装 Ruby 与 `ruby-lsp`。'
      ]
    },
    pluginId: 'ruby-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/ruby-lsp',
    lspSourceLabel: {
      en: 'Ruby LSP official docs',
      zh: 'Ruby LSP 官方文档'
    },
    lspSourceUrl: 'https://shopify.github.io/ruby-lsp/',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'Recommended: use rbenv / chruby to manage Ruby versions',
            'gem install ruby-lsp',
            'rbenv users: rbenv rehash',
            'System Ruby may need gem bin added to PATH:',
            'export PATH="$(gem env gemdir)/bin:$PATH"',
            'Verify `ruby-lsp --version`'
          ],
          zh: [
            '推荐用 rbenv / chruby 管理 Ruby 版本',
            'gem install ruby-lsp',
            'rbenv 用户执行：rbenv rehash',
            '系统 Ruby 可能需把 gem bin 加 PATH：',
            'export PATH="$(gem env gemdir)/bin:$PATH"',
            '确认 `ruby-lsp --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Ruby LSP official docs', zh: 'Ruby LSP 官方文档'},
        sourceUrl: 'https://shopify.github.io/ruby-lsp/'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Install Ruby (apt or rbenv)',
            'gem install ruby-lsp',
            'Verify gem bin is in PATH: gem env gemdir',
            'If needed: export PATH="$(gem env gemdir)/bin:$PATH"',
            'Verify `ruby-lsp --version`'
          ],
          zh: [
            '安装 Ruby（apt 或 rbenv）',
            'gem install ruby-lsp',
            '确认 gem bin 在 PATH：gem env gemdir',
            '必要时 export PATH="$(gem env gemdir)/bin:$PATH"',
            '确认 `ruby-lsp --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Ruby LSP official docs', zh: 'Ruby LSP 官方文档'},
        sourceUrl: 'https://shopify.github.io/ruby-lsp/'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Install Ruby via RubyInstaller (adds gem bin to PATH automatically)',
            'gem install ruby-lsp',
            'Open a new terminal and verify `ruby-lsp --version`'
          ],
          zh: [
            '用 RubyInstaller 安装 Ruby（自动把 gem bin 加入 PATH）',
            'gem install ruby-lsp',
            '新开终端确认 `ruby-lsp --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Ruby LSP official docs', zh: 'Ruby LSP 官方文档'},
        sourceUrl: 'https://shopify.github.io/ruby-lsp/'
      }
    }
  },
  rust: {
    summary: {
      en: [
        'The official Claude Code repository provides a `rust-analyzer-lsp` plugin; the Rust project maintains rust-analyzer.',
        'Install the plugin first, then install rust-analyzer (recommended via rustup).'
      ],
      zh: [
        'Claude Code 官方仓库提供 `rust-analyzer-lsp` 插件；Rust 官方项目维护 rust-analyzer。',
        '先安装插件，再按系统安装 rust-analyzer（推荐走 rustup）。'
      ]
    },
    pluginId: 'rust-analyzer-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/rust-analyzer-lsp',
    lspSourceLabel: {
      en: 'rust-analyzer official book',
      zh: 'rust-analyzer 官方手册'
    },
    lspSourceUrl: 'https://rust-analyzer.github.io/book/installation.html',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'Option A: brew install rust-analyzer',
            'Option B: rustup component add rust-analyzer',
            'rustup already adds ~/.cargo/bin to PATH',
            'Verify `rust-analyzer --version`'
          ],
          zh: [
            '方式 A：brew install rust-analyzer',
            '方式 B：rustup component add rust-analyzer',
            'rustup 安装时已把 ~/.cargo/bin 加入 PATH',
            '确认 `rust-analyzer --version` 可执行'
          ]
        },
        sourceLabel: {en: 'Homebrew rust-analyzer', zh: 'Homebrew rust-analyzer'},
        sourceUrl: 'https://formulae.brew.sh/formula/rust-analyzer'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Recommended: rustup component add rust-analyzer',
            'rustup already adds ~/.cargo/bin to PATH',
            'Or download gz from releases, extract to ~/.local/bin and chmod +x',
            'Verify `rust-analyzer --version`'
          ],
          zh: [
            '推荐：rustup component add rust-analyzer',
            'rustup 已把 ~/.cargo/bin 加入 PATH',
            '或从 releases 下载 gz 解压到 ~/.local/bin 并 chmod +x',
            '确认 `rust-analyzer --version` 可执行'
          ]
        },
        sourceLabel: {en: 'rust-analyzer official book', zh: 'rust-analyzer 官方手册'},
        sourceUrl: 'https://rust-analyzer.github.io/book/installation.html'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Install the latest Visual C++ Redistributable',
            'rustup component add rust-analyzer',
            'rustup already adds %USERPROFILE%\\.cargo\\bin to PATH',
            'Open a new terminal and verify `rust-analyzer --version`'
          ],
          zh: [
            '装最新 Visual C++ Redistributable',
            'rustup component add rust-analyzer',
            'rustup 已把 %USERPROFILE%\\.cargo\\bin 加入 PATH',
            '新开终端确认 `rust-analyzer --version` 可执行'
          ]
        },
        sourceLabel: {en: 'rust-analyzer official book', zh: 'rust-analyzer 官方手册'},
        sourceUrl: 'https://rust-analyzer.github.io/book/installation.html'
      }
    }
  },
  swift: {
    summary: {
      en: [
        'The official Claude Code repository provides a `swift-lsp` plugin; the official Swift toolchain includes SourceKit-LSP.',
        'Install the plugin first, then install the Swift toolchain or Xcode Command Line Tools.'
      ],
      zh: [
        'Claude Code 官方仓库提供 `swift-lsp` 插件；Swift 官方工具链内含 SourceKit-LSP。',
        '先安装插件，再按系统安装 Swift toolchain 或 Xcode Command Line Tools。'
      ]
    },
    pluginId: 'swift-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/swift-lsp',
    lspSourceLabel: {
      en: 'SourceKit-LSP official repo',
      zh: 'SourceKit-LSP 官方仓库'
    },
    lspSourceUrl: 'https://github.com/swiftlang/sourcekit-lsp',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'xcode-select --install (or install Xcode.app)',
            'sourcekit-lsp ships with the toolchain; typically invoked via xcrun',
            'Verify `xcrun --find sourcekit-lsp` has output',
            'Or run `xcrun sourcekit-lsp --help`'
          ],
          zh: [
            'xcode-select --install（或安装 Xcode.app）',
            'sourcekit-lsp 随 toolchain 发布，通常用 xcrun 调用',
            '确认 `xcrun --find sourcekit-lsp` 有输出',
            '或直接运行 `xcrun sourcekit-lsp --help`'
          ]
        },
        sourceLabel: {en: 'Apple Xcode Command Line Tools', zh: 'Apple Xcode Command Line Tools'},
        sourceUrl: 'https://developer.apple.com/xcode/resources/'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Recommended: use Swiftly to install the Swift toolchain:',
            'curl -O https://download.swift.org/swiftly/linux/swiftly-$(uname -m).tar.gz',
            'tar zxf swiftly-*.tar.gz && ./swiftly init --quiet-shell-followup',
            'source "${SWIFTLY_HOME_DIR:-$HOME/.local/share/swiftly}/env.sh"',
            'Persist the above line to ~/.bashrc',
            'Verify `sourcekit-lsp --help`'
          ],
          zh: [
            '推荐用 Swiftly 安装 Swift toolchain：',
            'curl -O https://download.swift.org/swiftly/linux/swiftly-$(uname -m).tar.gz',
            'tar zxf swiftly-*.tar.gz && ./swiftly init --quiet-shell-followup',
            'source "${SWIFTLY_HOME_DIR:-$HOME/.local/share/swiftly}/env.sh"',
            '把上一行写入 ~/.bashrc 持久化',
            '确认 `sourcekit-lsp --help` 可执行'
          ]
        },
        sourceLabel: {en: 'Swift official install page', zh: 'Swift 官方安装页'},
        sourceUrl: 'https://www.swift.org/install/linux/'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Install platform dependencies in Visual Studio 2022 first',
            'winget install --id Swift.Toolchain -e --source winget',
            'Or download the Swift Windows installer from the official install page',
            'If `swift --version` is not found, add the Swift toolchain bin to PATH manually',
            'Open a new terminal and verify `sourcekit-lsp --help`'
          ],
          zh: [
            '先在 Visual Studio 2022 安装平台依赖组件',
            'winget install --id Swift.Toolchain -e --source winget',
            '或从官方安装页下载 Swift Windows 安装器',
            '若 `swift --version` 不识别，手工把 Swift toolchain bin 加入 PATH',
            '新开终端确认 `sourcekit-lsp --help` 可执行'
          ]
        },
        sourceLabel: {en: 'Swift official install page', zh: 'Swift 官方安装页'},
        sourceUrl: 'https://www.swift.org/install/windows/'
      }
    }
  },
  typescript: {
    summary: {
      en: [
        'The official Claude Code repository provides a `typescript-lsp` plugin; it depends on `typescript-language-server` and TypeScript.',
        'Install the plugin first, then install Node.js, TypeScript, and `typescript-language-server`.'
      ],
      zh: [
        'Claude Code 官方仓库提供 `typescript-lsp` 插件；底层依赖 `typescript-language-server` 与 TypeScript。',
        '先安装插件，再按系统安装 Node.js、TypeScript 和 `typescript-language-server`。'
      ]
    },
    pluginId: 'typescript-lsp',
    pluginSourceUrl: 'https://github.com/anthropics/claude-plugins-official/tree/main/plugins/typescript-lsp',
    lspSourceLabel: {
      en: 'typescript-language-server official docs',
      zh: 'typescript-language-server 官方文档'
    },
    lspSourceUrl: 'https://github.com/typescript-language-server/typescript-language-server',
    platforms: {
      macos: {
        label: 'macOS',
        steps: {
          en: [
            'Install Node.js first',
            'npm install -g typescript-language-server typescript',
            'Ensure npm global bin is in PATH (it is by default)',
            'Verify `typescript-language-server --version`'
          ],
          zh: [
            '先安装 Node.js',
            'npm install -g typescript-language-server typescript',
            '确认 npm 全局 bin 目录在 PATH 中（默认已在）',
            '确认 `typescript-language-server --version` 可执行'
          ]
        },
        sourceLabel: {en: 'typescript-language-server official docs', zh: 'typescript-language-server 官方文档'},
        sourceUrl: 'https://github.com/typescript-language-server/typescript-language-server'
      },
      linux: {
        label: 'Linux',
        steps: {
          en: [
            'Install Node.js first',
            'npm install -g typescript-language-server typescript',
            'Ensure npm global bin is in PATH (it is by default)',
            'Verify `typescript-language-server --version`'
          ],
          zh: [
            '先安装 Node.js',
            'npm install -g typescript-language-server typescript',
            '确认 npm 全局 bin 目录在 PATH 中（默认已在）',
            '确认 `typescript-language-server --version` 可执行'
          ]
        },
        sourceLabel: {en: 'typescript-language-server official docs', zh: 'typescript-language-server 官方文档'},
        sourceUrl: 'https://github.com/typescript-language-server/typescript-language-server'
      },
      windows: {
        label: 'Windows',
        steps: {
          en: [
            'Install Node.js first',
            'npm install -g typescript-language-server typescript',
            'Ensure npm global bin is in PATH (it is by default)',
            'Verify `typescript-language-server --version`'
          ],
          zh: [
            '先安装 Node.js',
            'npm install -g typescript-language-server typescript',
            '确认 npm 全局 bin 目录在 PATH 中（默认已在）',
            '确认 `typescript-language-server --version` 可执行'
          ]
        },
        sourceLabel: {en: 'typescript-language-server official docs', zh: 'typescript-language-server 官方文档'},
        sourceUrl: 'https://github.com/typescript-language-server/typescript-language-server'
      }
    }
  }
};

export function buildGuideSections(languageId: string, lang: Language = 'en'): GuideSection[] {
  const guide = LANGUAGE_GUIDES[languageId];
  if (!guide) {
    return [
      {
        title: t('guide'),
        lines: [t('noGuide')]
      }
    ];
  }

  return [
    {
      title: t('intro'),
      lines: [
        ...guide.summary[lang],
        `${t('reference')}Claude Code Discover Plugins`,
        guide.pluginSourceUrl,
        `${t('reference')}${guide.lspSourceLabel[lang]}`,
        guide.lspSourceUrl
      ]
    },
    {
      title: t('claudePluginInstall'),
      lines: [
        `${t('reference')}${CLAUDE_PLUGIN_SOURCE_LABEL}`,
        CLAUDE_PLUGIN_SOURCE_URL,
        `${t('claudeCodeRun')}/plugin install ${guide.pluginId}@claude-plugins-official`
      ]
    },
    ...buildPlatformSections(guide.platforms, lang)
  ];
}

function buildPlatformSections(platforms: Record<GuidePlatform, PlatformGuide>, lang: Language): GuideSection[] {
  const grouped = new Map<
    string,
    {
      labels: string[];
      steps: string[];
      sourceLabel: string;
      sourceUrl: string;
    }
  >();

  for (const platform of ['macos', 'linux', 'windows'] as const) {
    const guide = platforms[platform];
    const steps = guide.steps[lang];
    const sourceLabel = guide.sourceLabel[lang];
    const key = JSON.stringify({steps, sourceLabel});
    const existing = grouped.get(key);

    if (existing) {
      existing.labels.push(guide.label);
      continue;
    }

    grouped.set(key, {
      labels: [guide.label],
      steps,
      sourceLabel,
      sourceUrl: guide.sourceUrl
    });
  }

  return Array.from(grouped.values()).map(group => ({
    title: group.labels.join(' / '),
    lines: [...group.steps, `${t('reference')}${group.sourceLabel}`, group.sourceUrl]
  }));
}
