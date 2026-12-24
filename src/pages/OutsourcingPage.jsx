import { useReveal, useSequentialFade } from '../hooks/useReveal';

export default function OutsourcingPage() {
  useReveal(['o-title']);
  useSequentialFade(['#ito-box', '#infra-box', '#app-box', '#se-box'], 300);

  return (
    <>
      <div className="sidebar" id="sidebar">
        <ul>
          {/* <li><a href="main-banner"></a></li> */}
          <li>
            <a href="#introduction"></a>
          </li>
          <li>
            <a href="#business-wrap"></a>
          </li>
          <li>
            <a href="#solution"></a>
          </li>
          <li>
            <a href="#contact-wrap"></a>
          </li>
          <li>
            <a href="#footer-wrap"></a>
          </li>
        </ul>
      </div>
      <section id="outsourcing-wrap">
        <span className="os-icon">
          <img src="/images/24/os.png" alt="os-icon-bg" />
          Outsourcing
        </span>
        <span className="file-icon3">
          <img src="/images/24/file-icon.png" alt="file-icon-bg" />
          untitled_1
        </span>
        <span className="file-icon4">
          <img src="/images/24/file-icon.png" alt="file-icon-bg" />
          untitled_2
        </span>
        <div id="o-title">
          <h2>Outsourcing</h2>
          <p className="o-typing"></p>
        </div>
        <div id="o-content">
          <div id="ito-box">
            <div id="ito-topBox">
              <div className="os-topBox-title">
                <span>
                  <img src="/images/24/sub-img/os-icon.png" alt="si-icon" />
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
            <div className="img-container">
              <img src="/images/24/sub-img/ito-consult.jpg" alt="ito Consulting" className="zoom-img" />
            </div>
            <p className="ito-txt">
              → 고객의 IT 아웃소싱 추진에 대한
              <br />
              &nbsp;&nbsp;&nbsp;의사결정 및 전략수립, 추진 성과에
              <br />
              &nbsp;&nbsp;&nbsp;대한 분석, 효과적인 IT 아웃소싱
              <br />
              &nbsp;&nbsp;&nbsp;관리 체계 수립 등을 지원합니다.
            </p>
          </div>
          <div id="infra-box">
            <div id="infra-topBox">
              <div className="os-topBox-title">
                <span>
                  <img src="/images/24/sub-img/os-icon.png" alt="si-icon" className="zoom-img" />
                </span>
                <p>Infra Service</p>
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
            <div className="img-container">
              <img src="/images/24/sub-img/infra.jpg" alt="infra service" className="zoom-img" />
            </div>
            <p className="infra-txt">
              → 고객의 다양한 요구를 충족시키기
              <br />
              &nbsp;&nbsp;&nbsp;위한 네트워크·시스템 솔루션 및
              <br />
              &nbsp;&nbsp;&nbsp;네트워크·시스템 인프라를
              <br />
              &nbsp;&nbsp;&nbsp;관리 및 운영합니다.
            </p>
          </div>
          <div id="app-box">
            <div id="app-topBox">
              <div className="os-topBox-title">
                <span>
                  <img src="/images/24/sub-img/os-icon.png" alt="si-icon" className="zoom-img" />
                </span>
                <p>Application Service</p>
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
            <div className="img-container">
              <img src="/images/24/sub-img/application.jpg" alt="application service" className="zoom-img" />
            </div>
            <p className="infra-txt">
              → 고객의 비즈니스환경에 최적화 된
              <br />
              &nbsp;&nbsp;&nbsp;서비스를 제공합니다.
            </p>
          </div>
          <div id="se-box">
            <div id="se-topBox">
              <div className="os-topBox-title">
                <span>
                  <img src="/images/24/sub-img/os-icon.png" alt="si-icon" className="zoom-img" />
                </span>
                <p>Security·Disaster Recovery Services</p>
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
            <div className="img-container">
              <img src="/images/24/sub-img/recovery.jpg" alt="recovery service" />
            </div>
            <p className="se-txt">
              → 고객의 다양한 요구를 충족시키기 위한
              <br />
              &nbsp;&nbsp;&nbsp;네트워크·시스템 솔루션 및 네트워크·시스템
              <br />
              &nbsp;&nbsp;&nbsp;인프라를 관리 및 운영합니다.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
