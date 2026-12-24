import { useReveal } from '../hooks/useReveal';
import { Link } from 'react-router-dom';

export default function SitemapPage() {
  useReveal(['sitemap-title']);

  return (
    <>
      <section id="sitemap-wrap">
        <img src="/images/24/animate-dot1.png" className="n-dot1" alt="dot1" />
        <img src="/images/24/animate-dot1.png" className="n-dot2" alt="dot2" />
        <span className="n-dot3"></span>
        <img src="/images/24/animate=dot2.png" className="n-dot4" alt="dot2" />
        <div id="sitemap-title">
          <h2>Site Map</h2>
        </div>
        <ul id="st-wrap">
          <li>
            <Link to="/greeting">회사소개</Link>
            <ul className="sitemap-sub">
              <li>
                <Link to="/greeting">회사소개</Link>
              </li>
              <li>
                <Link to="/history">회사연혁</Link>
              </li>
              <li>
                <Link to="/road">오시는길</Link>
              </li>
            </ul>
          </li>
          <li>
            <Link to="/business">사업소개</Link>
            <ul className="sitemap-sub">
              <li>
                <Link to="/business">사업소개</Link>
              </li>
              <li>
                <Link to="/integration">시스템통합</Link>
              </li>
              <li>
                <Link to="/outsourcing">아웃소싱</Link>
              </li>
              <li>
                <Link to="/consult">IT컨설팅</Link>
              </li>
              <li>
                <Link to="/solution">솔루션</Link>
              </li>
            </ul>
          </li>
          <li>
            <Link to="/recruit">인재채용</Link>
            <ul className="sitemap-sub">
              <li>
                <Link to="/recruit">인재채용</Link>
              </li>
            </ul>
          </li>
          <li>
            <Link to="/notice">성산소식</Link>
            <ul className="sitemap-sub">
              <li>
                <Link to="/notice">성산소식</Link>
              </li>
            </ul>
          </li>
        </ul>
      </section>
    </>
  );
}
