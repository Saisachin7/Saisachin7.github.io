/**
 * Centralized Portfolio Data Configuration
 * ----------------------------------------
 * Edit this file to update personal info, social links, skills,
 * projects, experience, education, and resume settings without
 * touching any React component files.
 */

export const PERSONAL_INFO = {
  name: 'Sai Sachin M',
  shortName: 'Sai Sachin',
  initials: 'SS',
  professionalTitle:
    'Aspiring Software Developer | Computer Science Engineering Student | AI & ML Enthusiast',
  heroGreeting: "Hello, I'm",
  heroHeadline: 'Sai Sachin M.',
  heroPrimaryRole: 'Aspiring Software Developer',
  heroSubtitle: 'AI & ML Enthusiast | Python Developer | Web Developer',
  typingRoles: [
    'Aspiring Software Developer',
    'AI & ML Enthusiast',
    'Python Developer',
    'Web Developer',
  ],
  introduction:
    "Hello! I'm Sai Sachin, a Computer Science Engineering student passionate about software development, programming and artificial intelligence. I enjoy building practical applications, learning new technologies and solving real-world problems through technology.",
  profileImage: './images/profile-placeholder.svg',
  profileImageAlt: 'Sai Sachin M profile portrait placeholder',
  location: 'Chennai, India',
};

export const SOCIAL_LINKS = {
  github: {
    label: 'GitHub',
    username: 'Saisachin7',
    displayValue: 'github.com/Saisachin7',
    url: 'https://github.com/Saisachin7',
    isPlaceholder: false,
  },
  linkedin: {
    label: 'LinkedIn',
    displayValue: 'LinkedIn Profile (Add URL in portfolioData.js)',
    // Replace empty string with your LinkedIn URL, e.g. 'https://www.linkedin.com/in/your-handle'
    url: '',
    isPlaceholder: true,
  },
  email: {
    label: 'Email',
    displayValue: 'your.email@example.com (Placeholder)',
    // Replace empty string with your email address, e.g. 'saisachin@example.com'
    address: '',
    isPlaceholder: true,
  },
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_INFO = {
  heading: 'About Me',
  subheading: 'Engineering mindset, practical software craft, and continuous curiosity.',
  paragraphs: [
    "Hello! I'm Sai Sachin, a Computer Science Engineering student passionate about software development, programming and artificial intelligence. I enjoy building practical applications, learning new technologies and solving real-world problems through technology.",
    'Currently pursuing my Bachelor of Engineering in Computer Science and Engineering with a specialization in Artificial Intelligence and Machine Learning at DMI College of Engineering, I focus on strengthening my core programming foundations in Python and JavaScript while developing full-stack web applications.',
    'From designing responsive user interfaces to structuring relational databases in MySQL and backend APIs with Node.js and Express.js, I value clean code, thoughtful UI/UX, and systematic problem-solving.',
  ],
  focusAreas: [
    {
      title: 'Software Development',
      description: 'Building structured, maintainable applications with clean architecture.',
      iconKey: 'code',
    },
    {
      title: 'Python & Problem Solving',
      description: 'Applying algorithmic thinking and Python fundamentals to real-world tasks.',
      iconKey: 'terminal',
    },
    {
      title: 'Artificial Intelligence & ML',
      description: 'Exploring intelligent systems, data-driven models, and core ML concepts.',
      iconKey: 'brain',
    },
    {
      title: 'Web Development',
      description: 'Crafting responsive interfaces and RESTful backends using modern web tech.',
      iconKey: 'globe',
    },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages for problem solving and application logic',
    skills: [
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Building clean, responsive, user-friendly web interfaces',
    skills: [
      { name: 'HTML', iconKey: 'html' },
      { name: 'CSS', iconKey: 'css' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'React (learning)', iconKey: 'react' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'Server-side routing, APIs, and application workflows',
    skills: [
      { name: 'Node.js', iconKey: 'nodejs' },
      { name: 'Express.js', iconKey: 'express' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: 'Relational data modeling and structured querying',
    skills: [
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    id: 'other',
    title: 'Other Skills',
    description: 'Version control, analytical thinking, and emerging AI domains',
    skills: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Problem Solving', iconKey: 'puzzle' },
      { name: 'Artificial Intelligence', iconKey: 'ai' },
      { name: 'Machine Learning', iconKey: 'ml' },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'daily-work-log-system',
    title: 'Daily Work Log System',
    category: 'Full-Stack Web Application',
    description:
      'A web-based application designed to manage employee daily work activities, track tasks, monitor working hours and generate work reports.',
    image: './images/daily-work-log-preview.svg',
    imageAlt: 'Daily Work Log System dashboard interface preview',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MySQL'],
    features: [
      'Employee management',
      'Add daily work details',
      'View work records',
      'Task status tracking',
      'Dashboard statistics',
      'Work reports',
    ],
    // Replace these placeholders with your actual project deployment & repository URLs
    liveUrl: '',
    githubUrl: '',
  },
];

export const EXPERIENCE = [
  {
    id: 'trywicks-intern',
    company: 'Trywicks',
    role: 'Intern',
    duration: '1 Month',
    project: 'Daily Work Log System',
    description:
      'Worked on developing a Daily Work Log System and gained practical exposure to web development, frontend design and application development.',
    highlights: [
      'Contributed to the Daily Work Log System web application',
      'Applied frontend design principles for clear task and record views',
      'Gained hands-on exposure to end-to-end application development workflows',
    ],
  },
];

export const EDUCATION = [
  {
    id: 'dmi-ce',
    institution: 'DMI College of Engineering',
    degree: 'Bachelor of Engineering (B.E.)',
    department: 'Computer Science and Engineering',
    specialization: 'Artificial Intelligence and Machine Learning',
    status: 'Undergraduate Program',
  },
];

export const RESUME_INFO = {
  heading: 'Resume',
  description:
    'Access a downloadable PDF copy of my resume. Replace the placeholder PDF file in public/resume/ with your latest resume document whenever ready.',
  fileUrl: './resume/Sai_Sachin_M_Resume_Placeholder.pdf',
  downloadFileName: 'Sai_Sachin_M_Resume.pdf',
  isPlaceholder: true,
};
