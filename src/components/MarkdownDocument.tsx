import katex from 'katex';
import { useMemo, type ReactElement } from 'react';
import 'katex/dist/katex.min.css';
import type { MateriTable } from '../lib/types';
import { RichText } from './RichText';

type Block =
  | { type: 'heading'; level: number; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'table'; table: MateriTable }
  | { type: 'math'; value: string }
  | { type: 'rule' };

function clean(value: string): string {
  return value
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .trim();
}

function parseMarkdown(source: string): Block[] {
  const lines = source.split(/\r?\n/);
  const blocks: Block[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index]?.trim() ?? '';
    if (!line) {
      index += 1;
      continue;
    }
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      const marks = heading[1] ?? '#';
      const text = heading[2] ?? '';
      blocks.push({ type: 'heading', level: marks.length, text: clean(text) });
      index += 1;
      continue;
    }
    if (/^---+$/.test(line)) {
      blocks.push({ type: 'rule' });
      index += 1;
      continue;
    }
    if (line === '\\[' || line.startsWith('\\[')) {
      const formulaLines: string[] = [];
      const closingIndex = line.indexOf('\\]', 2);
      if (closingIndex >= 0) {
        blocks.push({ type: 'math', value: line.slice(2, closingIndex).trim() });
        const remainder = line.slice(closingIndex + 2).trim();
        if (remainder) lines[index] = remainder;
        else index += 1;
        continue;
      }
      const firstLine = line.slice(2);
      if (firstLine) formulaLines.push(firstLine);
      index += 1;
      while (index < lines.length) {
        const formulaLine = lines[index]?.trim() ?? '';
        const formulaClosingIndex = formulaLine.indexOf('\\]');
        if (formulaClosingIndex >= 0) {
          if (formulaClosingIndex > 0) formulaLines.push(formulaLine.slice(0, formulaClosingIndex));
          const remainder = formulaLine.slice(formulaClosingIndex + 2).trim();
          if (remainder) lines[index] = remainder;
          else index += 1;
          break;
        }
        formulaLines.push(formulaLine);
        index += 1;
      }
      blocks.push({ type: 'math', value: formulaLines.join(' ') });
      continue;
    }
    if (line.startsWith('|')) {
      const tableLines: string[] = [];
      while (index < lines.length && (lines[index]?.trim().startsWith('|') ?? false)) {
        tableLines.push(lines[index]?.trim() ?? '');
        index += 1;
      }
      const rows = tableLines.map((row) =>
        row
          .replace(/^\||\|$/g, '')
          .split('|')
          .map((cell) => clean(cell.trim())),
      );
      if (rows.length >= 2)
        blocks.push({ type: 'table', table: { headers: rows[0] ?? [], rows: rows.slice(2) } });
      continue;
    }
    if (line.includes('\t')) {
      const tableLines: string[] = [];
      while (index < lines.length && (lines[index]?.includes('\t') ?? false)) {
        tableLines.push(lines[index]?.trim() ?? '');
        index += 1;
      }
      const rows = tableLines.map((row) => row.split('\t').map((cell) => clean(cell.trim())));
      if (rows.length >= 2 && (rows[0]?.length ?? 0) >= 2) {
        blocks.push({ type: 'table', table: { headers: rows[0] ?? [], rows: rows.slice(1) } });
      }
      continue;
    }
    const ordered = /^\d+[.)]\s+/.test(line);
    const unordered = /^[-*+]\s+/.test(line);
    if (ordered || unordered) {
      const items: string[] = [];
      while (index < lines.length) {
        const current = lines[index]?.trim() ?? '';
        const match = ordered ? current.match(/^\d+[.)]\s+(.+)$/) : current.match(/^[-*+]\s+(.+)$/);
        if (!match) break;
        items.push(clean(match[1] ?? ''));
        index += 1;
      }
      blocks.push({ type: 'list', ordered, items });
      continue;
    }
    const paragraph: string[] = [];
    while (index < lines.length) {
      const current = lines[index]?.trim() ?? '';
      if (
        !current ||
        /^#{1,3}\s+/.test(current) ||
        current.startsWith('|') ||
        current === '\\[' ||
        /^[-*+]\s+/.test(current) ||
        /^\d+[.)]\s+/.test(current) ||
        /^---+$/.test(current)
      )
        break;
      paragraph.push(current);
      index += 1;
    }
    if (paragraph.length > 0) blocks.push({ type: 'paragraph', text: clean(paragraph.join(' ')) });
  }
  return blocks;
}

export function MarkdownDocument({ source }: { source: string }): ReactElement {
  const blocks = useMemo(() => parseMarkdown(source), [source]);
  return (
    <article className="space-y-7">
      {blocks.map((block, index) => {
        if (block.type === 'heading') {
          if (block.level === 1)
            return (
              <h2
                key={index}
                className="border-b border-line pb-3 pt-5 text-2xl font-bold text-ink"
              >
                {block.text}
              </h2>
            );
          if (block.level === 2)
            return (
              <h3 key={index} className="pt-5 text-xl font-bold text-ink">
                {block.text}
              </h3>
            );
          return (
            <h4 key={index} className="pt-3 text-lg font-bold text-primary-hover">
              {block.text}
            </h4>
          );
        }
        if (block.type === 'rule') return <hr key={index} className="border-line" />;
        if (block.type === 'math')
          return (
            <div
              key={index}
              className="overflow-x-auto rounded-2xl border border-primary/10 bg-soft-violet px-4 py-5 text-center text-ink sm:px-6"
              role="img"
              aria-label={`Rumus: ${block.value}`}
              dangerouslySetInnerHTML={{
                __html: katex.renderToString(block.value, {
                  displayMode: true,
                  throwOnError: false,
                }),
              }}
            />
          );
        if (block.type === 'paragraph')
          return (
            <p key={index} className="text-[1.02rem] leading-[1.8] text-ink">
              <RichText text={block.text} />
            </p>
          );
        if (block.type === 'list') {
          const List = block.ordered ? 'ol' : 'ul';
          return (
            <List
              key={index}
              className={`${block.ordered ? 'list-decimal' : 'list-disc'} space-y-2 pl-6 leading-relaxed text-ink marker:text-primary`}
            >
              {block.items.map((item) => (
                <li key={item} className="pl-1">
                  <RichText text={item} />
                </li>
              ))}
            </List>
          );
        }
        return (
          <div
            key={index}
            className="overflow-x-auto rounded-2xl border border-line bg-surface shadow-sm"
          >
            <table className="min-w-full border-collapse text-left text-sm">
              <thead className="bg-soft-violet">
                <tr>
                  {block.table.headers.map((header) => (
                    <th key={header} className="border-b border-line px-4 py-3 font-bold text-ink">
                      <RichText text={header} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.table.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="align-top odd:bg-surface even:bg-canvas/70">
                    {row.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        className="border-b border-line px-4 py-3 leading-relaxed text-ink"
                      >
                        <RichText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </article>
  );
}

