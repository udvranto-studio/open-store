'use client';

import type { ReactNode } from 'react';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { cn } from '@/lib/utils';

type ChoicesProps<T extends string> = {
  label: string;
  options: readonly { value: T; label: ReactNode }[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

export function Choices<T extends string>({ label, options, value, onChange, className }: ChoicesProps<T>) {
  return (
    <ToggleGroup
      type="single"
      aria-label={label}
      value={value}
      // Radix sends an empty value when the current choice is pressed again. Keep it selected.
      onValueChange={(next) => next && onChange(next as T)}
      className={cn('w-full flex-wrap', className)}
    >
      {options.map((o) => (
        <ToggleGroupItem
          key={o.value}
          value={o.value}
          className="h-auto min-h-10 max-w-full gap-2 rounded-full border border-border bg-card px-4 py-1.5 whitespace-normal hover:bg-accent hover:text-accent-foreground pointer-coarse:min-h-11 data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-primary-foreground"
        >
          {o.label}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
