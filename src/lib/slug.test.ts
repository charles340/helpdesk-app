import { describe, expect, it } from 'vitest';
import { SLUG_MAX_LENGTH, slugify } from './slug';

describe('slugify', () => {
  it('keeps letters and numbers and joins words with dashes', () => {
    expect(slugify('Connecting to the VPN')).toBe('connecting-to-the-vpn');
    expect(slugify('  Wi-Fi: 2nd floor!! ')).toBe('wi-fi-2nd-floor');
  });

  it('turns accented letters into plain ones', () => {
    expect(slugify('Kako spojiti VPN? Đurđevac čćšž')).toBe(
      'kako-spojiti-vpn-durdevac-ccsz',
    );
    expect(slugify('Ærø Łódź Straße')).toBe('aero-lodz-strasse');
  });

  it('returns an empty string when nothing usable is left', () => {
    expect(slugify('---')).toBe('');
    expect(slugify('???')).toBe('');
  });

  it('caps the length without a trailing dash', () => {
    const slug = slugify(`${'word '.repeat(40)}end`);
    expect(slug.length).toBeLessThanOrEqual(SLUG_MAX_LENGTH);
    expect(slug.endsWith('-')).toBe(false);
  });
});
