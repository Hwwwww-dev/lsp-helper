import type {VerificationPhase, VerificationReport} from '../domain/base-language-provider.js';
import type {LanguageRegistry} from '../languages/language-registry.js';

export interface RunVerificationResult {
  report: VerificationReport;
  phases: VerificationPhase[];
}

export async function runVerification(
  registry: LanguageRegistry,
  languageId: string
): Promise<RunVerificationResult> {
  const provider = registry.get(languageId);
  if (!provider) {
    throw new Error(`Unknown language provider: ${languageId}`);
  }

  const phases: VerificationPhase[] = [];
  const report = await provider.verify({
    onPhaseChange(phase) {
      phases.push(phase);
    }
  });

  return {report, phases};
}
