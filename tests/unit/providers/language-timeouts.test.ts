import {describe, expect, it} from 'vitest';
import {OFFICIAL_PROVIDER_SPECS} from '../../../src/languages/provider-specs.js';

describe('language-specific handshake timeouts', () => {
  it('uses longer handshake timeouts for slower JVM and Ruby language servers', () => {
    expect(specFor('java').handshakeTimeoutMs).toBeGreaterThanOrEqual(10_000);
    expect(specFor('kotlin').handshakeTimeoutMs).toBeGreaterThanOrEqual(10_000);
    expect(specFor('ruby').handshakeTimeoutMs).toBeGreaterThanOrEqual(10_000);
  });
});

function specFor(id: string) {
  const spec = OFFICIAL_PROVIDER_SPECS.find(item => item.id === id);
  expect(spec).toBeDefined();
  return spec!;
}
