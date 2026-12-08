export const PROFILE = {
  name: 'Yash Soni',
  initials: 'YS',
  headline: 'Full Stack Developer | AIML Engineering Student',
  intro:
    'Building scalable full-stack web applications and intelligent software systems. Currently pursuing BTech in Artificial Intelligence & Machine Learning at TCET Mumbai and interning in Full Stack Development at Thiranex EduTech LLP.',
  location: 'Mumbai, India',
  resumePath: '/resume.pdf',
  resumeFileName: 'Yash_Soni_Resume.pdf',
  social: {
    github: 'https://github.com/yashsoni1316-byte',
    linkedin: 'https://www.linkedin.com/in/yash-soni-54898538b/',
    email: 'yashsoni1316@gmail.com',
  },
};

export const CONTACT_INFO = {
  email: 'yashsoni1316@gmail.com',
  channels: [
    {
      id: 'linkedin',
      name: 'LinkedIn',
      description: 'Professional profile & network',
      href: 'https://www.linkedin.com/in/yash-soni-54898538b/',
      external: true,
      icon: 'Linkedin',
      ariaLabel: 'Visit Yash Soni on LinkedIn (opens in a new tab)',
    },
    {
      id: 'github',
      name: 'GitHub',
      description: 'Source code & repositories',
      href: 'https://github.com/yashsoni1316-byte',
      external: true,
      icon: 'Github',
      ariaLabel: 'Visit Yash Soni on GitHub (opens in a new tab)',
    },
    {
      id: 'email',
      name: 'Email',
      description: 'Get in touch via email',
      href: 'mailto:yashsoni1316@gmail.com',
      external: false,
      icon: 'Mail',
      ariaLabel: 'Send an email to yashsoni1316@gmail.com',
      title: 'yashsoni1316@gmail.com',
    },
  ],
};

export const ABOUT = {
  paragraphs: [
    'I am Yash Soni, a BTech Artificial Intelligence and Machine Learning (AIML) student at Thakur College of Engineering and Technology (TCET), Mumbai, with a strong passion for software engineering, AI-driven products, and modern web development.',
    'Currently, I am working as a Full Stack Development Intern at Thiranex EduTech LLP, where I build end-to-end web applications combining responsive React interfaces with robust Node.js, Express.js, and MongoDB backends.',
  ],
  highlights: [
    {
      title: 'Full Stack Engineering',
      subtitle: 'React, Node.js, Express & MongoDB',
      icon: 'Layers',
    },
    {
      title: 'AI & ML Foundations',
      subtitle: 'BTech AIML at TCET Mumbai',
      icon: 'BrainCircuit',
    },
    {
      title: 'Clean Architecture',
      subtitle: 'Modular APIs & Validation',
      icon: 'ShieldCheck',
    },
    {
      title: 'Continuous Builder',
      subtitle: 'Remote & Project-Based Delivery',
      icon: 'Rocket',
    },
  ],
  quickFacts: [
    { label: 'Full Name', value: 'Yash Soni' },
    { label: 'Degree', value: 'BTech – AIML' },
    { label: 'Institute', value: 'TCET, Mumbai' },
    { label: 'Current Role', value: 'Full Stack Intern @ Thiranex' },
    { label: 'Location', value: 'Mumbai, Maharashtra' },
    { label: 'Focus Areas', value: 'Web Systems, APIs & AI' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    skills: [
      { name: 'Python', icon: 'Terminal' },
      { name: 'Java', icon: 'Cpu' },
      { name: 'C', icon: 'Binary' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'Layout',
    skills: [
      { name: 'HTML', icon: 'FileCode2' },
      { name: 'CSS', icon: 'Palette' },
      { name: 'JavaScript', icon: 'Braces' },
      { name: 'React.js', icon: 'Atom' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    skills: [
      { name: 'Node.js', icon: 'Workflow' },
      { name: 'Express.js', icon: 'Route' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    skills: [
      { name: 'MySQL', icon: 'Table' },
      { name: 'MongoDB', icon: 'HardDrive' },
    ],
  },
  {
    id: 'other',
    title: 'Tools & Analytics',
    icon: 'Wrench',
    skills: [
      { name: 'Git', icon: 'GitBranch' },
      { name: 'GitHub', icon: 'Github' },
      { name: 'Power BI', icon: 'BarChart3' },
    ],
  },
];

export const EXPERIENCE_LIST = [
  {
    id: 'thiranex-internship',
    organization: 'Thiranex EduTech LLP',
    role: 'Intern – Full Stack Development',
    startDate: '03 December 2026',
    endDate: '02 January 2027',
    workMode: 'Remote / Project-Based',
    responsibilities: [
      'Architecting and developing full-stack web applications using React.js, Vite, Node.js, and Express.js.',
      'Designing MongoDB schemas with Mongoose, RESTful endpoints, server-side input validation, and structured error handling.',
      'Delivering responsive, production-ready user interfaces and documenting deployment workflows.',
    ],
  },
];

export const EDUCATION_LIST = [
  {
    id: 'tcet-btech-aiml',
    degree: 'BTech – Artificial Intelligence and Machine Learning',
    institution: 'Thakur College of Engineering and Technology, Mumbai',
    // Editable academic timeline & score placeholders
    duration: 'Academic Years: [Editable — e.g., 2023 – 2027]',
    grade: 'CGPA / Percentage: [Editable]',
    coursework: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Operating Systems & Scheduling',
      'Artificial Intelligence & Machine Learning',
      'Web Engineering & Software Design',
    ],
    editableNote:
      'Academic dates and CGPA are intentionally kept as editable placeholders in client/src/data/portfolioData.js.',
  },
];
