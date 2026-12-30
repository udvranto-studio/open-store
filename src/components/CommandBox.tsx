'use client';

import { CheckIcon, CopyIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

type CommandBoxProps = { command: string; label: string; empty?: string };

export function CommandBox({ command, label, empty }: CommandBoxProps) {
  const code = useRef<HTMLElement>(null);
  const [result, setResult] = useState<'' | 'copied' | 'blocked'>('');

  useEffect(() => {
    if (!result) return;
    const timer = setTimeout(() => setResult(''), 2500);
    return () => clearTimeout(timer);
  }, [result]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setResult('copied');
    } catch {
      if (code.current) getSelection()?.selectAllChildren(code.current);
      setResult('blocked');
    }
  }

  return (
    <div className="grid min-w-0 grid-cols-1 gap-3">
      <pre tabIndex={0} aria-label={label} className="overflow-x-auto rounded-xl border border-transparent bg-code p-4 font-mono text-sm leading-relaxed text-code-foreground dark:border-border">
        <code ref={code}>{command || empty}</code>
      </pre>
      <Button type="button" data-copy disabled={!command} onClick={copy} className="needs-js h-auto min-h-10 justify-self-start whitespace-normal">
        {result === 'copied' ? <CheckIcon aria-hidden="true" className="motion-pop" /> : <CopyIcon aria-hidden="true" />}
        {result === 'copied' ? 'Copied' : result === 'blocked' ? 'Press Ctrl+C or ⌘C' : 'Copy command'}
      </Button>
      <span role="status" className="sr-only">
        {result === 'copied' && 'Command copied'}
        {result === 'blocked' && 'Copying is blocked here. The command is selected, so you can copy it with your keyboard.'}
      </span>
    </div>
  );
}
