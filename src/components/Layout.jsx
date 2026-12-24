import { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import reset from '../styles/reset.css?inline';
import style from '../styles/style.css?inline';
import sub from '../styles/sub.css?inline';
import solution from '../styles/solution.css?inline';

const SHEETS = { sub, solution };

// 원본처럼 페이지마다 필요한 CSS만 적용합니다. 페이지를 벗어나면 함께 제거됩니다.
// solution.css를 쓰는 페이지는 원본처럼 style.css를 적용하지 않습니다.
export function PageStyles({ sheet }) {
  return (
    <>
      <style>{reset}</style>
      {sheet !== 'solution' && <style>{style}</style>}
      {sheet && <style>{SHEETS[sheet]}</style>}
    </>
  );
}

export default function Layout({ title, sheet, header, footer, children }) {
  useEffect(() => {
    document.title = title;
    window.scrollTo(0, 0);
  }, [title]);

  return (
    <>
      <PageStyles sheet={sheet} />
      {header && <Header {...header} />}
      {children}
      <Footer {...footer} />
    </>
  );
}
