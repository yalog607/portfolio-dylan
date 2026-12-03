export type Language = 'en' | 'vi';

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface SectionWaypoint {
  id: string;
  index: string;
  label: LocalizedText;
}

export interface PillarItem {
  code: string;
  title: LocalizedText;
  description: LocalizedText;
  metric: LocalizedText;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  period: LocalizedText;
  location: LocalizedText;
  role: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  tags: string[];
}

export type ProjectDiagramId = 'hallucination' | 'multi-agent' | 'itoj';

export interface ProjectLink {
  label: LocalizedText;
  href: string;
  kind: 'paper' | 'github' | 'live';
}

export interface ProjectItem {
  id: string;
  number: string;
  diagram: ProjectDiagramId;
  category: LocalizedText;
  year: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  architecture: LocalizedText;
  highlights: LocalizedText[];
  metrics: Array<{ label: LocalizedText; value: string }>;
  stack: string[];
  links: ProjectLink[];
}

export interface SkillCategory {
  id: string;
  index: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: string[];
}

export interface PortfolioData {
  sections: SectionWaypoint[];
  nav: {
    resume: LocalizedText;
    menu: LocalizedText;
    close: LocalizedText;
    switchLangAria: LocalizedText;
  };
  profile: {
    name: string;
    monogram: string;
    rolePrimary: LocalizedText;
    roleSecondary: LocalizedText;
    availability: LocalizedText;
    location: LocalizedText;
    heroTagline: LocalizedText;
    primaryCta: LocalizedText;
    secondaryCta: LocalizedText;
    scrollCue: LocalizedText;
    telemetryLabel: LocalizedText;
    telemetryDomains: LocalizedText;
    // TODO: Update with Dylan's real CV PDF path and social profile URLs
    email: string;
    resumeUrl: string;
    socials: {
      github: string;
      linkedin: string;
      scholar: string;
    };
  };
  about: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    // TODO: Replace `bio` below with Dylan Nguyen's personal bio when ready
    bio: LocalizedText;
    pillars: PillarItem[];
  };
  experienceSection: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    intro: LocalizedText;
  };
  experience: ExperienceItem[];
  marqueeKeywords: string[];
  projectsSection: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    intro: LocalizedText;
    inspectCta: LocalizedText;
    drawerLabels: {
      problem: LocalizedText;
      architecture: LocalizedText;
      highlights: LocalizedText;
      stack: LocalizedText;
      links: LocalizedText;
      close: LocalizedText;
    };
  };
  projects: ProjectItem[];
  skills: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    intro: LocalizedText;
    categories: SkillCategory[];
  };
  contact: {
    eyebrow: LocalizedText;
    heading: LocalizedText;
    subheading: LocalizedText;
    copyEmail: LocalizedText;
    copied: LocalizedText;
    downloadCv: LocalizedText;
    backToTop: LocalizedText;
    colophon: LocalizedText;
  };
}

/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH FOR DYLAN NGUYEN'S BILINGUAL PORTFOLIO
 * Edit this file to update your personal bio, dates, email, CV link, or works.
 * Default site language: English ('en') with instant toggle to Vietnamese ('vi').
 * ============================================================================
 */
