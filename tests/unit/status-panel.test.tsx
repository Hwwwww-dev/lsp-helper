import {describe, expect, it} from 'vitest';
import {statusColor} from '../../src/ui/components/status-panel.js';

describe('StatusPanel', () => {
  it('marks passed status as green', () => {
    expect(statusColor('状态: passed')).toBe('green');
  });

  it('marks failed status as red', () => {
    expect(statusColor('状态: failed')).toBe('red');
  });

  it('does not color unrelated lines', () => {
    expect(statusColor('阶段: passed')).toBeUndefined();
    expect(statusColor('状态: not-run')).toBeUndefined();
  });
});
