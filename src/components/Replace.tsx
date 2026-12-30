'use client';

import Link from 'next/link';
import { useState } from 'react';
import { appPath, findApp, switches } from '@/lib/catalogue';
import { AppIcon, AppShot } from './AppImage';
import { Chips } from './Chips';

const OPTIONS = switches.map((s) => [s.from, s.from] as const);

export function Replace() {
  const [from, setFrom] = useState(switches[0].from);
  const choice = switches.find((s) => s.from === from) ?? switches[0];
  const app = findApp(choice.to);
  return (
    <section className="switch" id="switch" aria-labelledby="switch-h">
      <div className="switch-pick">
        <h2 id="switch-h">Replace an app you use now</h2>
        <Chips name="from" legend="I use" options={OPTIONS} value={from} onChange={setFrom} />
      </div>
      <div className="switch-out" aria-live="polite">
        <div className="frame"><AppShot app={app} view={1} /></div>
        <div className="switch-text">
          <h3><AppIcon app={app} /><span>Try {app.name}</span></h3>
          <p>{choice.keep}</p>
          <p>{choice.change}</p>
          <Link className="button" href={appPath(app)}>See {app.name}</Link>
        </div>
      </div>
    </section>
  );
}