export const PORTFOLIO_DATA: PortfolioData = {
  sections: [
    { id: 'hero', index: '01', label: { en: 'Index', vi: 'Mở đầu' } },
    { id: 'about', index: '02', label: { en: 'Thesis', vi: 'Giới thiệu' } },
    { id: 'experience', index: '03', label: { en: 'Experience', vi: 'Kinh nghiệm' } },
    { id: 'projects', index: '04', label: { en: 'Selected Works', vi: 'Dự án & Nghiên cứu' } },
    { id: 'skills', index: '05', label: { en: 'Architecture', vi: 'Kỹ năng' } },
    { id: 'contact', index: '06', label: { en: 'Contact', vi: 'Liên hệ' } },
  ],

  nav: {
    resume: { en: 'Resume', vi: 'Hồ sơ CV' },
    menu: { en: 'Open navigation menu', vi: 'Mở menu điều hướng' },
    close: { en: 'Close', vi: 'Đóng' },
    switchLangAria: {
      en: 'Switch language to Vietnamese',
      vi: 'Chuyển ngôn ngữ sang Tiếng Anh',
    },
  },

  profile: {
    name: 'Dylan Nguyen',
    monogram: 'DN.',
    rolePrimary: {
      en: 'Fullstack Software Engineer',
      vi: 'Kỹ sư Phần mềm Fullstack',
    },
    roleSecondary: {
      en: 'AI Researcher & Builder',
      vi: 'Nghiên cứu & Phát triển AI',
    },
    availability: {
      en: 'Available for roles',
      vi: 'Sẵn sàng nhận vai trò mới',
    },
    location: {
      en: 'HCMC, VN',
      vi: 'TP.HCM, VN',
    },
    heroTagline: {
      en: 'Engineering resilient fullstack web systems and explainable AI — turning rigorous research into tactile, production-grade software.',
      vi: 'Xây dựng hệ thống web fullstack bền vững và AI có khả năng giải thích — đưa nghiên cứu bài bản vào những sản phẩm phần mềm chuẩn mực.',
    },
    primaryCta: {
      en: 'Explore Selected Work',
      vi: 'Khám phá Dự án & Nghiên cứu',
    },
    secondaryCta: {
      en: 'Get in Touch',
      vi: 'Liên hệ ứng tuyển',
    },
    scrollCue: {
      en: 'Scroll to trace the blueprint',
      vi: 'Cuộn xuống để theo dõi mạch dẫn',
    },
    telemetryLabel: {
      en: 'FOCUS DOMAINS',
      vi: 'TRỌNG TÂM CHUYÊN MÔN',
    },
    telemetryDomains: {
      en: 'Fullstack Web · LLM Reliability · Multi-Agent Systems',
      vi: 'Web Fullstack · Độ tin cậy LLM · Hệ thống Multi-Agent',
    },
    // TODO: Replace with your real CV link and social profiles
    email: 'nguyenyalog@gmail.com',
    resumeUrl: '#contact',
    socials: {
      github: 'https://github.com/yalog607',
      linkedin: 'https://www.linkedin.com/in/yalog-nguyen-a20a26362/',
      scholar: 'https://scholar.google.com',
    },
  },

  about: {
    eyebrow: {
      en: '02 / ENGINEERING THESIS',
      vi: '02 / GIỚI THIỆU & TƯ DUY KỸ THUẬT',
    },
    heading: {
      en: 'Where systems engineering meets verifiable intelligence.',
      vi: 'Giao điểm giữa kỹ thuật hệ thống và trí tuệ nhân tạo minh bạch.',
    },
    // TODO: Replace with Dylan Nguyen's personal bio whenever ready
    bio: {
      en: 'I am Dylan Nguyen, a Fullstack Software Engineer and AI researcher focused on building software that feels effortless on the surface and uncompromising underneath. From working as a Software Engineer and Team Leader at Kmin Academy to researching fine-grained Vietnamese LLM hallucination verification and orchestrating multi-agent web platforms, I bridge scientific rigor with expressive, production-ready web craftsmanship.',
      vi: 'Tôi là Dylan Nguyen, Kỹ sư Phần mềm Fullstack đang nghiên cứu và phát triển các hệ thống AI ứng dụng. Từ vai trò Software Engineer và Team Leader tại Kmin Academy đến nghiên cứu phát hiện ảo giác LLM tiếng Việt và xây dựng các nền tảng web đa tác tử, tôi luôn kết nối tư duy khoa học chặt chẽ với trải nghiệm web mượt mà, chuẩn sản phẩm.',
    },
    pillars: [
      {
        code: 'P—01',
        title: {
          en: 'Fullstack Web Craft',
          vi: 'Kỹ thuật Fullstack Toàn diện',
        },
        description: {
          en: 'End-to-end architecture spanning fluid, accessible front-end interfaces, resilient backend APIs, and sandboxed execution pipelines.',
          vi: 'Thiết kế hệ thống đầu-cuối từ giao diện tinh tế, giàu chuyển động đến backend ổn định và hạ tầng thực thi cô lập.',
        },
        metric: {
          en: 'Interface → API → Infrastructure',
          vi: 'Giao diện → API → Hạ tầng',
        },
      },
      {
        code: 'P—02',
        title: {
          en: 'Applied & Research AI',
          vi: 'Nghiên cứu & Ứng dụng AI',
        },
        description: {
          en: 'Investigating explainable LLM hallucination detection, claim-level verification, agentic orchestration, and AI-guided pedagogy.',
          vi: 'Nghiên cứu kiểm chứng ảo giác LLM đa mức độ, điều phối hệ thống multi-agent và trợ lý AI cá nhân hóa quá trình học.',
        },
        metric: {
          en: 'NLP · Claim Verification · Agents',
          vi: 'NLP · Kiểm chứng Mệnh đề · Agents',
        },
      },
      {
        code: 'P—03',
        title: {
          en: 'Team Leadership & Delivery',
          vi: 'Dẫn dắt Đội ngũ & Triển khai',
        },
        description: {
          en: 'Experienced as a Software Engineer and Team Leader — building production features, coordinating sprints, reviewing code, and supporting teammates.',
          vi: 'Kinh nghiệm ở vai trò Software Engineer và Team Leader — phát triển tính năng sản phẩm, điều phối sprint, review mã nguồn và đồng hành cùng thành viên.',
        },
        metric: {
          en: 'Kmin Academy · SWE & Team Leader',
          vi: 'Kmin Academy · SWE & Team Leader',
        },
      },
    ],
  },

  experienceSection: {
    eyebrow: {
      en: '03 / EXPERIENCE & LEADERSHIP',
      vi: '03 / KINH NGHIỆM & VAI TRÒ DẪN DẮT',
    },
    heading: {
      en: 'Building dependable software while leading engineering teams.',
      vi: 'Xây dựng phần mềm bền vững và dẫn dắt đội ngũ phát triển.',
    },
    intro: {
      en: 'Hands-on software engineering paired with team leadership — maintaining code quality, unblocking teammates, and delivering reliable software.',
      vi: 'Trực tiếp phát triển phần mềm song hành cùng vai trò dẫn dắt nhóm — đảm bảo chất lượng mã nguồn, tháo gỡ điểm nghẽn và đưa sản phẩm vào vận hành thực tế.',
    },
  },

  experience: [
    {
      id: 'kmin-academy',
      organization: 'Kmin Academy',
      // TODO: Update exact tenure dates in src/data/portfolio.ts
      period: {
        en: 'Software Engineering & Team Leadership',
        vi: 'Kỹ thuật Phần mềm & Dẫn dắt Nhóm',
      },
      location: {
        en: 'Ho Chi Minh City, Vietnam',
        vi: 'TP. Hồ Chí Minh, Việt Nam',
      },
      role: {
        en: 'Software Engineer & Team Leader',
        vi: 'Software Engineer & Team Leader',
      },
      summary: {
        en: 'Built fullstack web software and coordinated team execution as a Software Engineer and Team Leader at Kmin Academy, combining hands-on feature development with sprint planning, code reviews, and delivery accountability.',
        vi: 'Trực tiếp phát triển phần mềm web fullstack và điều phối nhóm trong vai trò Software Engineer kiêm Team Leader tại Kmin Academy, kết hợp lập trình thực chiến cùng lập kế hoạch sprint, review mã nguồn và hỗ trợ đội ngũ.',
      },
      highlights: [
        {
          en: 'Developed and maintained fullstack web features, API integrations, and modular front-end components to ship reliable functionality while keeping codebases maintainable.',
          vi: 'Trực tiếp phát triển và bảo trì các tính năng web fullstack, tích hợp API và xây dựng thành phần front-end theo module giúp sản phẩm ổn định và dễ bảo trì.',
        },
        {
          en: 'Directed sprint planning, task decomposition, and code reviews as Team Leader — unblocking teammates and aligning engineering milestones with team goals.',
          vi: 'Điều phối kế hoạch sprint, phân rã công việc và review mã nguồn ở vai trò Team Leader — tháo gỡ điểm nghẽn và bám sát mục tiêu của nhóm.',
        },
        {
          en: 'Supported and mentored teammates in clean coding practices, algorithmic problem solving, and collaborative web engineering workflows.',
          vi: 'Đồng hành và hỗ trợ thành viên về thực hành viết mã sạch, giải quyết bài toán thuật toán và quy trình phát triển web theo nhóm.',
        },
      ],
      tags: ['Software Engineering', 'Team Leadership', 'Fullstack Development', 'Code Review', 'Sprint Delivery'],
    },
  ],

  marqueeKeywords: [
    'FULLSTACK ARCHITECTURE',
    'VIETNAMESE LLM HALLUCINATION DETECTION',
    'MULTI-AGENT WORKFLOWS',
    'ITOJ ONLINE JUDGE',
    'TEAM LEADERSHIP',
    'EXPLAINABLE AI',
    'INTERACTIVE WEB CRAFT',
  ],

  projectsSection: {
    eyebrow: {
      en: '04 / SELECTED WORKS & AI RESEARCH',
      vi: '04 / DỰ ÁN TIÊU BIỂU & NGHIÊN CỨU AI',
    },
    heading: {
      en: 'Research rigor paired with end-to-end product execution.',
      vi: 'Chiều sâu nghiên cứu AI song hành cùng năng lực triển khai sản phẩm đầu-cuối.',
    },
    intro: {
      en: 'Three flagship works spanning explainable NLP research, autonomous multi-agent web orchestration, and AI-guided competitive programming education. Select any plate to inspect the full architecture.',
      vi: 'Ba dấu ấn tiêu biểu trải dài từ nghiên cứu NLP minh bạch, nền tảng web đa tác tử tự động đến hệ thống chấm bài lập trình tích hợp AI hướng dẫn học. Bấm vào từng dự án để xem chi tiết kiến trúc.',
    },
    inspectCta: {
      en: 'Inspect Case Study',
      vi: 'Xem chi tiết kiến trúc',
    },
    drawerLabels: {
      problem: { en: 'Context & Challenge', vi: 'Bài toán & Thách thức' },
      architecture: { en: 'Architecture & Methodology', vi: 'Kiến trúc & Phương pháp' },
      highlights: { en: 'Key Contributions', vi: 'Đóng góp nổi bật' },
      stack: { en: 'Technologies & Methods', vi: 'Công nghệ & Phương pháp' },
      links: { en: 'Artifacts & References', vi: 'Tài liệu & Liên kết' },
      close: { en: 'Close case study', vi: 'Đóng chi tiết dự án' },
    },
  },

  projects: [
    {
      id: 'vietnamese-hallucination-detection',
      number: '01',
      diagram: 'hallucination',
      category: {
        en: 'AI / NLP Research Paper',
        vi: 'Bài báo Nghiên cứu AI / NLP',
      },
      year: '2025—2026',
      title: {
        en: 'Fine-grained Claim Verification for Explainable Vietnamese Hallucination Detection',
        vi: 'Phát hiện và giải thích ảo giác trong câu trả lời của mô hình ngôn ngữ lớn tiếng Việt bằng kiểm chứng mệnh đề đa mức độ',
      },
      subtitle: {
        en: '8-step claim extraction, hybrid retrieval & 5-level ordinal verification for Vietnamese LLMs',
        vi: 'Quy trình 8 bước tách mệnh đề, truy xuất kết hợp & kiểm chứng thứ bậc 5 mức độ cho LLM tiếng Việt',
      },
      summary: {
        en: 'An 8-step explainable verification pipeline that decomposes Vietnamese LLM outputs into atomic claims, retrieves top-k source evidence via BM25 + multilingual embeddings, classifies 5 ordinal support levels with a PhoBERT/XLM-R cross-encoder, localizes hallucinated spans, and maps final verdicts onto ViHallu intrinsic/extrinsic labels.',
        vi: 'Hệ thống kiểm chứng giải thích 8 bước tách câu trả lời LLM tiếng Việt thành mệnh đề nguyên tử, truy xuất bằng chứng bằng BM25 kết hợp embedding đa ngôn ngữ, phân loại 5 mức độ hỗ trợ có thứ bậc bằng cross-encoder PhoBERT/XLM-R, định vị đúng đoạn văn ảo giác và ánh xạ sang nhãn chuẩn ViHallu.',
      },
      problem: {
        en: 'Large Language Models frequently produce plausible yet factually unsupported statements in Vietnamese. Coarse passage-level binary detectors fail to distinguish nuanced degrees of factual drift, localize which exact span is hallucinated, or explain intrinsic vs. extrinsic errors.',
        vi: 'Các mô hình ngôn ngữ lớn thường tạo ra câu trả lời tiếng Việt nghe rất trôi chảy nhưng sai lệch sự thật. Bộ phát hiện nhị phân ở mức toàn đoạn văn không phân biệt được mức độ sai lệch tinh tế, không định vị được đoạn văn gây ảo giác và không giải thích rõ ảo giác nội tại hay ngoại lai.',
      },
      architecture: {
        en: 'Step 1 extracts atomic claims via few-shot 3–8B open-source LLMs (evaluated on 200 annotated answers); Step 2 retrieves top-k evidence combining BM25 and multilingual embeddings; Step 3 encodes (claim, evidence) pairs with a PhoBERT / XLM-R cross-encoder; Step 4 classifies 5 ordered support levels comparing cross-entropy vs. ordinal loss; Step 5 computes weighted severity s = Σ p(label) × w(label) (w ∈ {0, 0.25, 0.5, 0.75, 1}); Step 6 flags claims with s ≥ τ and maps them back to source spans; Step 7 aggregates answer-level scores (max, mean, weighted mean); Step 8 maps thresholds to ViHallu labels (Contradicted → Intrinsic, Unsupported → Extrinsic) with explanations.',
        vi: 'Bước 1 tách mệnh đề nguyên tử bằng LLM mã nguồn mở 3–8B (prompt có ví dụ, đánh giá trên 200 câu trả lời gán tay); Bước 2 truy xuất top-k câu bằng chứng kết hợp BM25 và embedding đa ngôn ngữ; Bước 3 biểu diễn cặp (mệnh đề, bằng chứng) bằng cross-encoder PhoBERT / XLM-R; Bước 4 phân loại 5 mức hỗ trợ có thứ bậc (so sánh cross-entropy với ordinal loss); Bước 5 tính điểm nghiêm trọng s = Σ p(nhãn) × w(nhãn) với w = 0; 0.25; 0.5; 0.75; 1; Bước 6 định vị mệnh đề có s ≥ τ về đoạn văn tương ứng; Bước 7 gộp điểm câu trả lời (max, mean, weighted mean); Bước 8 đối chiếu ngưỡng và ánh xạ sang nhãn ViHallu (Contradicted → ảo giác nội tại, Unsupported → ảo giác ngoại lai) kèm giải thích.',
      },
      highlights: [
        {
          en: 'Combines hybrid BM25 + multilingual dense retrieval with a fine-tuned PhoBERT / XLM-R cross-encoder and 5-level ordinal loss capturing ordered factual support.',
          vi: 'Kết hợp truy xuất lai BM25 + embedding đa ngôn ngữ với cross-encoder PhoBERT / XLM-R và hàm mất mát thứ bậc 5 mức độ.',
        },
        {
          en: 'Computes calibrated claim severity scores s = Σ p·w and maps claims exceeding validation threshold τ back to exact answer spans for interpretable diagnostics.',
          vi: 'Tính điểm nghiêm trọng có trọng số s = Σ p·w và ánh xạ ngược các mệnh đề vượt ngưỡng τ về đúng đoạn văn trong câu trả lời.',
        },
        {
          en: 'Benchmarks max, mean, and weighted-mean answer aggregation and aligns final decisions with ViHallu intrinsic/extrinsic taxonomy.',
          vi: 'So sánh 3 chiến lược gộp điểm câu trả lời (lớn nhất, trung bình, trung bình trọng số) và ánh xạ kết luận sang hệ nhãn ViHallu nội tại / ngoại lai.',
        },
      ],
      metrics: [
        { label: { en: 'Pipeline', vi: 'Quy trình' }, value: '8 steps' },
        { label: { en: 'Verification', vi: 'Phân loại' }, value: '5 Ordinal' },
        { label: { en: 'Benchmark', vi: 'Chuẩn đánh giá' }, value: 'ViHallu' },
      ],
      stack: ['PhoBERT / XLM-R', 'BM25 + Embeddings', '3–8B LLMs', 'Ordinal Loss', 'PyTorch', 'ViHallu'],
      links: [
        // TODO: Replace href with paper/preprint URL when published
        { label: { en: 'Request Paper / Preprint', vi: 'Yêu cầu Bài báo / Preprint' }, href: '#contact', kind: 'paper' },
      ],
    },
    {
      id: 'multi-agent-workspace',
      number: '02',
      diagram: 'multi-agent',
      category: {
        en: 'Agentic AI · Fullstack Platform',
        vi: 'AI Đa tác tử · Nền tảng Fullstack',
      },
      year: '2025—2026',
      title: {
        en: 'Multi-Agent End-to-End Workspace Platform',
        vi: 'Website Multi-Agent hỗ trợ làm việc End-to-End',
      },
      subtitle: {
        en: 'Collaborative web environment orchestrating specialized AI agents from planning to final delivery',
        vi: 'Nền tảng web điều phối nhiều tác tử AI chuyên biệt xuyên suốt từ lập kế hoạch đến hoàn thiện đầu ra',
      },
      summary: {
        en: 'A fullstack web application that coordinates specialized AI agents across the complete work lifecycle — planning tasks, researching context, generating artifacts, and reviewing quality with live streaming visibility and human-in-the-loop control.',
        vi: 'Ứng dụng web fullstack điều phối đội ngũ tác tử AI chuyên biệt theo quy trình làm việc đầu-cuối — từ phân tích yêu cầu, lập kế hoạch, thực thi tạo kết quả đến tự kiểm duyệt chất lượng với tiến độ trực quan theo thời gian thực.',
      },
      problem: {
        en: 'Single-prompt chat interfaces break down on complex, multi-step professional workflows that require structured decomposition, tool execution, state persistence, and transparent progress tracking.',
        vi: 'Giao diện chat đơn luồng truyền thống dễ mất ngữ cảnh và thiếu kiểm soát khi xử lý các đầu việc phức tạp nhiều bước đòi hỏi phân rã nhiệm vụ, sử dụng công cụ và theo dõi trạng thái liên tục.',
      },
      architecture: {
        en: 'Built as a stateful fullstack orchestration workspace: a Planner agent converts user objectives into a directed task graph dispatched to specialized worker agents (Research, Execution, Verification), streaming structured events over real-time channels to a responsive editorial UI where users can inspect, pause, or steer every step.',
        vi: 'Xây dựng theo kiến trúc điều phối có trạng thái: tác tử Lập kế hoạch chuyển mục tiêu người dùng thành đồ thị nhiệm vụ phân phối cho các tác tử chuyên trách (Nghiên cứu, Thực thi, Kiểm chứng), truyền sự kiện thời gian thực lên giao diện web để người dùng quan sát và can thiệp ở mọi bước.',
      },
      highlights: [
        {
          en: 'End-to-end multi-agent pipeline connecting task decomposition, tool usage, inter-agent handoffs, and quality verification.',
          vi: 'Quy trình multi-agent đầu-cuối nối liền phân rã công việc, gọi công cụ, chuyển giao giữa các agent và kiểm duyệt đầu ra.',
        },
        {
          en: 'Real-time streaming workflow interface visualizing agent states, intermediate artifacts, and human-in-the-loop checkpoints.',
          vi: 'Giao diện theo dõi trực tiếp theo thời gian thực hiển thị trạng thái từng agent, sản phẩm trung gian và điểm duyệt của người dùng.',
        },
        {
          en: 'Modular fullstack backend supporting persistent sessions, extensible agent roles, and resilient error recovery.',
          vi: 'Backend fullstack theo module hỗ trợ lưu trữ phiên làm việc, dễ dàng mở rộng vai trò agent mới và phục hồi lỗi ổn định.',
        },
      ],
      metrics: [
        { label: { en: 'Workflow', vi: 'Quy trình' }, value: 'End-to-End' },
        { label: { en: 'Coordination', vi: 'Điều phối' }, value: 'Multi-Agent' },
        { label: { en: 'UX Mode', vi: 'Trải nghiệm' }, value: 'Real-time' },
      ],
      stack: ['TypeScript', 'React', 'Node.js / Python', 'Multi-Agent Systems', 'LLM Orchestration', 'Streaming APIs'],
      links: [
        // TODO: Replace href with repository or live demo URL
        { label: { en: 'Request Walkthrough / Demo', vi: 'Yêu cầu Demo / Trao đổi' }, href: '#contact', kind: 'github' },
      ],
    },
    {
      id: 'itoj-online-judge',
      number: '03',
      diagram: 'itoj',
      category: {
        en: 'Systems · EdTech AI Platform',
        vi: 'Hệ thống · Nền tảng Học tập AI',
      },
      year: '2024—2025',
      title: {
        en: 'ITOJ — AI-Guided Online Judge',
        vi: 'ITOJ — Hệ thống Online Judge tích hợp AI hướng dẫn học',
      },
      subtitle: {
        en: 'Automated algorithmic code evaluation paired with Socratic AI tutoring',
        vi: 'Chấm bài lập trình tự động kết hợp gia sư AI dẫn dắt tư duy thuật toán',
      },
      summary: {
        en: 'An interactive fullstack online judge platform that compiles and evaluates programming submissions against structured test suites while integrating an AI learning mentor that diagnoses logic bugs and guides learners without spoiling full solutions.',
        vi: 'Nền tảng online judge fullstack tự động biên dịch và chấm mã nguồn qua bộ test tiêu chuẩn, đồng thời tích hợp trợ lý AI phân tích lỗi tư duy và gợi ý từng bước giúp người học tự hoàn thiện lời giải.',
      },
      problem: {
        en: 'Traditional online judges only return terse verdicts like "Wrong Answer" or "Time Limit Exceeded", leaving beginners stuck without actionable pedagogical feedback — while naive chatbots simply hand over copy-paste answers.',
        vi: 'Các hệ thống chấm bài truyền thống chỉ trả về kết quả khô khan như "Wrong Answer" hay "Time Limit Exceeded" khiến người học bế tắc; ngược lại, chatbot thông thường lại dễ đưa thẳng đáp án làm mất đi giá trị rèn luyện tư duy.',
      },
      architecture: {
        en: 'Combines a responsive web code editor, problem bank, and isolated submission judging pipeline with a context-aware AI tutor service. Using the problem statement, learner code, and verdict telemetry (WA/TLE/RE), the AI generates progressive Socratic hints and complexity explanations.',
        vi: 'Kết hợp trình soạn thảo mã nguồn trên web, kho bài tập và luồng chấm bài cô lập với dịch vụ gia sư AI hiểu ngữ cảnh. Dựa trên đề bài, code của học viên và kết quả chấm (WA/TLE/RE), AI đưa ra gợi ý dẫn dắt từng bước và phân tích độ phức tạp.',
      },
      highlights: [
        {
          en: 'Fullstack judge workflow handling problem browsing, code submission, automated test verdicts, and submission history.',
          vi: 'Quy trình online judge hoàn chỉnh từ duyệt đề bài, nộp code, chấm test tự động đến lưu trữ lịch sử bài làm.',
        },
        {
          en: 'Context-aware AI tutor calibrated to diagnose algorithmic edge cases and give progressive learning hints instead of raw spoilers.',
          vi: 'Trợ lý AI nhận diện trường hợp biên thuật toán và gợi mở từng bước theo phương pháp sư phạm thay vì giải hộ.',
        },
        {
          en: 'Clean, distraction-free coding & feedback interface optimized across desktop and tablet study workflows.',
          vi: 'Giao diện viết code và nhận phản hồi tập trung, tối ưu trải nghiệm học tập trên máy tính và máy tính bảng.',
        },
      ],
      metrics: [
        { label: { en: 'Platform', vi: 'Nền tảng' }, value: 'ITOJ' },
        { label: { en: 'Execution', vi: 'Chấm bài' }, value: 'Auto Judge' },
        { label: { en: 'AI Role', vi: 'Vai trò AI' }, value: 'Socratic Tutor' },
      ],
      stack: ['Fullstack Web', 'Online Judge', 'Sandboxed Execution', 'AI Tutoring', 'Algorithms', 'REST / WebSockets'],
      links: [
        // TODO: Replace href with live ITOJ platform URL
        { label: { en: 'Request Platform Overview', vi: 'Yêu cầu Tổng quan Hệ thống' }, href: '#contact', kind: 'live' },
      ],
    },
  ],

  skills: {
    eyebrow: {
      en: '05 / TECHNICAL ARCHITECTURE',
      vi: '05 / KIẾN TRÚC KỸ NĂNG & CÔNG NGHỆ',
    },
    heading: {
      en: 'A full-spectrum toolkit from kinetic interfaces to AI pipelines.',
      vi: 'Bộ công cụ toàn diện từ giao diện giàu chuyển động đến hệ thống AI.',
    },
    intro: {
      en: 'Organized by engineering layer — combining precision front-end craft, scalable backend architecture, and practical AI/LLM research.',
      vi: 'Phân tầng theo kiến trúc kỹ thuật — kết hợp độ tinh xảo ở giao diện, nền tảng backend mở rộng tốt và nghiên cứu AI/LLM thực chiến.',
    },
    categories: [
      {
        id: 'frontend',
        index: 'A1',
        title: { en: 'Frontend & Creative Web', vi: 'Frontend & Web Sáng tạo' },
        subtitle: { en: 'Responsive UI, typography & 60fps motion', vi: 'Giao diện responsive, typography & chuyển động 60fps' },
        items: ['TypeScript', 'React / Next.js', 'Tailwind CSS', 'GSAP & ScrollTrigger', 'HTML5 Canvas / SVG', 'Responsive Systems'],
      },
      {
        id: 'backend',
        index: 'A2',
        title: { en: 'Backend & Systems', vi: 'Backend & Hệ thống' },
        subtitle: { en: 'APIs, execution pipelines & data stores', vi: 'API, luồng xử lý & cơ sở dữ liệu' },
        items: ['Node.js & Express', 'Python & FastAPI', 'PostgreSQL & MongoDB', 'Redis & Queues', 'Docker & Sandboxing', 'REST & Streaming'],
      },
      {
        id: 'ai-research',
        index: 'A3',
        title: { en: 'AI / LLM & Research', vi: 'AI / LLM & Nghiên cứu' },
        subtitle: { en: 'Verification, agents & NLP evaluation', vi: 'Kiểm chứng, đa tác tử & đánh giá NLP' },
        items: ['PyTorch & Transformers', 'LLM Hallucination Detection', 'Claim Verification & RAG', 'Multi-Agent Orchestration', 'Prompt & Eval Engineering', 'Vietnamese NLP'],
      },
      {
        id: 'leadership',
        index: 'A4',
        title: { en: 'Team Leadership & Delivery', vi: 'Dẫn dắt Nhóm & Triển khai' },
        subtitle: { en: 'Hands-on engineering & team coordination', vi: 'Phát triển phần mềm & điều phối nhóm' },
        items: ['Team Leadership', 'System Design', 'Code Review & Mentoring', 'Git & CI/CD Workflows', 'Agile Sprint Delivery', 'Technical Documentation'],
      },
    ],
  },

  contact: {
    eyebrow: {
      en: '06 / CONTACT & COLLABORATION',
      vi: '06 / LIÊN HỆ & CƠ HỘI HỢP TÁC',
    },
    heading: {
      en: 'Let’s build something remarkable together.',
      vi: 'Cùng kiến tạo những sản phẩm đột phá.',
    },
    subheading: {
      en: 'Currently exploring Fullstack Software Engineer and AI Engineer roles where strong product craftsmanship meets meaningful engineering challenges.',
      vi: 'Hiện đang tìm kiếm cơ hội ở vị trí Fullstack Software Engineer và AI Engineer — nơi sự chỉn chu của sản phẩm song hành cùng các bài toán kỹ thuật giàu chiều sâu.',
    },
    copyEmail: {
      en: 'Copy Email',
      vi: 'Sao chép Email',
    },
    copied: {
      en: 'Email Copied!',
      vi: 'Đã sao chép Email!',
    },
    downloadCv: {
      en: 'Request / Download CV',
      vi: 'Tải / Yêu cầu CV',
    },
    backToTop: {
      en: 'Back to 01 / Top',
      vi: 'Về 01 / Đầu trang',
    },
    colophon: {
      en: '© 2026 Dylan Nguyen · Ho Chi Minh City, Vietnam.',
      vi: '© 2026 Dylan Nguyen · TP. Hồ Chí Minh, Việt Nam.',
    },
  },
};
