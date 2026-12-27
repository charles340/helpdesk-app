/** Plain-text preview of a Markdown article, for lists and search results. */
export function excerpt(markdown: string, maxLength = 160): string {
  const text = markdown
    .split('\n')
    // Headings usually repeat the title.
    .filter((line) => !/^\s*#/.test(line))
    // Drop list markers while they are still at the start of a line.
    .map((line) => line.replace(/^\s*(?:[-*+]|\d+\.)\s+/, ''))
    .join(' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  const whole = lastSpace > maxLength / 2 ? cut.slice(0, lastSpace) : cut;
  return `${whole.replace(/[\s,.;:]+$/, '')}…`;
}
