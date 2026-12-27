import { describe, expect, it } from 'vitest';
import { containsPattern } from './sql';

describe('containsPattern', () => {
  it('matches the user text literally inside ILIKE', () => {
    expect(containsPattern('vpn')).toBe('%vpn%');
    expect(containsPattern('50%_off\\')).toBe('%50\\%\\_off\\\\%');
  });
});
