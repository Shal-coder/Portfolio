export type ProjectCategory = 'Web App' | 'Mobile App' | 'Academic' | 'Personal';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  group: 'Featured' | 'Academic' | 'Personal';
  year: string;
  featured: boolean;
  status: string;
  role: string;
  problem: string;
  solution: string;
  features: string[];
  techStack: string[];
  liveUrl?: string;
  repoUrl?: string;
  coverImage?: ProjectScreenshot;
  screenshots: ProjectScreenshot[];
}

/**
 * Edit this file to add, remove, or update projects without touching any UI component.
 * Featured projects match the local repositories; academic & personal projects match Tinsae's CV.
 */
export const projects: Project[] = [
  {
    slug: 'moms',
    title: 'MOMS: Manufacturing Operations Management System',
    summary:
      'A multi-tenant Flutter application that gives small and mid-sized manufacturers a unified platform for production planning, bills of materials, machine management, and maintenance tracking.',
    category: 'Mobile App',
    group: 'Featured',
    year: 'In Development',
    featured: true,
    status: 'Active Project',
    role: 'Software Engineer / Developer',
    problem:
      'Small and mid-sized manufacturers often juggle spreadsheets and disconnected tools for production plans, raw-material stock, bills of materials (BOM), machine availability, and maintenance logs—leading to stock shortfalls, costing errors, and limited operational visibility.',
    solution:
      'Designed a multi-tenant Flutter application using Clean Architecture and the repository pattern, backed by decimal-safe Quantity and minor-unit Money value types, FIFO batch inventory services, multi-level BOM/MRP planning logic, job and process costing modules, and audit-logged permission checks.',
    features: [
      'Decimal-safe Quantity (with UoM conversions), minor-unit Money, and UTC DateTime domain models',
      'FIFO batch inventory allocation with quarantine/expiry skipping, low-stock and near-expiry alerts, and audited overrides',
      'Multi-level BOM explosion with circular-reference detection, MRP net requirements, and capacity checks',
      'Job order and process costing with overhead allocation bases, variance tracking, and maintenance cost routing',
      'Optimistic-locking repository layer separating UI pages cleanly from data access',
    ],
    techStack: ['Flutter', 'Dart', 'Riverpod', 'GoRouter', 'Clean Architecture', 'UML', 'RBAC'],
    coverImage: {
      src: '/images/moms.jpg',
      alt: 'Concept preview of MOMS Manufacturing Operations Management System on tablet and phone',
      caption:
        'Concept preview for MOMS — replace /public/images/moms.jpg with real app screenshots anytime.',
      width: 1344,
      height: 756,
    },
    screenshots: [
      {
        src: '/images/moms.jpg',
        alt: 'MOMS tablet and mobile operations interface concept',
        caption: 'Multi-tenant Flutter application concept across tablet and mobile viewports.',
        width: 1344,
        height: 756,
      },
    ],
  },
  {
    slug: 'atelier-bloom',
    title: 'Atelier Bloom: A Multi-Vendor Flower Marketplace',
    summary:
      'An online marketplace connecting customers with local flower shops, offering ready-made bouquets, online customization, and custom design requests with shop quotations.',
    category: 'Web App',
    group: 'Featured',
    year: 'Full-Stack',
    featured: true,
    status: 'Completed',
    role: 'Full-Stack Developer',
    problem:
      'Customers looking for bespoke floral arrangements typically rely on fragmented messaging with individual shops, while independent florists lack a shared online platform to manage stem inventory, custom quotes, delivery radii, and order progress in one place.',
    solution:
      'Built a full-stack multi-vendor marketplace with React, Vite, TanStack Query, Node.js, Express, Prisma, PostgreSQL, and Socket.IO with separate roles for customers, shop owners, and administrators. Supports three ordering paths—ready-made bouquets, online bouquet customization, and bespoke quote negotiation over live chat—secured with rotating JWT refresh cookies.',
    features: [
      'Three ordering workflows: direct ready-made purchase, custom bouquet builder with real-time pricing, and bespoke quote requests with reference photos',
      'Real-time customer-to-florist chat and live updates powered by Socket.IO',
      'Stateless JWT access tokens paired with rotating httpOnly refresh tokens and RBAC (CUSTOMER, SHOP_OWNER, ADMIN)',
      'Atomic Prisma transactions for stem inventory deduction/restoration and audited order status transitions',
      'Haversine proximity search for discovering shops and validating delivery radii',
      'Swagger/OpenAPI documentation, Zod validation, Cloudinary uploads, and Vitest test coverage',
    ],
    techStack: [
      'React',
      'TypeScript',
      'Node.js',
      'Express',
      'Prisma',
      'PostgreSQL',
      'Socket.IO',
      'Zod',
    ],
    repoUrl: 'https://github.com/Shal-coder/Flower-Shop',
    coverImage: {
      src: '/images/atelier-bloom.jpg',
      alt: 'Concept preview of Atelier Bloom multi-vendor flower marketplace',
      caption:
        'Concept preview for Atelier Bloom — replace /public/images/atelier-bloom.jpg with real screenshots anytime.',
      width: 1344,
      height: 756,
    },
    screenshots: [
      {
        src: '/images/atelier-bloom.jpg',
        alt: 'Atelier Bloom floral marketplace storefront and custom stem builder concept',
        caption: 'Multi-vendor floral marketplace concept with bouquets and stem customization.',
        width: 1344,
        height: 756,
      },
    ],
  },
  {
    slug: 'haramaya-tourism-hotel-platform',
    title: 'Haramaya Tourism & Hotel Management Platform',
    summary:
      "A web platform for Haramaya University's Tourism Development and Hotel Management department, centralizing information, services, and engagement for students, staff, and visitors.",
    category: 'Web App',
    group: 'Featured',
    year: 'Full-Stack',
    featured: true,
    status: 'Completed / Local Setup Ready',
    role: 'Full-Stack Developer & Architect',
    problem:
      'Departmental information, student submissions, governance workflows, and peer Q&A are frequently scattered across ad-hoc channels, making it harder for students, staff, and visitors to access verified resources in their preferred language.',
    solution:
      'Implemented a modular monolith in Next.js, TypeScript, Tailwind CSS, Prisma, and PostgreSQL derived strictly from SRS/SDD specifications and 35 PlantUML diagrams. Separated the domain into 6 isolated modules with enforced dependency boundaries, multi-locale routing (en, am, om, so, fr), and Argon2id + JWT authentication.',
    features: [
      'Six isolated modules (identity, governance, managed content, submission library, ask-a-senior, and platform services) enforced with dependency-cruiser',
      'Five-language internationalization (English, Amharic, Afaan Oromo, Somali, French) via next-intl',
      'Argon2id password hashing, JWT access/refresh token pairs, and multi-role governance permissions',
      'Structured file uploads with configurable size limits, MIME allowlists, and basic signature validation',
      'Docker Compose PostgreSQL setup plus unit, integration, and end-to-end tests with Vitest and Playwright',
    ],
    techStack: [
      'Next.js',
      'TypeScript',
      'React',
      'Tailwind CSS',
      'Prisma',
      'PostgreSQL',
      'PlantUML',
      'Docker',
      'Playwright',
      'Vitest',
    ],
    coverImage: {
      src: '/images/haramaya-tourism.jpg',
      alt: 'Concept preview of Haramaya Tourism and Hotel Management Platform on laptop',
      caption:
        'Concept preview for Haramaya Tourism & Hotel Management Platform — replace /public/images/haramaya-tourism.jpg with real screenshots anytime.',
      width: 1344,
      height: 756,
    },
    screenshots: [
      {
        src: '/images/haramaya-tourism.jpg',
        alt: 'Haramaya Tourism and Hotel Management web portal concept on laptop',
        caption:
          'Multilingual department portal concept combining hospitality visuals and resources.',
        width: 1344,
        height: 756,
      },
    ],
  },
  {
    slug: 'biier-amharic-literature',
    title: 'Biier (Amharic Literature App)',
    summary:
      'An application that gives users access to and exploration of Amharic literary works through an interactive digital platform.',
    category: 'Academic',
    group: 'Academic',
    year: 'Academic Project',
    featured: false,
    status: 'Completed',
    role: 'Developer',
    problem:
      'Readers interested in Amharic literary works often lack a dedicated, interactive digital platform for discovering and reading literature in one organized place.',
    solution:
      'Developed Biier as an interactive digital platform focused on organizing and presenting Amharic literary works for convenient access and exploration.',
    features: [
      'Digital access to Amharic literary works',
      'Interactive browsing and exploration experience',
    ],
    techStack: [],
    screenshots: [],
  },
  {
    slug: 'epms-payroll',
    title: 'EPMS (Employee Payroll Management System)',
    summary:
      'A PHP-based system that automates employee record management, salary calculation, and payroll processing.',
    category: 'Academic',
    group: 'Academic',
    year: 'Academic Project',
    featured: false,
    status: 'Completed',
    role: 'Developer',
    problem:
      'Manual employee record tracking and salary calculation are time-consuming and prone to calculation errors.',
    solution:
      'Built a PHP-based payroll management system that centralizes employee records and automates salary calculation and payroll processing.',
    features: [
      'Employee record management',
      'Automated salary calculation',
      'Structured payroll processing workflow',
    ],
    techStack: ['PHP'],
    screenshots: [],
  },
  {
    slug: 'secure-ecommerce-system',
    title: 'Secure E-Commerce System',
    summary:
      'An online store with product management, user authentication, and secure online transactions.',
    category: 'Academic',
    group: 'Academic',
    year: 'Academic Project',
    featured: false,
    status: 'Completed',
    role: 'Developer',
    problem:
      'Online storefronts need reliable product catalog management, protected user accounts, and trustworthy checkout flows.',
    solution:
      'Developed a secure e-commerce web system combining product management, user authentication, and protected transaction handling.',
    features: [
      'Product catalog and management',
      'User authentication and account access',
      'Secure online transaction flow',
    ],
    techStack: [],
    screenshots: [],
  },
  {
    slug: 'student-academic-management',
    title: 'Student Academic Management System',
    summary:
      'A system to manage student records, course enrollment, grades, and academic performance tracking.',
    category: 'Academic',
    group: 'Academic',
    year: 'Academic Project',
    featured: false,
    status: 'Completed',
    role: 'Developer',
    problem:
      'Academic departments need a unified record system to track student profiles, enrollments, grades, and performance over time.',
    solution:
      'Built an academic management system consolidating student records, course enrollment workflows, grade entry, and academic performance tracking.',
    features: [
      'Student record management',
      'Course enrollment tracking',
      'Grade recording and academic performance tracking',
    ],
    techStack: [],
    screenshots: [],
  },
  {
    slug: 'tiyo-web-reading',
    title: 'Tiyo Web Reading Application',
    summary:
      'A web-based reading platform that provides easy access to digital books and reading materials.',
    category: 'Personal',
    group: 'Personal',
    year: 'Personal Project',
    featured: false,
    status: 'Completed',
    role: 'Developer',
    problem:
      'Readers benefit from a simple, browser-accessible library to reach digital books and study materials from any device.',
    solution:
      'Developed a web-based reading platform designed to make discovering and accessing digital books and reading materials straightforward.',
    features: [
      'Web-based access to digital books',
      'Organized reading materials for easy browsing',
    ],
    techStack: [],
    screenshots: [],
  },
  {
    slug: 'hucisa-anti-drug-awareness',
    title: 'HUCISA Anti-Drug Awareness Platform',
    summary:
      'A digital platform to promote drug awareness and share educational resources with the community.',
    category: 'Personal',
    group: 'Personal',
    year: 'Community Project',
    featured: false,
    status: 'Completed',
    role: 'Developer',
    problem:
      'Awareness initiatives need an accessible central space to share reliable educational material and reach students and community members effectively.',
    solution:
      'Developed a digital awareness platform focused on publishing educational resources and supporting community anti-drug outreach.',
    features: ['Educational resource sharing', 'Community-oriented awareness content hub'],
    techStack: [],
    screenshots: [],
  },
];

export const projectCategories: Array<'All' | ProjectCategory> = [
  'All',
  'Web App',
  'Mobile App',
  'Academic',
  'Personal',
];

export function getAllTechTags(): string[] {
  const set = new Set<string>();
  for (const project of projects) {
    for (const tech of project.techStack) {
      set.add(tech);
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
