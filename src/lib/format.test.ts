import { describe, expect, it } from 'vitest';
import { dayKey, formatDayKey, formatDuration, lastDayKeys } from './format';

describe('dates in the team time zone', () => {
  it('assigns a moment to the local calendar day', () => {
    // 23:30 UTC is already the next day in Zagreb.
    expect(dayKey(new Date('2026-11-23T23:30:00Z'))).toBe('2026-11-24');
  });

  it('lists each day once across the end of daylight saving time', () => {
    // Clocks go back on 25 October 2026. This is 00:30 on 26 October in Zagreb.
    const now = new Date('2026-10-25T23:30:00Z');
    expect(lastDayKeys(3, now)).toEqual([
      '2026-10-24',
      '2026-10-25',
      '2026-10-26',
    ]);
  });

  it('formats day keys and durations for people', () => {
    expect(formatDayKey('2026-11-24')).toBe('24 Nov');
    expect(formatDuration(45 * 60)).toBe('45m');
    expect(formatDuration(3 * 3600 + 20 * 60)).toBe('3h 20m');
    expect(formatDuration(52 * 3600)).toBe('2d 4h');
  });
});
