import Link from 'next/link';
import { WRAP } from '@/components/Section';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main id="main" className={`${WRAP} grid justify-items-start gap-5 py-24`}>
      <h1 className="text-4xl font-bold sm:text-5xl">We can’t find that page</h1>
      <p className="text-lg text-muted-foreground">The app may have been removed, or the address may be wrong.</p>
      <Button asChild size="lg"><Link href="/#apps">Browse the apps</Link></Button>
    </main>
  );
}
