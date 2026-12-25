import { Dictionary } from './types';

export const en: Dictionary = {
  common: {
    themeChange: 'Change Theme',
  },
  nav: {
    about: 'About',
    history: 'History',
    skills: 'Skills',
    projects: 'Projects',
    gallery: 'Gallery',
    contact: 'Contact',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    blog: 'Blog',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  hero: {
    typingSequence: [
      'The faster things change,\nthe more I value teamwork',
      'The faster things change,\nthe more I value teamwo',
      'The faster things change,\nthe more I value team',
      'The faster things change,\nthe more I value te',
      'The faster things change,\nthe more I value ',
      'The faster things change,\nthe more I value communication',
    ],
    eyebrow: 'Backend Developer · Dohun Kim',
    lead: [
      'The faster technology changes, the more I believe a team that knows something together is stronger than one person who knows it alone. So I keep an eye on new technologies, try them out first, and organize what I learn so the whole team can use it.',
      'As a Practice Coach, I worked alongside trainees, explaining and listening. Now I build systems and platforms on the SSAFY Research Team. I have led projects end to end, from planning and design to development and presentation.',
    ],
    closing: 'A confident communicator people want to work with.',
    proof: [
      {
        label: 'Communication',
        value: 'SSAFY Practice Coach, 14th & 15th classes',
        detail: 'Supported trainees in hands-on practice and projects, and served as an MC on the official YouTube channel',
      },
      {
        label: 'Technology',
        value: 'From electronics to backend and AI',
        detail: 'Focused on Java and Spring backends, expanding into infrastructure and the use of AI',
      },
      {
        label: 'Now',
        value: 'SSAFY Research Team',
        detail: 'Developing SSAFY systems and platforms',
      },
    ],
    contact: 'Get in Touch',
    profileBadge: 'Available for Work',
    profileAlt: 'Profile image of Dohun Kim',
    viewProjects: 'View Projects',
  },
  about: {
    title: 'About Me',
    subtitle: 'A developer who never stops learning and communicating',
    name: 'Dohun Kim',
    story: [
      'I loved mathematics, chose the natural science track, and majored in Electronic Engineering. Beyond hardware, I found the charm of algorithms similar to math.',
      'Falling in love with software, I went through a Metaverse society, an AI lab, and Samsung Software·AI Academy For Youth (SSAFY) as a trainee and then a Practice Coach. I now develop SSAFY systems and platforms at the SSAFY Research Team.',
    ],
    profileAlt: 'Profile slider image of Dohun Kim',
    photoLabel: 'Photo',
    location: 'Location',
    locationValue: 'Gyeonggi-do, South Korea',
    education: 'Education',
    educationValue: 'Korea University (Sejong)',
    academic: 'Academic',
    academicValue: 'Electronic and Information Engineering (Graduated 2025)',
    email: 'Email',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    velog: 'Velog',
    coreKeywords: 'Core Keywords',
    keywords: ['Communicative', 'Fast Learner', 'Problem Solver', 'Responsible', 'Continuous Growth', 'AI-Augmented'],
  },
  history: {
    title: 'History',
    subtitle: 'A Journey of Growth',
    responsibilities: 'Responsibilities',
  },
  ai: {
    title: 'Working with AI',
    subtitle: 'My approach and what I hold on to',
    lead: [
      'AI is advancing fast, and the way developers work is clearly changing with it. I do not just watch that change; I keep looking for better ways to use AI.',
      'I attend conferences in person and keep talking with SSAFY alumni who work in the industry to learn how things are done there. I also look at how other people use AI on platforms such as YouTube and Threads, and when I find a new approach, I try it out myself.',
      'Some see AI as a tool that will take their jobs, but I think of it as a colleague to work alongside. So I adapt quickly to new tools, try them hands-on in my projects, and share what I learn with the people around me.',
      'I think communication is becoming even more important for developers. Talking with all kinds of people, finding what gets in their way, then designing and delivering the improvement, and owning that whole process, may be what a developer looks like today.',
      'Below are three things I have come to value along the way.',
    ],
    notes: [
      {
        title: 'I make the plans and the calls',
        body: [
          'I do not hand a whole job over to AI. I decide what to build and where "done" is, and I write it down in a document first.',
          'I let agents do the implementation, but I split planning, implementation, and review across separate agents. If whoever wrote the code also reviews it, the same mistakes slip right past.',
        ],
      },
      {
        title: 'I verify before I trust a report',
        body: [
          'Even when AI reports that it is finished, I do not count it as done until I have checked it myself. I run the check script, type check, lint, and build, and look at the screen with my own eyes.',
          'Anything I could not check, I write down plainly as "unverified".',
        ],
      },
      {
        title: 'I keep the rules in the repository',
        body: [
          'So that I do not have to repeat the same instructions every time, I keep the project rules, the work order, and the list of what must not be made public as documents inside the repository. Any new contributor, human or AI, then works by the same standards.',
          'This portfolio is being built the same way.',
        ],
      },
    ],
  },
  skills: {
    title: 'Skills',
    subtitle: 'Technical Stack',
    levels: {
      1: 'Low: Basic understanding & learning',
      2: 'Mid: Project use & implementation',
      3: 'High: Core design & production operation',
    },
    categories: [
      {
        category: 'Core',
        skills: [
          { name: 'Java', level: 3, description: 'Designed and implemented core domain logic and highly maintainable backend code based on OOP', icon: '/assets/skills/core/java.webp' },
          { name: 'Spring', level: 3, description: 'Designed REST APIs, standardized the layered structure, and built secure authentication with Spring Security and JWT', icon: '/assets/skills/core/spring.webp' },
          { name: 'MySQL', level: 3, description: 'Ran a stable migration environment through schema design and database version control with Flyway', icon: '/assets/skills/core/mysql.svg' },
        ],
      },
      {
        category: 'Experienced',
        skills: [
          { name: 'Python', level: 3, description: 'Designed and implemented large-scale data processing and core server/AI logic, drawing on data processing expertise', icon: '/assets/skills/experienced/python.webp' },
          { name: 'PyTorch', level: 2, description: 'Set up model training and inference experiments, and worked through performance comparison and improvement', icon: '/assets/skills/experienced/pytorch.webp' },
          { name: 'MongoDB', level: 2, description: 'Designed data structures and implemented features suited to document data', icon: '/assets/skills/experienced/mongodb.svg' },
          { name: 'Redis', level: 3, description: 'Improved both system performance and security by setting a caching strategy and using Redis as a Refresh Token store', icon: '/assets/skills/experienced/redis.svg' },
          { name: 'FastAPI', level: 2, description: 'Built high-performance APIs to serve AI features and closely integrated them with backend systems', icon: '/assets/skills/experienced/fastapi.webp' },
        ],
      },
      {
        category: 'Infra',
        skills: [
          { name: 'AWS', level: 2, description: 'Built CI/CD on EC2, S3, and CodeDeploy, and optimized security with IAM Roles', icon: '/assets/skills/infra/aws.webp' },
          { name: 'Docker', level: 2, description: 'Standardized development and runtime environments with containers, improving reproducibility and ease of deployment', icon: '/assets/skills/infra/docker.svg' },
          { name: 'Nginx', level: 2, description: 'Optimized server settings such as the reverse proxy and client_max_body_size to handle large requests reliably', icon: '/assets/skills/infra/nginx.webp' },
        ],
      },
      {
        category: 'Tools & Learning',
        skills: [
          { name: 'Jira', level: 3, description: 'Raised the team\'s development productivity through systematic issue-based task management and led the collaboration process', icon: '/assets/skills/tools/jira.webp' },
          { name: 'Figma', level: 2, description: 'Collaborated by reading planning and design deliverables and translating them into development requirements', icon: '/assets/skills/tools/figma.webp' },
          { name: 'TypeScript', level: 1, description: 'Learning basic syntax and usage to expand into frontend and full-stack work', icon: '/assets/skills/tools/typescript.webp' },
          { name: 'Kubernetes', level: 1, description: 'Learning container orchestration concepts to expand deployment and operations skills', icon: '/assets/skills/tools/kubernetes.webp' },
        ],
      },
    ],
  },
  projects: {
    title: 'Projects',
    subtitle: 'Selected Works',
    cards: {
      solo: 'Solo project',
      github: 'GitHub repository',
      demo: 'Demo',
    },
    teamSize: {
      one: '{count} member',
      other: '{count} members',
    },
    problem: {
      improvements: 'Improvements',
      lessons: 'Lessons Learned',
    },
    followUp: {
      note: 'After the project ended (December 2026), I went back through the code with an AI coding agent, including parts I had not worked on. Each issue was first reproduced with a test, then fixed and reviewed by a separate agent. None of this has been verified against a production environment or the real databases.',
    },
    modal: {
      close: 'Close',
      problem: 'Problem',
      solution: 'Solution',
      award: 'Award',
      me: 'Me',
      demo: 'Demo',
      video: 'Video',
      viewLarger: 'View larger',
      previousScreen: 'Previous screen',
      nextScreen: 'Next screen',
      previousProject: 'Previous project',
      nextProject: 'Next project',
    },
  },
  gallery: {
    title: 'Gallery',
    subtitle: 'A Record of Various Activities',
    youtubeView: 'View on YouTube',
    emptyTitle: 'Coming Soon',
    emptyDescription: 'More activity photos will be added soon.',
  },
  contact: {
    title: 'Contact',
    subtitle: 'Get in Touch',
    motto: 'I\'m looking for a team to work with',
    description: 'Feel free to contact me about project collaboration or hiring, or just to chat.',
    sendEmail: 'Send Email',
  },
  footer: {
    rights: 'Dohun Kim. All rights reserved.',
    backToTop: 'Back to Top',
  },
};
