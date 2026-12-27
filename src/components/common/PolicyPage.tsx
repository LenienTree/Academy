import type { ReactNode } from 'react';

interface PolicyPageProps {
  title: string;
  updated?: string;
  children: ReactNode;
}

export function PolicyPage({ title, updated, children }: PolicyPageProps) {
  return (
    <main className="max-w-3xl mx-auto px-6 py-14 md:py-20 min-h-[60vh] grid content-start gap-10">
      <div className="grid gap-3">
        <h1 className="text-4xl sm:text-5xl leading-none tracking-tight">{title}</h1>
        {updated && <p className="text-sm text-[#5D5B62]">Last updated: {updated}</p>}
      </div>
      {children}
    </main>
  );
}

export function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-3 leading-relaxed">
      <h2 className="text-2xl leading-tight">{title}</h2>
      {children}
    </section>
  );
}
