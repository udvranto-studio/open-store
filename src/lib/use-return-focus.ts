import { useMemo, useRef } from 'react';

// Spread onto a dialog or sheet. When it closes, focus goes back to whatever opened it,
// without scrolling. The default would undo the jump when a link inside points to a section.
export function useReturnFocus() {
  const opener = useRef<Element | null>(null);
  return useMemo(
    () => ({
      onOpenAutoFocus: () => {
        opener.current = document.activeElement;
      },
      onCloseAutoFocus: (event: Event) => {
        if (!(opener.current instanceof HTMLElement) || !opener.current.isConnected) return;
        event.preventDefault();
        opener.current.focus({ preventScroll: true });
      },
    }),
    [],
  );
}
