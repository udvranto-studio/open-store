'use client';

import { MoonIcon, SunIcon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';

export function ThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button type="button" variant="ghost" size="icon" className="needs-js" data-theme-button onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}>
      <SunIcon aria-hidden="true" className="hidden size-5 dark:block" />
      <MoonIcon aria-hidden="true" className="size-5 dark:hidden" />
      <span className="sr-only dark:hidden">Use dark theme</span>
      <span className="sr-only hidden dark:inline">Use light theme</span>
    </Button>
  );
}
