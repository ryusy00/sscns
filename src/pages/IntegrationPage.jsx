import { useReveal, useSequentialFade } from '../hooks/useReveal';

export default function IntegrationPage() {
  useReveal(['i-title']);
  useSequentialFade(['#si-box', '#support-box', '#custom-box', '#db-box'], 300);

  return (
    <>
      <section id="integration-wrap">
        <span className="si-icon">
          <img src="/images/24/si.png" alt="si-icon-bg" />
          SI
        </span>
        <span className="file-icon1">
          <img src="/images/24/file-icon.png" alt="file-icon-bg" />
          untitled_1
        </span>
        <span className="file-icon2">
          <img src="/images/24/file-icon.png" alt="file-icon-bg" />
          untitled_2
        </span>
        <div id="i-title">
          <h2>System Integration</h2>
          <p className="i-typing"></p>
        </div>
        <div id="i-content">
          <div id="si-box">
            <div id="si-topBox">
              <div className="i-topBox-title">
                <span>
                  <img src="/images/24/sub-img/si-icon.png" alt="si-icon" />
                </span>
                <p>SI Consulting</p>
              </div>
              <div id="btn-box">
                <p>ㅡ</p>
                <p>ㅁ</p>
                <p>X</p>
              </div>
            </div>
            <ul className="g-select">
              <li>
                <span>F</span>
                ile
              </li>
              <li>
                <span>E</span>
                dit
              </li>
              <li>
                <span>V</span>
                iew
              </li>
              <li>
                <span>H</span>
                elp
              </li>
            </ul>
            <p className="si-txt">
              - 정보전략 계획 수립(ISP)
              <br />
              <br />
              - Master Plan 수립
              <br />
              <br />- 통합 시스템 구축 컨설팅 제공
            </p>
          </div>
          <div id="support-box">
            <div id="support-topBox">
              <div className="i-topBox-title">
                <span>
                  <img src="/images/24/sub-img/si-icon.png" alt="si-icon" />
                </span>
                <p>Technical Support</p>
              </div>
              <div id="btn-box">
                <p>ㅡ</p>
                <p>ㅁ</p>
                <p>X</p>
              </div>
            </div>
            <ul className="g-select">
              <li>
                <span>F</span>
                ile
              </li>
              <li>
                <span>E</span>
                dit
              </li>
              <li>
                <span>V</span>
                iew
              </li>
              <li>
                <span>H</span>
                elp
              </li>
            </ul>
            <p className="support-txt">
              - 분야별 전문 담당자 기술 확인
              <br />
              <br />
              - 정확한 장애 진단 및 해결
              <br />
              <br />
              - 운영자 교육 및 운영 지원
              <br />
              <br />- 통합 서비스 및 유지보수
            </p>
          </div>
          <div id="custom-box">
            <div id="custom-topBox">
              <div className="i-topBox-title">
                <span>
                  <img src="/images/24/sub-img/si-icon.png" alt="si-icon" />
                </span>
                <p>Custom SI</p>
              </div>
              <div id="btn-box">
                <p>ㅡ</p>
                <p>ㅁ</p>
                <p>X</p>
              </div>
            </div>
            <ul className="g-select">
              <li>
                <span>F</span>
                ile
              </li>
              <li>
                <span>E</span>
                dit
              </li>
              <li>
                <span>V</span>
                iew
              </li>
              <li>
                <span>H</span>
                elp
              </li>
            </ul>
            <p className="custom-txt">- 맞춤형 통합 시스템 제공</p>
          </div>
          <div id="db-box">
            <div id="db-topBox">
              <div className="i-topBox-title">
                <span>
                  <img src="/images/24/sub-img/si-icon.png" alt="si-icon" />
                </span>
                <p>S•W, H•W, DB Integration</p>
              </div>
              <div id="btn-box">
                <p>ㅡ</p>
                <p>ㅁ</p>
                <p>X</p>
              </div>
            </div>
            <ul className="g-select">
              <li>
                <span>F</span>
                ile
              </li>
              <li>
                <span>E</span>
                dit
              </li>
              <li>
                <span>V</span>
                iew
              </li>
              <li>
                <span>H</span>
                elp
              </li>
            </ul>
            <p className="db-txt">
              - 시스템 컨설팅
              <br />
              <br />- 시스템 구축 및 유지보수
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
