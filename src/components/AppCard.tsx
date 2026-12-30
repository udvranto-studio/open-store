import Link from 'next/link';
import type { CSSProperties } from 'react';
import { Badge } from '@/components/ui/badge';
import { TASKS, appPath, type StoreApp } from '@/lib/catalogue';
import { AppIcon, AppShot } from './AppImage';
import { PickButton } from './PickButton';

// The name's link stretches over the whole card. The Add button sits above it.
export function AppCard({ app, index = 0 }: { app: StoreApp; index?: number }) {
  return (
    <li
      data-card={app.id}
      // Later cards share the last delay, so a long list never keeps anyone waiting.
      style={{ '--i': Math.min(index, 11) } as CSSProperties}
      className="motion-card group relative flex flex-col overflow-hidden rounded-2xl border bg-card transition-[border-color,box-shadow] duration-200 focus-within:border-primary hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10"
    >
      <div className="hidden aspect-16/10 overflow-hidden border-b bg-muted sm:block">
        <AppShot
          app={app}
          small
          alt=""
          className="size-full object-cover object-top transition-transform duration-500 ease-enter group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-wrap items-center gap-3 p-4">
        <AppIcon app={app} />
        <div className="min-w-24 flex-1">
          <h3 className="font-semibold wrap-anywhere">
            <Link href={appPath(app)} prefetch={false} className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-3 focus-visible:after:-outline-offset-3">
              {app.name}
            </Link>
          </h3>
          <p className="text-sm text-pretty text-muted-foreground">{app.summary}</p>
        </div>
        <PickButton app={app} className="relative z-10 sm:hidden" />
      </div>
      <div className="hidden items-center justify-between gap-2 px-4 pb-4 sm:flex">
        <Badge variant="secondary"><span className="sr-only">{TASKS[app.task]}, licence </span>{app.licenseLabel}</Badge>
        <PickButton app={app} className="relative z-10" />
      </div>
    </li>
  );
}
