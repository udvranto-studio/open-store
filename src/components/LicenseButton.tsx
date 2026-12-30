'use client';

import { flushSync } from 'react-dom';
import { Button } from '@/components/ui/button';
import { NO_FILTER } from '@/lib/catalogue';
import { useStore } from './StoreProvider';

export function LicenseButton({ id, name, count }: { id: string; name: string; count: number }) {
  const { setFilter } = useStore();
  return (
    <Button
      type="button"
      variant="outline"
      className="needs-js h-auto min-h-10 whitespace-normal"
      data-license={id}
      onClick={() => {
        flushSync(() => setFilter({ ...NO_FILTER, license: id }));
        const section = document.getElementById('apps');
        section?.scrollIntoView();
        section?.querySelector<HTMLElement>('[data-card] a')?.focus({ preventScroll: true });
      }}
    >
      Show {count} {name} apps
    </Button>
  );
}
