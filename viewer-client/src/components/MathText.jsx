import katex from 'katex';
import { useMemo } from 'react';

function renderMathSegment(expr, displayMode = false) {
  try {
    return katex.renderToString(expr, {
      throwOnError: false,
      displayMode
    });
  } catch {
    return expr;
  }
}

export default function MathText({ text = '', className = '' }) {
  const html = useMemo(() => {
    if (!text) return '';

    // Split by $$...$$ first, then $...$
    const blockParts = text.split(/(\$\$[\s\S]+?\$\$)/g);

    return blockParts
      .map((part) => {
        if (part.startsWith('$$') && part.endsWith('$$')) {
          return renderMathSegment(part.slice(2, -2).trim(), true);
        }

        const inlineParts = part.split(/(\$[^$\n]+?\$)/g);
        return inlineParts
          .map((token) => {
            if (token.startsWith('$') && token.endsWith('$') && token.length > 2) {
              return renderMathSegment(token.slice(1, -1).trim(), false);
            }
            // Escape plain text HTML characters safely
            return token
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;');
          })
          .join('');
      })
      .join('');
  }, [text]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}