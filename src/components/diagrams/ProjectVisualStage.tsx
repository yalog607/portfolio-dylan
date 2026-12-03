export interface StageChip {
  code: string;
  label: string;
  accent?: 'cobalt' | 'vermilion' | 'emerald' | 'ink';
}

interface ProjectVisualStageProps {
  eyebrow: string;
  meta: string;
  imageSrc: string;
  imageAlt: string;
  chips: StageChip[];
}

const ACCENT_CODE: Record<NonNullable<StageChip['accent']>, string> = {
  cobalt: 'text-[var(--accent-cobalt)]',
  vermilion: 'text-[var(--accent-vermilion)]',
  emerald: 'text-[var(--accent-emerald)]',
  ink: 'text-[var(--ink-primary)]',
};

function ChipTelemetryGlyph({ accent }: { accent: NonNullable<StageChip['accent']> }) {
  switch (accent) {
    case 'cobalt':
      return (
        <svg
          viewBox="0 0 12 12"
          fill="currentColor"
          fillOpacity="0.16"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-[11px] w-[11px] shrink-0 text-[var(--accent-cobalt)]"
        >
          <path d="M6 1.25L7.35 4.65L10.75 6L7.35 7.35L6 10.75L4.65 7.35L1.25 6L4.65 4.65Z" />
        </svg>
      );
    case 'emerald':
      return (
        <svg
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-[11px] w-[11px] shrink-0 text-[var(--accent-emerald)]"
        >
          <path d="M2 3.5L5 6L2 8.5" />
          <path d="M6.5 8.5H10" />
        </svg>
      );
    case 'vermilion':
      return (
        <svg
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinecap="round"
          aria-hidden="true"
          className="h-[11px] w-[11px] shrink-0 text-[var(--accent-vermilion)]"
        >
          <circle cx="6" cy="6" r="2.75" />
          <path d="M6 1.25V2.75M6 9.25V10.75M1.25 6H2.75M9.25 6H10.75" />
        </svg>
      );
    case 'ink':
      return (
        <svg
          viewBox="0 0 12 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-[11px] w-[11px] shrink-0 text-[var(--ink-primary)]"
        >
          <path d="M4.25 2.5H2.5V9.5H4.25" />
          <path d="M7.75 2.5H9.5V9.5H7.75" />
          <path d="M5 6H7" />
        </svg>
      );
  }
}

export function ProjectVisualStage({
  eyebrow,
  meta,
  imageSrc,
  imageAlt,
  chips,
}: ProjectVisualStageProps) {
  return (
    <div className="group/visual relative rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-3.5 sm:p-4">
      {/* Minimal Editorial Telemetry Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="font-tech text-[10px] font-semibold tracking-[0.14em] text-[var(--accent-cobalt)] uppercase">
          {eyebrow}
        </span>
        <span className="font-tech text-[10px] tracking-[0.08em] text-[var(--ink-muted)] uppercase">
          {meta}
        </span>
      </div>

      {/* Zero-JS GPU-Composited 3D Studio Plate */}
      <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)]/90 bg-[#F3EFE6] shadow-[0_12px_28px_-16px_rgba(18,20,26,0.22)] ring-1 ring-inset ring-white/50">
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            src={imageSrc}
            alt={imageAlt}
            width={1040}
            height={580}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover/visual:scale-[1.025]"
          />

          {/* Soft bottom gradient for effortless chip legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#12141A]/16 via-[#12141A]/4 to-transparent"
          />

          {/* Crisp Architectural Telemetry Chips (no backdrop-blur for 60fps sticky scroll) */}
          <div className="pointer-events-none absolute right-2.5 bottom-2.5 left-2.5 flex flex-wrap gap-1.5 sm:right-3 sm:bottom-3 sm:left-3 sm:gap-2">
            {chips.map((chip) => {
              const accent = chip.accent ?? 'cobalt';
              return (
                <div
                  key={`${chip.code}-${chip.label}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)]/85 bg-[var(--bg-surface)]/95 px-2.5 py-1 shadow-[0_4px_12px_-6px_rgba(18,20,26,0.22)]"
                >
                  <ChipTelemetryGlyph accent={accent} />
                  <span
                    className={`font-tech text-[9.5px] font-semibold tracking-[0.06em] ${ACCENT_CODE[accent]}`}
                  >
                    {chip.code}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-px shrink-0 bg-[var(--border-hairline)]"
                  />
                  <span className="text-[10.5px] font-medium text-[var(--ink-primary)]">
                    {chip.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
