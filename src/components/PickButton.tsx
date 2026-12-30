'use client';

import { CheckIcon, PlusIcon } from 'lucide-react';
import type { ComponentProps } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import type { StoreApp } from '@/lib/catalogue';
import { cn } from '@/lib/utils';
import { useStore } from './StoreProvider';

type PickButtonProps = { app: StoreApp } & Pick<ComponentProps<typeof Button>, 'size' | 'className'>;

export function PickButton({ app, size = 'sm', className }: PickButtonProps) {
  const { list, toggle, setListOpen } = useStore();
  const picked = list.includes(app.id);
  const Icon = picked ? CheckIcon : PlusIcon;
  return (
    <Button
      type="button"
      size={size}
      variant={picked ? 'secondary' : 'outline'}
      data-pick={app.id}
      aria-pressed={picked}
      className={cn('needs-js', className)}
      onClick={() => {
        toggle(app.id);
        toast(picked ? `${app.name} removed from your list` : `${app.name} added to your list`, {
          id: 'list',
          action: { label: 'View list', onClick: () => setListOpen(true) },
        });
      }}
    >
      <Icon aria-hidden="true" />
      {picked ? 'In list' : 'Add'}
      <span className="sr-only"> {app.name}{picked ? '' : ' to your list'}</span>
    </Button>
  );
}
