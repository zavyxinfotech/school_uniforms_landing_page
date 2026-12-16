import { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Home,
  Layers,
  Shirt,
  Tag,
  Trophy,
  X,
  type LucideIcon,
} from 'lucide-react';
import { APPAREL_REQUIREMENT_OPTIONS } from '../../lib/validation';
import { cn } from '../../lib/utils';

interface ApparelRequirementsDropdownProps {
  value: string[];
  onChange: (next: string[]) => void;
  error?: string;
}

const OPTION_ICONS: Record<string, LucideIcon> = {
  'Customised School Uniforms': Shirt,
  'Sports Uniforms': Trophy,
  'House Uniforms': Home,
  'School Event T-Shirts': Shirt,
  'Custom Designs & Branding': Tag,
  Other: Layers,
};

export function ApparelRequirementsDropdown({
  value,
  onChange,
  error,
}: ApparelRequirementsDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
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

  const toggleOption = (option: string) => {
    const next = value.includes(option)
      ? value.filter((item) => item !== option)
      : [...value, option];
    onChange(next);
  };

  const removeOption = (option: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(value.filter((item) => item !== option));
  };

  const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
      } else {
        setActiveIndex((prev) => (prev + 1) % APPAREL_REQUIREMENT_OPTIONS.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (isOpen) {
        setActiveIndex(
          (prev) =>
            (prev - 1 + APPAREL_REQUIREMENT_OPTIONS.length) %
            APPAREL_REQUIREMENT_OPTIONS.length
        );
      }
    } else if (e.key === 'Enter' || e.key === ' ') {
      if (isOpen && e.key === ' ') {
        e.preventDefault();
        toggleOption(APPAREL_REQUIREMENT_OPTIONS[activeIndex]);
      }
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        id="apparelRequirements"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-invalid={Boolean(error)}
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          'flex min-h-[44px] w-full items-center justify-between gap-2.5 rounded-lg border bg-white px-3.5 py-2 text-left text-[13.5px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#09265A]/15',
          isOpen
            ? 'border-[#09265A] ring-2 ring-[#09265A]/15'
            : 'border-[#DDE1EC] hover:border-[#B8C1D9]',
          error && 'border-red-500'
        )}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <Shirt className="h-4 w-4 shrink-0 stroke-[1.6] text-[#66718A]" aria-hidden="true" />
          {value.length === 0 ? (
            <span className="truncate font-normal text-[#66718A]/80">
              Select apparel requirements
            </span>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5">
              {value.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 rounded-md bg-[#FFF6CC] px-2 py-0.5 text-[12px] font-medium text-[#10234B]"
                >
                  <span className="max-w-[160px] truncate">{item}</span>
                  <span
                    role="button"
                    tabIndex={0}
                    aria-label={`Remove ${item}`}
                    onClick={(e) => removeOption(item, e)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        e.stopPropagation();
                        onChange(value.filter((v) => v !== item));
                      }
                    }}
                    className="rounded-sm p-0.5 text-[#10234B]/70 transition-colors hover:bg-[#FFD522]/60 hover:text-[#10234B]"
                  >
                    <X className="h-3 w-3" aria-hidden="true" />
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>

        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 stroke-[1.7] text-[#66718A] transition-transform duration-200',
            isOpen && 'rotate-180 text-[#10234B]'
          )}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Options Panel */}
      <div
        role="listbox"
        aria-multiselectable="true"
        aria-label="Apparel Requirements"
        className={cn(
          'absolute left-0 right-0 z-30 mt-1.5 origin-top rounded-xl border border-[#DDE1EC] bg-white p-1.5 shadow-[0_14px_36px_rgba(16,35,75,0.12)] transition-all duration-200 ease-out',
          isOpen
            ? 'pointer-events-auto translate-y-0 scale-100 opacity-100'
            : 'pointer-events-none -translate-y-1.5 scale-[0.98] opacity-0'
        )}
      >
        <ul className="max-h-64 space-y-0.5 overflow-y-auto">
          {APPAREL_REQUIREMENT_OPTIONS.map((option, idx) => {
            const selected = value.includes(option);
            const OptionIcon = OPTION_ICONS[option] ?? Layers;
            return (
              <li key={option} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => toggleOption(option)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={cn(
                    'flex min-h-[40px] w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[13.5px] transition-colors duration-150',
                    selected
                      ? 'bg-[#FFF6CC] font-medium text-[#10234B]'
                      : idx === activeIndex
                        ? 'bg-[#F5F6FC] font-normal text-[#10234B]'
                        : 'font-normal text-[#10234B] hover:bg-[#F5F6FC]'
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <OptionIcon
                      className="h-4 w-4 shrink-0 stroke-[1.6] text-[#10234B]/80"
                      aria-hidden="true"
                    />
                    <span>{option}</span>
                  </span>

                  <span
                    className={cn(
                      'flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border transition-colors duration-150',
                      selected
                        ? 'border-[#10234B] bg-[#10234B] text-white'
                        : 'border-[#C7CEE0] bg-white'
                    )}
                    aria-hidden="true"
                  >
                    {selected && <Check className="h-3 w-3 stroke-[2.4]" />}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
