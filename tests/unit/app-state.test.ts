import {describe, expect, it} from 'vitest';
import {appReducer, createInitialAppState} from '../../src/app/app-state.js';

describe('app state', () => {
  it('opens and closes the guide page', () => {
    const initial = createInitialAppState();

    const guide = appReducer(initial, {type: 'guideOpened'});
    expect(guide.view).toBe('guide');

    const main = appReducer(guide, {type: 'guideClosed'});
    expect(main.view).toBe('main');
  });
});
