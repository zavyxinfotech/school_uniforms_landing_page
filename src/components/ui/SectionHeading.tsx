import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  className,
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div className={cn(isCenter ? 'mx-auto max-w-3xl text-center' : 'text-left', className)}>
      {eyebrow && (
        <p
          className={cn(
            'mb-2 text-xs font-bold uppercase tracking-[0.14em] sm:text-sm',
            isDark ? 'text-accent' : 'text-primary-light'
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[34px] lg:leading-[1.2]',
          isDark ? 'text-white' : 'text-primary'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-2.5 text-sm leading-relaxed sm:text-base',
            isDark ? 'text-slate-300' : 'text-ink-muted'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
