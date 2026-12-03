'use client';

import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function FloatingActionButton({
  className,
  ...props
}: Omit<ButtonProps, 'size' | 'variant'>) {
  return (
    <Button
      {...props}
      size="icon"
      variant="outline"
      className={cn('size-10 rounded-full bg-background', className)}
    />
  );
}
