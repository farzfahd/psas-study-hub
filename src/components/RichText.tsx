import katex from 'katex';
import type { ReactElement } from 'react';
import 'katex/dist/katex.min.css';

type Segment = { text: string; math: boolean };

const MATH_TOKEN =
  /(\\\([^\n]*?\\\)|\$[^$\n]+\$|lim_\([^\n)]*\)|√\([^\n)]*\)|√[A-Za-z0-9.-]+|[⅓½¼¾]|\b\d+\s*[×÷/]\s*\d+\b|\bC\(\d+\s*,\s*\d+\)|\b[A-Za-z]\s*[∩∪]\s*[A-Za-z]|\b[A-Za-z]\s*\^\s*\d+|\b\d+\s*\^\s*\d+|\b\d+[²³])/g;

function normalizeMath(value: string): string {
  const unwrapped =
    value.startsWith('\\(') && value.endsWith('\\)')
      ? value.slice(2, -2)
      : value.startsWith('$') && value.endsWith('$')
        ? value.slice(1, -1)
        : value;
  return unwrapped
    .replace(/^lim_\(x→(.*)\)$/, '\\lim_{x\\to $1}')
    .replace(/^√\((.*)\)$/, '\\sqrt{$1}')
    .replace(/^√([A-Za-z0-9.-]+)$/, '\\sqrt{$1}')
    .replace(/⅓/g, '\\frac{1}{3}')
    .replace(/½/g, '\\frac{1}{2}')
    .replace(/¼/g, '\\frac{1}{4}')
    .replace(/¾/g, '\\frac{3}{4}')
    .replace(/×/g, '\\times ')
    .replace(/÷/g, '\\div ')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/∩/g, '\\cap ')
    .replace(/∪/g, '\\cup ');
}

function splitSegments(text: string): Segment[] {
  const segments: Segment[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(MATH_TOKEN)) {
    const value = match[0] ?? '';
    const start = match.index ?? 0;
    if (start > lastIndex) segments.push({ text: text.slice(lastIndex, start), math: false });
    segments.push({ text: normalizeMath(value), math: true });
    lastIndex = start + value.length;
  }
  if (lastIndex < text.length) segments.push({ text: text.slice(lastIndex), math: false });
  return segments.length > 0 ? segments : [{ text, math: false }];
}

export function RichText({ text }: { text: string }): ReactElement {
  return (
    <>
      {splitSegments(text).map((segment, index) =>
        segment.math ? (
          <span
            key={`${segment.text}-${index}`}
            className="whitespace-nowrap"
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(segment.text, { throwOnError: false }),
            }}
          />
        ) : (
          <span key={`${segment.text}-${index}`}>{segment.text}</span>
        ),
      )}
    </>
  );
}

