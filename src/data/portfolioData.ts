export type SectionId = 'about' | 'skills' | 'projects' | 'experience' | 'contact';

export type SkillCategory = 'All' | 'Frontend' | 'Backend' | 'Tools & IT' | 'Training & Design';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  context: string;
  proficiencyLabel: string;
}

export type ProjectCategory = 'All' | 'ASP.NET & Web' | 'ICT & CBT&A' | 'SEO & IT Support';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  summary: string;
  architectureNote: string;
  deliverables: string[];
  techStack: string[];
  visualVariant: 'mvc-portal' | 'cbta-matrix' | 'seo-audit' | 'ict-lab' | 'helpdesk' | 'institute-web';
  livePreviewNote: string;
  repoSlug: string;
}

export interface TimelineEntry {
  id: string;
  type: 'experience' | 'education' | 'training';
  roleOrDegree: string;
  organization: string;
  durationOrYear: string;
  metric?: string;
  description: string;
}

export const PROFILE = {
  name: 'Sondip Roy',
  role: 'Lecturer, ICT',
  tagline: 'ICT Educator, CBT&A Level-4 Trainer & Web Developer',
  location: 'Sylhet, Bangladesh',
  nationality: 'Bangladeshi',
  dob: '10 May, 1995',
  bioShort:
    'ICT Lecturer with a BSc in Computer Science & Engineering from IUBAT and certified CBT&A Level-4 Trainer & Assessor credentials, bridging classroom instruction with ASP.NET MVC, web development, SEO, and IT support.',
  bioExtended: [
    'With over two years of dedicated teaching as an ICT Lecturer at Deokalash Bi-Lateral High School and College and hands-on enterprise technology experience at BRAC, I focus on translating foundational computer science concepts into practical digital fluency.',
    'My technical work centers on building structured web applications using ASP.NET MVC and modern responsive frontend stacks, optimizing institutional visibility through technical SEO, and maintaining reliable IT infrastructure grounded in NTVQF Level-1 support standards.',
    'As a certified Competency-Based Training & Assessment (CBT&A) Level-4 Trainer and Assessor trained at the Bangladesh Korean Technical Training Center in Chattogram, I design outcome-driven learning modules and clear technical evaluation frameworks.',
  ],
  emails: ['sondiproy24@gmail.com', 'sondiproy0909@gmail.com'],
  phones: ['01601608724', '01516761889'],
  facebookUrl: 'https://web.facebook.com/sondip.roy.948/',
  profileImageUrl: '/assets/sondip-profile.jpg',
  cvDownloadUrl: '/assets/aistudio/Sondip_Roy-short_cv__1__5b954f0f.pdf',
  cvFileName: 'Sondip_Roy_CV.pdf',
};

