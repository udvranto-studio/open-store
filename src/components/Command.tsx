'use client';

import { useEffect, useRef, useState } from 'react';
import { useStore } from './StoreProvider';

type CommandProps = { command: string; label: string; copyLabel: string; buttonClass: string; empty?: string };

export function Command({ command, label, copyLabel, buttonClass, empty }: CommandProps) {
  const { say } = useStore();
  const code = useRef<HTMLElement>(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!note) return;
    const timer = setTimeout(() => setNote(''), 2200);
    return () => clearTimeout(timer);
  }, [note]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setNote('Copied');
      say('Command copied');
    } catch {
      if (code.current) getSelection()?.selectAllChildren(code.current);
      setNote('Press Ctrl+C or ⌘C');
      say('Copying is blocked here. The command is selected, so you can copy it with your keyboard.');
    }
  }

  return (
    <>
      <pre tabIndex={0} aria-label={label}><code ref={code}>{command || empty}</code></pre>
      <button className={`${buttonClass} needs-js`} type="button" data-copy disabled={!command} onClick={copy}>
        {note || copyLabel}
        <span className="sr"> {label}</span>
      </button>
    </>
  );
}
