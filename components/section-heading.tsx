import type { ReactNode } from 'react';

export function SectionHeading({ index, eyebrow, title, id, children }: { index: string; eyebrow: string; title: string; id?: string; children?: ReactNode }) {
  return (
    <div className="mb-10 grid gap-5 md:mb-14 md:grid-cols-12 md:items-end">
      <div className="md:col-span-8">
        <p className="tech-label mb-4"><span className="text-accent">{index}</span> / {eyebrow}</p>
        <h2 id={id} className="max-w-4xl font-display text-3xl font-bold leading-[1.08] tracking-[-0.02em] text-paper sm:text-4xl lg:text-5xl">{title}</h2>
      </div>
      {children && <div className="max-w-xl text-base leading-relaxed text-muted md:col-span-4">{children}</div>}
    </div>
  );
}
