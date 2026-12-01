import { useLanguage } from '../../context/LanguageContext';

export function ItojDiagram() {
  const { lang } = useLanguage();

  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-tech text-[10px] font-semibold tracking-[0.14em] text-[var(--accent-cobalt)] uppercase">
          {lang === 'en' ? 'ITOJ · SANDBOX JUDGE + AI TUTOR' : 'ITOJ · CHẤM BÀI TỰ ĐỘNG + GIA SƯ AI'}
        </span>
        <span className="font-tech text-[10px] text-[var(--ink-muted)]">
          SOCRATIC FEEDBACK
        </span>
      </div>

      <svg
        role="img"
        aria-label={
          lang === 'en'
            ? 'ITOJ Online Judge with AI-guided Socratic learning feedback diagram'
            : 'Sơ đồ hệ thống Online Judge tích hợp AI hướng dẫn học ITOJ'
        }
        viewBox="0 0 460 220"
        className="h-auto w-full"
      >
        <defs>
          <pattern id="itoj-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#D8D1C4" strokeWidth="0.5" opacity="0.55" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="460" height="220" rx="10" fill="url(#itoj-grid)" />

        {/* Edges */}
        <path d="M 142 110 L 184 110" fill="none" stroke="#2554FF" strokeWidth="1.5" className="animate-dash-flow" />
        <path d="M 294 84 C 312 84, 312 66, 330 66" fill="none" stroke="#137A55" strokeWidth="1.4" className="animate-dash-flow" />
        <path d="M 294 134 C 312 134, 312 154, 330 154" fill="none" stroke="#D94E28" strokeWidth="1.5" className="animate-dash-flow" />

        {/* Left Code Editor Plate */}
        <rect x="14" y="44" width="128" height="132" rx="10" fill="#12141A" />
        <circle cx="28" cy="59" r="3" fill="#D94E28" />
        <circle cx="38" cy="59" r="3" fill="#EAB308" />
        <circle cx="48" cy="59" r="3" fill="#137A55" />
        <text x="64" y="62" fill="#9CA3AF" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          solution.cpp
        </text>
        <line x1="24" y1="80" x2="104" y2="80" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
        <line x1="34" y1="94" x2="118" y2="94" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" />
        <line x1="34" y1="108" x2="96" y2="108" stroke="#FCA5A5" strokeWidth="2" strokeLinecap="round" />
        <line x1="34" y1="122" x2="112" y2="122" stroke="#E5E7EB" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="136" x2="72" y2="136" stroke="#86EFAC" strokeWidth="2" strokeLinecap="round" />
        <rect x="24" y="149" width="76" height="16" rx="4" fill="#2554FF" />
        <text x="62" y="160" textAnchor="middle" fill="#FDFBF7" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          SUBMIT →
        </text>

        {/* Center Sandbox Judge */}
        <rect x="184" y="54" width="110" height="112" rx="10" fill="#FDFBF7" stroke="#2554FF" strokeWidth="1.3" />
        <text x="196" y="74" fill="#2554FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          ITOJ JUDGE
        </text>
        <rect x="196" y="84" width="86" height="20" rx="4" fill="#137A55" fillOpacity="0.12" />
        <text x="204" y="97" fill="#137A55" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          Test #1–8 · AC
        </text>
        <rect x="196" y="110" width="86" height="20" rx="4" fill="#D94E28" fillOpacity="0.12" />
        <text x="204" y="123" fill="#D94E28" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          Test #9 · WA
        </text>
        <text x="196" y="150" fill="#7A7E8A" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          0.04s · 12MB
        </text>

        {/* Right Top: Verdict Summary */}
        <rect x="330" y="38" width="116" height="56" rx="9" fill="#FDFBF7" stroke="#137A55" strokeWidth="1.1" />
        <text x="342" y="57" fill="#137A55" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          TELEMETRY
        </text>
        <text x="342" y="74" fill="#12141A" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          Edge Case Trace
        </text>
        <text x="342" y="86" fill="#4A4E59" fontSize="8" fontFamily="JetBrains Mono, monospace">
          O(N log N) check
        </text>

        {/* Right Bottom: AI Socratic Mentor */}
        <rect x="330" y="116" width="116" height="68" rx="9" fill="#2554FF" fillOpacity="0.08" stroke="#2554FF" strokeWidth="1.2" />
        <text x="342" y="135" fill="#2554FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          AI MENTOR
        </text>
        <text x="342" y="151" fill="#12141A" fontSize="9" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          Stepwise Hint
        </text>
        <text x="342" y="165" fill="#4A4E59" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
          “Check overflow on
        </text>
        <text x="342" y="176" fill="#4A4E59" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
          boundary N = 10⁵”
        </text>
      </svg>
    </div>
  );
}
