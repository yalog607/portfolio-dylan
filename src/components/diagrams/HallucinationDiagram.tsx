import { useLanguage } from '../../context/LanguageContext';

export function HallucinationDiagram() {
  const { lang } = useLanguage();

  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-tech text-[10px] font-semibold tracking-[0.14em] text-[var(--accent-cobalt)] uppercase">
          {lang === 'en' ? 'PIPELINE · CLAIM VERIFICATION' : 'LUỒNG KIỂM CHỨNG MỆNH ĐỀ'}
        </span>
        <span className="font-tech text-[10px] text-[var(--ink-muted)]">
          VI-LLM · EXPLAINABLE
        </span>
      </div>

      <svg
        role="img"
        aria-label={
          lang === 'en'
            ? 'Fine-grained Vietnamese LLM hallucination detection pipeline diagram'
            : 'Sơ đồ hệ thống phát hiện và giải thích ảo giác LLM tiếng Việt bằng kiểm chứng mệnh đề đa mức độ'
        }
        viewBox="0 0 460 220"
        className="h-auto w-full"
      >
        {/* Subtle blueprint grid */}
        <defs>
          <pattern id="hallucination-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#D8D1C4" strokeWidth="0.5" opacity="0.55" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="460" height="220" rx="10" fill="url(#hallucination-grid)" />

        {/* Flowing connection edges */}
        <path
          d="M 116 110 C 145 110, 145 54, 174 54"
          fill="none"
          stroke="#2554FF"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <path
          d="M 116 110 L 174 110"
          fill="none"
          stroke="#D94E28"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <path
          d="M 116 110 C 145 110, 145 166, 174 166"
          fill="none"
          stroke="#2554FF"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <path
          d="M 294 54 L 336 54"
          fill="none"
          stroke="#137A55"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <path
          d="M 294 110 L 336 110"
          fill="none"
          stroke="#D94E28"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <path
          d="M 294 166 L 336 166"
          fill="none"
          stroke="#2554FF"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />

        {/* Stage 1: Vietnamese LLM Output */}
        <g>
          <rect x="14" y="68" width="102" height="84" rx="10" fill="#FDFBF7" stroke="#12141A" strokeWidth="1.2" />
          <text x="26" y="92" fill="#2554FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            VI-LLM OUTPUT
          </text>
          <line x1="26" y1="104" x2="102" y2="104" stroke="#4A4E59" strokeWidth="2" strokeLinecap="round" />
          <line x1="26" y1="116" x2="94" y2="116" stroke="#D94E28" strokeWidth="2" strokeLinecap="round" />
          <line x1="26" y1="128" x2="88" y2="128" stroke="#4A4E59" strokeWidth="2" strokeLinecap="round" />
          <text x="26" y="144" fill="#7A7E8A" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Atomic Split
          </text>
        </g>

        {/* Stage 2: Multi-level Atomic Claims */}
        <g>
          <rect x="174" y="32" width="120" height="44" rx="8" fill="#FDFBF7" stroke="#D8D1C4" strokeWidth="1.2" />
          <text x="186" y="51" fill="#12141A" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Claim C1 · Span
          </text>
          <text x="186" y="66" fill="#4A4E59" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Token + Context Align
          </text>

          <rect x="174" y="88" width="120" height="44" rx="8" fill="#FDFBF7" stroke="#D94E28" strokeWidth="1.4" />
          <text x="186" y="107" fill="#D94E28" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Claim C2 · Drift
          </text>
          <text x="186" y="122" fill="#4A4E59" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Entity Contradiction
          </text>

          <rect x="174" y="144" width="120" height="44" rx="8" fill="#FDFBF7" stroke="#D8D1C4" strokeWidth="1.2" />
          <text x="186" y="163" fill="#12141A" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            Claim C3 · Fact
          </text>
          <text x="186" y="178" fill="#4A4E59" fontSize="8.5" fontFamily="Plus Jakarta Sans, sans-serif">
            Evidence Grounded
          </text>
        </g>

        {/* Stage 3: Explainable Verdicts */}
        <g>
          <rect x="336" y="34" width="110" height="40" rx="8" fill="#137A55" fillOpacity="0.12" stroke="#137A55" strokeWidth="1.1" />
          <text x="348" y="52" fill="#137A55" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            ✓ SUPPORTED
          </text>
          <text x="348" y="65" fill="#4A4E59" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            Grounded span
          </text>

          <rect x="336" y="90" width="110" height="40" rx="8" fill="#D94E28" fillOpacity="0.12" stroke="#D94E28" strokeWidth="1.2" />
          <text x="348" y="108" fill="#D94E28" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            ✕ HALLUCINATED
          </text>
          <text x="348" y="121" fill="#4A4E59" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            Rationale + Diff
          </text>

          <rect x="336" y="146" width="110" height="40" rx="8" fill="#2554FF" fillOpacity="0.10" stroke="#2554FF" strokeWidth="1.1" />
          <text x="348" y="164" fill="#2554FF" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            ◎ EXPLAINED
          </text>
          <text x="348" y="177" fill="#4A4E59" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            Source citation
          </text>
        </g>
      </svg>
    </div>
  );
}
