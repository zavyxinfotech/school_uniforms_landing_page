import { useEffect, useRef, useState } from 'react';
import { Factory, Landmark, Layers, Tag, Truck, type LucideIcon } from 'lucide-react';

interface Capability {
  id: string;
  label: string;
  Icon: LucideIcon;
}

const CAPABILITIES: Capability[] = [
  { id: 'custom-manufacturing', label: 'Custom Manufacturing', Icon: Factory },
  { id: 'quality-fabrics', label: 'Quality Fabrics', Icon: Layers },
  { id: 'custom-branding', label: 'Custom Branding', Icon: Tag },
  { id: 'supply-coordination', label: 'Supply Coordination', Icon: Truck },
  {
    id: 'institutional-apparel-solutions',
    label: 'Institutional Apparel Solutions',
    Icon: Landmark,
  },
];

export function CapabilityStrip() {
  const stripRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });

  useEffect(() => {
    if (isVisible) return;
    const el = stripRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <div
      ref={stripRef}
      aria-label="Key manufacturing capabilities"
      className={`relative z-20 mx-auto w-full max-w-[1140px] transition-all duration-700 ease-out ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      {/* Mobile Compact Icon Tiles (< 640px) */}
      <div className="grid grid-cols-5 gap-2 sm:hidden">
        {CAPABILITIES.map(({ id, label, Icon }, index) => (
          <div
            key={id}
            role="img"
            aria-label={label}
            title={label}
            style={{ transitionDelay: `${index * 55}ms` }}
            className="group flex min-h-[48px] items-center justify-center rounded-xl border border-[#E6E9F5] bg-white/95 p-2.5 shadow-[0_6px_18px_rgba(16,35,79,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F5FF]"
          >
            <Icon
              className="h-5 w-5 stroke-[1.6] text-[#10234F] transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>

      {/* Tablet & Desktop Floating Service Strip (>= 640px) */}
      <div className="hidden rounded-2xl border border-[#E6E9F5] bg-white/95 px-3 py-3.5 shadow-[0_12px_36px_rgba(16,35,79,0.07)] backdrop-blur-sm sm:block lg:px-5 lg:py-4">
        <div className="grid grid-cols-2 gap-y-2 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[#E6E9F5]">
          {CAPABILITIES.map(({ id, label, Icon }, index) => (
            <div
              key={id}
              style={{ transitionDelay: `${index * 60}ms` }}
              className="group flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-200 hover:bg-[#F5F5FF]/80 lg:justify-center lg:rounded-none lg:px-4 lg:py-1 lg:hover:bg-transparent"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#10234F] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-[#A10C48]">
                <Icon className="h-[18px] w-[18px] stroke-[1.6]" aria-hidden="true" />
              </span>
              <span className="text-[13px] font-normal leading-snug text-[#10234F]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
