'use client';

import Link from 'next/link';
import { useId, useState } from 'react';
import { TASK_LIST, appPath, apps, findApp, formatDate } from '@/lib/catalogue';
import { AppShot } from './AppImage';

function Side({ label, start }: { label: string; start: string }) {
  const [id, setId] = useState(start);
  const field = useId();
  const app = findApp(id);
  return (
    <div className="side">
      <label htmlFor={field}>{label}</label>
      <select id={field} value={id} onChange={(e) => setId(e.target.value)}>
        {TASK_LIST.map(([task, name]) => (
          <optgroup label={name} key={task}>
            {apps.filter((a) => a.task === task).map((a) => <option value={a.id} key={a.id}>{a.name}</option>)}
          </optgroup>
        ))}
      </select>
      <div className="frame"><AppShot app={app} /></div>
      <dl>
        <div><dt>Good for</dt><dd>{app.goodFor}</dd></div>
        <div><dt>Made by</dt><dd>{app.maker}</dd></div>
        <div><dt>Licence</dt><dd>{app.licenseLabel}</dd></div>
        <div><dt>Latest release</dt><dd>{formatDate(app.released)}</dd></div>
      </dl>
      <Link className="link" href={appPath(app)}>See {app.name}</Link>
    </div>
  );
}

export function Compare() {
  return (
    <section className="compare" id="compare" aria-labelledby="cmp-h">
      <h2 id="cmp-h">Compare two apps</h2>
      <div className="sides">
        <Side label="First app" start="gimp" />
        <Side label="Second app" start="krita" />
      </div>
    </section>
  );
}
