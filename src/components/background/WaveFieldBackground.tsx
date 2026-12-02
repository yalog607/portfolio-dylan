export function WaveFieldBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{ contain: 'strict' }}
    >
      {/* Subtle static ambient tonal wash (painted once) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 76% 20%, rgba(37, 84, 255, 0.06), transparent 72%), radial-gradient(50% 45% at 20% 78%, rgba(217, 78, 40, 0.04), transparent 70%)',
        }}
      />

      {/* Wave Band 1: Upper-mid cobalt silk wash + harmonic ribbon strands */}
      <div className="wave-layer wave-drift-left-slow absolute top-[12vh] left-0 h-[38vh] w-[200%]">
        <svg
          viewBox="0 0 2880 320"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="wave-cobalt-wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2554FF" stopOpacity="0.065" />
              <stop offset="70%" stopColor="#2554FF" stopOpacity="0.015" />
              <stop offset="100%" stopColor="#F6F3EC" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 132 C 240 52, 480 52, 720 132 S 1200 212, 1440 132 S 1920 52, 2160 132 S 2640 212, 2880 132 L 2880 320 L 0 320 Z"
            fill="url(#wave-cobalt-wash)"
          />
          <path
            d="M 0 132 C 240 52, 480 52, 720 132 S 1200 212, 1440 132 S 1920 52, 2160 132 S 2640 212, 2880 132"
            fill="none"
            stroke="#2554FF"
            strokeOpacity="0.18"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 0 154 C 240 78, 480 78, 720 154 S 1200 230, 1440 154 S 1920 78, 2160 154 S 2640 230, 2880 154"
            fill="none"
            stroke="#2554FF"
            strokeOpacity="0.1"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 0 112 C 240 36, 480 36, 720 112 S 1200 188, 1440 112 S 1920 36, 2160 112 S 2640 188, 2880 112"
            fill="none"
            stroke="#12141A"
            strokeOpacity="0.065"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* Wave Band 2: Counter-drifting ink harmonic contour strands */}
      <div className="wave-layer wave-drift-right-med absolute top-[38vh] left-0 h-[34vh] w-[200%]">
        <svg
          viewBox="0 0 2880 300"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="wave-ink-wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#12141A" stopOpacity="0.032" />
              <stop offset="65%" stopColor="#12141A" stopOpacity="0.008" />
              <stop offset="100%" stopColor="#F6F3EC" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 148 C 120 96, 240 96, 360 148 S 600 200, 720 148 S 960 96, 1080 148 S 1320 200, 1440 148 S 1680 96, 1800 148 S 2040 200, 2160 148 S 2400 96, 2520 148 S 2760 200, 2880 148 L 2880 300 L 0 300 Z"
            fill="url(#wave-ink-wash)"
          />
          <path
            d="M 0 148 C 120 96, 240 96, 360 148 S 600 200, 720 148 S 960 96, 1080 148 S 1320 200, 1440 148 S 1680 96, 1800 148 S 2040 200, 2160 148 S 2400 96, 2520 148 S 2760 200, 2880 148"
            fill="none"
            stroke="#12141A"
            strokeOpacity="0.09"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 0 166 C 120 118, 240 118, 360 166 S 600 214, 720 166 S 960 118, 1080 166 S 1320 214, 1440 166 S 1680 118, 1800 166 S 2040 214, 2160 166 S 2400 118, 2520 166 S 2760 214, 2880 166"
            fill="none"
            stroke="#2554FF"
            strokeOpacity="0.11"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>

      {/* Wave Band 3: Lower warm vermilion silk swell */}
      <div className="wave-layer wave-drift-left-fast absolute bottom-0 left-0 h-[36vh] w-[200%]">
        <svg
          viewBox="0 0 2880 320"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="wave-vermilion-wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D94E28" stopOpacity="0.05" />
              <stop offset="68%" stopColor="#D94E28" stopOpacity="0.012" />
              <stop offset="100%" stopColor="#F6F3EC" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 128 C 240 62, 480 62, 720 128 S 1200 194, 1440 128 S 1920 62, 2160 128 S 2640 194, 2880 128 L 2880 320 L 0 320 Z"
            fill="url(#wave-vermilion-wash)"
          />
          <path
            d="M 0 128 C 240 62, 480 62, 720 128 S 1200 194, 1440 128 S 1920 62, 2160 128 S 2640 194, 2880 128"
            fill="none"
            stroke="#D94E28"
            strokeOpacity="0.16"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M 0 150 C 240 86, 480 86, 720 150 S 1200 214, 1440 150 S 1920 86, 2160 150 S 2640 214, 2880 150"
            fill="none"
            stroke="#D94E28"
            strokeOpacity="0.085"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </div>
    </div>
  );
}
