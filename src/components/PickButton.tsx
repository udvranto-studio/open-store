'use client';

import type { StoreApp } from '@/lib/catalogue';
import { useStore } from './StoreProvider';

export function PickButton({ app }: { app: StoreApp }) {
  const { list, toggle, say } = useStore();
  const picked = list.includes(app.id);
  return (
    <button
      className="pick needs-js"
      type="button"
      data-pick={app.id}
      aria-pressed={picked}
      onClick={() => {
        toggle(app.id);
        say(picked ? 'Removed from your list' : 'Added to your list');
      }}
    >
      {picked ? 'In your list' : 'Add to list'}
      <span className="sr"> {app.name}</span>
    </button>
  );
}
