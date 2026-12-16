import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Users } from 'lucide-react';
import { STUDENT_STRENGTH_OPTIONS } from '../../lib/validation';
import { cn } from '../../lib/utils';

interface StudentStrengthDropdownProps {
  value: string;
  onChange: (next: string) => void;
  error?: string;
}

export function StudentStrengthDropdown({
  value,
  onChange,
  error,
}: StudentStrengthDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        id="studentStrength"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-invalid={Boolean(error)}
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          'flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-lg border bg-white px-3.5 py-2 text-left text-[13.5px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#09265A]/15',
          isOpen
            ? 'border-[#09265A] ring-2 ring-[#09265A]/15'
            : 'border-[#DDE1EC] hover:border-[#B8C1D9]',
          error && 'border-red-500'
        )}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          <Users className="h-4 w-4 shrink-0 stroke-[1.6] text-[#66718A]" aria-hidden="true" />
          <span
            className={cn(
              'truncate',
              value ? 'font-normal text-[#10234B]' : 'font-normal text-[#66718A]/80'
            )}
          >
            {value || 'Select approximate student strength'}
          </span>
        </span>

        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 stroke-[1.7] text-[#66718A] transition-transform duration-200',
            isOpen && 'rotate-180 text-[#10234B]'
          )}
          aria-hidden="true"
        />
      </button>

      <div
        role="listbox"
        aria-label="Approximate Student Strength"
        className={cn(
          'absolute left-0 right-0 z-30 mt-1.5 origin-top rounded-xl border border-[#DDE1EC] bg-white p-1.5 shadow-[0_14px_36px_rgba(16,35,75,0.12)] transition-all duration-200 ease-out',
          isOpen
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none -translate-y-1.5 scale-[0.98] opacity-0'
        )}
      >
        <ul className="max-h-60 space-y-0.5 overflow-y-auto">
          {STUDENT_STRENGTH_OPTIONS.map((range) => {
            const selected = value === range;
            return (
              <li key={range} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(range);
                    setIsOpen(false);
                  }}
                  className={cn(
                    'flex min-h-[38px] w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[13.5px] transition-colors duration-150',
                    selected
                      ? 'bg-[#FFF6CC] font-medium text-[#10234B]'
                      : 'font-normal text-[#10234B] hover:bg-[#F5F6FC]'
                  )}
                >
                  <span>{range}</span>
                  {selected && (
                    <Check className="h-4 w-4 stroke-[2] text-[#10234B]" aria-hidden="true" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
