'use client';

import { flushSync } from 'react-dom';
import { NO_FILTER } from '@/lib/catalogue';
import { useStore } from './StoreProvider';

export function LicenseButton({ id, name, count }: { id: string; name: string; count: number }) {
  const { setFilter, say } = useStore();
  const text = `${count} ${name} apps`;
  return (
    <button
      type="button"
      className="text needs-js"
      data-license={id}
      onClick={() => {
        flushSync(() => setFilter({ ...NO_FILTER, license: id }));
        const section = document.getElementById('apps');
        section?.scrollIntoView();
        section?.querySelector<HTMLElement>('.row a')?.focus({ preventScroll: true });
        say(text);
      }}
    >
      Show {text}
    </button>
  );
}
