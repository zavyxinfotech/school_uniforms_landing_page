export function StudentVisual({ isVisible }: { isVisible: boolean }) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[260px] transition-all duration-700 ease-out sm:max-w-[300px] lg:max-w-[340px] ${
        isVisible ? 'translate-x-0 opacity-100' : '-translate-x-5 opacity-0'
      }`}
    >
      {/* Subtle yellow sparkle ticks at top-right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 28 24"
        fill="none"
        className="pointer-events-none absolute -right-2 -top-2 z-20 h-6 w-7 sm:-right-3 sm:-top-3"
      >
        <path
          d="M4 16 L8 6 M13 18 L21 11 M16 22 L24 20"
          stroke="#FFD929"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {/* Shared SVG clipPath for organic asymmetric silhouette */}
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id="why-student-organic-mask" clipPathUnits="objectBoundingBox">
            <path d="M 0.48 0.02 C 0.78 0.01, 0.96 0.16, 0.98 0.46 C 1.0 0.76, 0.85 0.97, 0.52 0.99 C 0.19 1.0, 0.03 0.82, 0.02 0.50 C 0.01 0.19, 0.18 0.03, 0.48 0.02 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Aspect-ratio container preserving identical organic frame on desktop & mobile */}
      <div className="relative aspect-[4/5] w-full">
        {/* Thin yellow curved accent hugging the organic silhouette */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 400"
          fill="none"
          className="pointer-events-none absolute -inset-2 z-20 h-[calc(100%+16px)] w-[calc(100%+16px)]"
        >
          <path
            d="M 54 68 C 12 135, 8 238, 36 314"
            stroke="#FFD929"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 248 346 C 282 316, 304 274, 310 222"
            stroke="#FFD929"
            strokeWidth="3.5"
            strokeLinecap="round"
            opacity="0.85"
          />
        </svg>

        {/* Organic masked student photograph with deep navy backdrop */}
        <div
          className="h-full w-full overflow-hidden bg-[#13254F] transition-transform duration-700 ease-out"
          style={{ clipPath: 'url(#why-student-organic-mask)' }}
        >
          <img
            src="/images/why-teeszone-student.jpg"
            alt="School student in neat uniform representing TeesZone apparel quality"
            className={`h-full w-full object-cover object-[50%_14%] transition-transform duration-700 ease-out ${
              isVisible ? 'scale-100' : 'scale-[1.03]'
            }`}
            width={480}
            height={600}
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
