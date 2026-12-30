'use client';

import { findApp } from '@/lib/catalogue';
import { INSTALLERS, SYSTEMS } from '@/lib/install';
import { Choices } from './Choices';
import { CommandBox } from './CommandBox';
import { useStore } from './StoreProvider';

const OPTIONS = SYSTEMS.map(([value, s]) => ({ value, label: s.name }));

export function ListCommand() {
  const { list, system, setSystem } = useStore();
  const items = list.map(findApp);
  const installer = INSTALLERS[system];
  const ids = items.map(installer.id).filter((id) => id !== null);
  const missing = items.filter((a) => !installer.id(a)).map((a) => a.name);
  return (
    <div className="needs-js grid min-w-0 grid-cols-1 gap-4">
      <Choices label="Your computer" options={OPTIONS} value={system} onChange={setSystem} />
      <p className="text-sm text-muted-foreground">{installer.how}</p>
      <CommandBox
        command={ids.length ? installer.command(ids) : ''}
        empty={items.length ? 'No command for these apps' : 'Add an app to see its command'}
        label="Install command"
      />
      {missing.length > 0 && (
        <p data-missing className="text-sm">Not in this command: {missing.join(' and ')}. Download from the official website instead.</p>
      )}
    </div>
  );
}
