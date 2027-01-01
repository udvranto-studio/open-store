import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from 'next-themes';
import { Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { Header } from '@/components/Header';
import { SearchProvider } from '@/components/SearchDialog';
import { WRAP } from '@/components/Section';
import { StoreProvider } from '@/components/StoreProvider';
import { Toaster } from '@/components/ui/sonner';
import { STUDIO, apps } from '@/lib/catalogue';
import './globals.css';

const font = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: { default: 'Open Store: free open-source apps', template: '%s | Open Store' },
  description: `Find and download ${apps.length} free open-source apps for Windows, macOS and Linux.`,
  authors: [{ name: STUDIO.name, url: STUDIO.url }],
  creator: STUDIO.name,
  publisher: STUDIO.name,
};
export const viewport: Viewport = { themeColor: '#2563eb' };

const NO_JS = '.needs-js{display:none!important}.nojs-show{display:block!important}';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={font.variable}>
      <body>
        <noscript><style>{NO_JS}</style></noscript>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <a href="#main" className="sr-only z-50 bg-primary px-4 py-3 font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a>
          <StoreProvider>
            <SearchProvider>
              <Header />
              {children}
              <footer className="border-t bg-card">
                <div className={`${WRAP} py-8 text-sm text-muted-foreground`}>
                  <p>Open Store is a product of <a className="font-medium text-foreground underline underline-offset-4" href={STUDIO.url}>{STUDIO.name}</a>.</p>
                </div>
              </footer>
              <Toaster />
            </SearchProvider>
          </StoreProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
