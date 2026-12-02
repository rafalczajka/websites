'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

import { useActiveToc } from '../hooks';
import type { TocItem } from '../models';

type TocProps = {
  items: readonly TocItem[];
  activeOffset?: number;
};

export const Toc = ({ items, activeOffset }: TocProps) => {
  const { ids, activeId } = useActiveToc(items, { offset: activeOffset });

  if (!ids.length) return null;

  return (
    <div className="space-y-3">
      <h2 className="text-xl">Table of Contents</h2>
      <Separator className="opacity-60" />
      <nav aria-label="Table of contents">
        <ul className="space-y-1">
          {items.map(({ id, label, level }) => (
            <li key={id}>
              <Button
                asChild
                variant="ghost"
                className={cn(
                  'w-full h-auto justify-start rounded-none border-l-2 border-transparent text-sm text-muted-foreground whitespace-normal',
                  level === 3 && 'pl-6',
                  activeId === id && 'border-l-primary text-foreground'
                )}
              >
                <a href={`#${id}`} aria-current={activeId === id ? 'location' : undefined}>
                  {label}
                </a>
              </Button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};
