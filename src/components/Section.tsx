import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export const WRAP = 'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8';

type SectionProps = { id: string; title: string; intro?: ReactNode; className?: string; children: ReactNode };

export function Section({ id, title, intro, className, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('py-16 lg:py-24', className)}>
      <div className={WRAP}>
        <h2 id={`${id}-title`} className="text-3xl leading-tight font-bold sm:text-4xl">{title}</h2>
        {intro && <p className="mt-3 max-w-2xl text-lg text-pretty text-muted-foreground">{intro}</p>}
        {children}
      </div>
    </section>
  );
}
