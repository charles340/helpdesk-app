import { describe, expect, it } from 'vitest';
import { excerpt } from './markdown';

describe('excerpt', () => {
  it('drops headings and Markdown syntax', () => {
    const md =
      '## Connect to the VPN\n\n1. Open the **VPN client**.\n2. See [the guide](https://example.test).';
    expect(excerpt(md)).toBe('Open the VPN client. See the guide.');
  });

  it('keeps numbers and dashes inside a sentence', () => {
    expect(excerpt('Not any of your last 5.\n4. Sign in again.')).toBe(
      'Not any of your last 5. Sign in again.',
    );
    expect(excerpt('Plain paper - not card. Step 2. Done.')).toBe(
      'Plain paper - not card. Step 2. Done.',
    );
  });

  it('cuts long text at a word boundary', () => {
    const text = excerpt('alpha beta gamma delta epsilon', 14);
    expect(text).toBe('alpha beta…');
  });
});
