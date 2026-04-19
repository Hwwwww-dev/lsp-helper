export type SupportedPlatform = 'macos' | 'linux' | 'windows';

export interface InstallGuideInput {
  languageId: string;
  languageName: string;
  packages: string[];
  explicitSteps?: string[];
  docs: Array<{title: string; url: string}>;
  verifyCommands: string[];
}

export interface InstallGuide {
  platform: SupportedPlatform;
  steps: string[];
  verifyCommands: string[];
  docs: Array<{title: string; url: string}>;
}

export interface InstallAdvisor {
  buildGuide(input: InstallGuideInput): InstallGuide;
}

export function detectPlatform(platform = process.platform): SupportedPlatform {
  if (platform === 'darwin') {
    return 'macos';
  }

  if (platform === 'win32') {
    return 'windows';
  }

  return 'linux';
}

export function createInstallAdvisor(platform: SupportedPlatform): InstallAdvisor {
  switch (platform) {
    case 'macos':
      return new PlatformInstallAdvisor(platform, packages => [`brew install ${packages.join(' ')}`]);
    case 'windows':
      return new PlatformInstallAdvisor(platform, packages => [`winget install ${packages.join(' ')}`]);
    case 'linux':
    default:
      return new PlatformInstallAdvisor(platform, packages => [`sudo apt-get install -y ${packages.join(' ')}`]);
  }
}

class PlatformInstallAdvisor implements InstallAdvisor {
  readonly #platform: SupportedPlatform;
  readonly #buildCommands: (packages: string[]) => string[];

  constructor(platform: SupportedPlatform, buildCommands: (packages: string[]) => string[]) {
    this.#platform = platform;
    this.#buildCommands = buildCommands;
  }

  buildGuide(input: InstallGuideInput): InstallGuide {
    return {
      platform: this.#platform,
      steps: [
        `Install dependencies for ${input.languageName}`,
        ...(input.explicitSteps ?? this.#buildCommands(input.packages))
      ],
      verifyCommands: input.verifyCommands,
      docs: input.docs
    };
  }
}
