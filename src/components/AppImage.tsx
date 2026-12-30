import type { StoreApp } from '@/lib/catalogue';

export function AppIcon({ app }: { app: StoreApp }) {
  return <img className="icon" src={`/assets/icons/${app.id}.webp`} width={48} height={48} alt="" />;
}

type ShotProps = { app: StoreApp; view?: 0 | 1; small?: boolean; eager?: boolean; alt?: string };

export function AppShot({ app, view = 0, small, eager, alt }: ShotProps) {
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
    />
  );
}
