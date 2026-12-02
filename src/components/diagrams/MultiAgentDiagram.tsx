import { useLanguage } from '../../context/LanguageContext';
import multiAgent3d from '../../assets/projects/multi-agent-3d.jpg';
import { ProjectVisualStage } from './ProjectVisualStage';

export function MultiAgentDiagram() {
  const { lang } = useLanguage();

  return (
    <ProjectVisualStage
      eyebrow={
        lang === 'en'
          ? 'ORCHESTRATION · END-TO-END AGENTS'
          : 'ĐIỀU PHỐI · MULTI-AGENT END-TO-END'
      }
      meta="LIVE GRAPH · HITL"
      imageSrc={multiAgent3d}
      imageAlt={
        lang === 'en'
          ? '3D architectural hub-and-node sculpture representing multi-agent end-to-end orchestration with planner, researcher, executor, and verifier agents'
          : 'Mô hình 3D cụm điều phối trung tâm và các khối tác tử vệ tinh minh họa hệ thống Multi-Agent hỗ trợ làm việc end-to-end'
      }
      chips={[
        {
          code: 'HUB',
          label: lang === 'en' ? 'Planner Task DAG' : 'Tác tử Lập kế hoạch',
          accent: 'cobalt',
        },
        {
          code: 'WORKERS',
          label: lang === 'en' ? 'Research · Execute' : 'Nghiên cứu · Thực thi',
          accent: 'emerald',
        },
        {
          code: 'VERIFY',
          label: lang === 'en' ? 'Quality Loop' : 'Kiểm chứng đầu ra',
          accent: 'vermilion',
        },
      ]}
    />
  );
}
