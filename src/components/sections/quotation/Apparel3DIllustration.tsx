import { useState } from 'react';

export function Apparel3DIllustration() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setParallax({ x, y });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-[260px] select-none sm:max-w-[290px] lg:max-w-[310px]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 250"
        fill="none"
        className="h-auto w-full overflow-visible drop-shadow-[0_18px_32px_rgba(4,12,34,0.45)]"
      >
        <defs>
          {/* 3D Platform Gradients */}
          <linearGradient id="pedestal-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B8C7F2" />
            <stop offset="55%" stopColor="#8EA3DF" />
            <stop offset="100%" stopColor="#6D84CA" />
          </linearGradient>
          <linearGradient id="pedestal-side" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#5268AD" />
            <stop offset="50%" stopColor="#7A90D4" />
            <stop offset="100%" stopColor="#435799" />
          </linearGradient>

          {/* 3D Polo Shirt Gradients */}
          <linearGradient id="polo-body" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F0F3FC" />
            <stop offset="100%" stopColor="#D3DCF2" />
          </linearGradient>
          <linearGradient id="polo-sleeve" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F8FAFF" />
            <stop offset="100%" stopColor="#CFD9F0" />
          </linearGradient>
          <linearGradient id="polo-collar" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1B3E80" />
            <stop offset="100%" stopColor="#091E48" />
          </linearGradient>

          {/* 3D Clipboard Gradients */}
          <linearGradient id="clip-board" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B5C7F5" />
            <stop offset="100%" stopColor="#7C93D6" />
          </linearGradient>
          <linearGradient id="clip-paper" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E9EEF9" />
          </linearGradient>

          {/* 3D Measuring Tape Gradient */}
          <linearGradient id="tape-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE45E" />
            <stop offset="55%" stopColor="#FFD522" />
            <stop offset="100%" stopColor="#E2AC00" />
          </linearGradient>
        </defs>

        {/* Soft ambient shadow under platform */}
        <ellipse cx="160" cy="224" rx="118" ry="18" fill="#030C24" opacity="0.55" />

        {/* 3D Circular Platform / Pedestal */}
        <path
          d="M 48 198 L 48 212 C 48 225, 98 235, 160 235 C 222 235, 272 225, 272 212 L 272 198 Z"
          fill="url(#pedestal-side)"
        />
        <ellipse cx="160" cy="198" rx="112" ry="22" fill="url(#pedestal-top)" />
        <ellipse cx="160" cy="198" rx="94" ry="15" fill="#071C45" opacity="0.12" />

        {/* Floating Yellow Sparkle Ticks Top-Left */}
        <g transform={`translate(${parallax.x * 0.4}, ${parallax.y * 0.4})`}>
          <path
            d="M 42 54 L 47 40 M 53 60 L 65 50 M 56 68 L 69 66"
            stroke="#FFD522"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </g>

        {/* 3D Clipboard with Checklist (Right-Back) */}
        <g
          transform={`translate(${parallax.x * 0.65}, ${parallax.y * 0.65})`}
          className="transition-transform duration-300 ease-out"
        >
          <g className="animate-float-clipboard">
            {/* Board shadow on platform */}
            <ellipse cx="222" cy="198" rx="44" ry="8" fill="#071C45" opacity="0.24" />
            {/* Board body */}
            <g transform="rotate(6 220 130)">
              <rect
                x="170"
                y="54"
                width="102"
                height="136"
                rx="14"
                fill="#5E74B8"
                transform="translate(4, 4)"
              />
              <rect x="170" y="54" width="102" height="136" rx="14" fill="url(#clip-board)" />
              {/* Paper */}
              <rect x="180" y="70" width="82" height="110" rx="8" fill="url(#clip-paper)" />
              {/* Metal Clip */}
              <rect x="200" y="46" width="42" height="18" rx="6" fill="#3B5091" />
              <rect x="204" y="48" width="34" height="12" rx="4" fill="#9FB3EA" />
              <circle cx="221" cy="54" r="3" fill="#09265A" />

              {/* Checklist Row 1 */}
              <rect x="190" y="88" width="16" height="16" rx="4" fill="#FFD522" />
              <path
                d="M 194 96 L 197 99 L 203 92"
                stroke="#09265A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="213" y="92" width="38" height="4" rx="2" fill="#C4CEE8" />
              <rect x="213" y="99" width="26" height="3.5" rx="1.75" fill="#DCE3F5" />

              {/* Checklist Row 2 */}
              <rect x="190" y="116" width="16" height="16" rx="4" fill="#FFD522" />
              <path
                d="M 194 124 L 197 127 L 203 120"
                stroke="#09265A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="213" y="120" width="36" height="4" rx="2" fill="#C4CEE8" />
              <rect x="213" y="127" width="22" height="3.5" rx="1.75" fill="#DCE3F5" />

              {/* Checklist Row 3 */}
              <rect x="190" y="144" width="16" height="16" rx="4" fill="#FFD522" />
              <path
                d="M 194 152 L 197 155 L 203 148"
                stroke="#09265A"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <rect x="213" y="148" width="38" height="4" rx="2" fill="#C4CEE8" />
              <rect x="213" y="155" width="28" height="3.5" rx="1.75" fill="#DCE3F5" />
            </g>
          </g>
        </g>

        {/* 3D White School Uniform Polo Shirt (Center-Left) */}
        <g
          transform={`translate(${parallax.x}, ${parallax.y})`}
          className="transition-transform duration-300 ease-out"
        >
          <g className="animate-float-slow">
            {/* Shirt shadow on platform */}
            <ellipse cx="122" cy="197" rx="54" ry="10" fill="#071C45" opacity="0.28" />

            {/* Left Sleeve */}
            <path
              d="M 74 68 L 44 108 L 70 124 L 84 100 Z"
              fill="url(#polo-sleeve)"
            />
            {/* Left Sleeve Navy Trim */}
            <path
              d="M 44 108 L 70 124 L 66 129 L 40 113 Z"
              fill="#0E2A62"
            />

            {/* Right Sleeve */}
            <path
              d="M 170 68 L 200 108 L 174 124 L 160 100 Z"
              fill="url(#polo-sleeve)"
            />
            {/* Right Sleeve Navy Trim */}
            <path
              d="M 200 108 L 174 124 L 178 129 L 204 113 Z"
              fill="#0E2A62"
            />

            {/* Main Torso */}
            <path
              d="M 74 68 C 82 60, 100 56, 122 56 C 144 56, 162 60, 170 68 L 164 184 C 164 190, 146 194, 122 194 C 98 194, 80 190, 80 184 Z"
              fill="url(#polo-body)"
            />

            {/* Soft 3D vertical fold shading */}
            <path
              d="M 152 72 L 148 190 C 158 189, 164 187, 164 184 L 170 68 Z"
              fill="#C7D3EE"
              opacity="0.45"
            />

            {/* Collar & Placket */}
            <path
              d="M 100 56 L 122 80 L 144 56 C 136 52, 108 52, 100 56 Z"
              fill="#071C45"
            />
            <path
              d="M 96 58 L 116 84 L 122 72 L 106 54 Z"
              fill="url(#polo-collar)"
            />
            <path
              d="M 148 58 L 128 84 L 122 72 L 138 54 Z"
              fill="url(#polo-collar)"
            />
            {/* Placket */}
            <rect x="118" y="76" width="8" height="32" rx="3" fill="#E3EAF8" />
            <circle cx="122" cy="87" r="2" fill="#09265A" />
            <circle cx="122" cy="98" r="2" fill="#09265A" />

            {/* School Crest / Shield on Left Chest */}
            <g transform="translate(136, 94)">
              <path
                d="M 0 0 L 18 0 L 18 12 C 18 18, 9 23, 9 23 C 9 23, 0 18, 0 12 Z"
                fill="#09265A"
              />
              <path
                d="M 2.5 2.5 L 15.5 2.5 L 15.5 11.5 C 15.5 16, 9 20, 9 20 C 9 20, 2.5 16, 2.5 11.5 Z"
                fill="#FFD522"
              />
            </g>
          </g>
        </g>

        {/* 3D Yellow Measuring Tape Coiled on Front-Right */}
        <g
          transform={`translate(${parallax.x * 0.8}, ${parallax.y * 0.8})`}
          className="transition-transform duration-300 ease-out"
        >
          <g className="animate-float-tape">
            {/* Shadow */}
            <ellipse cx="192" cy="204" rx="36" ry="8" fill="#071C45" opacity="0.3" />
            {/* Tape Unrolled Ribbon */}
            <path
              d="M 164 198 C 145 201, 134 205, 138 209 C 142 213, 168 212, 184 208 Z"
              fill="#F5C300"
            />
            {/* Coiled Outer Cylinder */}
            <path
              d="M 162 182 L 162 197 C 162 204, 176 209, 193 209 C 210 209, 224 204, 224 197 L 224 182 Z"
              fill="url(#tape-gold)"
            />
            {/* Coiled Top Rim */}
            <ellipse cx="193" cy="182" rx="31" ry="10" fill="#FFE873" />
            <ellipse cx="193" cy="182" rx="19" ry="6" fill="#09265A" opacity="0.85" />
            {/* Tick marks on measuring tape */}
            <path
              d="M 172 194 L 172 199 M 180 196 L 180 201 M 188 197 L 188 202 M 196 197 L 196 202 M 204 196 L 204 201 M 212 194 L 212 199"
              stroke="#09265A"
              strokeWidth="1.4"
              strokeLinecap="round"
              opacity="0.55"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
