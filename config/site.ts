export const siteConfig = {
  name: "김도훈",
  englishName: "Dohun Kim",
  email: "luckyboyhoon@naver.com",
  links: {
    github: "https://github.com/NaldonStudy",
    linkedin: "https://www.linkedin.com/in/도훈-김-6b56993a2",
    velog: "https://velog.io/@naldon_study",
  },
  profile: {
    main: "/assets/profile/dohun-image.jpg",
    /** 랜딩의 56px 원형 사진(PERF-1). 원본을 비율 유지로 줄인 작은 파일. */
    avatar: "/assets/profile/dohun-avatar.webp",
    slider: [
      "/assets/profile/DoHun1.webp",
      "/assets/profile/DoHun2.webp",
      "/assets/profile/DoHun3.webp",
      "/assets/profile/DoHun4.webp",
      "/assets/profile/DoHun5.webp",
    ],
  },
  roles: ["Backend", "Infra"],
};

export type SiteConfig = typeof siteConfig;
