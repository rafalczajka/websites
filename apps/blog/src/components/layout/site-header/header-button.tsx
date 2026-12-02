import { Button, type ButtonProps } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function HeaderTextButton({ className, ...props }: ButtonProps) {
  return <Button variant="ghost" size="sm" className={cn('h-10', className)} {...props} />;
}

export function HeaderIconButton({ className, ...props }: ButtonProps) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn('size-10 cursor-pointer', className)}
      {...props}
    />
  );
}

export function HeaderOutlineButton({ className, ...props }: ButtonProps) {
  return <Button variant="outline" className={cn('h-10', className)} {...props} />;
}
