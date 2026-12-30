'use client';

import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TASKS, TASK_LIST, appPath, apps, findApp, formatDate, type StoreApp } from '@/lib/catalogue';
import { AppShot } from './AppImage';
import { Section } from './Section';

const ROWS: [string, (app: StoreApp) => ReactNode][] = [
  ['Good for', (a) => a.goodFor],
  ['Task', (a) => TASKS[a.task]],
  ['Made by', (a) => a.maker],
  ['Licence', (a) => a.licenseLabel],
  ['Version', (a) => a.version],
  ['Last release', (a) => formatDate(a.released)],
];

function AppSelect({ label, value, onChange }: { label: string; value: string; onChange: (id: string) => void }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className="needs-js h-12! w-full bg-card text-base dark:bg-card"><SelectValue /></SelectTrigger>
      <SelectContent>
        {TASK_LIST.map(([task, name]) => (
          <SelectGroup key={task}>
            <SelectLabel>{name}</SelectLabel>
            {apps.filter((a) => a.task === task).map((a) => <SelectItem value={a.id} key={a.id}>{a.name}</SelectItem>)}
          </SelectGroup>
        ))}
      </SelectContent>
    </Select>
  );
}

export function Compare() {
  const [ids, setIds] = useState(['gimp', 'krita']);
  const pair = ids.map(findApp);
  const cell = 'p-3 align-top wrap-anywhere sm:p-4';
  return (
    <Section id="compare" title="Compare two apps">
      <table className="mt-8 w-full table-fixed border-separate border-spacing-0 text-left">
        <caption className="sr-only">{pair[0].name} compared with {pair[1].name}</caption>
        <thead>
          <tr>
            <td className="hidden w-44 md:table-cell" />
            {pair.map((app, i) => (
              <th scope="col" className="px-1.5 pb-4 font-normal sm:px-4" key={i}>
                <span className="sr-only">{app.name}</span>
                <AppSelect label={i ? 'Second app' : 'First app'} value={ids[i]} onChange={(id) => setIds(ids.map((old, n) => (n === i ? id : old)))} />
                <div className="mt-4 aspect-16/10 overflow-hidden rounded-xl border bg-muted">
                  <AppShot key={app.id} app={app} className="motion-swap size-full object-cover object-top" />
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ROWS.map(([label, value]) => (
            <tr key={label}>
              <th scope="row" className="hidden border-t p-4 pl-0 align-top font-semibold md:table-cell">{label}</th>
              {pair.map((app, i) => (
                <td className={`${cell} border-t`} key={i}>
                  <span aria-hidden="true" className="block text-sm font-semibold md:hidden">{label}</span>
                  <span key={app.id} className="motion-swap block">{value(app)}</span>
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <td className="hidden border-t md:table-cell" />
            {pair.map((app, i) => (
              <td className={`${cell} border-t`} key={i}>
                <Link className="inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4" href={appPath(app)}>See {app.name}</Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </Section>
  );
}
