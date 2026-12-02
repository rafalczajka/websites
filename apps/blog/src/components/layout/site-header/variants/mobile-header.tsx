import type { PostCategory } from '@/domain/posts/models';
import { cn } from '@/lib/utils';

import { HeaderActions } from '../actions/header-actions';
import { Brand } from '../brand';
import { MobileNavigationSheet } from '../navigation/mobile-navigation-sheet';

type MobileHeaderProps = {
  categories: PostCategory[];
  onOpenSearch: () => void;
  className?: string;
};

export function MobileHeader({ categories, onOpenSearch, className }: MobileHeaderProps) {
  return (
    <div className={cn('flex items-center justify-between gap-4', className)}>
      <Brand />
      <HeaderActions onOpenSearch={onOpenSearch} className={className}>
        <MobileNavigationSheet categories={categories} />
      </HeaderActions>
    </div>
  );
}
