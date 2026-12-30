import type { StoreApp } from '@/lib/catalogue';
import { cn } from '@/lib/utils';

export function AppIcon({ app, eager, className }: { app: StoreApp; eager?: boolean; className?: string }) {
  return (
    <img
      src={`/assets/icons/${app.id}.webp`}
      width={48}
      height={48}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={cn('size-12 shrink-0 object-contain', className)}
    />
  );
}

type ShotProps = { app: StoreApp; view?: 0 | 1; small?: boolean; eager?: boolean; alt?: string; className?: string };

export function AppShot({ app, view = 0, small, eager, alt, className }: ShotProps) {
  const shot = app.shots[view] ?? app.shots[0];
  const file = small ? shot.file.replace('.webp', '-s.webp') : shot.file;
  return (
    <img
      src={`/assets/shots/${file}`}
      width={shot.width}
      height={shot.height}
      alt={alt ?? `${app.name} on screen`}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager && !small ? 'high' : undefined}
      decoding="async"
      className={cn('h-auto max-w-full', className)}
    />
  );
}
