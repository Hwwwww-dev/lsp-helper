import {BaseLanguageProvider} from '../domain/base-language-provider.js';

export class LanguageRegistry {
  readonly #providers = new Map<string, BaseLanguageProvider>();

  register(provider: BaseLanguageProvider): void {
    this.#providers.set(provider.definition.id, provider);
  }

  list(): BaseLanguageProvider[] {
    return Array.from(this.#providers.values());
  }

  get(id: string): BaseLanguageProvider | undefined {
    return this.#providers.get(id);
  }
}
