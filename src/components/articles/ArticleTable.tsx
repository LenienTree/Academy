import type { ReactNode } from 'react';

interface ArticleTableProps {
  /** Says what the table shows, for screen readers. */
  label: string;
  head: string[];
  rows: ReactNode[][];
}

/** The first cell names its row. Focusable, so a wide table can be scrolled with the keyboard. */
export function ArticleTable({ label, head, rows }: ArticleTableProps) {
  return (
    <div className="scroll-x" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead>
          <tr>
            {head.map((cell) => (
              <th key={cell} scope="col">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(([name, ...cells], row) => (
            <tr key={row}>
              <th scope="row">{name}</th>
              {cells.map((cell, column) => (
                <td key={column}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
