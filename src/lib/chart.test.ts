import { describe, expect, it } from 'vitest';
import { niceTicks } from './chart';

describe('niceTicks', () => {
  it('starts at zero and ends at or above the max', () => {
    expect(niceTicks(0)).toEqual([0, 1]);
    expect(niceTicks(1)).toEqual([0, 1]);
    expect(niceTicks(3)).toEqual([0, 1, 2, 3]);
    expect(niceTicks(7)).toEqual([0, 2, 4, 6, 8]);
    expect(niceTicks(23)).toEqual([0, 10, 20, 30]);
  });
});
