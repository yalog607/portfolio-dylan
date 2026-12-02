import { useLanguage } from '../../context/LanguageContext';
import itoj3d from '../../assets/projects/itoj-3d.jpg';
import { ProjectVisualStage } from './ProjectVisualStage';

export function ItojDiagram() {
  const { lang } = useLanguage();

  return (
    <ProjectVisualStage
      eyebrow={
        lang === 'en'
          ? 'ITOJ · SANDBOX JUDGE + AI TUTOR'
          : 'ITOJ · CHẤM BÀI TỰ ĐỘNG + GIA SƯ AI'
      }
      meta="SOCRATIC FEEDBACK"
      imageSrc={itoj3d}
      imageAlt={
        lang === 'en'
          ? '3D anodized aluminum coding slab, emerald glass test verification tiles, and floating cobalt prism representing ITOJ online judge with Socratic AI tutoring'
          : 'Mô hình 3D bàn lập trình nhôm tối màu, các thẻ kiểm thử kính ngọc lục bảo và khối bát diện xanh lam minh họa hệ thống ITOJ tích hợp gia sư AI'
      }
      chips={[
        {
          code: 'SANDBOX',
          label: lang === 'en' ? 'Auto Test Suite' : 'Chấm test cô lập',
          accent: 'emerald',
        },
        {
          code: 'TRACE',
          label: lang === 'en' ? 'AC · WA · TLE' : 'Phân tích AC · WA · TLE',
          accent: 'vermilion',
        },
        {
          code: 'AI TUTOR',
          label: lang === 'en' ? 'Socratic Hints' : 'Gợi mở tư duy',
          accent: 'cobalt',
        },
      ]}
    />
  );
}
