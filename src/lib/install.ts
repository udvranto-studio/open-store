import type { StoreApp } from './catalogue';

export type System = 'windows' | 'mac' | 'linux';

type Installer = {
  name: string;
  title: string;
  how: string;
  id: (app: StoreApp) => string | null;
  command: (ids: string[]) => string;
};

const oneCommand = (start: string) => (ids: string[]) =>
  ids.length === 1 ? `${start} ${ids[0]}` : [start, ...ids].join(' \\\n  ');

export const INSTALLERS: Record<System, Installer> = {
  windows: {
    name: 'Windows',
    title: 'Windows',
    how: 'Paste this into Terminal. It uses winget, which comes with Windows 11.',
    id: (a) => a.winget,
    command: (ids) => ids.map((id) => `winget install --id ${id} -e`).join('\n'),
  },
  mac: {
    name: 'macOS',
    title: 'macOS with Homebrew',
    how: 'Paste this into Terminal. You need Homebrew installed first.',
    id: (a) => a.brew,
    command: oneCommand('brew install --cask'),
  },
  linux: {
    name: 'Linux',
    title: 'Linux with Flatpak',
    how: 'Paste this into a terminal. You need Flatpak with Flathub set up first.',
    id: (a) => a.flathub,
    command: oneCommand('flatpak install flathub'),
  },
};
export const SYSTEMS = Object.entries(INSTALLERS) as [System, Installer][];

export function detectSystem(agent: string): System {
  if (/Mac/.test(agent)) return 'mac';
  if (/Linux|X11/.test(agent) && !/Android/.test(agent)) return 'linux';
  return 'windows';
}
