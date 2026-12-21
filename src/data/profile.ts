export interface SocialLink {
  label: string;
  href: string;
  kind: 'github' | 'linkedin' | 'email' | 'phone' | 'telegram' | 'twitter';
  /** Display handle shown on the contact page and footer */
  handle: string;
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  institution?: string;
  degree: string;
  period: string;
  location: string;
  details: string[];
}

export interface LanguageItem {
  name: string;
  proficiency: string;
}

export interface TimelineItem {
  type: 'experience' | 'education' | 'certification' | 'achievement';
  title: string;
  organization: string;
  period: string;
  description: string;
}

export interface ProfileData {
  name: string;
  shortName: string;
  initials: string;
  title: string;
  availability: string;
  location: string;
  email: string;
  phone: string;
  phoneHref: string;
  shortBio: string;
  storyHeading: string;
  story: string[];
  cvPath: string;
  cvLabel: string;
  languages: LanguageItem[];
  interests: string[];
  socials: SocialLink[];
  skillGroups: SkillGroup[];
  education: EducationItem[];
  timeline: TimelineItem[];
}

/**
 * Edit this file to update personal details, links, skills, education,
 * languages, interests, and timeline items without touching any UI component.
 */
export const profile: ProfileData = {
  name: 'Tinsae Birhanu',
  shortName: 'Tinsae',
  initials: 'TB',
  title: 'Software Engineer · 4th-Year Software Engineering Student',
  availability: 'Open to internships, freelance, and junior developer roles',
  location: 'Addis Ababa, Ethiopia',
  email: 'ltinsaebirhanu@gmail.com',
  phone: '+251 929 889 022',
  phoneHref: 'tel:+251929889022',
  shortBio:
    "I'm Tinsae, a software engineering student who builds practical, user-focused apps, from mobile to web. I enjoy turning real business problems into clean working software.",
  storyHeading: 'Turning Ideas Into Meaningful Software.',
  story: [
    "I'm Tinsae, a fourth-year Software Engineering student at Haramaya University with a strong interest in software development and technology. I enjoy designing and building applications that solve practical problems and create meaningful user experiences.",
    "I'm particularly interested in web and mobile development, continuously improving my skills through hands-on projects and exploring new technologies. I believe good software is not just about writing code, but about understanding problems and creating solutions that are useful, reliable, and easy to use.",
  ],
  cvPath: '/cv.pdf',
  cvLabel: 'Download CV',
  languages: [
    { name: 'English', proficiency: 'Fluent' },
    { name: 'Amharic', proficiency: 'Native' },
  ],
  interests: [
    'Software Development',
    'Web and Mobile Development',
    'UI/UX Design',
    'Artificial Intelligence',
    'Problem Solving & Team Collaboration',
    'Reading',
  ],
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/Shal-coder',
      kind: 'github',
      handle: 'github.com/Shal-coder',
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/tinsaebirhanu-934b6b319',
      kind: 'linkedin',
      handle: 'linkedin.com/in/tinsaebirhanu-934b6b319',
    },
    {
      label: 'Email',
      href: 'mailto:ltinsaebirhanu@gmail.com',
      kind: 'email',
      handle: 'ltinsaebirhanu@gmail.com',
    },
    {
      label: 'Phone',
      href: 'tel:+251929889022',
      kind: 'phone',
      handle: '+251 929 889 022',
    },
  ],
  skillGroups: [
    {
      category: 'Frontend Development',
      description: 'Responsive, mobile-first web interfaces and modern component frameworks.',
      items: [
        'HTML5',
        'CSS3',
        'JavaScript (ES6+)',
        'TypeScript',
        'React.js',
        'Next.js',
        'Bootstrap',
        'Tailwind CSS',
        'Vite',
      ],
    },
    {
      category: 'Mobile Development',
      description:
        'Cross-platform Flutter apps built with clean architecture and state management.',
      items: [
        'Flutter',
        'Dart',
        'Riverpod',
        'GoRouter',
        'Clean Architecture',
        'Repository Pattern',
      ],
    },
    {
      category: 'Backend & Databases',
      description: 'Modular APIs, authentication, real-time messaging, and relational data.',
      items: [
        'Node.js',
        'Express',
        'PHP',
        'Python',
        'Prisma',
        'PostgreSQL',
        'SQL Server (SSMS)',
        'Socket.IO',
        'REST APIs',
        'Zod',
      ],
    },
    {
      category: 'UI/UX & Modeling',
      description: 'Wireframing, prototyping, user-centered design, and system modeling.',
      items: ['Wireframing', 'Prototyping', 'User-Centered Design', 'Figma', 'UML', 'PlantUML'],
    },
    {
      category: 'Tools & Workflow',
      description: 'Version control, local environments, automated testing, and security patterns.',
      items: ['Git', 'GitHub', 'VS Code', 'SSMS', 'Docker', 'Vitest', 'Playwright', 'RBAC & JWT'],
    },
  ],
  education: [
    {
      institution: 'Haramaya University',
      degree: 'Bachelor of Science in Software Engineering',
      period: '2016–2020 E.C.',
      location: 'Ethiopia',
      details: [
        'Systems analysis, UML/PlantUML modeling, and clean software architecture.',
        'Hands-on web, mobile, and database engineering projects.',
      ],
    },
    {
      degree: 'Bachelor of Arts in Management (Distance Program)',
      period: '2017–2021 E.C.',
      location: 'Ethiopia',
      details: ['Parallel management studies complementing business-focused software design.'],
    },
  ],
  timeline: [
    {
      type: 'education',
      title: 'Bachelor of Science in Software Engineering',
      organization: 'Haramaya University',
      period: '2016–2020 E.C.',
      description:
        'Studying software engineering with a focus on web and mobile application development, systems analysis, and clean architecture.',
    },
    {
      type: 'education',
      title: 'Bachelor of Arts in Management (Distance Program)',
      organization: 'Distance Program',
      period: '2017–2021 E.C.',
      description:
        'Pursuing management studies alongside software engineering to better understand organizational workflows and business problems.',
    },
    {
      type: 'experience',
      title: 'MOMS — Manufacturing Operations Management System',
      organization: 'Featured Flutter Project',
      period: 'Project',
      description:
        'Developed a multi-tenant Flutter application unifying production planning, bills of materials, machine management, FIFO batch inventory, costing, and maintenance tracking.',
    },
    {
      type: 'experience',
      title: 'Atelier Bloom — Multi-Vendor Flower Marketplace',
      organization: 'Featured Web Project (github.com/Shal-coder/Flower-Shop)',
      period: 'Project',
      description:
        'Built a multi-vendor marketplace with React, Express, Prisma, PostgreSQL, and Socket.IO supporting ready-made purchases, bouquet customization, live chat, and custom quotations.',
    },
    {
      type: 'experience',
      title: 'Haramaya University Tourism & Hotel Management Platform',
      organization: 'Featured Web Project',
      period: 'Project',
      description:
        'Built a multilingual (5-locale) modular monolith Next.js platform centralizing department information, student resources, governance, and community engagement.',
    },
  ],
};
