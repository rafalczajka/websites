'use client';

import { createContext, type ReactNode, useContext, useState } from 'react';
import { createPortal } from 'react-dom';

import { cn } from '@/lib/utils';

import { BackToTopButton } from './back-to-top-button';

const FloatingActionsSlot = createContext<HTMLDivElement | null>(null);

export function FloatingActionsProvider({ children }: { children: ReactNode }) {
  const [slot, setSlot] = useState<HTMLDivElement | null>(null);

  return (
    <FloatingActionsSlot.Provider value={slot}>
      {children}
      <div
        className={cn(
          'pointer-events-none fixed z-30 flex flex-col items-end',
          'right-[calc(1.5rem+env(safe-area-inset-right,0px))] bottom-[calc(1.5rem+env(safe-area-inset-bottom,0px))]'
        )}
      >
        <div
          ref={setSlot}
          className="peer pointer-events-auto flex flex-col items-end gap-2 empty:hidden"
        />
        <BackToTopButton />
      </div>
    </FloatingActionsSlot.Provider>
  );
}

export function FloatingAction({ children }: { children: ReactNode }) {
  const slot = useContext(FloatingActionsSlot);
  return slot ? createPortal(children, slot) : null;
}
