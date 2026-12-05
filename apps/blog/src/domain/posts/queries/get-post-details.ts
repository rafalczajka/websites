import 'server-only';

import { getPostBySlug } from '@websites/sanity-blog/api';
import {
  buildHeadingIndex,
  estimateReadTime,
  type PortableTextValue
} from '@websites/sanity-blog/content';
import { urlForImage } from '@websites/sanity-blog/image';

import { pageIds } from '@/lib/page-ids';

import type { PostDetails } from '../models';

export async function getPostDetails(slug: string): Promise<PostDetails | null> {
  if (!slug) return null;

  const post = await getPostBySlug(slug);

  if (!post) return null;

  const { coverImage, body, ...rest } = post;

  const bodyBlocks = (body ?? []) as PortableTextValue;
  const { headings, headingIds, hasIntroduction } = buildHeadingIndex(
    bodyBlocks,
    Object.values(pageIds)
  );
  const readTime = estimateReadTime(bodyBlocks);

  const coverUrl = coverImage
    ? urlForImage(coverImage).width(2048).height(1152).fit('max').url()
    : undefined;

  return {
    ...rest,
    coverUrl,
    coverAlt: coverImage?.alt,
    readTime,
    bodyBlocks,
    headingIds,
    headings,
    hasIntroduction
  };
}
