export const personalInfo = {
  name: 'Do Thanh Dat',
  title: 'Full-Stack Developer & Software Tester',
  email: 'dtdat201202@gmail.com',
  location: 'Ho Chi Minh City, Vietnam',
  availability: 'Open to Developer and QA roles',
  yearsExperience: '2',
  bio: 'I build web apps and REST APIs with React, Vue.js, Node.js, and Laravel. I also design test cases, test web and API workflows, and automate end-to-end checks with Cypress.',
  social: {
    linkedin: 'https://linkedin.com/in/dothanhdat02',
    github: 'https://github.com/codewithdtd',
  },
};

export interface SkillCategory {
  category: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  {
    category: 'Languages & Frameworks',
    skills: ['JavaScript', 'TypeScript', 'PHP', 'React', 'Vue.js', 'Node.js', 'Laravel'],
  },
  {
    category: 'Testing Practices',
    skills: ['Manual Testing', 'Functional Testing', 'Test Planning', 'Test Case Design', 'Test Matrices', 'Test Execution', 'API Testing', 'Defect Investigation', 'Fix Verification'],
  },
  {
    category: 'Databases & Version Control',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Git'],
  },
  {
    category: 'Testing Tools',
    skills: ['Cypress (E2E)', 'Postman (API)', 'Vitest (Unit Testing)'],
  },
];

export interface Project {
  title: string;
  description: string;
  features: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl: string;
  featured: boolean;
  status?: string;
}

export const projects: Project[] = [
  {
    title: 'English SRS & Mastery Learning Platform',
    description: 'A full-stack language learning application combining Spaced Repetition System (SRS) scheduling, interactive flashcard study sessions, and Excel-based vocabulary management.',
    features: [
      'Architected end-to-end full-stack solution using Next.js (App Router, Tailwind CSS) and FastAPI (Python), supported by SQLAlchemy and PostgreSQL/SQLite.',
      'Designed an automated Excel workbook parser using openpyxl with validation pipelines for seamless vocabulary and sheet importing.',
      'Engineered an intelligent Spaced Repetition System (SRS) and multi-round mastery review queue with real-time study tracking and weak-card analytics.',
      'Built interactive daily study dashboards with check-in calendars, streak tracking, notification triggers, and desktop alert mechanisms.'
    ],
    techStack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python', 'SQLAlchemy', 'PostgreSQL', 'SQLite', 'openpyxl'],
    githubUrl: 'https://github.com/codewithdtd/learn-fast',
    liveUrl: 'https://dflow-six.vercel.app/',
    featured: true,
    status: 'Personal Project',
  },
  {
    title: 'Full-Stack Sports Field Management System',
    description: 'A robust management system handling field bookings, customer portals, role-based controls, and payment integrations.',
    features: [
      'Developed a full-stack management system using ExpressJS and ReactJS, building RESTful APIs to efficiently handle field booking workflows, customer data, and order status tracking.',
      'Implemented a Role-Based Access Control (RBAC) system utilizing JWT authentication, ensuring secure routing and data isolation across Customer, Staff, and Admin portals.',
      'Integrated ZaloPay gateway for secure transaction processing, handling payment state validations to ensure accurate order fulfillment.',
      'Structured optimized MongoDB schemas for relational data (users, facilities, transactions) and built a secure file processing pipeline using Multer for image uploads.'
    ],
    techStack: ['NodeJS (ExpressJS)', 'ReactJS', 'Redux', 'Tailwind CSS', 'Figma', 'MUI chart', 'EmailJS', 'Axios', 'JWT', 'MongoDB'],
    githubUrl: 'https://github.com/codewithdtd/sports',
    featured: true,
    status: 'Personal Project',
  },
];

export const projectPlaceholders: Project[] = [];

export interface SubProject {
  title: string;
  category?: string;
  description: string;
  features: string[];
  techStack: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location?: string;
  summary?: string;
  subProjects?: SubProject[];
  achievements?: string[];
  techStack?: string[];
}

export const experiences: Experience[] = [
  {
    role: 'Software Tester (Development Support)',
    company: 'OTG Lab Pte Ltd (formerly Corsiva Lab)',
    period: 'Oct 2025 – Nov 2026',
    location: 'Ho Chi Minh City, Vietnam',
    subProjects: [
      {
        title: 'EdTech Audio Processing & Assessment Platform',
        category: 'Full-Stack Development & Manual Testing',
        description: 'An educational assessment platform with audio recording, processing, and PDF reporting.',
        features: [
          'Built React and TypeScript interfaces backed by Laravel REST APIs and Supabase Auth, and implemented chunked audio uploads with retries.',
          'Designed test cases and test matrices for authentication, assessments, audio recording and upload, and PDF export.',
          'Ran functional and end-to-end tests against business requirements and verified error handling and retries for audio processing.',
          'Investigated and fixed frontend and backend defects in assessment and authentication workflows with QA.',
        ],
        techStack: ['React', 'TypeScript', 'Laravel', 'Supabase'],
      },
      {
        title: 'Mobile App CMS & Backend Services',
        category: 'CMS Development & Testing',
        description: 'A content management system and backend services for a mobile app.',
        features: [
          'Developed Vue.js CMS interfaces and Node.js REST APIs for content management, live events, and user notifications.',
          'Designed and executed manual test cases for CMS features and administrative workflows.',
          'Integrated third-party APIs and tested response data and integration behavior.',
          'Wrote and ran Vitest unit tests for business logic and helped investigate production database configuration and connectivity issues.',
        ],
        techStack: ['Vitest', 'Vue.js', 'Node.js', 'MongoDB'],
      },
    ],
  },
  {
    role: 'Software Tester & Developer',
    company: 'Transcosmos Technology Vietnam',
    period: 'Sep 2024 – Sep 2025',
    location: 'Ho Chi Minh City, Vietnam',
    achievements: [
      'Developed Node.js endpoints and authentication flows, and integrated REST APIs into the Vue.js frontend.',
      'Designed test cases and test matrices from business requirements and performed functional testing on web interfaces, authentication flows, and REST APIs.',
      'Wrote, ran, and maintained automated Cypress tests for critical frontend workflows and API endpoints.',
      'Collaborated with QA and developers to investigate defects and verify fixes.',
    ],
    techStack: ['Cypress', 'Vue.js', 'Node.js'],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Pandobit',
    period: 'Apr 2024 – Jul 2024',
    achievements: [
      'Built responsive React landing pages and integrated EmailJS contact forms with input validation and user feedback.',
    ],
    techStack: ['React', 'EmailJS'],
  },
];

export const education = {
  school: 'Can Tho University',
  degree: 'Bachelor of Information Technology',
  period: 'Sep 2020 – Dec 2024',
  location: 'Can Tho, Vietnam',
  gpa: '3.67/4.0',
};
