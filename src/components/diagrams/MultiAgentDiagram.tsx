import { useLanguage } from '../../context/LanguageContext';

export function MultiAgentDiagram() {
  const { lang } = useLanguage();

  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-tech text-[10px] font-semibold tracking-[0.14em] text-[var(--accent-cobalt)] uppercase">
          {lang === 'en' ? 'ORCHESTRATION · END-TO-END AGENTS' : 'ĐIỀU PHỐI · MULTI-AGENT END-TO-END'}
        </span>
        <span className="font-tech text-[10px] text-[var(--ink-muted)]">
          LIVE GRAPH · HITL
        </span>
      </div>

      <svg
        role="img"
        aria-label={
          lang === 'en'
            ? 'Multi-agent end-to-end web workspace orchestration diagram'
            : 'Sơ đồ kiến trúc website Multi-Agent hỗ trợ làm việc end-to-end'
        }
        viewBox="0 0 460 220"
        className="h-auto w-full"
      >
        <defs>
          <pattern id="multiagent-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#D8D1C4" strokeWidth="0.5" opacity="0.55" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="460" height="220" rx="10" fill="url(#multiagent-grid)" />

        {/* Signal edges */}
        <path d="M 94 110 L 146 110" fill="none" stroke="#12141A" strokeWidth="1.4" className="animate-dash-flow" />
        <path d="M 232 95 C 258 95, 258 46, 286 46" fill="none" stroke="#2554FF" strokeWidth="1.5" className="animate-dash-flow" />
        <path d="M 232 110 L 286 110" fill="none" stroke="#2554FF" strokeWidth="1.5" className="animate-dash-flow" />
        <path d="M 232 125 C 258 125, 258 174, 286 174" fill="none" stroke="#D94E28" strokeWidth="1.5" className="animate-dash-flow" />

        <path d="M 380 46 C 402 46, 402 96, 412 104" fill="none" stroke="#2554FF" strokeWidth="1.3" className="animate-dash-flow" />
        <path d="M 380 110 L 412 110" fill="none" stroke="#137A55" strokeWidth="1.4" className="animate-dash-flow" />
        <path d="M 380 174 C 402 174, 402 124, 412 116" fill="none" stroke="#D94E28" strokeWidth="1.3" className="animate-dash-flow" />

        {/* Goal Node */}
        <rect x="14" y="82" width="80" height="56" rx="10" fill="#FDFBF7" stroke="#12141A" strokeWidth="1.2" />
        <text x="24" y="105" fill="#7A7E8A" fontSize="8" fontFamily="JetBrains Mono, monospace">
          INPUT
        </text>
        <text x="24" y="122" fill="#12141A" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          User Goal
        </text>

        {/* Central Planner Hub */}
        <rect x="146" y="72" width="86" height="76" rx="12" fill="#2554FF" fillOpacity="0.1" stroke="#2554FF" strokeWidth="1.5" />
        <circle cx="159" cy="87" r="3.5" fill="#2554FF" />
        <text x="168" y="90" fill="#2554FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          PLANNER
        </text>
        <text x="156" y="112" fill="#12141A" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
          Task DAG
        </text>
        <text x="156" y="128" fill="#4A4E59" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
          State + Tools
        </text>

        {/* Specialist Agents */}
        <g>
          <rect x="286" y="24" width="94" height="44" rx="8" fill="#FDFBF7" stroke="#2554FF" strokeWidth="1.1" />
          <text x="296" y="42" fill="#2554FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            AGENT · 01
          </text>
          <text x="296" y="57" fill="#12141A" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Researcher
          </text>

          <rect x="286" y="88" width="94" height="44" rx="8" fill="#FDFBF7" stroke="#137A55" strokeWidth="1.1" />
          <text x="296" y="106" fill="#137A55" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            AGENT · 02
          </text>
          <text x="296" y="121" fill="#12141A" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Executor
          </text>

          <rect x="286" y="152" width="94" height="44" rx="8" fill="#FDFBF7" stroke="#D94E28" strokeWidth="1.1" />
          <text x="296" y="170" fill="#D94E28" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            AGENT · 03
          </text>
          <text x="296" y="185" fill="#12141A" fontSize="9.5" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="600">
            Verifier
          </text>
        </g>

        {/* Final Deliverable Terminal */}
        <circle cx="428" cy="110" r="20" fill="#12141A" />
        <text x="428" y="108" textAnchor="middle" fill="#FDFBF7" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          E2E
        </text>
        <text x="428" y="119" textAnchor="middle" fill="#93C5FD" fontSize="7.5" fontFamily="JetBrains Mono, monospace">
          DONE
        </text>
      </svg>
    </div>
  );
}
