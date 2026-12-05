import 'katex/dist/katex.min.css';
import './globals.css';

import { Geist, Geist_Mono } from 'next/font/google';

import { rootMetadata } from '@/app/metadata';
import { FloatingActionsProvider } from '@/components/floating-actions';
import { SiteShell } from '@/components/layout';
import { getCategories } from '@/domain/posts/queries';
import { DEFAULT_THEME } from '@/domain/theme/config';
import { themeInitScript } from '@/domain/theme/init-script';
import { pageIds } from '@/lib/page-ids';
import { cn } from '@/lib/utils';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin']
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin']
});

export const metadata = rootMetadata;

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const categories = await getCategories().catch(() => []);

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
    >
      <head>
        <script id={pageIds.themeInit} dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        id={pageIds.top}
        className={cn(
          geistSans.variable,
          geistMono.variable,
          'min-h-dvh bg-background font-sans text-foreground antialiased'
        )}
      >
        <SiteShell categories={categories}>
          <FloatingActionsProvider>{children}</FloatingActionsProvider>
        </SiteShell>
      </body>
    </html>
  );
}
