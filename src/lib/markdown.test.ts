import { describe, expect, it } from 'vitest';
import { excerpt } from './markdown';

describe('excerpt', () => {
  it('drops headings and Markdown syntax', () => {
    const md =
      '## Connect to the VPN\n\n1. Open the **VPN client**.\n2. See [the guide](https://example.test).';
    expect(excerpt(md)).toBe('Open the VPN client. See the guide.');
  });

  it('cuts long text at a word boundary', () => {
    const text = excerpt('alpha beta gamma delta epsilon', 14);
    expect(text).toBe('alpha beta…');
  });
});
