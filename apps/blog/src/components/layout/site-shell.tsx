import { Layout } from '@/components/layout/layout';
import type { PostCategory } from '@/domain/posts/models';
import { cn } from '@/lib/utils';

import { SiteHeader, SiteHeaderVisibility } from './site-header';

type SiteShellProps = {
  categories: PostCategory[];
  children: React.ReactNode;
};

function SkipToContentLink({ href }: { href: `#${string}` }) {
  return (
    <a
      href={href}
      className={cn(
        'sr-only font-medium',
        'focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50',
        'focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm'
      )}
    >
      Skip to content
    </a>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <p className="text-center text-sm text-muted-foreground">
      &copy; {currentYear} Rafał Czajka. All rights reserved.
    </p>
  );
}

export function SiteShell({ categories, children }: SiteShellProps) {
  const mainContentId = 'main-content';

  return (
    <>
      <SkipToContentLink href={`#${mainContentId}`} />
      <Layout className="max-w-5xl">
        <SiteHeaderVisibility>
          <Layout.Header className="header-backdrop">
            <SiteHeader className="px-4 sm:px-6 py-4" categories={categories} />
          </Layout.Header>
        </SiteHeaderVisibility>
        <Layout.Main id={mainContentId} className="px-4 sm:px-6">
          {children}
        </Layout.Main>
        <Layout.Footer className="px-4 sm:px-6 pb-6 pt-16 sm:pt-20">
          <Footer />
        </Layout.Footer>
      </Layout>
    </>
  );
}
