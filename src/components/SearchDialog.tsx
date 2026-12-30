'use client';

import { SearchIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { TASK_LIST, appPath, apps, switches } from '@/lib/catalogue';
import { useReturnFocus } from '@/lib/use-return-focus';
import { AppIcon } from './AppImage';

const SearchContext = createContext<() => void>(() => {});

export function SearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const returnFocus = useReturnFocus();
  const show = useCallback(() => setOpen(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'k' || !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      setOpen((o) => !o);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  return (
    <SearchContext value={show}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showCloseButton={false}
          {...returnFocus}
          className="top-[12dvh] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl">
          <DialogTitle className="sr-only">Search apps</DialogTitle>
          <DialogDescription className="sr-only">Type an app, a task or an app you want to replace.</DialogDescription>
          <Command
            // Match whole words only from their start. Fuzzy matching gives odd results on a short list.
            filter={(value, search, keywords) => {
              const text = ` ${value} ${keywords?.join(' ') ?? ''}`.toLowerCase();
              const words = search.toLowerCase().trim().split(/\s+/);
              if (!words.every((w) => text.includes(` ${w}`))) return 0;
              return value.toLowerCase().startsWith(words[0]) ? 1 : 0.5;
            }}
          >
            <CommandInput placeholder="Search apps, or try “Photoshop”" className="h-12 text-base" />
            <CommandList className="max-h-[60dvh]">
              <CommandEmpty>No apps match. Try a shorter word.</CommandEmpty>
              {TASK_LIST.map(([task, name]) => (
                <CommandGroup heading={name} key={task}>
                  {apps.filter((a) => a.task === task).map((app) => (
                    <CommandItem
                      key={app.id}
                      value={app.name}
                      keywords={[app.summary, app.goodFor, name, ...switches.filter((s) => s.to === app.id).map((s) => s.from)]}
                      onSelect={() => {
                        setOpen(false);
                        router.push(appPath(app));
                      }}
                      className="min-h-12 cursor-pointer gap-3 text-base"
                    >
                      <AppIcon app={app} className="size-8" />
                      <span className="min-w-0"><span className="font-medium">{app.name}</span> <span className="text-sm text-muted-foreground">{app.summary}</span></span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </Command>
        </DialogContent>
      </Dialog>
    </SearchContext>
  );
}

export function HeroSearch() {
  const open = useContext(SearchContext);
  return (
    <button
      type="button"
      onClick={open}
      aria-haspopup="dialog"
      data-hero-search
      className="needs-js flex min-h-14 w-full max-w-lg items-center gap-3 rounded-xl border border-input bg-card px-4 text-left text-muted-foreground shadow-sm transition-colors outline-none hover:border-primary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <SearchIcon aria-hidden="true" className="size-5 shrink-0" />
      <span className="flex-1">Search apps</span>
      <kbd aria-hidden="true" className="rounded-md border bg-muted px-2 py-0.5 font-sans text-sm max-sm:hidden pointer-coarse:hidden">Ctrl K</kbd>
    </button>
  );
}

export function HeaderSearch() {
  const open = useContext(SearchContext);
  return (
    <Button type="button" variant="ghost" size="icon" className="needs-js" aria-haspopup="dialog" onClick={open} data-header-search>
      <SearchIcon aria-hidden="true" className="size-5" />
      <span className="sr-only">Search apps</span>
    </Button>
  );
}
