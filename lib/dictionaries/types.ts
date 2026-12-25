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
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    typingSequence: string[];
    eyebrow: string;
    lead: string[];
    /** 맺는 문장(LAND-8). lead 아래에 한 단계 크게 놓인다. */
    closing: string;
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
    /** 이야기 문단(TONE-3). 이름 아래에 순서대로 놓인다. */
    story: string[];
    profileAlt: string;
    /** 슬라이더 점 버튼 라벨의 접두어. 뒤에 1부터 센 번호가 붙는다(예: "사진 1"). */
    photoLabel: string;
    location: string;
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
    responsibilities: string;
  };
  /** AI 구역(AI-5). lead와 notes.body의 원소 하나가 한 문단이다. */
  ai: {
    title: string;
    subtitle: string;
    lead: string[];
    notes: {
      title: string;
      body: string[];
    }[];
  };
  skills: {
    title: string;
    subtitle: string;
    levels: {
      [key: number]: string;
    };
    categories: SkillCategory[];
  };
  projects: {
    title: string;
    subtitle: string;
    /** 프로젝트 카드(CARD-3, CARD-4). github와 demo는 아이콘 링크의 aria-label이다. */
    cards: {
      solo: string;
      github: string;
      demo: string;
    };
    /** 인원 표기. {count} 자리에 숫자가 들어간다. 1이면 one, 그 밖은 other. */
    teamSize: {
      one: string;
      other: string;
    };
    problem: {
      improvements: string;
      lessons: string;
    };
    /** 상세 모달의 Follow-up 구역 맨 위 안내 문단(FOLLOW-3). */
    followUp: {
      note: string;
    };
    /** 상세 모달(MODAL-1)에서 새로 쓰는 문구. */
    modal: {
      close: string;
      problem: string;
      solution: string;
      award: string;
      /** 팀 구성에서 본인 자리 표시. */
      me: string;
      demo: string;
      video: string;
      viewLarger: string;
      previousScreen: string;
      nextScreen: string;
      previousProject: string;
      nextProject: string;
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
