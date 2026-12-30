import { BoxIcon, BookOpenIcon, ClapperboardIcon, GlobeIcon, PaletteIcon, type LucideIcon } from 'lucide-react';
import type { Task } from '@/lib/catalogue';

const ICONS: Record<Task, LucideIcon> = {
  pictures: PaletteIcon,
  video: ClapperboardIcon,
  writing: BookOpenIcon,
  internet: GlobeIcon,
  build: BoxIcon,
};

export function TaskIcon({ task, className }: { task: Task; className?: string }) {
  const Icon = ICONS[task];
  return <Icon aria-hidden="true" className={className} />;
}
