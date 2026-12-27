import Markdown from 'react-markdown';

/**
 * Renders Markdown written by staff. Raw HTML in the source is shown as text,
 * and react-markdown drops unsafe link targets such as javascript: URLs.
 */
export function MarkdownBody({ children }: { children: string }) {
  return (
    <div className="markdown">
      <Markdown>{children}</Markdown>
    </div>
  );
}
