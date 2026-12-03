'use client';

import { X } from 'lucide-react';
import { type ReactElement, useRef, useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from '@/components/ui/sheet';

import type { TocItem } from '../models';
import { Toc } from './toc';

type TocSheetProps = {
  items: readonly TocItem[];
  trigger: ReactElement;
};

export function TocSheet({ items, trigger }: TocSheetProps) {
  const [open, setOpen] = useState(false);
  const selectedHeading = useRef<string | null>(null);

  if (!items.length) return null;

  const handleCloseAutoFocus = (event: Event) => {
    const id = selectedHeading.current;
    selectedHeading.current = null;

    if (!id) return;

    const heading = document.getElementById(id);

    if (!heading) return;

    event.preventDefault();
    const hash = `#${encodeURIComponent(id)}`;

    if (window.location.hash !== hash) {
      window.history.pushState(null, '', hash);
    }

    heading.focus({ preventScroll: true });
    heading.scrollIntoView();
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent side="right" className="w-full gap-0" onCloseAutoFocus={handleCloseAutoFocus}>
        <SheetHeader className="flex-row items-center justify-between gap-3 pl-6 pr-4 pt-5 pb-3">
          <SheetTitle className="text-lg">Table of contents</SheetTitle>
          <SheetDescription className="sr-only">Jump to a section of this post.</SheetDescription>
          <SheetClose asChild>
            <Button
              className="cursor-pointer"
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Close table of contents"
            >
              <X className="size-5" aria-hidden="true" />
            </Button>
          </SheetClose>
        </SheetHeader>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-1 pb-6">
          <Toc
            items={items}
            onNavigate={(id) => {
              selectedHeading.current = id;
              setOpen(false);
            }}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
