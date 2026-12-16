import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-[93%] max-w-[1320px] px-1 sm:px-3', className)}>
      {children}
    </div>
  );
}
