import type { PostBySlugQueryResult } from './types';

export type PortableTextValue = NonNullable<NonNullable<PostBySlugQueryResult>['body']>;
export type PortableTextBlock = Extract<PortableTextValue[number], { _type: 'block' }>;

export type ContentHeading = {
  id: string;
  label: string;
  level: 2 | 3;
};

export type HeadingIdMap = Record<string, string>;

export function getBlockText(value: PortableTextBlock) {
  return (
    value.children
      ?.map(({ text }) => text)
      .join(' ')
      .trim() ?? ''
  );
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function getHeadingId(value: PortableTextBlock, headingIds?: HeadingIdMap) {
  if (!value._key) return undefined;

  if (headingIds) {
    return Object.hasOwn(headingIds, value._key) ? headingIds[value._key] : undefined;
  }

  const text = getBlockText(value);
  return text ? slugify(text) || 'heading' : undefined;
}

function isNonEmptyParagraph(block: PortableTextValue[number]) {
  return (
    block._type === 'block' &&
    (block.style ?? 'normal') === 'normal' &&
    !block.listItem &&
    getBlockText(block).length > 0
  );
}

export function buildHeadingIndex(
  blocks: PortableTextValue = [],
  reservedIds: readonly string[] = []
) {
  const headings: ContentHeading[] = [];
  const headingIds: HeadingIdMap = {};
  const usedIds = new Set(reservedIds);
  let firstHeadingIndex: number | undefined;

  blocks.forEach((block, index) => {
    if (block._type !== 'block' || (block.style !== 'h2' && block.style !== 'h3')) return;

    const text = getBlockText(block);

    if (!text) return;

    firstHeadingIndex ??= index;

    const base = slugify(text) || 'heading';
    let id = base;

    for (let suffix = 2; usedIds.has(id); suffix++) {
      id = `${base}-${suffix}`;
    }

    usedIds.add(id);

    headingIds[block._key] = id;
    headings.push({ id, label: text, level: block.style === 'h2' ? 2 : 3 });
  });

  const hasIntroduction = firstHeadingIndex
    ? blocks.slice(0, firstHeadingIndex).some(isNonEmptyParagraph)
    : false;

  return { headings, headingIds, hasIntroduction };
}

export function estimateReadTime(blocks: PortableTextValue = []) {
  const wordsPerMinute = 200;
  const imageSeconds = 12;
  const mathSeconds = 20;
  const codeBaseSeconds = 20;
  const codeWordsPerMinute = 100;

  const countWords = (text: string) => text.split(/\s+/).filter(Boolean).length;

  const text = blocks
    .filter((block) => block._type === 'block')
    .map((block) => getBlockText(block))
    .join(' ');

  const wordCount = countWords(text);

  const imageCount = blocks.filter((block) => block._type === 'image').length;
  const mathBlocks = blocks.filter((block) => block._type === 'mathBlock');
  const codeBlocks = blocks.filter((block) => block._type === 'codeBlock');

  const mathText = mathBlocks
    .map((block) => ('latex' in block ? String(block.latex ?? '') : ''))
    .join(' ');

  const codeText = codeBlocks
    .map((block) => ('code' in block ? String(block.code ?? '') : ''))
    .join(' ');

  const baseSeconds = (wordCount / wordsPerMinute) * 60;
  const imageExtraSeconds = imageCount * imageSeconds;
  const mathExtraSeconds = mathBlocks.length * mathSeconds;
  const codeExtraSeconds = codeBlocks.length * codeBaseSeconds;
  const codeReadSeconds = (countWords(codeText) / codeWordsPerMinute) * 60;
  const mathReadSeconds = Math.min(countWords(mathText) * 0.5, 30);

  const totalSeconds =
    baseSeconds +
    imageExtraSeconds +
    mathExtraSeconds +
    codeExtraSeconds +
    codeReadSeconds +
    mathReadSeconds;

  return Math.max(1, Math.ceil(totalSeconds / 60));
}
