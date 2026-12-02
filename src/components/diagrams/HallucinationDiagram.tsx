import { useLanguage } from '../../context/LanguageContext';
import hallucination3d from '../../assets/projects/hallucination-3d.jpg';
import { ProjectVisualStage } from './ProjectVisualStage';

export function HallucinationDiagram() {
  const { lang } = useLanguage();

  return (
    <ProjectVisualStage
      eyebrow={
        lang === 'en'
          ? 'PIPELINE · 8 steps VERIFICATION'
          : 'QUY TRÌNH · KIỂM CHỨNG 8 BƯỚC'
      }
      meta="5-LEVEL ORDINAL · VIHALLU"
      imageSrc={hallucination3d}
      imageAlt={
        lang === 'en'
          ? '3D optical prism verification sculpture representing the 8-step Vietnamese LLM hallucination detection pipeline with PhoBERT/XLM-R cross-encoder, 5-level ordinal verification, and ViHallu verdict mapping'
          : 'Mô hình 3D lăng kính quang học minh họa quy trình 8 bước phát hiện ảo giác LLM tiếng Việt với PhoBERT/XLM-R, phân loại thứ bậc 5 mức độ và ánh xạ nhãn ViHallu'
      }
      chips={[
        {
          code: lang === 'en' ? 'STEPS 1–2' : 'BƯỚC 1–2',
          label: lang === 'en' ? 'Claim Extraction · BM25' : 'Tách mệnh đề · BM25',
          accent: 'ink',
        },
        {
          code: lang === 'en' ? 'STEPS 3–4' : 'BƯỚC 3–4',
          label: 'PhoBERT / XLM-R',
          accent: 'cobalt',
        },
        {
          code: lang === 'en' ? 'STEP 8' : 'BƯỚC 8',
          label: lang === 'en' ? 'ViHallu Verdict' : 'Kết luận ViHallu',
          accent: 'vermilion',
        },
      ]}
    />
  );
}