export const HERO_METRICS = [
  {
    value: '2.2+ Yrs',
    label: 'ICT Teaching Experience',
    detail: 'Deokalash Bi-Lateral High School & College',
  },
  {
    value: '3.49 / 4.0',
    label: 'BSc in CSE (IUBAT)',
    detail: 'Computer Science & Engineering, 2018',
  },
  {
    value: 'Level-4',
    label: 'CBT&A Trainer & Assessor',
    detail: 'BKTTC Chattogram Certified',
  },
  {
    value: 'NTVQF L1',
    label: 'IT Support Service',
    detail: 'Hardware, Network & Systems Diagnostics',
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'web-dev',
    name: 'Responsive Web Development',
    category: 'Frontend',
    context: 'Semantic HTML5, modern CSS, accessible multi-device layouts, and interactive UI components.',
    proficiencyLabel: 'Core Practice',
  },
  {
    id: 'react-ts',
    name: 'React & JavaScript',
    category: 'Frontend',
    context: 'Component-driven interfaces, client-side state, form validation, and smooth transitions.',
    proficiencyLabel: 'Applied Stack',
  },
  {
    id: 'tailwind-ui',
    name: 'UI Architecture & Tailwind CSS',
    category: 'Frontend',
    context: 'Mobile-first design systems, light/dark surface contrast, and clean typographic hierarchy.',
    proficiencyLabel: 'Applied Stack',
  },
  {
    id: 'aspnet-mvc',
    name: 'ASP.NET MVC',
    category: 'Backend',
    context: 'Structured Model-View-Controller web applications, routing, Razor views, and business logic.',
    proficiencyLabel: 'Core Practice',
  },
  {
    id: 'csharp-dotnet',
    name: 'C# & .NET Web Architecture',
    category: 'Backend',
    context: 'Server-side controllers, typed data models, authentication flows, and clean form handling.',
    proficiencyLabel: 'Core Practice',
  },
  {
    id: 'sql-data',
    name: 'Relational Database & SQL',
    category: 'Backend',
    context: 'Schema normalization, academic record queries, attendance logs, and structured reporting.',
    proficiencyLabel: 'Applied Stack',
  },
  {
    id: 'seo',
    name: 'Search Engine Optimization (SEO)',
    category: 'Tools & IT',
    context: 'On-page technical audits, semantic metadata, crawl structure, and search visibility tuning.',
    proficiencyLabel: 'Core Practice',
  },
  {
    id: 'it-support',
    name: 'IT Support Service (NTVQF L1)',
    category: 'Tools & IT',
    context: 'Workstation setup, OS troubleshooting, peripheral diagnostics, and institutional lab maintenance.',
    proficiencyLabel: 'Certified',
  },
  {
    id: 'enterprise-ops',
    name: 'Institutional Tech Operations',
    category: 'Tools & IT',
    context: 'Field technology coordination, digital tool onboarding, and user support workflows from BRAC.',
    proficiencyLabel: 'Field Tested',
  },
  {
    id: 'cbta',
    name: 'CBT&A Level-4 Training & Assessment',
    category: 'Training & Design',
    context: 'Competency-based curriculum delivery, practical rubrics, and vocational skill evaluation.',
    proficiencyLabel: 'Certified',
  },
  {
    id: 'ict-pedagogy',
    name: 'ICT Curriculum Design',
    category: 'Training & Design',
    context: 'Structured HSC & secondary ICT modules covering web design, C programming, and number systems.',
    proficiencyLabel: 'Core Practice',
  },
  {
    id: 'accessibility',
    name: 'Accessible Instructional Design',
    category: 'Training & Design',
    context: 'Clear lab worksheets, readable visual diagrams, and learner-first digital guides.',
    proficiencyLabel: 'Applied Stack',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'academic-mvc-portal',
    title: 'Academic Portal & Result Management',
    category: 'ASP.NET & Web',
    year: '2025',
    summary:
      'Structured ASP.NET MVC school portal streamlining student enrollment records, ICT lab attendance, and automated term grade tabulation.',
    architectureNote:
      'Designed around clean Model-View-Controller separation with role-scoped teacher grade entry, printable transcript summaries, and normalized relational tables.',
    deliverables: [
      'Student & batch directory with instant search',
      'Automated GPA calculation and term sheet export',
      'Role-aware faculty attendance and mark entry',
    ],
    techStack: ['ASP.NET MVC', 'C#', 'SQL Server', 'Bootstrap'],
    visualVariant: 'mvc-portal',
    livePreviewNote: 'Interactive architectural blueprint & grade sheet layout preview',
    repoSlug: 'sondip-roy/academic-mvc-portal',
  },
  {
    id: 'cbta-assessment-matrix',
    title: 'CBT&A Competency Assessment Tracker',
    category: 'ICT & CBT&A',
    year: '2025',
    summary:
      'Digital rubric and evidence tracker modeled on CBT&A Level-4 Trainer & Assessor standards for evaluating hands-on trainee competencies.',
    architectureNote:
      'Translates paper-based competency checklists into an interactive verification grid tracking Competent / Not Yet Competent milestones across practical modules.',
    deliverables: [
      'Module-by-module practical rubric evaluation',
      'Trainee evidence log and reassessment scheduling',
      'Clean printable competency summary cards',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'CBT&A Framework'],
    visualVariant: 'cbta-matrix',
    livePreviewNote: 'Competency verification board & rubric matrix preview',
    repoSlug: 'sondip-roy/cbta-competency-tracker',
  },
  {
    id: 'institutional-seo-kit',
    title: 'Institutional SEO & Search Audit Kit',
    category: 'SEO & IT Support',
    year: '2024',
    summary:
      'Technical SEO audit checklist and metadata optimization toolkit built to improve search discoverability and page speed for educational and regional websites.',
    architectureNote:
      'Combines structured OpenGraph/JSON-LD validation, heading hierarchy verification, and Core Web Vitals remediation guidelines.',
    deliverables: [
      'Semantic HTML & heading hierarchy audit',
      'Meta title, description, and OpenGraph validator',
      'Sitemap, canonical, and local search readiness report',
    ],
    techStack: ['Technical SEO', 'HTML5', 'Schema Markup', 'Web Analytics'],
    visualVariant: 'seo-audit',
    livePreviewNote: 'Crawl readiness & on-page diagnostic overview',
    repoSlug: 'sondip-roy/institutional-seo-kit',
  },
  {
    id: 'ict-classroom-companion',
    title: 'Deokalash ICT Lab Curriculum Hub',
    category: 'ICT & CBT&A',
    year: '2024',
    summary:
      'Student-friendly web companion organizing HSC ICT chapters—number systems, logic gates, HTML tables, and C fundamentals—into interactive lab guides.',
    architectureNote:
      'Built for classroom projection and mobile review so students can practice code snippets and review chapter objectives outside lab hours.',
    deliverables: [
      'Chapter-wise interactive HTML & logic exercises',
      'Downloadable practical lab sheets for HSC ICT',
      'High-contrast classroom projection mode',
    ],
    techStack: ['Web Development', 'HTML/CSS', 'JavaScript', 'Pedagogy'],
    visualVariant: 'ict-lab',
    livePreviewNote: 'Interactive HSC ICT lab module & exercise layout',
    repoSlug: 'sondip-roy/ict-lab-curriculum-hub',
  },
  {
    id: 'it-support-desk',
    title: 'Lab Asset & IT Support Ticketing UI',
    category: 'SEO & IT Support',
    year: '2024',
    summary:
      'Workstation inventory and technical incident log reflecting NTVQF IT Support Service Level-1 maintenance routines and field technology operations.',
    architectureNote:
      'Tracks lab computer health, network peripheral status, preventive maintenance cycles, and resolution turnaround times.',
    deliverables: [
      'Workstation hardware & OS diagnostic log',
      'Priority-based incident queue with resolution notes',
      'Preventive lab maintenance schedule view',
    ],
    techStack: ['ASP.NET MVC', 'IT Support', 'Diagnostics', 'SQL'],
    visualVariant: 'helpdesk',
    livePreviewNote: 'Workstation maintenance queue & ticket status view',
    repoSlug: 'sondip-roy/it-support-asset-log',
  },
  {
    id: 'college-web-architecture',
    title: 'Responsive College Information Portal',
    category: 'ASP.NET & Web',
    year: '2023',
    summary:
      'Mobile-first institutional website template featuring notice boards, faculty directories, academic calendars, and fast low-bandwidth loading.',
    architectureNote:
      'Engineered with lightweight assets, WCAG AA typography contrast, and clean navigation tailored for students and guardians on mobile connections.',
    deliverables: [
      'Accessible notice board and academic calendar',
      'Faculty profile directory with department filtering',
      'Lightweight responsive grid optimized for 3G/4G',
    ],
    techStack: ['HTML5', 'Tailwind CSS', 'ASP.NET MVC', 'SEO'],
    visualVariant: 'institute-web',
    livePreviewNote: 'Institutional notice board & directory layout',
    repoSlug: 'sondip-roy/college-info-portal',
  },
];

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: 'exp-deokalash',
    type: 'experience',
    roleOrDegree: 'Lecturer, ICT',
    organization: 'Deokalash Bi-Lateral High School and College',
    durationOrYear: '2.2 Years',
    metric: 'Sylhet, Bangladesh',
    description:
      'Leading Information & Communication Technology lectures, supervising practical computer lab sessions, guiding students in web design and programming fundamentals, and managing digital academic assessments.',
  },
  {
    id: 'exp-brac',
    type: 'experience',
    roleOrDegree: 'Senior Officer, Technology',
    organization: 'BRAC',
    durationOrYear: '0.3 Years',
    metric: 'Technology Operations',
    description:
      'Supported organizational technology workflows, hardware/software troubleshooting, user onboarding, and reliable field IT operations.',
  },
];

