import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';

import { createPageMetadata } from '@/app/metadata';
import type { SlugPageProps } from '@/app/route-types';
import { PageAside, PageContent } from '@/components/layout';
import { PostCardList, Tags } from '@/domain/posts/components';
import { getTagPageData, getTagSlugs } from '@/domain/posts/queries';
// import { SearchFilterHint } from '@/domain/search/components';

export const dynamicParams = false;

const getCachedTagPageData = cache(getTagPageData);

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const pageData = await getCachedTagPageData(slug);

  if (!pageData) notFound();

  const { title } = pageData;

  return createPageMetadata({
    title,
    description: `Articles tagged with ${slug}.`,
    canonical: `/tags/${slug}`
  });
}

export function generateStaticParams() {
  return getTagSlugs();
}

export default async function TagPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const pageData = await getCachedTagPageData(slug);

  if (!pageData) notFound();

  const { title, otherTags, posts } = pageData;

  return (
    <PageContent
      className="space-y-10 sm:space-y-16"
      aside={
        <PageAside title={title}>
          <Tags tags={otherTags} />
          {/* <SearchFilterHint kind="tag" slug={slug} /> */}
        </PageAside>
      }
    >
      {posts.length > 0 && <PostCardList posts={posts} />}
    </PageContent>
  );
}
