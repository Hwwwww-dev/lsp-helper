import {mkdir, writeFile} from 'node:fs/promises';
import {join} from 'node:path';

export interface CreatedWorkspace {
  path: string;
  files: Record<string, string>;
}

export class WorkspaceFactory {
  readonly #root: string;

  constructor(root: string) {
    this.#root = root;
  }

  async create(languageId: string): Promise<CreatedWorkspace> {
    const files = createTemplate(languageId);
    const workspacePath = join(this.#root, languageId);

    await mkdir(workspacePath, {recursive: true});

    for (const [relativePath, content] of Object.entries(files)) {
      const target = join(workspacePath, relativePath);
      await mkdir(join(target, '..'), {recursive: true});
      await writeFile(target, content, 'utf8');
    }

    return {
      path: workspacePath,
      files
    };
  }
}

function createTemplate(languageId: string): Record<string, string> {
  switch (languageId) {
    case 'typescript':
      return {
        'package.json': JSON.stringify(
          {
            name: 'lsp-tools-typescript-check',
            private: true
          },
          null,
          2
        ),
        'tsconfig.json': JSON.stringify(
          {
            compilerOptions: {
              target: 'ES2022',
              module: 'NodeNext'
            }
          },
          null,
          2
        ),
        'index.ts': 'const greeting: string = "hello";\nconsole.log(greeting);\n'
      };
    case 'clangd':
      return {
        'main.c': '#include <stdio.h>\n\nint main(void) {\n  puts("hello");\n  return 0;\n}\n',
        'compile_flags.txt': '-xc\n-std=c11\n',
        'compile_commands.json': JSON.stringify(
          [
            {
              directory: '.',
              arguments: ['clang', '-xc', '-std=c11', '-c', 'main.c'],
              file: 'main.c'
            }
          ],
          null,
          2
        )
      };
    case 'python':
      return {
        'pyrightconfig.json': JSON.stringify(
          {
            pythonVersion: '3.11',
            include: ['src']
          },
          null,
          2
        ),
        'src/main.py': 'def greet(name: str) -> str:\n    return f"hello, {name}"\n\n\nprint(greet("world"))\n'
      };
    case 'kotlin':
      return {
        'settings.gradle.kts': 'rootProject.name = "app"\n',
        'build.gradle.kts':
          'plugins {\n  kotlin("jvm") version "1.9.24"\n}\n\nrepositories {\n  mavenCentral()\n}\n',
        'src/main/kotlin/App.kt': 'fun main() {\n  println("hello")\n}\n'
      };
    case 'java':
      return {
        'src/main/java/App.java':
          'public class App {\n  public static void main(String[] args) {\n    System.out.println("hello");\n  }\n}\n'
      };
    case 'ruby':
      return {
        'lib/app.rb': "module App\n  def self.call\n    'hello'\n  end\nend\n"
      };
    case 'swift':
      return {
        'Package.swift': '// swift-tools-version: 5.9\nimport PackageDescription\n\nlet package = Package(name: "App")\n',
        'Sources/App/main.swift': 'print("hello")\n'
      };
    default:
      return {
        'README.md': `# ${languageId}\n`
      };
  }
}
