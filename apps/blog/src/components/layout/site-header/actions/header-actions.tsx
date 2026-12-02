import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

import { SearchButton } from './search-button';
import { ThemeToggle } from './theme-toggle';

type HeaderActionsProps = {
  onOpenSearch: () => void;
  children: ReactNode;
  className?: string;
};

export function HeaderActions({ onOpenSearch, children, className }: HeaderActionsProps) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <SearchButton onClick={onOpenSearch} />
      <ThemeToggle />
      {/* <LanguageButton /> */}
      {children}
    </div>
  );
}
