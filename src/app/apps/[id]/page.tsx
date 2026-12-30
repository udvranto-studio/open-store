import { ExternalLinkIcon } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { AppCard } from '@/components/AppCard';
import { AppIcon, AppShot } from '@/components/AppImage';
import { InstallTabs } from '@/components/InstallTabs';
import { PickButton } from '@/components/PickButton';
import { WRAP } from '@/components/Section';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { TASKS, apps, findApp, formatDate, hostOf, licenseOf, switches } from '@/lib/catalogue';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => apps.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const app = findApp((await params).id);
  return { title: `${app.name}: free download`, description: `${app.name} is a free open-source app. ${app.summary}.` };
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-0.5 border-t py-3 first:border-t-0 first:pt-0 last:pb-0">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-medium wrap-anywhere">{children}</dd>
    </div>
  );
}

const H2 = 'text-2xl font-bold sm:text-3xl';

export default async function AppPage({ params }: Props) {
  const app = findApp((await params).id);
  const license = licenseOf(app);
  const task = TASKS[app.task];
  const taskInSentence = /^\d/.test(task) ? task : task[0].toLowerCase() + task.slice(1);
  const swaps = switches.filter((s) => s.to === app.id);
  return (
    <main id="main">
      <div className="border-b bg-accent text-accent-foreground">
        <div className={`${WRAP} pt-6 pb-10 lg:pb-12`}>
          <Breadcrumb>
            <BreadcrumbList className="text-current">
              <BreadcrumbItem><BreadcrumbLink asChild><Link href="/#apps" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-current">Apps</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage className="text-current">{app.name}</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-6">
            <div className="flex min-w-0 flex-1 basis-96 flex-wrap items-center gap-5 max-sm:basis-full">
              <AppIcon app={app} className="size-20 sm:size-24" />
              <div className="min-w-0">
                <h1 className="text-[clamp(1.9rem,9.5vw,3rem)] leading-tight font-extrabold wrap-anywhere lg:text-5xl">{app.name}</h1>
                <p className="mt-1 text-lg">{app.summary}</p>
              </div>
            </div>
            <div className="grid min-w-0 grid-cols-1 gap-2">
              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" className="wrap-anywhere"><a href={app.download}>Download at {hostOf(app.download)}<ExternalLinkIcon aria-hidden="true" /></a></Button>
                <PickButton app={app} size="lg" />
              </div>
              <p className="text-sm">Free for Windows, macOS and Linux</p>
            </div>
          </div>
        </div>
      </div>

      <div className={`${WRAP} grid grid-cols-1 gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14 lg:py-16`}>
        <div className="grid min-w-0 content-start gap-14">
          <div className="grid gap-5">
            <AppShot app={app} eager className="motion-settle mx-auto max-h-[80dvh] w-auto rounded-2xl border" />
            {app.shots[1] && <AppShot app={app} view={1} alt={`Another view of ${app.name}`} className="mx-auto max-h-[80dvh] w-auto rounded-2xl border" />}
          </div>

          <section aria-labelledby="install" className="min-w-0">
            <h2 id="install" className={`${H2} mb-5`}>Install with a command</h2>
            <InstallTabs app={app} />
          </section>

          {swaps.length > 0 && (
            <section aria-labelledby="swap">
              <h2 id="swap" className={H2}>Coming from {swaps.map((s) => s.from).join(' or ')}?</h2>
              {swaps.map((s) => <p key={s.from} className="mt-3 max-w-prose text-pretty text-muted-foreground">{s.keep} {s.change}</p>)}
            </section>
          )}

          <section aria-labelledby="licence">
            <h2 id="licence" className={H2}>What the licence lets you do</h2>
            <p className="mt-3 max-w-prose text-pretty text-muted-foreground">
              {license.text}
              {app.licenseLabel.startsWith('LGPL') && ' Other programs can link to it under their own licence.'}
            </p>
          </section>
        </div>

        <aside aria-labelledby="details" className="self-start rounded-2xl border bg-card p-6 lg:sticky lg:top-24">
          <h2 id="details" className="mb-4 text-lg font-bold">Details</h2>
          <dl>
            <Fact label="Good for">{app.goodFor}</Fact>
            <Fact label="Made by">{app.maker}</Fact>
            <Fact label="Latest version">{app.version}</Fact>
            <Fact label="Released">{formatDate(app.released)}</Fact>
            <Fact label="Licence">{app.licenseLabel}</Fact>
            <Fact label="Source code"><a href={app.source} className="text-primary underline underline-offset-4">{hostOf(app.source)}</a></Fact>
          </dl>
        </aside>
      </div>

      <section aria-labelledby="more" className="border-t bg-card py-14">
        <div className={WRAP}>
          <h2 id="more" className={H2}>More for {taskInSentence}</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4">
            {apps.filter((a) => a.task === app.task && a !== app).slice(0, 4).map((other, i) => <AppCard app={other} index={i} key={other.id} />)}
          </ul>
        </div>
      </section>
    </main>
  );
}
