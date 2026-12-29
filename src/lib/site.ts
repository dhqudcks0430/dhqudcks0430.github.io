export const SITE = {
  title: '오병찬 성장 일지',
  author: '오병찬',
  description: '시스템 해킹과 웹 해킹 문제 풀이, OpenCheck 개발 과정, 해커톤과 공개 소프트웨어 활동을 기록합니다.',
  email: 'ddonggojin.gg@gmail.com',
  github: 'https://github.com/dhqudcks0430'
};

export const SECTIONS = {
  writeup: { label: '문제 풀이', intro: '시스템 해킹과 웹 해킹 문제를 풀면서 어디서 막혔고 어떻게 넘어갔는지 적습니다.' },
  opencheck: { label: 'OpenCheck', intro: '직접 만들고 있는 보안 점검 도구입니다. 처음 글부터 순서대로 놓았습니다.' },
  activity: { label: '활동', intro: '해커톤과 공개 소프트웨어 프로젝트에 참여한 기록입니다.' }
} as const;

export const FIELDS = {
  system: '시스템 해킹',
  web: '웹 해킹',
  reversing: '리버싱',
  crypto: '암호',
  etc: '기타'
} as const;
