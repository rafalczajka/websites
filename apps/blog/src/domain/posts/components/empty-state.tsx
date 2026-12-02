import { cn } from '@/lib/utils';

type EmptyStateProps = {
  message?: string;
  className?: string;
};

export function EmptyState({ message = 'No posts found', className }: EmptyStateProps) {
  return <p className={cn('text-sm text-center', className)}>{message}</p>;
}
