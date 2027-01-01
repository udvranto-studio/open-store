'use client';

import { MenuIcon, ShoppingBagIcon } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useReturnFocus } from '@/lib/use-return-focus';
import { CreditCard } from './Credit';
import { ListSheet } from './ListSheet';
import { HeaderSearch } from './SearchDialog';
import { WRAP } from './Section';
import { ThemeButton } from './ThemeButton';

const LINKS = [
  ['/#apps', 'Apps'],
  ['/#alternatives', 'Alternatives'],
  ['/#compare', 'Compare'],
  ['/#licences', 'Licences'],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const returnFocus = useReturnFocus();
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md">
      <div className={`${WRAP} flex min-h-16 flex-wrap items-center gap-x-1 gap-y-1 py-2 sm:gap-x-2`}>
        <Link href="/" className="mr-auto inline-flex min-h-11 items-center gap-2.5 text-lg font-bold lg:mr-6">
          <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground max-[359px]:hidden"><ShoppingBagIcon aria-hidden="true" className="size-5" /></span>
          Open Store
        </Link>
        <nav aria-label="Main" className="nojs-show mr-auto hidden lg:block">
          <ul className="flex flex-wrap gap-1">
            {LINKS.map(([href, label]) => (
              <li key={href}><Button asChild variant="ghost"><Link href={href}>{label}</Link></Button></li>
            ))}
          </ul>
        </nav>
        <HeaderSearch />
        <ThemeButton />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button type="button" variant="ghost" size="icon" className="needs-js lg:hidden" data-menu-button>
              <MenuIcon aria-hidden="true" className="size-5" />
              <span className="sr-only">Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent {...returnFocus} side="left" className="w-72 overflow-y-auto">
            <SheetHeader>
              <SheetTitle className="text-lg font-bold">Open Store</SheetTitle>
              <SheetDescription className="sr-only">Parts of the store</SheetDescription>
            </SheetHeader>
            <nav aria-label="Menu" className="px-2">
              <ul>
                {LINKS.map(([href, label]) => (
                  <li key={href}><Link href={href} onClick={() => setOpen(false)} className="flex min-h-12 items-center rounded-lg px-3 text-base font-medium hover:bg-muted">{label}</Link></li>
                ))}
              </ul>
            </nav>
            <CreditCard />
          </SheetContent>
        </Sheet>
        <ListSheet />
      </div>
    </header>
  );
}
