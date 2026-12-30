import type { Metadata } from 'next';
import Link from 'next/link';
import { AppIcon, AppShot } from '@/components/AppImage';
import { Command } from '@/components/Command';
import { Menu } from '@/components/Menu';
import { PickButton } from '@/components/PickButton';
import { TASKS, appPath, apps, findApp, formatDate, hostOf, licenseOf, switches } from '@/lib/catalogue';
import { SYSTEMS } from '@/lib/install';

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => apps.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const app = findApp((await params).id);
  return { title: `${app.name}: free download`, description: `${app.name} is a free open-source app. ${app.summary}.` };
}

export default async function AppPage({ params }: Props) {
  const app = findApp((await params).id);
  const license = licenseOf(app);
  const task = TASKS[app.task];
  const taskInSentence = /^\d/.test(task) ? task : task[0].toLowerCase() + task.slice(1);
  return (
    <>
      <header className="bar"><Menu /></header>
      <main id="main" className="app">
        <div className="app-top">
          <div className="app-name"><AppIcon app={app} /><h1>{app.name}</h1></div>
          <p className="lead">{app.summary}.</p>
          <div className="app-act">
            <a className="button" href={app.download}>Download at {hostOf(app.download)}</a>
            <PickButton app={app} />
            <p>Free download for Windows, macOS and Linux from the official website.</p>
          </div>
        </div>
        <div className="app-shot"><AppShot app={app} eager /></div>

        <section className="facts">
          <h2>About {app.name}</h2>
          <dl>
            <div><dt>Good for</dt><dd>{app.goodFor}</dd></div>
            {switches.filter((s) => s.to === app.id).map((s) => (
              <div key={s.from}><dt>Instead of {s.from}</dt><dd>{s.keep} {s.change}</dd></div>
            ))}
            <div><dt>Made by</dt><dd>{app.maker}</dd></div>
            <div><dt>Latest version</dt><dd>{app.version}, released {formatDate(app.released)}</dd></div>
            <div>
              <dt>Licence</dt>
              <dd>
                {app.licenseLabel}. {license.text}
                {app.licenseLabel.startsWith('LGPL') && ' Other programs can link to it under their own licence.'}
              </dd>
            </div>
            <div><dt>Source code</dt><dd><a href={app.source}>{hostOf(app.source)}</a></dd></div>
          </dl>
        </section>

        <section className="commands">
          <h2>Install with a command</h2>
          {SYSTEMS.map(([key, system]) => {
            const id = system.id(app);
            return (
              <div key={key}>
                <h3>{system.title}</h3>
                {id ? (
                  <Command command={system.command([id])} label={`${system.title} command`} copyLabel="Copy" buttonClass="text" />
                ) : (
                  <p>Homebrew is retiring this package. Use the official website instead.</p>
                )}
              </div>
            );
          })}
        </section>

        {app.shots[1] && <div className="app-second"><AppShot app={app} view={1} alt={`Another view of ${app.name}`} /></div>}

        <section className="near">
          <h2>More for {taskInSentence}</h2>
          <ul>
            {apps.filter((a) => a.task === app.task && a !== app).map((other) => (
              <li key={other.id}>
                <AppIcon app={other} />
                <Link href={appPath(other)}><strong>{other.name}</strong><span>{other.summary}</span></Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
