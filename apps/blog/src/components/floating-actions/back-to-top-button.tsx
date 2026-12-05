'use client';

import { ArrowUp } from 'lucide-react';

import { pageIds } from '@/lib/page-ids';
import { cn } from '@/lib/utils';

import { FloatingActionButton } from './floating-action-button';
import { useBackToTopVisibility } from './use-back-to-top-visibility';

export function BackToTopButton() {
  const isVisible = useBackToTopVisibility();

  return (
    <div
      className={cn(
        'grid peer-empty:mt-0 motion-safe:transition-[grid-template-rows,margin] motion-safe:duration-300',
        isVisible ? 'mt-2 grid-rows-[1fr]' : 'grid-rows-[0fr]'
      )}
    >
      <div className="min-h-0">
        <FloatingActionButton
          className={cn(
            'motion-safe:duration-300 motion-reduce:transition-none',
            isVisible ? 'pointer-events-auto opacity-100' : 'translate-y-2 opacity-0'
          )}
          aria-label="Back to top"
          tabIndex={isVisible ? 0 : -1}
          aria-hidden={!isVisible}
          asChild
        >
          <a href={`#${pageIds.top}`}>
            <ArrowUp className="size-5" aria-hidden="true" />
          </a>
        </FloatingActionButton>
      </div>
    </div>
  );
}
