export interface SkillItem {
  id: string;
  name: string;
  category: 'Languages' | 'Frontend' | 'Tools & Core';
  summary: string;
  focus: string;
  accent: string;
  iconKey:
    | 'c'
    | 'cpp'
    | 'java'
    | 'python'
    | 'javascript'
    | 'typescript'
    | 'html'
    | 'css'
    | 'react'
    | 'tailwind'
    | 'git'
    | 'github';
}

export interface ProjectItem {
  id: 'todo' | 'portfolio' | 'student';
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl: string;
  demoType: 'todo' | 'portfolio' | 'student';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  isEditablePlaceholder?: boolean;
  summary: string;
  points: string[];
  stack: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location: string;
  gradeLabel: string;
  isEditablePlaceholder?: boolean;
  coursework: string[];
  achievements: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Programming' | 'Web Development' | 'Version Control';
  credentialId: string;
  isEditablePlaceholder?: boolean;
  summary: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Abhishek M',
  initials: 'AM',
  role: 'Aspiring Software Developer',
  tagline:
    'Building clean, resilient web applications and problem-solving systems across C++, Java, Python, and modern React.',
  aboutIntro:
    'I am Abhishek M, an aspiring software developer driven by curiosity for how systems work from low-level memory management in C and C++ to interactive 3D interfaces on the modern web.',
  aboutGoals:
    'My goal is to join an engineering team where I can contribute to production software, sharpen my algorithmic problem-solving, and craft fast, accessible user experiences.',
  aboutInterests: [
    'Full-Stack Web Engineering',
    'Data Structures & Algorithms',
    'Interactive 3D & Motion UI',
    'Clean Architecture & APIs',
  ],
  githubUsername: 'smileyjackie21-code',
  githubUrl: 'https://github.com/smileyjackie21-code',
  linkedinUrl: 'https://www.linkedin.com/in/abhishek-m-a733762a4',
  email: 'smileyjackie21@gmail.com',
  avatarImage: `${import.meta.env.BASE_URL}assets/aistudio/WhatsApp_Image_2026-11-28_at_4.44.34_PM_7a364ba1.jpeg`,
};

