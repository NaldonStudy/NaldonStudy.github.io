export type Locale = 'ko' | 'en';

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level: 1 | 2 | 3;
    description: string;
    icon: string;
  }[];
}

export interface HeroProof {
  label: string;
  value: string;
  detail: string;
}

export interface Dictionary {
  common: {
    themeChange: string;
    loading: string;
  };
  nav: {
    about: string;
    history: string;
    skills: string;
    projects: string;
    gallery: string;
    contact: string;
    github: string;
    linkedin: string;
    blog: string;
  };
  hero: {
    typingSequence: string[];
    eyebrow: string;
    lead: string[];
    proof: HeroProof[];
    contact: string;
    profileBadge: string;
    profileAlt: string;
    viewProjects: string;
  };
  about: {
    title: string;
    subtitle: string;
    name: string;
    profileAlt: string;
    /** 이야기 문단(TONE-3). 이름 아래에 순서대로 놓인다. */
    story: string[];
    location: string;
    /** 슬라이더 점 버튼 라벨의 접두어. 뒤에 1부터 센 번호가 붙는다(예: "사진 1"). */
    photoLabel: string;
    locationValue: string;
    education: string;
    educationValue: string;
    academic: string;
    academicValue: string;
    email: string;
    github: string;
    linkedin: string;
    velog: string;
    coreKeywords: string;
    keywords: string[];
  };
  history: {
    title: string;
    subtitle: string;
    done: string;
    inProgress: string;
    todo: string;
    responsibilities: string;
  };
  skills: {
    title: string;
    subtitle: string;
    levels: {
      [key: number]: string;
    };
    categories: SkillCategory[];
    ai: {
      label: string;
      title: string;
      lead: string;
      notes: {
        title: string;
        body: string[];
      }[];
    };
  };
  projects: {
    title: string;
    subtitle: string;
    viewDetail: string;
    /** 인원 표기. {count} 자리에 숫자가 들어간다. 1이면 one, 그 밖은 other. */
    teamSize: {
      one: string;
      other: string;
    };
    tabs: {
      overview: string;
      technical: string;
      problem: string;
      gallery: string;
    };
    overview: {
      intro: string;
      goals: string;
      team: string;
      teamSubtitle: string;
    };
    technical: {
      stack: string;
      features: string;
    };
    problem: {
      challenges: string;
      retrospective: string;
      improvements: string;
      lessons: string;
    };
    gallery: {
      screenshots: string;
      viewOriginal: string;
    };
  };
  gallery: {
    title: string;
    subtitle: string;
    youtubeView: string;
    emptyTitle: string;
    emptyDescription: string;
  };
  contact: {
    title: string;
    subtitle: string;
    motto: string;
    description: string;
    sendEmail: string;
  };
  footer: {
    rights: string;
    backToTop: string;
  };
}
