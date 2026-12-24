// 헤더(PC/모바일) 메뉴. 메뉴를 바꿀 때는 이 파일만 수정하면 됩니다.
export const MENU = [
  {
    label: 'About',
    to: '/greeting',
    sub: [
      ['introduction', '/greeting'],
      ['history', '/history'],
      ['Location', '/road'],
    ],
  },
  {
    label: 'Business',
    to: '/business',
    sub: [
      ['Business', '/business'],
      ['SI', '/integration', 'System Integration'],
      ['Outsourcing', '/outsourcing'],
      ['IT Consulting', '/consult'],
      ['Solution', '/solution'],
    ],
  },
  { label: 'Recruit', to: '/recruit', sub: [['Recruit', '/recruit']], mobileSub: false },
  { label: 'News', to: '/notice', sub: [['Notice', '/notice']], mobileSub: false },
];
