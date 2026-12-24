import { useReveal } from '../hooks/useReveal';
import { notReady } from '../utils/notReady';

export default function GreetingPage() {
  useReveal(['g-title', 'g-box', 'd-box'], 'animate');

  return (
    <>
      <section id="greeting">
        <img src="/images/24/animate-dot1.png" className="ani-dot1" alt="dot1" />
        <img src="/images/24/animate-dot1.png" className="ani-dot2" alt="dot2" />
        <span className="ani-dot3"></span>
        <img src="/images/24/animate=dot2.png" className="ani-dot4" alt="dot2" />
        <div id="g-title">
          <h2>Our Company</h2>
          <p className="g-typing"></p>
        </div>
        <div id="g-content">
          <div id="g-box">
            <div className="g-topBox">
              <div className="g-topBox-title">
                <span>
                  <img src="/images/24/sub-img/greeting-icon.png" alt="light" />
                </span>
                <p>Greeting</p>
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
            <p className="g-txt">
              <span>(주)성산씨엔에스 홈페이지를 방문하여 주신 여러분 환영합니다.</span>
              <br />
              <br />
              변화의 속도를 가늠하기 힘든 현재.
              <br />
              우리는 선택을 위한 올바른 판단을 고민합니다.
              <br />
              항상 새로운 것에 대한 도전은 더 나은 것, 꼭 필요한 것에 대한 선택이며,
              <br />
              그것은 우리로 하여금 끊임없이 공부하고 더 많은 것으로 향해
              <br />
              생각을 갖도록 스스로를 자극하는 것입니다.
              <br />
              <br />
              성산씨엔에스는 2012년도 창립되어 현재까지 꾸준히 성장을
              <br />
              계속해 온 (주)성산씨엔에스도 그러한 변화의 폭과 방향을 맞추기 위해
              <br />
              항상 활기찬 분위기와 새로운 모습으로 이끌어 나가고 있습니다.
              <br />
              우리가 보유한 다년간의 축척된 기술과 많은 경험은 이러한 문제점을 최소화하여,
              <br />
              고객과 우리가 이루고자 하는 최종적인 목표에 보다 충실히 다가서도록 하겠습니다.
              <br />
              <br />
              무엇보다도, 고객에게 최고의 파트너가 되며, 인재를 소중히 여기고,
              <br />
              기술우위를 점유하여 최상의 시스템을 만들어 주는 회사가 되도록 노력할 것입니다.
              <br />
              저희 (주)성산씨엔에스에 관심 가져주신 고객과 파트너사에 진심으로 감사드리며
              <br />
              최고의 기술과 서비스로 보답 하겠습니다.
              <br />
              감사합니다.
              <br />
              <br />
              (주)성산씨엔에스 임직원일동
              <br />
            </p>
          </div>
          <div id="d-box">
            <div className="d-topBox">
              <div className="d-topBox-title">
                <span>
                  <img src="/images/24/sub-img/small-logo.png" alt="small-logo" />
                </span>
                <p>(주)성산씨엔에스</p>
              </div>
              <p>X</p>
            </div>
            <div className="d-content">
              <img style={{ width: '80px' }} src="/images/24/sub-img/smile-icon.png" alt="smile" />
              <div className="d-content-txt">
                <p>
                  Welcome to Sungsan's website.
                  <br />
                  Would you like to download
                  <br />
                  the <span>company introduction</span>?
                </p>
                <h4>회사소개서 다운로드에 동의하시면 yes를 눌러주세요.</h4>
              </div>
            </div>
            <div className="d-btn">
              {/* <button><a class="yes" href="files/2024 company-introduction.pdf" download></a>Yes</button> */}
              <button onClick={notReady}>
                <a className="yes"></a>
                Yes
              </button>
              {/* <button class="no">No</button> */}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
