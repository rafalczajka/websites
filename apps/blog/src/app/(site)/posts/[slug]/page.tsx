import { List } from 'lucide-react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';

import { createPageMetadata } from '@/app/metadata';
import type { SlugPageProps } from '@/app/route-types';
import { FloatingAction, FloatingActionButton } from '@/components/floating-actions';
import { PageContent } from '@/components/layout';
import { PortableTextRenderer } from '@/domain/content/portable-text';
import { PostCoverImage, PostHeader, Tags } from '@/domain/posts/components';
import type { PostDetails } from '@/domain/posts/models';
import { getPostDetails, getPostSlugs } from '@/domain/posts/queries';
import { TocSheet } from '@/domain/toc/components';
import type { TocItem } from '@/domain/toc/models';
import { formatDateLong } from '@/lib/dates';
import { pageIds } from '@/lib/page-ids';

export const dynamicParams = false;

const getCachedPostDetails = cache(getPostDetails);

function getPostDateLabels({
  publishedAt,
  updatedAt
}: Pick<PostDetails, 'publishedAt' | 'updatedAt'>) {
  const publishedLabel = formatDateLong(publishedAt);
  const updatedLabel = formatDateLong(updatedAt);

  return {
    publishedLabel,
    updatedLabel: updatedLabel && updatedLabel !== publishedLabel ? updatedLabel : null
  };
}

export async function generateMetadata({ params }: SlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getCachedPostDetails(slug);

  if (!post) notFound();

  const { title, excerpt } = post;

  return createPageMetadata({
    title: title ?? 'Untitled',
    description: excerpt,
    canonical: `/posts/${slug}`
  });
}

export async function generateStaticParams() {
  return getPostSlugs();
}

function TocFloatingAction({ items }: { items: readonly TocItem[] }) {
  if (!items.length) return null;

  return (
    <FloatingAction>
      <TocSheet
        items={items}
        trigger={
          <FloatingActionButton
            type="button"
            className="cursor-pointer"
            aria-label="Table of contents"
          >
            <List className="size-5" aria-hidden="true" />
          </FloatingActionButton>
        }
      />
    </FloatingAction>
  );
}

export default async function PostPage({ params }: SlugPageProps) {
  const { slug } = await params;
  const post = await getCachedPostDetails(slug);

  if (!post) notFound();

  const {
    title,
    excerpt,
    category,
    readTime,
    tags,
    coverUrl,
    coverAlt,
    coverImageLqip,
    bodyBlocks,
    headingIds,
    headings,
    hasIntroduction
  } = post;

  const { publishedLabel, updatedLabel } = getPostDateLabels(post);
  const introductionId = hasIntroduction ? pageIds.postIntroduction : undefined;

  const tocItems: readonly TocItem[] = introductionId
    ? [{ id: introductionId, label: 'Introduction', level: 2 }, ...headings]
    : headings;

  return (
    <PageContent contentClassName="md:col-start-2 md:col-span-10 lg:col-start-3 lg:col-span-8">
      <TocFloatingAction items={tocItems} />
      <article className="space-y-10 sm:space-y-14">
        <header className="space-y-6">
          <PostHeader
            title={title}
            excerpt={excerpt}
            category={category}
            date={publishedLabel}
            updated={updatedLabel}
            readTime={readTime}
          />
          <PostCoverImage
            coverUrl={coverUrl}
            coverAlt={coverAlt}
            coverImageLqip={coverImageLqip}
            className="sm:w-[calc(100%+3rem)] sm:-mx-6"
          />
          <Tags tags={tags} />
        </header>
        <div
          id={introductionId}
          tabIndex={introductionId ? -1 : undefined}
          className="scroll-mt-24 space-y-6"
        >
          <PortableTextRenderer value={bodyBlocks} headingIds={headingIds} />
        </div>
      </article>
    </PageContent>
  );
}
