'use client';

import { MoonIcon, SunIcon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  // Only animate the icon after a press, not when the page loads.
  const [pressed, setPressed] = useState(false);
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="needs-js"
      data-theme-button
      onClick={() => {
        setPressed(true);
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
      }}
    >
      <SunIcon aria-hidden="true" className={cn('hidden size-5 dark:block', pressed && 'motion-pop')} />
      <MoonIcon aria-hidden="true" className={cn('size-5 dark:hidden', pressed && 'motion-pop')} />
      <span className="sr-only dark:hidden">Use dark theme</span>
      <span className="sr-only hidden dark:inline">Use light theme</span>
    </Button>
  );
}
