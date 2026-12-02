import type { PostCategory } from '@/domain/posts/models';
import { cn } from '@/lib/utils';

import { HeaderActions } from '../actions/header-actions';
import { Brand } from '../brand';
import { DesktopHomeLink } from '../navigation/home-link';
import { DesktopNav } from '../navigation/nav';

type DesktopHeaderProps = {
  categories: PostCategory[];
  onOpenSearch: () => void;
  className?: string;
};

export function DesktopHeader({ categories, onOpenSearch, className }: DesktopHeaderProps) {
  return (
    <div className={cn('flex w-full items-center justify-between gap-4', className)}>
      <div className="flex items-center gap-3">
        <Brand />
        <DesktopNav categories={categories} />
      </div>
      <HeaderActions onOpenSearch={onOpenSearch} className={className}>
        <DesktopHomeLink />
      </HeaderActions>
    </div>
  );
}
