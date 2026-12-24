import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useReveal, useSequentialFade } from '../hooks/useReveal';

export default function BusinessPage() {
  const [tab, setTab] = useState('integration');
  const navigate = useNavigate();
  const show = (id) => ({ display: tab === id ? 'block' : 'none' });
  useReveal(['b-title']);
  useSequentialFade(['#business-box'], 0, 200);

  return (
    <>
      <section id="business-wrap">
        <img src="/images/24/animate-dot1.png" className="b-dot1" alt="dot1" />
        <img src="/images/24/animate-dot1.png" className="b-dot2" alt="dot2" />
        <span className="b-dot3"></span>
        <img src="/images/24/animate=dot2.png" className="b-dot4" alt="dot2" />
        <div id="b-title">
          <h2>Our Business</h2>
          <p className="b-typing"></p>
        </div>
        <div id="business-box">
          <div id="b-topBox">
            <p>Business</p>
            <div>X</div>
          </div>
          <div id="b-content">
            <div className="content-wrap" id="integration" style={show('integration')}>
              <div className="b-content">
                <img src="/images/24/sub-img/integration.jpg" alt="integration" />
                <div className="b-content-txt">
                  <h2>System Integration</h2>
                  <p>
                    • 맞춤형 시스템통합 구축
                    <br />
                    • 시스템 설치 및 사용자 교육
                    <br />
                    • 통합서비스 및 시스템 유지보수
                    <br />• H/W, S/W, DB 시스템 통합 구축
                  </p>
                  <button className="read-more1" onClick={() => navigate('/integration')}>
                    READ MORE {'>'}
                  </button>
                </div>
              </div>
            </div>
            <div className="content-wrap" id="outsourcing" style={show('outsourcing')}>
              <div className="b-content">
                <img src="/images/24/sub-img/outsourcing.jpg" alt="outsourcing" />
                <div className="b-content-txt">
                  <h2>Outsourcing</h2>
                  <p>
                    • ITO 컨설팅
                    <br />
                    • 인프라서비스
                    <br />
                    • 애플리케이션 서비스
                    <br />• 보안 재해 복구 서비스
                  </p>
                  <button className="read-more2" onClick={() => navigate('/outsourcing')}>
                    READ MORE {'>'}
                  </button>
                </div>
              </div>
            </div>
            <div className="content-wrap" id="consulting" style={show('consulting')}>
              <div className="b-content">
                <img src="/images/24/sub-img/consult.jpg" alt="consult" />
                <div className="b-content-txt">
                  <h2>IT Consulting</h2>
                  <p>
                    • ISP (Information Strategy Plan)
                    <br />
                    • BPR (Nusiness Process Reengineering)
                    <br />
                    • IT architecture 컨설팅
                    <br />
                    • 정보보안 컨설팅
                    <br />• 재해복구 컨설팅
                  </p>
                  <button className="read-more3" onClick={() => navigate('/consult')}>
                    READ MORE {'>'}
                  </button>
                </div>
              </div>
            </div>
            <div className="content-wrap" id="b-solution" style={show('b-solution')}>
              <div className="b-content">
                <img src="/images/24/sub-img/solution.jpg" alt="solution" />
                <div className="b-content-txt">
                  <h2>Solution</h2>
                  <p>
                    • YesCare(재가 장기 요양 업무)
                    <br />
                    • 도서관 통합일지솔루션
                    <br />
                    • IT architecture 컨설팅
                    <br />
                    • SCMS(콘텐츠 관리 시스템)
                    <br />• 영구임대보증금 관리시스템
                  </p>
                  <button className="read-more4" onClick={() => navigate('/solution')}>
                    READ MORE {'>'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div id="b-control">
          <p>※ 원하는 항목을 클릭하세요.</p>
          <div className="control-wrap">
            <ul>
              <li>
                <button
                  className={tab === 'integration' ? 'control-button active' : 'control-button'}
                  onClick={() => setTab('integration')}
                >
                  <img src="/images/24/sub-img/integration-icon.png" alt="integration-icon" />
                  <p>시스템통합</p>
                </button>
              </li>
              <li>
                <button
                  className={tab === 'outsourcing' ? 'control-button active' : 'control-button'}
                  onClick={() => setTab('outsourcing')}
                >
                  <img src="/images/24/sub-img/outsourcing-icon.png" alt="outsourcing-icon" />
                  <p>아웃소싱</p>
                </button>
              </li>
              <li>
                <button className={tab === 'consulting' ? 'control-button active' : 'control-button'} onClick={() => setTab('consulting')}>
                  <img src="/images/24/sub-img/consult-icon.png" alt="consult-icon" />
                  <p>IT컨설팅</p>
                </button>
              </li>
              <li>
                <button className={tab === 'b-solution' ? 'control-button active' : 'control-button'} onClick={() => setTab('b-solution')}>
                  <img src="/images/24/sub-img/solution-icon.png" alt="solution-icon" />
                  <p>솔루션</p>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
