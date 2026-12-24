import Header from '../components/Header';
import { useNavigate } from 'react-router-dom';
import { useClock } from '../hooks/useClock';
import { useHomeScroll } from '../hooks/useHomeScroll';
import { useSlides } from '../hooks/useSlides';
import { notReady } from '../utils/notReady';
import { Link } from 'react-router-dom';

const scrollTo = (e) => {
  e.preventDefault();
  document.querySelector(e.currentTarget.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
};

export default function HomePage() {
  const { section, scrolled } = useHomeScroll();
  const { slideClass, next } = useSlides(4);
  const time = useClock();
  const navigate = useNavigate();

  return (
    <>
      <Header id="topBox" menuId="menu" newsLabel="notice" scrolled={scrolled} />
      <div className="sidebar visible" id="sidebar">
        <ul>
          <li className={section === 'main-banner' ? 'active' : undefined}>
            <a href="#main-banner" onClick={scrollTo} aria-label="main-banner"></a>
          </li>
          <li className={section === 'introduction' ? 'active' : undefined}>
            <a href="#introduction" onClick={scrollTo} aria-label="introduction"></a>
          </li>
          <li className={section === 'business-wrap' ? 'active' : undefined}>
            <a href="#business-wrap" onClick={scrollTo} aria-label="business-wrap"></a>
          </li>
          <li className={section === 'solution' ? 'active' : undefined}>
            <a href="#solution" onClick={scrollTo} aria-label="solution"></a>
          </li>
          <li className={section === 'contact-wrap' ? 'active' : undefined}>
            <a href="#contact-wrap" onClick={scrollTo} aria-label="contact-wrap"></a>
          </li>
        </ul>
      </div>
      <section id="main-banner" className="section">
        <div className="mouse-img">
          <img src="/images/24/mouse-icon.png" alt="mouse" />
        </div>
        <div id="main-nav">
          <ul id="nav-icon">
            <li>
              <Link to="/greeting">
                <img src="/images/24/about.png" alt="about" />
                <p>About</p>
              </Link>
            </li>
            <li>
              <Link to="/business">
                <img src="/images/24/business.png" alt="business" />
                <p>Business</p>
              </Link>
            </li>
            <li>
              <Link to="/recruit">
                <img src="/images/24/recruit.png" alt="recruit" />
                <p>Recruit</p>
              </Link>
            </li>
            <li>
              <Link to="/notice">
                <img src="/images/24/news.png" alt="news" />
                <p>Notice</p>
              </Link>
            </li>
          </ul>
        </div>
        <div id="main-file">
          <ul>
            <li>
              <Link to="/history">
                <img src="/images/24/file-icon.png" alt="file-img1" /> History
              </Link>
            </li>
            <li>
              <Link to="/road">
                <img src="/images/24/file-icon.png" alt="file-img3" /> Location
              </Link>
            </li>
            <li>
              <Link to="/solution">
                <img src="/images/24/file-icon.png" alt="file-img2" /> Solution
              </Link>
            </li>
          </ul>
        </div>
        <div id="main-bottom">
          <div id="window">
            <img src="/images/24/window-icon.png" alt="window" />
            <p>시작</p>
          </div>
          <div className="date">
            <div className="circle">
              <i className="fas fa-chevron-left"></i>
            </div>
            <img src="/images/24/volume-icon.png" alt="volume-icon" />
            <span id="current-time">{time}</span>
          </div>
        </div>
        <div className="scroll-down-arrow">
          <i className="fas fa-chevron-down"></i>
        </div>
      </section>
      <section id="introduction" className="section">
        <img src="/images/24/animate-dot1.png" className="animate-dot1" alt="dot1" />
        <img src="/images/24/animate-dot1.png" className="animate-dot2" alt="dot2" />
        <span className="animate-dot3"></span>
        <span className="animate-dot4"></span>
        <div id="contents">
          <span>[&nbsp;</span>
          <p className="contents"></p>
          <span>&nbsp;]</span>
        </div>
        <div id="center-text">
          <h2>
            Correct judgement
            <br />
            for choice
          </h2>
          <div className="intro-explain">
            <h4>(주)성산씨엔에스는 선택을 위한 올바른 판단을 고민합니다.</h4>
            <p>
              항상 새로운 것에 대한 도전은 더 나은 것, 꼭 필요한 것에 대한 선택이며,
              <br />
              그것은 저희로 하여금 끊임없이 연구하고 더 많은 것으로 향해 생각을
              <br />
              갖도록 스스로를 자극하는 것입니다.
            </p>
          </div>
        </div>
      </section>
      <section id="business-wrap" className="section">
        <img src="/images/24/animate-dot1.png" className="animate-dot5" alt="dot5" />
        <img src="/images/24/animate-dot1.png" className="animate-dot6" alt="dot6" />
        <img src="/images/24/animate=dot2.png" className="animate-dot7" alt="dot7" />
        <span className="animate-dot8"></span>
        <img src="/images/24/animate=dot2.png" className="animate-dot9" alt="dot9" />
        <h2>Our Business</h2>
        <div id="business-content-wrap">
          <div id="si-wrap">
            <h3>System Integration</h3>
            <div id="si-content">
              <img src="/images/24/si.png" alt="si" />
              <p>
                #SI 컨설팅 #S/W,H/W,DB 통합
                <br />
                #맞춤형시스템통합 #기술지원
              </p>
            </div>
            <button className="move1" onClick={() => navigate('/integration')}>
              more
            </button>
          </div>
          <div id="os-wrap">
            <h3>Outsourcing</h3>
            <div id="os-content">
              <img src="/images/24/os.png" alt="os" />
              <p>
                #ITO컨설팅 #보안,재해복구서비스
                <br />
                #인프라서비스 #애플리케이션서비스
              </p>
            </div>
            <button className="move2" onClick={() => navigate('/outsourcing')}>
              more
            </button>
          </div>
          <div id="ic-wrap">
            <h3>IT-Consulting</h3>
            <div id="ic-content">
              <img src="/images/24/ic.png" alt="ic" />
              <p>
                #ISP #BPR #IT Outsourcing 컨설팅
                <br />
                #재해복구컨설팅 #정보보안컨설팅
              </p>
            </div>
            <button className="move3" onClick={() => navigate('/consult')}>
              more
            </button>
          </div>
          <div id="sl-wrap">
            <h3>Solution</h3>
            <div id="sl-content">
              <img src="/images/24/sl.png" alt="sl" />
              <p>
                #Yes Care #SCMS #통합 도서일지 프로그램
                <br />
                #영구임대보증금 지원관리 시스템
              </p>
            </div>
            <button className="move4" onClick={() => navigate('/solution')}>
              more
            </button>
          </div>
        </div>
      </section>
      <section id="solution" className="section">
        <div className="slider-right">
          <img src="/images/24/slide-txt1.png" alt="slide-txt" />
          <img src="/images/24/slide-txt1.png" alt="slide-txt" />
          <img src="/images/24/slide-txt1.png" alt="slide-txt" />
          <img src="/images/24/slide-txt1.png" alt="slide-txt" />
        </div>
        <div className="slider-left">
          <img src="/images/24/slide-txt1.png" alt="slide-txt" />
          <img src="/images/24/slide-txt1.png" alt="slide-txt" />
          <img src="/images/24/slide-txt1.png" alt="slide-txt" />
          <img src="/images/24/slide-txt1.png" alt="slide-txt" />
        </div>
        <h2>Our Solution</h2>
        <span className="click1">
          click!
          <br />↓
        </span>
        {/* <span class="click2">click!<br>↓</span> */}
        <div className="computer-mockup-container">
          <img src="/images/24/computer-mockup.png" alt="computer-mockup" className="computer-mockup" />
          <ul className="screen">
            <li className={slideClass(0)}>
              <img src="/images/24/yes-care.png" alt="yes-care" />
              <span>
                <h2>
                  YES CARE
                  <br />
                  (재가장기요양 업무관리 프로그램)
                </h2>
                <h4>
                  요양센터의 업무를 신속 정확하게 효율적으로
                  <br />
                  운영 할 수 있도록 지원하는 시스템
                </h4>
              </span>
              {/* <p>▲ YES CARE (재가장기요양 업무관리 프로그램)</p> */}
            </li>
            <li className={slideClass(1)}>
              <img src="/images/24/library-integration.png" alt="il" />
              <span>
                <h2>
                  Integrated Library log
                  <br />
                  (도서관 통합일지 솔루션)
                </h2>
                <h4>
                  도서관 운영에 필요한 일지관리를 통합으로
                  <br />
                  관리할 수 있도록 지원하는 시스템
                </h4>
              </span>
              {/* <p>▲ 도서관 통합일지 솔루션</p> */}
            </li>
            <li className={slideClass(2)}>
              <img src="/images/24/scms.png" alt="scms" />
              <span>
                <h2>
                  SCMS
                  <br />
                  (웹 콘텐츠 관리 시스템)
                </h2>
                <h4>
                  전자정부표준프레임워크 기반의
                  <br />
                  웹 콘텐츠관리시스템으로써 웹사이트 운영을
                  <br />
                  효율적으로 관리할 수 있는 시스템
                </h4>
              </span>
              {/* <p>▲ SCMS(웹 콘텐츠 관리 시스템)</p> */}
            </li>
            <li className={slideClass(3)}>
              <img src="/images/24/permanent.png" alt="permanent" />
              <span>
                <h2>
                  Permanent Rental Deposit
                  <br />
                  (영구임대보증금 지원관리 시스템)
                </h2>
                <h4>
                  영구임대주택 신규 입주자 중
                  <br />
                  장애인 등 요건 해당 세대에 대하여
                  <br />
                  임대보증금을 지원하는 업무관리 시스템
                </h4>
              </span>
              {/* <p>▲ 영구임대보증금 지원관리 시스템</p> */}
            </li>
          </ul>
          <div id="prev-btn" className="nav-btn">
            <img src="/images/24/prev-btn.png" alt="prev" />
          </div>
          <div id="next-btn" className="nav-btn" onClick={next}>
            <img src="/images/24/next-btn2.png" alt="next" />
          </div>
        </div>
        <button id="sl-btn">
          <Link to="/solution">more →</Link>
        </button>
      </section>
      <section id="contact-wrap" className="section">
        <img src="/images/24/animate-dot1.png" className="animate-dot1" alt="dot1" />
        <img src="/images/24/animate-dot1.png" className="animate-dot2" alt="dot2" />
        <span className="animate-dot3"></span>
        <h2>Contact us</h2>
        <div id="profile">
          <div className="profile-left">
            <h3>
              <span>SUNGSAN C&S</span>
              <br />
              Company Introduction
            </h3>
            <p>가치를 통해 신뢰를 받는 IT 전문기술 (주)성산씨엔에스의 회사소개서입니다.</p>
          </div>
          <button className="download" onClick={notReady}>
            <a></a>
            Download{' '}
            <span>
              <i className="fa-regular fa-circle-down"></i>
            </span>
          </button>
        </div>
        <ul id="contact-content">
          <li className="contact-road" onClick={() => navigate('/road')}>
            <h3>Way to come</h3>
            <span>
              <i className="fa-solid fa-location-dot"></i>
              <p>성산씨엔에스의 위치와 연락처를 안내해드립니다.</p>
            </span>
          </li>
          <li className="contact-recruit" onClick={() => navigate('/recruit')}>
            <h3>Recruit</h3>
            <span>
              <i className="fa-solid fa-user-tie"></i>
              <p>여러분의 꿈과 열정, 성산씨엔에스가 함께 합니다.</p>
            </span>
          </li>
          <li className="contact-notice" onClick={() => navigate('/notice')}>
            <h3>News</h3>
            <span>
              <i className="fa-solid fa-magnifying-glass"></i>
              <p>성산씨엔에스의 최신 소식을 알려드립니다.</p>
            </span>
          </li>
        </ul>
      </section>
    </>
  );
}
