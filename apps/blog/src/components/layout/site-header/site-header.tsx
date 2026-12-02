'use client';

import type { PostCategory } from '@/domain/posts/models';
import { SearchDialog } from '@/domain/search/components';
import { useSearchDialog, useSearchIndex } from '@/domain/search/hooks';
import { cn } from '@/lib/utils';

import { HeaderActions } from './actions/header-actions';
import { Brand } from './brand';
import { DesktopHomeLink } from './navigation/home-link';
import { MobileNavigationSheet } from './navigation/mobile-navigation-sheet';
import { DesktopNav } from './navigation/nav';

type SiteHeaderProps = {
  categories: PostCategory[];
  className?: string;
};

export function SiteHeader({ categories, className }: SiteHeaderProps) {
  const { documents, indexJson, isLoading, error, load } = useSearchIndex();
  const { open, setOpen, openDialog, query, setQuery } = useSearchDialog({ onOpen: load });

  return (
    <div className={cn('flex w-full items-center justify-between gap-4', className)}>
      <div className="flex items-center gap-3">
        <Brand />
        <DesktopNav categories={categories} className="hidden sm:flex" />
      </div>
      <HeaderActions onOpenSearch={openDialog}>
        <DesktopHomeLink className="hidden sm:inline-flex" />
        <MobileNavigationSheet categories={categories} className="sm:hidden" />
      </HeaderActions>
      <SearchDialog
        open={open}
        onOpenChange={setOpen}
        query={query}
        onQueryChange={setQuery}
        documents={documents}
        indexJson={indexJson}
        isLoading={isLoading}
        error={error}
      />
    </div>
  );
}
