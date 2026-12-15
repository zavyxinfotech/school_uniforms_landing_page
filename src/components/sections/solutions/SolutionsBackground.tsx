export function SolutionsBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Top-left organic lavender wave + thin yellow accent curve */}
      <svg
        viewBox="0 0 1440 760"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="solutions-top-wave" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E6E7FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F5F5FF" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="solutions-bottom-wave" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#EAEBFF" stopOpacity="0.85" />
            <stop offset="55%" stopColor="#E8E9FF" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#E3E5FF" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Top-left soft lavender wave */}
        <path
          d="M 0 0 L 340 0 C 260 65, 165 95, 75 135 C 35 153, 12 175, 0 205 Z"
          fill="url(#solutions-top-wave)"
        />
        {/* Thin yellow decorative curve hugging top-left wave */}
        <path
          d="M 38 148 C 115 98, 210 92, 286 58"
          stroke="#FFD51C"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.85"
        />

        {/* Subtle flowing center-back ribbon connecting items */}
        <path
          d="M -20 385 C 240 330, 520 430, 820 365 C 1080 310, 1290 365, 1460 335"
          stroke="#EAEBFF"
          strokeWidth="2"
          fill="none"
          opacity="0.7"
        />

        {/* Bottom organic lavender wave */}
        <path
          d="M 0 650 C 240 620, 490 695, 780 655 C 1060 616, 1270 555, 1440 500 L 1440 760 L 0 760 Z"
          fill="url(#solutions-bottom-wave)"
        />
        {/* Thin yellow decorative curve hugging bottom-right wave */}
        <path
          d="M 1110 645 C 1225 636, 1345 590, 1435 535"
          stroke="#FFD51C"
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>
    </div>
  );
}
