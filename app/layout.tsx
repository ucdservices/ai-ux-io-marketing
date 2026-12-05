import type { Metadata } from 'next';
import { ElementsProvider } from '@/components/elements-provider';
import { SiteFooter } from '@/components/site-footer';
import { ThemeInitScript } from '@/components/theme-init-script';
import { site } from '@/content/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://ai-ux.io'),
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang={site.locale} suppressHydrationWarning>
      <head>
        <meta
          name="theme-color"
          content="#F2F0EB"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#1E2022"
          media="(prefers-color-scheme: dark)"
        />
        <ThemeInitScript />
        <link
          rel="preload"
          href="/fonts/satoshi/Satoshi-Variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body
        nve-theme="root light"
        className="site-shell nfv"
        suppressHydrationWarning
      >
        <ElementsProvider>
          <a href="#main" className="skip-link">
            Skip to main content
          </a>
          {children}
          <SiteFooter />
        </ElementsProvider>
      </body>
    </html>
  );
}
