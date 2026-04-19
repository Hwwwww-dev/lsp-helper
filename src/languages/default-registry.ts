import {OFFICIAL_PROVIDER_SPECS} from './provider-specs.js';
import {LanguageRegistry} from './language-registry.js';
import {SimpleLanguageProvider, type ProviderDependencies} from './providers/shared.js';

export function createDefaultRegistry(dependencies: ProviderDependencies): LanguageRegistry {
  const registry = new LanguageRegistry();

  for (const spec of OFFICIAL_PROVIDER_SPECS) {
    registry.register(new SimpleLanguageProvider(spec, dependencies));
  }

  return registry;
}
