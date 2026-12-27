interface CodeBlockProps {
  /** Says what the code does, for screen readers. */
  label: string;
  children: string;
}

/** Focusable, so long lines can be scrolled with the keyboard. */
export function CodeBlock({ label, children }: CodeBlockProps) {
  return (
    <pre className="scroll-x" role="region" aria-label={label} tabIndex={0}>
      <code>{children.trim()}</code>
    </pre>
  );
}
