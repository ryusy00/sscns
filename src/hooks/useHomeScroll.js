import { useEffect, useState } from 'react';

// [이 영역이 화면에 들어오면, [대상 선택자, 붙일 클래스]]
const REVEALS = [
  ['#center-text', [['#center-text', 'animated']]],
  [
    '#business-wrap',
    [
      ['#business-wrap > h2', 'animated'],
      ['#business-content-wrap', 'animated'],
    ],
  ],
  ['#solution', [['#solution > h2', 'animated']]],
  [
    '#contact-wrap',
    [
      ['#contact-wrap > h2', 'animated'],
      ['#profile', 'animated'],
      ['#contact-content', 'animated2'],
    ],
  ],
];

export function useHomeScroll() {
  const [section, setSection] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 1080);

      let current = '';
      document.querySelectorAll('.section').forEach((el) => {
        if (y >= el.offsetTop - 50) current = el.id;
      });
      setSection(current);

      REVEALS.forEach(([trigger, targets]) => {
        if (y > document.querySelector(trigger).offsetTop - window.innerHeight) {
          targets.forEach(([selector, className]) => document.querySelector(selector).classList.add(className));
        }
      });
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return { section, scrolled };
}
