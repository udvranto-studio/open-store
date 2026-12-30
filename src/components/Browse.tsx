'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { LICENSES, NO_FILTER, TASK_LIST, appPath, apps, filterApps, type Task } from '@/lib/catalogue';
import { AppIcon, AppShot } from './AppImage';
import { Chips } from './Chips';
import { PickButton } from './PickButton';
import { useStore } from './StoreProvider';

const TASK_OPTIONS: [Task | 'all', string][] = [['all', 'All apps'], ...TASK_LIST];

export function Browse() {
  const { filter, setFilter, say } = useStore();
  const [shownId, setShownId] = useState(apps[0].id);
  const search = useRef<HTMLInputElement>(null);
  const typed = useRef(false);

  const found = filterApps(filter);
  const shown = found.find((a) => a.id === shownId) ?? found[0];
  const license = LICENSES.find((l) => l.id === filter.license);
  const filtered = filter.query.trim() !== '' || filter.task !== 'all' || filter.license !== '';
  const result = found.length
    ? `${found.length} ${found.length === 1 ? 'app' : 'apps'}${license ? ` with ${license.id === 'gpl' ? 'a' : 'an'} ${license.name.replace(' and ', ' or ')} licence` : ''}`
    : 'No apps match. Try a shorter word or clear the filters.';

  // Wait for a pause in typing before reading the result aloud.
  useEffect(() => {
    if (!typed.current) return;
    const timer = setTimeout(() => say(result), 500);
    return () => clearTimeout(timer);
  }, [filter.query, result, say]);

  return (
    <section className="apps" id="apps" aria-labelledby="apps-h">
      <div className="apps-head">
        <h2 id="apps-h">What do you want to do?</h2>
        <p>All {apps.length} apps are free and run on Windows, macOS and Linux.</p>
      </div>
      <form className="tools needs-js" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="search">
          <label htmlFor="q">Search apps</label>
          <input
            id="q"
            ref={search}
            type="search"
            autoComplete="off"
            placeholder="Try “photo” or “Photoshop”"
            value={filter.query}
            onChange={(e) => {
              typed.current = true;
              setFilter({ ...filter, query: e.target.value });
            }}
          />
        </div>
        <Chips name="task" legend="Task" hideLegend options={TASK_OPTIONS} value={filter.task} onChange={(task) => setFilter({ ...filter, task })} />
      </form>
      <div className="found">
        <p data-found>{result}</p>
        {filtered && (
          <button
            type="button"
            className="text"
            onClick={() => {
              setFilter(NO_FILTER);
              search.current?.focus();
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      <div className="browse">
        <div className="groups">
          {TASK_LIST.map(([task, name]) => {
            const group = found.filter((a) => a.task === task);
            return group.length > 0 && (
              <section key={task}>
                <h3>{name}</h3>
                <ul>
                  {group.map((app) => (
                    <li
                      className="row"
                      key={app.id}
                      onPointerEnter={(e) => e.pointerType === 'mouse' && setShownId(app.id)}
                      onFocus={() => setShownId(app.id)}
                    >
                      <AppIcon app={app} />
                      <Link href={appPath(app)} prefetch={false}>
                        <strong>{app.name}</strong>
                        <span>{app.summary}</span>
                      </Link>
                      <PickButton app={app} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
        {shown && (
          <aside className="preview" aria-hidden="true">
            <div className="frame"><AppShot app={shown} alt="" /></div>
            <p><strong>{shown.name}</strong> <span>{shown.goodFor}</span></p>
          </aside>
        )}
      </div>
    </section>
  );
}
