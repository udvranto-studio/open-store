'use client';

import { ListChecksIcon, Trash2Icon } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { appPath, findApp } from '@/lib/catalogue';
import { useReturnFocus } from '@/lib/use-return-focus';
import { AppIcon } from './AppImage';
import { ListCommand } from './ListCommand';
import { useStore } from './StoreProvider';

export function ListSheet() {
  const { list, changes, isSample, toggle, listOpen, setListOpen } = useStore();
  const body = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState('');
  const returnFocus = useReturnFocus();
  const items = list.map(findApp);

  function remove(id: string, name: string, at: number) {
    flushSync(() => toggle(id));
    // Keep keyboard users in place: go to the next Remove button, or the link in the empty message.
    const left = body.current?.querySelectorAll<HTMLElement>('[data-remove]');
    const next = left?.length ? left[Math.min(at, left.length - 1)] : body.current?.querySelector<HTMLElement>('[data-empty] a');
    next?.focus();
    setStatus(`${name} removed from your list`);
  }

  return (
    <Sheet open={listOpen} onOpenChange={setListOpen}>
      <SheetTrigger asChild>
        <Button type="button" className="needs-js" data-list-button>
          <ListChecksIcon aria-hidden="true" />
          <span className="max-sm:sr-only">Your list</span>
          <span key={changes} data-count className={changes ? 'motion-pop inline-block' : 'inline-block'}>{list.length}</span>
          <span className="sr-only">{list.length === 1 ? 'app' : 'apps'}</span>
        </Button>
      </SheetTrigger>
      <SheetContent {...returnFocus} className="w-full gap-0 overflow-y-auto text-base data-[side=right]:w-full data-[side=right]:sm:max-w-lg">
        <SheetHeader className="border-b p-5 pr-16">
          <SheetTitle className="text-xl font-bold">Your list</SheetTitle>
          <SheetDescription className="text-base">
            {isSample ? 'We started it with three common apps. Change it as you like.' : 'Install everything here with one command.'}
          </SheetDescription>
        </SheetHeader>
        <div ref={body} className="p-5">
          {items.length > 0 ? (
            <ul className="grid gap-1">
              {items.map((app, i) => (
                <li key={app.id} className="flex items-center gap-3 py-1">
                  <AppIcon app={app} eager className="size-10" />
                  <Link href={appPath(app)} onClick={() => setListOpen(false)} className="flex min-h-11 min-w-0 flex-1 items-center font-medium wrap-anywhere hover:underline">{app.name}</Link>
                  <Button type="button" variant="ghost" size="icon" data-remove onClick={() => remove(app.id, app.name, i)}>
                    <Trash2Icon aria-hidden="true" />
                    <span className="sr-only">Remove {app.name}</span>
                  </Button>
                </li>
              ))}
            </ul>
          ) : (
            <div data-empty className="grid justify-items-center gap-4 rounded-xl border border-dashed border-input px-6 py-10 text-center">
              <p>Your list is empty. Add apps as you browse.</p>
              <Button asChild><Link href="/#apps" onClick={() => setListOpen(false)}>Browse the apps</Link></Button>
            </div>
          )}
        </div>
        {items.length > 0 && <div className="border-t p-5"><ListCommand /></div>}
        <p role="status" className="sr-only">{status}</p>
      </SheetContent>
    </Sheet>
  );
}

export function OpenListButton() {
  const { setListOpen } = useStore();
  return <Button type="button" size="lg" variant="outline" className="needs-js" onClick={() => setListOpen(true)}><ListChecksIcon aria-hidden="true" />Edit your list</Button>;
}
