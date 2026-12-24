import { useState } from 'react';

export function useSlides(total) {
  const [index, setIndex] = useState(0);
  return {
    slideClass: (i) => (i === index ? 'active' : undefined),
    next: () => setIndex((current) => (current + 1) % total),
  };
}
