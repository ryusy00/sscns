import { Link } from 'react-router-dom';

export default function Footer({ secondContact = 'Tel.062-646-4554', newsLabel = 'NEWS', className = 'section' }) {
  return (
    <section id="footer-wrap" className={className}>
      <div id="footer-content">
        <div id="footer-logo">
          <a href="#">
            <img src="/images/24/main-logo.png" alt="footer-logo" />
          </a>
        </div>
        <div id="footer-center">
          <ul>
            <li>
              <Link to="/greeting">회사소개</Link>
            </li>
            <span>|</span>
            <li>
              <Link to="/privacy">개인정보처리방침</Link>
            </li>
            <span>|</span>
            <li>
              <Link to="/sitemap">사이트맵</Link>
            </li>
          </ul>
          <p>광주광역시 서구 대남대로 465 상공회의소 빌딩 503호</p>
          <div className="contact">
            <p>Tel.062-676-9960</p>
            <p>{secondContact}</p>
          </div>
        </div>
        <ul id="site-map">
          <li>
            <Link to="/greeting">ABOUT</Link>
          </li>
          <li>
            <Link to="/business">BUSINESS</Link>
          </li>
          <li>
            <Link to="/recruit">RECRUIT</Link>
          </li>
          <li>
            <Link to="/notice">{newsLabel}</Link>
          </li>
        </ul>
      </div>
      <p id="copy-right">COPYRIGHT ©{new Date().getFullYear()} SSCNS ALL RIGHTS RESERVED</p>
    </section>
  );
}