export const TRAINING_TIMELINE: TimelineEntry[] = [
  {
    id: 'trn-cbta',
    type: 'training',
    roleOrDegree: 'CBT & A Level-4 Trainer & Assessor Training',
    organization: 'Bangladesh Korean Technical Training Center (BKTTC), Chattogram',
    durationOrYear: '22 Days Intensive',
    metric: 'Certified Level-4',
    description:
      'National competency-based training methodology, structured session planning, learning materials design, and fair practical skill assessment.',
  },
  {
    id: 'trn-ntvqf',
    type: 'training',
    roleOrDegree: 'NTVQF IT Support Service Level-1',
    organization: 'Kurigram Technical Training Center',
    durationOrYear: '04 Months',
    metric: 'NTVQF Certified',
    description:
      'Hands-on hardware assembly, operating system deployment, basic networking, peripheral configuration, and systematic fault diagnosis.',
  },
];

export const EDUCATION_TIMELINE: TimelineEntry[] = [
  {
    id: 'edu-bsc',
    type: 'education',
    roleOrDegree: 'Bachelor of Science (BSc) in Computer Science & Engineering',
    organization: 'International University of Business Agriculture and Technology (IUBAT)',
    durationOrYear: '2018',
    metric: 'CGPA 3.49 / 4.00',
    description:
      'Completed undergraduate degree in Computer Science & Engineering with strong foundations in software engineering, web technologies, databases, and computer systems.',
  },
  {
    id: 'edu-hsc',
    type: 'education',
    roleOrDegree: 'Higher Secondary Certificate (HSC) — Science',
    organization: 'Birganj College',
    durationOrYear: '2012',
    metric: 'GPA 4.50 / 5.00',
    description:
      'Higher secondary concentration in Science, building analytical mathematics and foundational scientific reasoning.',
  },
];
