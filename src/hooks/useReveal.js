import { useEffect } from 'react';

// 페이지가 열리면 지정한 요소에 애니메이션 클래스를 붙입니다.
export function useReveal(ids, className = 'fadeInUp') {
  const key = ids.join(',');
  useEffect(() => {
    const timer = setTimeout(() => {
      key.split(',').forEach((id) => document.getElementById(id)?.classList.add(className));
    }, 50);
    return () => clearTimeout(timer);
  }, [key, className]);
}

// 요소를 순서대로 하나씩 나타나게 합니다. (step 간격, ms)
export function useSequentialFade(selectors, step, start = 50) {
  const key = selectors.join('|');
  useEffect(() => {
    const timers = key.split('|').map((selector, i) =>
      setTimeout(
        () => {
          const el = document.querySelector(selector);
          if (el) el.style.opacity = 1;
        },
        start + step * i,
      ),
    );
    return () => timers.forEach(clearTimeout);
  }, [key, step, start]);
}
