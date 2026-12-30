// Updates version, release date and licence in data/apps.json from Flathub.
import fs from 'node:fs';

const file = new URL('../data/apps.json', import.meta.url);
const data = JSON.parse(fs.readFileSync(file, 'utf8'));
let failed = 0;

await Promise.all(data.apps.map(async (app) => {
  try {
    const res = await fetch(`https://flathub.org/api/v2/appstream/${app.flathub}`, { signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const info = await res.json();
    const latest = info.releases?.[0];
    if (!latest?.version) throw new Error('no release listed');
    const version = latest.version.replace(/esr$/, ' ESR');
    if (info.project_license !== app.license) {
      console.warn(`${app.name}: licence changed from ${app.license} to ${info.project_license}. Check it by hand.`);
    }
    if (version !== app.version) {
      console.log(`${app.name}: ${app.version} -> ${version}`);
      app.version = version;
      app.released = new Date(latest.timestamp * 1000).toISOString().slice(0, 10);
    }
  } catch (err) {
    failed++;
    console.error(`${app.name}: not updated (${err.message})`);
  }
}));

if (!failed) data.checked = new Date().toISOString().slice(0, 10);
fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
process.exitCode = failed ? 1 : 0;
