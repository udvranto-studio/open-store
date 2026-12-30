import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { StoreProvider } from '@/components/StoreProvider';
import { REPO, apps, checked, formatDate } from '@/lib/catalogue';
import './font.css';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Open Store: free open-source apps', template: '%s | Open Store' },
  description: `Find and download ${apps.length} free open-source apps for Windows, macOS and Linux.`,
};
export const viewport: Viewport = { themeColor: '#8cc8f2' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <noscript><style>{'.needs-js{display:none!important}.menu{flex-wrap:wrap}.menu-links{display:contents!important}'}</style></noscript>
        <a className="skip" href="#main">Skip to content</a>
        <StoreProvider>{children}</StoreProvider>
        <footer className="foot">
          <p>Open Store is an open-source project. <a href={REPO}>See the code</a></p>
          <p>
            App names, icons and screenshots belong to their makers. Screenshots come from each app’s Flathub listing.
            Versions checked {formatDate(checked)}.
          </p>
        </footer>
      </body>
    </html>
  );
}