export const SKILLS: SkillItem[] = [
  {
    id: 'c',
    name: 'C',
    category: 'Languages',
    summary: 'Pointers, memory layout, and structured procedural problem solving.',
    focus: 'Systems Foundations',
    accent: '#38BDF8',
    iconKey: 'c',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'Languages',
    summary: 'STL containers, object-oriented architecture, and competitive DSA.',
    focus: 'Algorithms & OOP',
    accent: '#2563EB',
    iconKey: 'cpp',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Languages',
    summary: 'Strongly typed OOP design, collections framework, and desktop/backend logic.',
    focus: 'Enterprise OOP',
    accent: '#F59E0B',
    iconKey: 'java',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    summary: 'Rapid scripting, automation utilities, and clean algorithmic prototyping.',
    focus: 'Scripting & Logic',
    accent: '#06B6D4',
    iconKey: 'python',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    summary: 'Asynchronous ES6+ patterns, DOM orchestration, and REST API integration.',
    focus: 'Web Runtime',
    accent: '#EAB308',
    iconKey: 'javascript',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Languages',
    summary: 'Type-safe React components, strict interfaces, and maintainable codebases.',
    focus: 'Type Safety',
    accent: '#3B82F6',
    iconKey: 'typescript',
  },
  {
    id: 'html',
    name: 'HTML5',
    category: 'Frontend',
    summary: 'Semantic landmarks, accessible document hierarchy, and SEO-ready markup.',
    focus: 'Semantic Web',
    accent: '#F97316',
    iconKey: 'html',
  },
  {
    id: 'css',
    name: 'CSS3',
    category: 'Frontend',
    summary: 'Responsive Grid/Flexbox layouts, custom properties, and hardware-accelerated transitions.',
    focus: 'Visual Systems',
    accent: '#0EA5E9',
    iconKey: 'css',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    summary: 'Modular hooks, predictable state flows, and interactive component ecosystems.',
    focus: 'UI Engineering',
    accent: '#22D3EE',
    iconKey: 'react',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    summary: 'Utility-first design tokens, dark/light themes, and crisp responsive grids.',
    focus: 'Rapid Styling',
    accent: '#06B6D4',
    iconKey: 'tailwind',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools & Core',
    summary: 'Branching workflows, atomic commits, rebasing, and clean version history.',
    focus: 'Version Control',
    accent: '#EF4444',
    iconKey: 'git',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools & Core',
    summary: 'Pull requests, issue tracking, repository documentation, and open collaboration.',
    focus: 'Collaboration',
    accent: '#8B5CF6',
    iconKey: 'github',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'todo',
    title: 'To-Do List Application',
    subtitle: 'Task Prioritization & Local Persistence',
    description:
      'A focused productivity workspace allowing users to capture tasks, assign priority levels, filter active versus completed items, and persist state seamlessly across sessions.',
    highlights: [
      'Priority tagging (High, Medium, Low) with instant filtering',
      'Persistent browser storage with zero-latency state updates',
      'Keyboard-friendly task creation and completion workflow',
    ],
    technologies: ['React', 'JavaScript', 'HTML5', 'CSS3', 'LocalStorage'],
    image: `${import.meta.env.BASE_URL}src/assets/images/project_todo_showcase_1796235414063.jpg`,
    imageAlt: 'Dark mode To-Do List application interface preview',
    githubUrl: 'https://github.com/smileyjackie21-code',
    demoType: 'todo',
  },
  {
    id: 'portfolio',
    title: '3D Interactive Personal Portfolio',
    subtitle: 'WebGL Showcase & Live GitHub Integration',
    description:
      'A responsive developer portfolio engineered with React Three Fiber, GSAP scroll choreography, dual-theme architecture, and live GitHub API repository syncing.',
    highlights: [
      'Interactive Three.js centerpiece with WebGL & reduced-motion fallbacks',
      'Live GitHub REST API integration for repositories and languages',
      'Accessible dual-theme design with downloadable PDF resume',
    ],
    technologies: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
    image: `${import.meta.env.BASE_URL}src/assets/images/project_portfolio_showcase_1796235413803.jpg`,
    imageAlt: '3D Interactive developer portfolio display render',
    githubUrl: 'https://github.com/smileyjackie21-code',
    demoType: 'portfolio',
  },
  {
    id: 'student',
    title: 'Student Management System',
    subtitle: 'Academic Roster, Grades & Search Portal',
    description:
      'A structured management system built to organize student profiles, track department enrollment, calculate GPA metrics, and support real-time search and record updates.',
    highlights: [
      'Create, search, filter, and manage student academic records',
      'Automated GPA and enrollment status summaries',
      'Clean tabular interface built for administrative clarity',
    ],
    technologies: ['Java', 'Python', 'React', 'SQL', 'Git'],
    image: `${import.meta.env.BASE_URL}src/assets/images/project_student_system_1796235413665.jpg`,
    imageAlt: 'Student Management System dashboard interface preview',
    githubUrl: 'https://github.com/smileyjackie21-code',
    demoType: 'student',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'Software Developer Intern (Editable Placeholder)',
    organization: 'Your Target Organization / Internship',
    period: '2025 — Present',
    location: 'Remote / Hybrid',
    isEditablePlaceholder: true,
    summary:
      'Placeholder entry ready to customize with your internship, apprenticeship, or freelance software engineering role.',
    points: [
      'Built responsive front-end modules using React, TypeScript, and modern CSS.',
      'Collaborated via Git and GitHub pull requests with structured code reviews.',
      'Improved UI responsiveness and resolved cross-browser layout edge cases.',
    ],
    stack: ['React', 'JavaScript', 'Git', 'GitHub'],
  },
  {
    id: 'exp-2',
    role: 'Independent Project Developer',
    organization: 'Personal & Open Source Builds',
    period: '2024 — Present',
    location: 'GitHub (@smileyjackie21-code)',
    summary:
      'Designed and shipped full-featured academic and personal applications from initial architecture through deployment.',
    points: [
      'Engineered a Student Management System with structured CRUD workflows and validation.',
      'Built a persistent To-Do List web application with clean state management.',
      'Practiced algorithmic problem solving regularly in C++ and Java.',
    ],
    stack: ['C++', 'Java', 'Python', 'React'],
  },
  {
    id: 'exp-3',
    role: 'Student Technical Contributor (Editable Placeholder)',
    organization: 'Campus Coding & Developer Community',
    period: '2023 — 2024',
    location: 'College Campus',
    isEditablePlaceholder: true,
    summary:
      'Participated in peer coding sessions, debugging workshops, and collaborative project sprints.',
    points: [
      'Helped peers set up Git version control and clean repository workflows.',
      'Collaborated in team hackathons focused on practical web utilities.',
    ],
    stack: ['C', 'C++', 'HTML5', 'CSS3'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'Bachelor Degree in Computer Science / Engineering (Editable)',
    institution: '[Your College / University Name]',
    period: '2022 — 2026 (Expected)',
    location: 'India',
    gradeLabel: 'CGPA: [Add Your CGPA]',
    isEditablePlaceholder: true,
    coursework: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming (C++ & Java)',
      'Database Management Systems',
      'Operating Systems',
      'Web Technologies',
      'Computer Networks',
    ],
    achievements: [
      'Completed core academic software engineering projects including the Student Management System.',
      'Active builder on GitHub exploring front-end frameworks and foundational systems programming.',
      'Editable slot: Add dean list honors, hackathon placements, or club leadership here.',
    ],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'C & C++ Foundations & Data Structures',
    issuer: '[Add Issuing Platform / Institution]',
    date: '2024',
    category: 'Programming',
    credentialId: 'CRED-CPP-EDITABLE',
    isEditablePlaceholder: true,
    summary:
      'Covers memory management, pointers, object-oriented programming, STL containers, and algorithmic complexity analysis.',
    skills: ['C', 'C++', 'STL', 'Algorithms'],
  },
  {
    id: 'cert-2',
    title: 'Modern Frontend Development with React & JavaScript',
    issuer: '[Add Issuing Platform / Institution]',
    date: '2025',
    category: 'Web Development',
    credentialId: 'CRED-REACT-EDITABLE',
    isEditablePlaceholder: true,
    summary:
      'Covers semantic HTML5, responsive CSS3 architecture, ES6+ JavaScript, React hooks, and component state patterns.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React'],
  },
  {
    id: 'cert-3',
    title: 'Java & Python Programming Essentials',
    issuer: '[Add Issuing Platform / Institution]',
    date: '2024',
    category: 'Programming',
    credentialId: 'CRED-JAVA-PY-EDITABLE',
    isEditablePlaceholder: true,
    summary:
      'Covers core object-oriented design in Java alongside scripting, data structures, and problem solving in Python.',
    skills: ['Java', 'Python', 'OOP', 'Problem Solving'],
  },
  {
    id: 'cert-4',
    title: 'Git & GitHub Collaborative Workflows',
    issuer: '[Add Issuing Platform / Institution]',
    date: '2025',
    category: 'Version Control',
    credentialId: 'CRED-GIT-EDITABLE',
    isEditablePlaceholder: true,
    summary:
      'Covers branching strategies, pull request workflows, conflict resolution, and open-source repository maintenance.',
    skills: ['Git', 'GitHub', 'Code Review', 'Workflows'],
  },
];
