'use client';

import { MouseEvent } from 'react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import type { TocItem } from '../models';

type TocProps = {
  items: readonly TocItem[];
  onNavigate?: (id: string) => void;
};

type TocItemButtonPros = {
  id: string;
  label: string;
  level: number;
  onNavigate?: (id: string) => void;
};

function TocItemButton({ id, label, level, onNavigate }: TocItemButtonPros) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const { metaKey, ctrlKey, shiftKey, altKey } = event;
    if (!onNavigate || metaKey || ctrlKey || shiftKey || altKey) return;

    event.preventDefault();
    onNavigate(id);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      asChild
      className={cn(
        'h-auto min-h-8 w-full py-1 pl-2 justify-start whitespace-normal',
        'text-sm text-muted-foreground hover:text-foreground',
        level === 3 && 'pl-6'
      )}
    >
      <a href={`#${encodeURIComponent(id)}`} onClick={(event) => handleLinkClick(event, id)}>
        {label}
      </a>
    </Button>
  );
}

export function Toc({ items, onNavigate }: TocProps) {
  if (!items.length) return null;

  return (
    <nav aria-label="Table of contents">
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id}>
            <TocItemButton {...item} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
