import type { Metadata } from 'next';
import Link from 'next/link';

import { createPageMetadata } from '@/app/metadata';
import { PageContent } from '@/components/layout';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = createPageMetadata({
  title: 'Page not found',
  description: 'The page you are looking for could not be found.'
});

export default function NotFound() {
  return (
    <PageContent
      className="min-h-[60vh]"
      contentClassName="flex min-h-[60vh] flex-col items-center justify-center text-center"
    >
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="text-lg font-medium tracking-widest uppercase">404</p>
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold sm:text-5xl">Page not found</h1>
            <p className="max-w-xs mx-auto leading-loose">
              This page may have moved, or the link you followed is no longer up to date.
            </p>
          </div>
        </div>
        <Button size="lg" variant="solid" asChild>
          <Link href="/">Back to homepage</Link>
        </Button>
      </div>
    </PageContent>
  );
}
