export function HeroDecorations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Top-right soft lavender organic wave */}
      <svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="hero-lavender-wave-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E9E9FF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#F5F5FF" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="hero-lavender-wave-2" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E5E6FF" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#EFEFFF" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#F5F5FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Upper sweeping soft lavender shape */}
        <path
          d="M420 0 C540 120, 620 220, 480 390 C360 535, 160 540, 0 580 L0 0 Z"
          fill="url(#hero-lavender-wave-1)"
          opacity="0.45"
        />

        {/* Lower sweeping soft lavender wave behind capability strip */}
        <path
          d="M0 540 C260 500, 480 620, 740 585 C1010 548, 1220 460, 1440 510 L1440 720 L0 720 Z"
          fill="url(#hero-lavender-wave-2)"
        />
      </svg>
    </div>
  );
}
