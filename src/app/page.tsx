import { GlobeIcon, PackageIcon, TriangleAlertIcon } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Alternatives } from '@/components/Alternatives';
import { AppIcon, AppShot } from '@/components/AppImage';
import { Catalogue } from '@/components/Catalogue';
import { Compare } from '@/components/Compare';
import { LicenseButton } from '@/components/LicenseButton';
import { ListCommand } from '@/components/ListCommand';
import { OpenListButton } from '@/components/ListSheet';
import { HeroSearch } from '@/components/SearchDialog';
import { Section, WRAP } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { LICENSES, REPO, appPath, apps, findApp, licenseOf, type StoreApp } from '@/lib/catalogue';
import { cn } from '@/lib/utils';

const step = (i: number) => ({ '--i': i }) as CSSProperties;

function Feature({ app, large, alt, order }: { app: StoreApp; large?: boolean; alt: string; order: number }) {
  return (
    <Link
      href={appPath(app)}
      style={step(order)}
      className={cn('motion-settle group overflow-hidden rounded-2xl border bg-card transition-shadow duration-200 hover:shadow-xl hover:shadow-primary/15', large && 'col-span-2')}
    >
      <div className={cn('overflow-hidden bg-muted', large ? 'aspect-16/9' : 'aspect-16/10')}>
        <AppShot app={app} eager small={!large} alt={alt} className="size-full object-cover object-top transition-transform duration-500 ease-enter group-hover:scale-[1.02]" />
      </div>
      <div className="flex items-center gap-3 p-3 sm:p-4">
        <AppIcon app={app} className="size-9 sm:size-10" />
        <p className="min-w-0 leading-snug">
          <span className="block font-semibold">{app.name}</span>
          <span className="block text-sm text-muted-foreground">{app.summary}</span>
        </p>
      </div>
    </Link>
  );
}

const FACTS = [
  { Icon: GlobeIcon, title: 'Official websites only', text: 'Open Store doesn’t host any app files. Each download button opens the app’s own website.' },
  { Icon: PackageIcon, title: 'Known package managers', text: 'Install commands use winget on Windows, Homebrew on macOS and Flathub on Linux.' },
  { Icon: TriangleAlertIcon, title: 'Not tested by us', text: 'We don’t test the apps ourselves. Read the maker’s notes before you install.' },
];

export default function Home() {
  return (
    <main id="main">
      <div className="border-b bg-accent text-accent-foreground">
        <div className={`${WRAP} grid grid-cols-1 items-center gap-10 py-10 sm:py-14 lg:grid-cols-[5fr_6fr] lg:gap-14 lg:py-16`}>
          <div className="motion-settle grid min-w-0 grid-cols-1 justify-items-start gap-6">
            <h1 className="text-[clamp(2.5rem,11vw,3.5rem)] leading-[1.05] font-extrabold wrap-anywhere lg:text-6xl xl:text-7xl">Free apps with open code</h1>
            <p className="max-w-md text-lg text-pretty">Find an app for Windows, macOS or Linux, then download it from the people who make it.</p>
            <HeroSearch />
            <Button asChild size="lg"><a href="#apps">Browse {apps.length} apps</a></Button>
          </div>
          <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4">
            <Feature app={findApp('gimp')} order={1} large alt="A drawing of three marmots in a mountain meadow, open in GIMP" />
            <Feature app={findApp('freecad')} order={2} alt="A green excavator arm modelled in FreeCAD" />
            <Feature app={findApp('blender')} order={3} alt="A character being animated in Blender" />
          </div>
        </div>
      </div>

      <Catalogue />
      <Alternatives />
      <Compare />

      <section id="install" aria-labelledby="install-title" className="border-y bg-accent py-16 text-accent-foreground lg:py-24">
        <div className={`${WRAP} grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14`}>
          <div className="grid min-w-0 justify-items-start gap-5">
            <h2 id="install-title" className="text-3xl leading-tight font-bold sm:text-4xl">Install your list in one go</h2>
            <p className="max-w-lg text-lg text-pretty">Add apps as you browse. Then paste one command to install them all.</p>
            <OpenListButton />
            <noscript><p>Your list needs JavaScript. You can still open any app above and copy its command.</p></noscript>
          </div>
          <div className="needs-js motion-scroll min-w-0 rounded-2xl border bg-card p-5 text-card-foreground sm:p-6"><ListCommand /></div>
        </div>
      </section>

      <Section id="licences" title="What the licences let you do" intro="You can use every app here for free, at home or at work. The licences differ when you change an app and pass it on.">
        <div className="mt-10 grid gap-x-14 gap-y-10 md:grid-cols-2">
          {LICENSES.map((l) => (
            <div key={l.id} className="motion-scroll grid content-start justify-items-start gap-3 border-t pt-6">
              <h3 className="text-xl font-bold">{l.name}</h3>
              <p className="max-w-prose text-pretty text-muted-foreground">{l.text} {l.note}</p>
              <LicenseButton id={l.id} name={l.name} count={apps.filter((a) => licenseOf(a) === l).length} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="downloads" title="Your download comes from the maker" className="border-t bg-card">
        <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
          {FACTS.map(({ Icon, title, text }) => (
            <li key={title} className="motion-scroll">
              <Icon aria-hidden="true" className="size-7 text-primary" />
              <h3 className="mt-4 text-lg font-bold">{title}</h3>
              <p className="mt-1 text-pretty text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section id="add" aria-labelledby="add-title" className="bg-primary py-16 text-primary-foreground lg:py-20 dark:bg-accent dark:text-accent-foreground">
        <div className={`${WRAP} flex flex-wrap items-center justify-between gap-8`}>
          <div className="min-w-0 max-w-2xl flex-1 basis-80">
            <h2 id="add-title" className="text-3xl leading-tight font-bold sm:text-4xl">Add an app we missed</h2>
            <p className="mt-3 text-lg text-pretty">
              It needs an open-source licence and an official download page. Add it to <code className="font-mono text-base wrap-anywhere">data/apps.json</code> with
              an icon and a screenshot, then open a pull request.
            </p>
          </div>
          <Button asChild size="lg" className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 focus-visible:ring-primary-foreground dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary/90 dark:focus-visible:ring-ring"><a href={REPO}>Open the project on GitHub</a></Button>
        </div>
      </section>
    </main>
  );
}
