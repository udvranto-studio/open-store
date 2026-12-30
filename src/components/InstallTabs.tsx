'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SYSTEMS, type System } from '@/lib/install';
import type { StoreApp } from '@/lib/catalogue';
import { CommandBox } from './CommandBox';
import { useStore } from './StoreProvider';

export function InstallTabs({ app }: { app: StoreApp }) {
  const { system, setSystem } = useStore();
  return (
    <Tabs value={system} onValueChange={(v) => setSystem(v as System)} className="gap-4">
      <TabsList className="needs-js h-auto! max-w-full flex-wrap p-1">
        {SYSTEMS.map(([key, s]) => <TabsTrigger value={key} key={key} className="min-h-10 px-4 text-base text-muted-foreground pointer-coarse:min-h-11">{s.name}</TabsTrigger>)}
      </TabsList>
      {SYSTEMS.map(([key, s]) => {
        const id = s.id(app);
        return (
          <TabsContent value={key} key={key} forceMount className="nojs-show motion-swap grid min-w-0 gap-3 text-base data-[state=inactive]:hidden">
            {id ? (
              <>
                <p className="text-muted-foreground">{s.how}</p>
                <CommandBox command={s.command([id])} label={`${s.title} command`} />
              </>
            ) : (
              <p>Homebrew is retiring this package. Use the official website instead.</p>
            )}
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
