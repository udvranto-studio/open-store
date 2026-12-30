'use client';

import { ArrowRightLeftIcon, CheckIcon } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { appPath, findApp, switches } from '@/lib/catalogue';
import { AppIcon, AppShot } from './AppImage';
import { Choices } from './Choices';
import { PickButton } from './PickButton';
import { Section } from './Section';

const OPTIONS = switches.map((s) => ({ value: s.from, label: s.from }));

export function Alternatives() {
  const [from, setFrom] = useState(switches[0].from);
  const choice = switches.find((s) => s.from === from) ?? switches[0];
  const app = findApp(choice.to);
  return (
    <Section id="alternatives" title="Replace an app you use now" intro="Pick the app you have. See what works the same and what doesn’t." className="border-y bg-card">
      <Choices label="App you use now" options={OPTIONS} value={from} onChange={setFrom} className="needs-js mt-8" />
      <div aria-live="polite" className="motion-scroll mt-6 grid grid-cols-1 overflow-hidden rounded-2xl border bg-background lg:grid-cols-[7fr_5fr]">
        <div className="aspect-16/10 min-w-0 overflow-hidden bg-muted max-lg:border-b lg:border-r">
          <AppShot key={app.id} app={app} view={1} className="motion-swap size-full object-cover object-top" />
        </div>
        <div key={app.id} className="motion-swap flex min-w-0 flex-col justify-center gap-6 p-6 [--i:1] lg:p-10">
          <div className="flex items-center gap-4">
            <AppIcon app={app} className="size-14" />
            <h3 className="text-2xl font-bold wrap-anywhere">Try {app.name}</h3>
          </div>
          <dl className="grid gap-5">
            <div className="relative pl-8">
              <dt className="font-semibold"><CheckIcon aria-hidden="true" className="absolute top-0.5 left-0 size-5 text-primary" />What works the same</dt>
              <dd className="text-muted-foreground">{choice.keep}</dd>
            </div>
            <div className="relative pl-8">
              <dt className="font-semibold"><ArrowRightLeftIcon aria-hidden="true" className="absolute top-0.5 left-0 size-5 text-primary" />What’s different</dt>
              <dd className="text-muted-foreground">{choice.change}</dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-3">
            <Button asChild><Link href={appPath(app)}>See {app.name}</Link></Button>
            <PickButton app={app} size="default" />
          </div>
        </div>
      </div>
    </Section>
  );
}
