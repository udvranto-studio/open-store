import { ShoppingBagIcon } from 'lucide-react';
import { STUDIO } from '@/lib/catalogue';
import { WRAP } from './Section';

const LINK = 'font-semibold text-primary underline underline-offset-4';

const Logo = () => (
  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
    <ShoppingBagIcon aria-hidden="true" className="size-6" />
  </span>
);

const StudioLink = () => <a className={LINK} href={STUDIO.url}>{STUDIO.name} ({STUDIO.host})</a>;

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className={`${WRAP} flex flex-wrap items-center justify-between gap-x-10 gap-y-6 py-10 text-sm text-muted-foreground`}>
        <div className="flex items-center gap-4">
          <Logo />
          <div>
            <p className="text-lg font-bold text-foreground">Open Store</p>
            <p><strong className="font-semibold">Open Store</strong> is a product of <StudioLink /></p>
          </div>
        </div>
        <p>© {new Date().getFullYear()} Open Store · A product of <a className={LINK} href={STUDIO.url}>{STUDIO.host}</a></p>
      </div>
    </footer>
  );
}

export function CreditCard() {
  return (
    <div className="m-4 mt-auto grid justify-items-center gap-3 rounded-2xl border bg-card p-5 text-center text-sm text-muted-foreground">
      <Logo />
      <p className="text-lg font-bold text-foreground">Open Store</p>
      <p>Open Store is a product of <StudioLink />.</p>
    </div>
  );
}
