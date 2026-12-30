'use client';

import { SearchIcon, SearchXIcon, XIcon } from 'lucide-react';
import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { LICENSES, NO_FILTER, TASK_LIST, apps, filterApps, type Task } from '@/lib/catalogue';
import { AppCard } from './AppCard';
import { Choices } from './Choices';
import { Section } from './Section';
import { useStore } from './StoreProvider';
import { TaskIcon } from './TaskIcon';

const TASK_OPTIONS = [
  { value: 'all' as Task | 'all', label: <>All apps</> },
  ...TASK_LIST.map(([task, name]) => ({ value: task as Task | 'all', label: <><TaskIcon task={task} className="size-4" />{name}</> })),
];

export function Catalogue() {
  const { filter, setFilter } = useStore();
  const search = useRef<HTMLInputElement>(null);
  const found = filterApps(filter);
  const filtered = filter.query.trim() !== '' || filter.task !== 'all' || filter.license !== '';

  function clear() {
    setFilter(NO_FILTER);
    search.current?.focus();
  }

  return (
    <Section id="apps" title="Browse the apps" intro={`All ${apps.length} are free and run on Windows, macOS and Linux.`}>
      <form role="search" className="needs-js mt-8 grid gap-4" onSubmit={(e) => e.preventDefault()}>
        <div className="flex flex-wrap items-end gap-4">
          <div className="grid min-w-0 flex-1 basis-64 gap-2">
            <label htmlFor="q" className="text-sm font-medium">Filter apps</label>
            <div className="relative">
              <SearchIcon aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="q"
                ref={search}
                type="search"
                autoComplete="off"
                placeholder="Try “photo” or “Photoshop”"
                value={filter.query}
                onChange={(e) => setFilter({ ...filter, query: e.target.value })}
                className="h-12 bg-card pl-11 text-base md:text-base dark:bg-card"
              />
            </div>
          </div>
          <div className="grid basis-52 gap-2 max-sm:flex-1">
            <label htmlFor="licence" className="text-sm font-medium">Licence</label>
            <Select value={filter.license || 'any'} onValueChange={(v) => setFilter({ ...filter, license: v === 'any' ? '' : v })}>
              <SelectTrigger id="licence" className="h-12! w-full bg-card text-base dark:bg-card">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any licence</SelectItem>
                {LICENSES.map((l) => <SelectItem value={l.id} key={l.id}>{l.name}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>
        <Choices label="Task" options={TASK_OPTIONS} value={filter.task} onChange={(task) => setFilter({ ...filter, task })} />
      </form>

      <div className="mt-6 flex min-h-11 flex-wrap items-center gap-x-3">
        <p role="status" data-found className="font-medium">
          {found.length === 0 ? 'No apps match' : `${found.length} ${found.length === 1 ? 'app' : 'apps'}`}
        </p>
        {filtered && found.length > 0 && (
          <Button type="button" variant="ghost" size="sm" onClick={clear}><XIcon aria-hidden="true" />Clear filters</Button>
        )}
      </div>

      {found.length > 0 ? (
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {found.map((app, i) => <AppCard app={app} index={i} key={app.id} />)}
        </ul>
      ) : (
        <div className="motion-swap mt-3 grid justify-items-center gap-4 rounded-2xl border border-dashed border-input px-6 py-16 text-center">
          <SearchXIcon aria-hidden="true" className="size-10 text-muted-foreground" />
          <p className="max-w-md">Try a shorter word, or the name of an app you use now, such as Photoshop.</p>
          <Button type="button" onClick={clear}>Clear filters</Button>
        </div>
      )}
    </Section>
  );
}
