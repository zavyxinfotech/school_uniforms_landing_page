export function SolutionsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="solutions-top-wave" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ECEBFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#F4F3FF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle ambient lavender tint */}
        <path
          d="M 0 0 L 320 0 C 240 60, 150 90, 65 125 C 30 140, 10 160, 0 185 Z"
          fill="url(#solutions-top-wave)"
        />
      </svg>
    </div>
  );
}
