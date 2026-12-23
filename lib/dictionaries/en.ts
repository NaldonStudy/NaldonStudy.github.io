import { Dictionary } from './types';

export const en: Dictionary = {
  common: {
    themeChange: 'Change Theme',
    loading: 'Loading...',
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
      'As a Practice Coach, I worked alongside trainees, explaining and listening. Now I build systems and platforms at the SSAFY Research Team. I want to be a developer who is easy to talk to and someone people want to work with.',
    ],
    proof: [
      {
        label: 'Communication',
        value: 'SSAFY Practice Coach, 14th & 15th classes',
        detail: 'Supported trainees\' practice and projects, and hosted the official YouTube channel as an MC',
      },
      {
        label: 'Technology',
        value: 'From electronics to backend and AI',
        detail: 'Centered on Java and Spring backends, expanding into infrastructure and applying AI',
      },
      {
        label: 'Now',
        value: 'SSAFY Research Team',
        detail: 'Developing SSAFY systems and platforms',
      },
    ],
    contact: 'Get in Touch',
    profileBadge: 'Available for Work',
    profileAlt: 'Dohun Kim Profile Image',
    viewProjects: 'View Projects',
  },
  about: {
    title: 'About Me',
    subtitle: 'A developer who constantly learns and communicates',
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
    subtitle: 'Journey for Growth',
    done: 'Done',
    inProgress: 'In Progress',
    todo: 'To Do',
    responsibilities: 'Responsibilities',
  },
  skills: {
    title: 'Skills',
    subtitle: 'Technical Stack & How I Work with AI',
    levels: {
      1: 'Low: Basic understanding & learning',
      2: 'Mid: Project application & implementation',
      3: 'High: Core design & production operation',
    },
    categories: [
      {
        category: 'Core',
        skills: [
          { name: 'Java', level: 3, description: 'Design and implement core domain logic and highly maintainable backend code based on OOP', icon: '/assets/skills/core/java.webp' },
          { name: 'Spring', level: 3, description: 'Apply REST API design and layer structure standardization, build security authentication system using Spring Security and JWT', icon: '/assets/skills/core/spring.webp' },
          { name: 'MySQL', level: 3, description: 'Operate stable migration environment through schema design and database configuration management using Flyway', icon: '/assets/skills/core/mysql.svg' },
        ],
      },
      {
        category: 'Experienced',
        skills: [
          { name: 'Python', level: 3, description: 'Design and implement large-scale data processing and server/AI core logic based on data processing expertise', icon: '/assets/skills/experienced/python.webp' },
          { name: 'PyTorch', level: 2, description: 'Configure model training/inference experiments and experience the process of performance comparison and improvement', icon: '/assets/skills/experienced/pytorch.webp' },
          { name: 'MongoDB', level: 2, description: 'Experience in structure design and function implementation tailored to the characteristics of document-type data', icon: '/assets/skills/experienced/mongodb.svg' },
          { name: 'Redis', level: 3, description: 'Simultaneously improve system performance and security through cache strategy establishment and Refresh Token storage utilization', icon: '/assets/skills/experienced/redis.svg' },
          { name: 'FastAPI', level: 2, description: 'Configure high-performance APIs for AI feature serving and organically link with backend systems', icon: '/assets/skills/experienced/fastapi.webp' },
        ],
      },
      {
        category: 'Infra',
        skills: [
          { name: 'AWS', level: 2, description: 'Build CI/CD based on EC2, S3, CodeDeploy and perform security optimization using IAM Role', icon: '/assets/skills/infra/aws.webp' },
          { name: 'Docker', level: 2, description: 'Standardize development and execution environments with containers to improve reproducibility and deployment convenience', icon: '/assets/skills/infra/docker.svg' },
          { name: 'Nginx', level: 2, description: 'Stabilize high-volume request processing by optimizing server settings such as reverse proxy and client_max_body_size', icon: '/assets/skills/infra/nginx.webp' },
        ],
      },
      {
        category: 'Tools & Learning',
        skills: [
          { name: 'Jira', level: 3, description: 'Lead team development productivity and collaboration process through systematic issue-based task management', icon: '/assets/skills/tools/jira.webp' },
          { name: 'Figma', level: 2, description: 'Understand planning/design outputs and interpret them as development requirements for collaboration', icon: '/assets/skills/tools/figma.webp' },
          { name: 'TypeScript', level: 1, description: 'Learning basic syntax and application flow for frontend/fullstack expansion', icon: '/assets/skills/tools/typescript.webp' },
          { name: 'Kubernetes', level: 1, description: 'Expanding deployment/operation capabilities while learning container orchestration concepts', icon: '/assets/skills/tools/kubernetes.webp' },
        ],
      },
    ],
    ai: {
      label: 'Notes',
      title: 'How I Work with AI',
      lead: 'Now that AI writes code, I believe a developer\'s job is to decide what to build and to check that the result is right.',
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
  },
  projects: {
    title: 'Projects',
    subtitle: 'Selected Works',
    viewDetail: 'View Detail',
    teamSize: {
      one: '{count} member',
      other: '{count} members',
    },
    tabs: {
      overview: 'Overview',
      technical: 'Tech & Features',
      problem: 'Challenges & Retro',
      gallery: 'Gallery',
    },
    overview: {
      intro: 'Project Introduction',
      goals: 'Project Goals',
      team: 'Team Composition',
      teamSubtitle: 'Team Members',
    },
    technical: {
      stack: 'Tech Stack',
      features: 'Key Features',
    },
    problem: {
      challenges: 'Challenges & Solutions',
      retrospective: 'Retrospective',
      improvements: 'Improvements',
      lessons: 'Lessons Learned',
    },
    gallery: {
      screenshots: 'Project Screenshots',
      viewOriginal: 'View Original',
    },
  },
  gallery: {
    title: 'Gallery',
    subtitle: 'Activity Records',
    youtubeView: 'View on YouTube',
    emptyTitle: 'Coming Soon',
    emptyDescription: 'More activity photos will be updated soon.',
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
