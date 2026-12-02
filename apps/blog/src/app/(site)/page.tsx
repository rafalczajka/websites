import type { Metadata } from 'next';

import { createPageMetadata } from '@/app/metadata';
import { PageContent } from '@/components/layout/page-content';
import { EmptyState, PostCardList } from '@/domain/posts/components';
import { getPosts } from '@/domain/posts/queries';

export const metadata: Metadata = createPageMetadata({ canonical: '/' });

export default async function Home() {
  const posts = await getPosts();
  return (
    <PageContent>{posts.length ? <PostCardList posts={posts} /> : <EmptyState />}</PageContent>
  );
}
