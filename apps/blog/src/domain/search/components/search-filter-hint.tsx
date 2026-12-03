import { Info } from 'lucide-react';

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { InlineCode } from '@/components/ui/inline-code';

type Kind = 'tag' | 'category';

type SearchFilterHintProps = {
  kind: Kind;
  slug: string;
};

function FilterInline({ negated = false, filter }: { negated?: boolean; filter: string }) {
  return (
    <InlineCode size="sm">
      {negated && '-'}
      {filter}
    </InlineCode>
  );
}

export function SearchFilterHint({ kind, slug }: SearchFilterHintProps) {
  const isTag = kind === 'tag';
  const filter = `${isTag ? 'tag' : 'cat'}:${slug}`;
  const otherKind: Kind = isTag ? 'category' : 'tag';

  return (
    <Alert role="note">
      <Info aria-hidden="true" />
      <AlertTitle>Search tip</AlertTitle>
      <AlertDescription className="leading-relaxed">
        In search, use <FilterInline filter={filter} /> to filter by this {kind}, or{' '}
        <FilterInline negated filter={filter} /> to exclude it. You can filter by {otherKind} the
        same way with <FilterInline filter={`${otherKind}:`} />.
      </AlertDescription>
    </Alert>
  );
}
