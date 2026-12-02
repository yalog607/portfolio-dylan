import { useLanguage } from '../../context/LanguageContext';

export function HallucinationDiagram() {
  const { lang } = useLanguage();

  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-tech text-[10px] font-semibold tracking-[0.14em] text-[var(--accent-cobalt)] uppercase">
          {lang === 'en' ? 'PIPELINE · B1 → B8 VERIFICATION' : 'QUY TRÌNH · KIỂM CHỨNG B1 → B8'}
        </span>
        <span className="font-tech text-[10px] text-[var(--ink-muted)]">
          5-LEVEL ORDINAL · VIHALLU
        </span>
      </div>

      <svg
        role="img"
        aria-label={
          lang === 'en'
            ? 'Eight-stage B1 to B8 pipeline for fine-grained Vietnamese LLM hallucination detection using 3-8B LLM claim extraction, BM25 and dense retrieval, PhoBERT/XLM-R cross-encoder, 5-level ordinal verification, severity scoring, localization, answer aggregation, and ViHallu verdict mapping'
            : 'Sơ đồ 8 bước B1 đến B8 phát hiện và giải thích ảo giác LLM tiếng Việt gồm tách mệnh đề, truy xuất BM25 và embedding, mã hóa chéo PhoBERT/XLM-R, phân loại 5 mức thứ bậc, tính điểm nghiêm trọng, định vị ảo giác, gộp điểm câu trả lời và ánh xạ nhãn ViHallu'
        }
        viewBox="0 0 540 286"
        className="h-auto w-full"
      >
        <defs>
          <pattern id="hallucination-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#D8D1C4" strokeWidth="0.5" opacity="0.5" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="540" height="286" rx="10" fill="url(#hallucination-grid)" />

        {/* Row 1 horizontal connectors: B1 -> B2 -> B3 -> B4 */}
        <path d="M 130 58 L 146 58" fill="none" stroke="#2554FF" strokeWidth="1.5" className="animate-dash-flow" />
        <path d="M 262 58 L 278 58" fill="none" stroke="#2554FF" strokeWidth="1.5" className="animate-dash-flow" />
        <path d="M 394 58 L 410 58" fill="none" stroke="#2554FF" strokeWidth="1.5" className="animate-dash-flow" />

        {/* Inter-row routing trace: B4 -> B5 */}
        <path
          d="M 468 96 L 468 112 C 468 117, 464 118, 458 118 L 82 118 C 76 118, 72 119, 72 124 L 72 138"
          fill="none"
          stroke="#2554FF"
          strokeWidth="1.5"
          className="animate-dash-flow"
        />

        {/* Row 2 horizontal connectors: B5 -> B6 -> B7 -> B8 */}
        <path d="M 130 176 L 146 176" fill="none" stroke="#D94E28" strokeWidth="1.5" className="animate-dash-flow" />
        <path d="M 262 176 L 278 176" fill="none" stroke="#D94E28" strokeWidth="1.5" className="animate-dash-flow" />
        <path d="M 394 176 L 410 176" fill="none" stroke="#12141A" strokeWidth="1.5" className="animate-dash-flow" />

        {/* B1: Claim Extraction */}
        <g>
          <rect x="14" y="20" width="116" height="76" rx="9" fill="#FDFBF7" stroke="#12141A" strokeWidth="1.15" />
          <text x="24" y="37" fill="#2554FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            B1
          </text>
          <text x="24" y="54" fill="#12141A" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            Claim Extraction
          </text>
          <text x="24" y="69" fill="#4A4E59" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            3–8B LLM · Few-shot
          </text>
          <text x="24" y="83" fill="#7A7E8A" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            Atomic claims (200 eval)
          </text>
        </g>

        {/* B2: Evidence Retrieval */}
        <g>
          <rect x="146" y="20" width="116" height="76" rx="9" fill="#FDFBF7" stroke="#D8D1C4" strokeWidth="1.15" />
          <text x="156" y="37" fill="#2554FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            B2
          </text>
          <text x="156" y="54" fill="#12141A" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            Evidence Retrieval
          </text>
          <text x="156" y="69" fill="#4A4E59" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            BM25 + Dense Emb.
          </text>
          <text x="156" y="83" fill="#7A7E8A" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            Top-k source sentences
          </text>
        </g>

        {/* B3: Claim Representation */}
        <g>
          <rect x="278" y="20" width="116" height="76" rx="9" fill="#FDFBF7" stroke="#D8D1C4" strokeWidth="1.15" />
          <text x="288" y="37" fill="#2554FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            B3
          </text>
          <text x="288" y="54" fill="#12141A" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            Representation
          </text>
          <text x="288" y="69" fill="#4A4E59" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            PhoBERT / XLM-R
          </text>
          <text x="288" y="83" fill="#7A7E8A" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            Cross-encoder vectors
          </text>
        </g>

        {/* B4: Fine-grained Verification */}
        <g>
          <rect x="410" y="20" width="116" height="76" rx="9" fill="#2554FF" fillOpacity="0.07" stroke="#2554FF" strokeWidth="1.3" />
          <text x="420" y="37" fill="#2554FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            B4
          </text>
          <text x="420" y="54" fill="#12141A" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            5-Level Verify
          </text>
          <text x="420" y="69" fill="#2554FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="500">
            Ordinal vs CE Loss
          </text>
          <text x="420" y="83" fill="#4A4E59" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            5 ranked support grades
          </text>
        </g>

        {/* B5: Hallucination Severity Score */}
        <g>
          <rect x="14" y="138" width="116" height="76" rx="9" fill="#FDFBF7" stroke="#D8D1C4" strokeWidth="1.15" />
          <text x="24" y="155" fill="#D94E28" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            B5
          </text>
          <text x="24" y="172" fill="#12141A" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            Severity Score
          </text>
          <text x="24" y="187" fill="#4A4E59" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            s = Σ p(l) × w(l)
          </text>
          <text x="24" y="201" fill="#7A7E8A" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            w = 0, 0.25, 0.5, 0.75, 1
          </text>
        </g>

        {/* B6: Hallucination Localization */}
        <g>
          <rect x="146" y="138" width="116" height="76" rx="9" fill="#D94E28" fillOpacity="0.07" stroke="#D94E28" strokeWidth="1.25" />
          <text x="156" y="155" fill="#D94E28" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            B6
          </text>
          <text x="156" y="172" fill="#12141A" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            Localization
          </text>
          <text x="156" y="187" fill="#D94E28" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="500">
            s ≥ τ (val-tuned)
          </text>
          <text x="156" y="201" fill="#4A4E59" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            Map to answer span
          </text>
        </g>

        {/* B7: Answer-level Hallucination Score */}
        <g>
          <rect x="278" y="138" width="116" height="76" rx="9" fill="#FDFBF7" stroke="#D8D1C4" strokeWidth="1.15" />
          <text x="288" y="155" fill="#2554FF" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            B7
          </text>
          <text x="288" y="172" fill="#12141A" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            Answer Score
          </text>
          <text x="288" y="187" fill="#4A4E59" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Max · Mean · W-Mean
          </text>
          <text x="288" y="201" fill="#7A7E8A" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            Claim-to-answer agg.
          </text>
        </g>

        {/* B8: Final Decision & ViHallu Mapping */}
        <g>
          <rect x="410" y="138" width="116" height="76" rx="9" fill="#12141A" stroke="#12141A" strokeWidth="1.2" />
          <text x="420" y="155" fill="#93C5FD" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            B8 · FINAL
          </text>
          <text x="420" y="172" fill="#FDFBF7" fontSize="10" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight="700">
            ViHallu Verdict
          </text>
          <text x="420" y="187" fill="#FCA5A5" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
            Intrinsic · Extrinsic
          </text>
          <text x="420" y="201" fill="#D1D5DB" fontSize="8" fontFamily="Plus Jakarta Sans, sans-serif">
            + Span explanation
          </text>
        </g>

        {/* 5-Level Ordinal Weight Spectrum Footer */}
        <g>
          <rect x="14" y="232" width="512" height="40" rx="8" fill="#FDFBF7" stroke="#D8D1C4" strokeWidth="1" />
          <text x="24" y="249" fill="#7A7E8A" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            ORDINAL SEVERITY WEIGHTS (B4–B5)
          </text>

          <rect x="24" y="255" width="90" height="10" rx="3" fill="#137A55" fillOpacity="0.18" />
          <text x="69" y="263" textAnchor="middle" fill="#137A55" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            0.00 Supported
          </text>

          <rect x="122" y="255" width="88" height="10" rx="3" fill="#2554FF" fillOpacity="0.14" />
          <text x="166" y="263" textAnchor="middle" fill="#2554FF" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            0.25 Minor
          </text>

          <rect x="218" y="255" width="92" height="10" rx="3" fill="#7A7E8A" fillOpacity="0.18" />
          <text x="264" y="263" textAnchor="middle" fill="#4A4E59" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            0.50 Partial
          </text>

          <rect x="318" y="255" width="96" height="10" rx="3" fill="#D97706" fillOpacity="0.18" />
          <text x="366" y="263" textAnchor="middle" fill="#B45309" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            0.75 Unsupported
          </text>

          <rect x="422" y="255" width="94" height="10" rx="3" fill="#D94E28" fillOpacity="0.18" />
          <text x="469" y="263" textAnchor="middle" fill="#D94E28" fontSize="7.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            1.00 Contradicted
          </text>
        </g>
      </svg>
    </div>
  );
}
