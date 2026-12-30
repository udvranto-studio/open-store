'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { flushSync } from 'react-dom';
import { appPath, findApp } from '@/lib/catalogue';
import { INSTALLERS, SYSTEMS } from '@/lib/install';
import { AppIcon } from './AppImage';
import { Chips } from './Chips';
import { Command } from './Command';
import { useStore } from './StoreProvider';

const OPTIONS = SYSTEMS.map(([id, s]) => [id, s.name] as const);

export function YourList() {
  const { list, isSample, toggle, system, setSystem, say } = useStore();
  const basket = useRef<HTMLDivElement>(null);
  const items = list.map(findApp);
  const installer = INSTALLERS[system];
  const ids = items.map(installer.id).filter((id) => id !== null);
  const missing = items.filter((a) => !installer.id(a)).map((a) => a.name);

  function remove(id: string, name: string, at: number) {
    flushSync(() => toggle(id));
    // Keep keyboard users in place: go to the next Remove button, or the link in the empty message.
    const left = basket.current?.querySelectorAll<HTMLElement>('[data-remove]');
    const next = left?.length ? left[Math.min(at, left.length - 1)] : basket.current?.querySelector<HTMLElement>('a');
    next?.focus();
    say(`${name} removed`);
  }

  return (
    <section className="list" id="list" aria-labelledby="list-h">
      <div className="list-head">
        <h2 id="list-h">Install your list in one go</h2>
        <p>Add apps as you browse. Then paste one command to install them all.</p>
        <noscript><p>Your list needs JavaScript. You can still open any app above and copy its command.</p></noscript>
      </div>
      <div className="basket needs-js" ref={basket}>
        {isSample && <p>We started your list with three common apps. Change it as you like.</p>}
        {items.length > 0 ? (
          <ul>
            {items.map((app, i) => (
              <li key={app.id}>
                <AppIcon app={app} />
                <Link href={appPath(app)}>{app.name}</Link>
                <button type="button" className="text" data-remove onClick={() => remove(app.id, app.name, i)}>
                  Remove<span className="sr"> {app.name}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p data-empty>Your list is empty. <Link href="/#apps">Browse the apps</Link></p>
        )}
      </div>
      <div className="terminal needs-js">
        <Chips name="os" legend="Your computer" options={OPTIONS} value={system} onChange={setSystem} />
        <p>{installer.how}</p>
        <Command
          command={ids.length ? installer.command(ids) : ''}
          empty={items.length ? 'No command for these apps' : 'Add an app to see its command'}
          label="Install command"
          copyLabel="Copy command"
          buttonClass="button"
        />
        {missing.length > 0 && (
          <p data-missing>Not in this command: {missing.join(' and ')}. Download from the official website instead.</p>
        )}
      </div>
    </section>
  );
}
