import Link from 'next/link';
import { Menu } from '@/components/Menu';

export default function NotFound() {
  return (
    <>
      <header className="bar"><Menu /></header>
      <main id="main" className="missing">
        <h1>We can’t find that page</h1>
        <p>The app may have been removed, or the address may be wrong.</p>
        <Link className="button" href="/#apps">Browse the apps</Link>
      </main>
    </>
  );
}
