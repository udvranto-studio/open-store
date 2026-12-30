import Link from 'next/link';
import { AppShot } from '@/components/AppImage';
import { Browse } from '@/components/Browse';
import { Compare } from '@/components/Compare';
import { LicenseButton } from '@/components/LicenseButton';
import { Menu } from '@/components/Menu';
import { Replace } from '@/components/Replace';
import { YourList } from '@/components/YourList';
import { LICENSES, REPO, appPath, apps, findApp, licenseOf } from '@/lib/catalogue';

const krita = findApp('krita');
const record = JSON.stringify(
  { id: krita.id, name: krita.name, task: krita.task, summary: krita.summary, licenseLabel: krita.licenseLabel, download: krita.download },
  null,
  2,
);

export default function Home() {
  const gimp = findApp('gimp');
  const blender = findApp('blender');
  return (
    <>
      <header className="ts-pinboard">
        <Menu />
        <h1 className="title">Free apps with open code</h1>
        <div className="context">
          <p>Find an app for Windows, macOS or Linux, then download it from the people who make it.</p>
          <a className="button" href="#apps">Browse the apps</a>
        </div>
        <div className="work">
          <Link href={appPath(gimp)}>
            <AppShot app={gimp} eager alt="GIMP with a drawing of three marmots in a mountain meadow open on the canvas" />
          </Link>
        </div>
        <div className="other">
          {['krita', 'freecad', 'darktable', 'godot'].map(findApp).map((app) => (
            <Link href={appPath(app)} key={app.id}><AppShot app={app} small eager alt={app.name} /></Link>
          ))}
        </div>
      </header>

      <main id="main">
        <Browse />
        <Replace />

        <section className="wide" aria-labelledby="wide-h">
          <AppShot app={blender} alt="A Blender animation scene with a character, its controls and a timeline" />
          <div>
            <h2 id="wide-h">Blender does the whole 3D job</h2>
            <p>Model a character, animate it, light it and render the film without changing apps.</p>
            <Link className="link" href={appPath(blender)}>See Blender</Link>
          </div>
        </section>

        <Compare />
        <YourList />

        <section className="licences" aria-labelledby="lic-h">
          <h2 id="lic-h">What the licences let you do</h2>
          <p>You can use every app here for free, at home or at work. The licences differ when you change an app and pass it on.</p>
          <dl>
            {LICENSES.map((l) => (
              <div key={l.id}>
                <dt>{l.name}</dt>
                <dd>
                  <p>{l.text} {l.note}</p>
                  <LicenseButton id={l.id} name={l.name} count={apps.filter((a) => licenseOf(a) === l).length} />
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="source" aria-labelledby="src-h">
          <h2 id="src-h">Your download comes from the maker</h2>
          <div>
            <p>Open Store doesn’t host any app files. Each download button opens the app’s own website.</p>
            <p>
              Install commands use winget on Windows, Homebrew on macOS and Flathub on Linux. We don’t test the apps
              ourselves, so read the maker’s notes before you install.
            </p>
          </div>
        </section>

        <section className="add" id="add" aria-labelledby="add-h">
          <div>
            <h2 id="add-h">Add an app we missed</h2>
            <p>Each app is one entry in <code>data/apps.json</code>. Add yours with a screenshot and an icon, then open a pull request.</p>
            <p>It needs an open-source licence and an official download page.</p>
            <a className="button" href={REPO}>Open the project on GitHub</a>
          </div>
          <figure>
            <pre tabIndex={0} aria-label="Part of the entry for Krita"><code>{record}</code></pre>
            <figcaption>Part of the entry for Krita</figcaption>
          </figure>
        </section>
      </main>
    </>
  );
}
