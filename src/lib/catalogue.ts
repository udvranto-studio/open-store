import data from '@data/apps.json';
import switchData from '@data/switch.json';

export const REPO = 'https://github.com/udvranto-studio/open-store';
export const STUDIO = { name: 'Udvranto', host: 'www.udvranto.com', url: 'https://www.udvranto.com/' };

export const TASKS = {
  pictures: 'Pictures and drawing',
  video: 'Video and sound',
  writing: 'Writing and study',
  internet: 'Internet and privacy',
  build: '3D, maps and code',
} as const;
export type Task = keyof typeof TASKS;
export const TASK_LIST = Object.entries(TASKS) as [Task, string][];

export type Shot = { file: string; width: number; height: number };
export type StoreApp = {
  id: string;
  name: string;
  task: Task;
  summary: string;
  goodFor: string;
  maker: string;
  license: string;
  licenseLabel: string;
  version: string;
  released: string;
  download: string;
  source: string;
  winget: string | null;
  brew: string | null;
  flathub: string | null;
  shots: Shot[];
};
export type Switch = { from: string; to: string; keep: string; change: string };

export const apps = data.apps as StoreApp[];
export const checked = data.checked;
export const switches: Switch[] = switchData;

export const LICENSES = [
  { id: 'gpl', name: 'GPL', match: /^L?GPL/, text: 'Use it, change it, share it. If you share a changed version, you must share its code under the same licence.', note: 'FreeCAD uses the LGPL, a looser form that lets other programs link to it.' },
  { id: 'agpl', name: 'AGPL', match: /^AGPL/, text: 'The GPL with one addition. If you change the app and let people use it over a network, you must offer them your code too.' },
  { id: 'mpl', name: 'MPL', match: /^MPL/, text: 'If you share changes to the original files, those files stay open. You can combine them with closed code.' },
  { id: 'mit', name: 'MIT and Apache', match: /^(MIT|Apache)/, text: 'Do almost anything, including using the code in a closed product. Keep the copyright and licence notice.' },
];

export function findApp(id: string): StoreApp {
  const app = apps.find((a) => a.id === id);
  if (!app) throw new Error(`Unknown app: ${id}`);
  return app;
}

export function licenseOf(app: StoreApp) {
  const hit = LICENSES.find((l) => l.match.test(app.licenseLabel));
  if (!hit) throw new Error(`${app.id}: no licence group for ${app.licenseLabel}`);
  return hit;
}

export const appPath = (app: StoreApp) => `/apps/${app.id}`;
export const hostOf = (url: string) => new URL(url).hostname.replace(/^www\./, '');
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const searchText = new Map(
  apps.map((a) => [
    a.id,
    [a.name, a.summary, a.goodFor, TASKS[a.task], a.licenseLabel, ...switches.filter((s) => s.to === a.id).map((s) => s.from)]
      .join(' ')
      .toLowerCase(),
  ]),
);

export type Filter = { query: string; task: Task | 'all'; license: string };
export const NO_FILTER: Filter = { query: '', task: 'all', license: '' };

export function filterApps({ query, task, license }: Filter) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return apps.filter(
    (a) =>
      (task === 'all' || a.task === task) &&
      (!license || licenseOf(a).id === license) &&
      words.every((w) => searchText.get(a.id)!.includes(w)),
  );
}
