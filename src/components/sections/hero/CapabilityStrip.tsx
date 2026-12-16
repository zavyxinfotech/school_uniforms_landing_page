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
  return (
    <div
      aria-label="Key manufacturing capabilities"
      className="relative z-20 mx-auto w-full max-w-[1140px]"
    >
      {/* Mobile Compact Icon Tiles (< 640px) */}
      <div className="grid grid-cols-5 gap-2 sm:hidden">
        {CAPABILITIES.map(({ id, label, Icon }) => (
          <div
            key={id}
            role="img"
            aria-label={label}
            title={label}
            className="group flex min-h-[44px] items-center justify-center rounded-xl border border-[#E6E9F5] bg-white/95 p-2 shadow-[0_6px_18px_rgba(16,35,79,0.12)] transition-colors duration-200 hover:bg-[#F5F5FF]"
          >
            <Icon
              className="h-5 w-5 stroke-[1.6] text-[#10234F]"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>

      {/* Tablet & Desktop Floating Service Strip (>= 640px) */}
      <div className="hidden rounded-2xl border border-[#E6E9F5] bg-white/95 px-3 py-3 shadow-[0_12px_36px_rgba(16,35,79,0.14)] backdrop-blur-sm sm:block lg:px-5 lg:py-4">
        <div className="grid grid-cols-2 gap-y-2 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-[#E6E9F5]">
          {CAPABILITIES.map(({ id, label, Icon }) => (
            <div
              key={id}
              className="group flex items-center gap-3 rounded-xl px-3 py-1.5 transition-colors duration-200 hover:bg-[#F5F5FF]/80 lg:justify-center lg:rounded-none lg:px-4 lg:py-1 lg:hover:bg-transparent"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#10234F] transition-colors duration-200 group-hover:text-[#A10C48]">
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
