export const SITE = {
  title: '오병찬',
  author: '오병찬',
  description: '시스템 해킹과 웹 해킹 문제 풀이, OpenCheck 개발 과정, 해커톤과 공개 소프트웨어 활동을 기록합니다.',
  email: 'ddonggojin.gg@gmail.com',
  github: 'https://github.com/dhqudcks0430'
};

// 목차의 큰 갈래. 키가 곧 폴더 이름이자 주소다.
export const SECTIONS = {
  system: { label: '시스템 해킹', intro: '시스템 해킹 문제를 풀면서 어디서 막혔고 어떻게 넘어갔는지 적습니다.' },
  web: { label: '웹 해킹', intro: '웹 해킹 문제를 풀면서 어디서 막혔고 어떻게 넘어갔는지 적습니다.' },
  project: { label: '프로젝트', intro: '프로그램과 대회에 참여하며 만든 것을 기록합니다.' }
} as const;

// 프로젝트 아래의 작은 갈래. 글 머리의 kind에 적는다.
export const KINDS = {
  gapyear: '경기도 청년 갭이어',
  opensource: '공개 소프트웨어 프로젝트',
  hackathon: '해커톤'
} as const;
