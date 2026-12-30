'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { NO_FILTER, TASKS, apps, type Filter } from '@/lib/catalogue';
import { INSTALLERS, detectSystem, type System } from '@/lib/install';

const LIST_KEY = 'open-store-list';
const SYSTEM_KEY = 'open-store-os';
const FILTER_KEY = 'open-store-view';
const SAMPLE = ['firefox', 'libreoffice', 'vlc'];

type Store = {
  list: string[];
  isSample: boolean;
  /** How many times the list has changed on this page. Lets the count react to a change. */
  changes: number;
  toggle: (id: string) => void;
  listOpen: boolean;
  setListOpen: (open: boolean) => void;
  system: System;
  setSystem: (system: System) => void;
  filter: Filter;
  setFilter: (filter: Filter) => void;
};

const StoreContext = createContext<Store | null>(null);

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore needs StoreProvider');
  return store;
}

// Storage can be blocked. The site still works, but forgets choices on reload.
function read(area: 'localStorage' | 'sessionStorage', key: string): unknown {
  try {
    return JSON.parse(window[area].getItem(key) ?? 'null');
  } catch {
    return null;
  }
}
function write(area: 'localStorage' | 'sessionStorage', key: string, value: unknown) {
  try {
    window[area].setItem(key, JSON.stringify(value));
  } catch {
    // Nothing to do.
  }
}

function readList() {
  const saved = read('localStorage', LIST_KEY);
  return Array.isArray(saved) ? saved.filter((id): id is string => apps.some((a) => a.id === id)) : null;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[] | null>(null);
  const [changes, setChanges] = useState(0);
  const [listOpen, setListOpen] = useState(false);
  const [system, setSystemState] = useState<System>('windows');
  const [filter, setFilterState] = useState<Filter>(NO_FILTER);

  // The HTML is built ahead of time, so saved choices load after the first render.
  useEffect(() => {
    setSaved(readList());
    const os = read('localStorage', SYSTEM_KEY);
    setSystemState(typeof os === 'string' && os in INSTALLERS ? (os as System) : detectSystem(navigator.userAgent));
    const view = read('sessionStorage', FILTER_KEY) as Partial<Filter> | null;
    if (view) {
      setFilterState({
        query: typeof view.query === 'string' ? view.query : '',
        task: view.task && view.task in TASKS ? view.task : 'all',
        license: typeof view.license === 'string' ? view.license : '',
      });
    }
    const sync = (e: StorageEvent) => {
      if (e.key === LIST_KEY || e.key === null) setSaved(readList());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  const setSystem = useCallback((next: System) => {
    setSystemState(next);
    write('localStorage', SYSTEM_KEY, next);
  }, []);
  const setFilter = useCallback((next: Filter) => {
    setFilterState(next);
    write('sessionStorage', FILTER_KEY, next);
  }, []);

  const store = useMemo<Store>(() => {
    const list = saved ?? SAMPLE;
    return {
      list,
      isSample: saved === null,
      changes,
      toggle(id) {
        const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
        setSaved(next);
        setChanges((n) => n + 1);
        write('localStorage', LIST_KEY, next);
      },
      listOpen,
      setListOpen,
      system,
      setSystem,
      filter,
      setFilter,
    };
  }, [saved, changes, listOpen, system, setSystem, filter, setFilter]);

  return <StoreContext value={store}>{children}</StoreContext>;
}
