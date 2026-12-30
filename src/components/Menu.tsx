'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useStore } from './StoreProvider';

export function Menu() {
  const { list } = useStore();
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  return (
    <nav className="menu" aria-label="Main" ref={nav}>
      <Link href="/" rel="home">Open Store</Link>
      <button ref={toggle} className="menu-toggle needs-js" type="button" aria-expanded={open} aria-controls="menu-links" onClick={() => setOpen(!open)}>
        Menu
      </button>
      <div className="menu-links" id="menu-links" data-open={open || undefined} onClick={() => setOpen(false)}>
        <Link href="/#apps">Apps</Link>
        <Link href="/#switch">Replace an app</Link>
        <Link href="/#compare">Compare</Link>
      </div>
      <Link href="/#list">Your list{list.length > 0 && `\u00a0(${list.length})`}</Link>
    </nav>
  );
}
