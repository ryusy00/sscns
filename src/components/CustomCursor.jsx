import { useEffect, useRef } from 'react';

// 마우스를 부드럽게 따라다니는 커서
export default function CustomCursor() {
  const ref = useRef(null);

  useEffect(() => {
    const mouse = { x: 0, y: 0 };
    const cursor = { x: 0, y: 0 };
    let frame;
    const move = (e) => {
      mouse.x = e.pageX;
      mouse.y = e.pageY;
    };
    const animate = () => {
      cursor.x += (mouse.x - cursor.x) * 0.3;
      cursor.y += (mouse.y - cursor.y) * 0.3;
      ref.current.style.left = `${cursor.x}px`;
      ref.current.style.top = `${cursor.y}px`;
      frame = requestAnimationFrame(animate);
    };
    document.addEventListener('mousemove', move);
    animate();
    return () => {
      document.removeEventListener('mousemove', move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="custom-cursor" ref={ref}></div>;
}
