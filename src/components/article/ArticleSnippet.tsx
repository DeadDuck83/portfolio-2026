import { useEffect, useState } from 'react';
import Button from '../../ui/Button';
import Label from '../../ui/Label';
import '../../styles/article.css';

/**
 * Text for a reader to copy: a prompt as it was run, or what a command printed,
 * with a Copy button (Button, outline, compact) that says "Copied" for a moment.
 * Line breaks are kept and long lines wrap. Data: a `label` and the `text`.
 *
 * @import import ArticleSnippet from '../components/article/ArticleSnippet';
 */
export default function ArticleSnippet({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = () => {
    void navigator.clipboard
      ?.writeText(text)
      .then(() => setCopied(true))
      .catch(() => {});
  };

  return (
    <figure className="art-snippet">
      <figcaption className="art-snippet__head">
        <Label as="span">{label}</Label>
        <Button variant="outline" size="compact" onClick={copy} aria-label={`Copy: ${label}`}>
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </figcaption>
      <pre className="art-pre art-pre--wrap" tabIndex={0}>
        <code>{text}</code>
      </pre>
    </figure>
  );
}
