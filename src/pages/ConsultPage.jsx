import { useReveal, useSequentialFade } from '../hooks/useReveal';

export default function ConsultPage() {
  useReveal(['i-title']);
  useSequentialFade(['#isp-box', '#bpr-box', '#secure-box', '#recover-box'], 300);

  return (
    <>
      <section id="consult-wrap">
        <span className="ic-icon">
          <img src="/images/24/ic.png" alt="ic-icon-bg" />
          IT Consulting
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
          <h2>IT Consulting</h2>
          <p className="c-typing"></p>
        </div>
        <div id="c-content">
          <div id="isp-box">
            <div id="isp-topBox">
              <div className="i-topBox-title">
                <span>
                  <img src="/images/24/sub-img/ic-icon.png" alt="ic-icon" />
                </span>
                <p>ISP(Information Strategy Plan)</p>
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
            <p className="isp-txt">
              정보전략계획(ISP)
              <br />
              - 기업의 목표에 부합된 IT 전략,
              <br />
              &nbsp;&nbsp;Master Plan을 수립하여 IT 효율의
              <br />
              &nbsp;&nbsp;극대화에 기여하도록 해드립니다.
            </p>
          </div>
          <div id="bpr-box">
            <div id="bpr-topBox">
              <div className="i-topBox-title">
                <span>
                  <img src="/images/24/sub-img/ic-icon.png" alt="ic-icon" />
                </span>
                <p>BPR(Business Process Reengineering)</p>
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
            <p className="bpr-txt">
              업무 재설계(BPR)
              <br />
              - 기업의 이윤 추구에 극대화할 수 있는 효율적인
              <br />
              &nbsp;&nbsp;비즈니스 프로세스를 설계하여 비능률적인 요소를
              <br />
              &nbsp;&nbsp;제거할 수 있도록 도와드립니다.
            </p>
          </div>
          <div id="secure-box">
            <div id="secure-topBox">
              <div className="i-topBox-title">
                <span>
                  <img src="/images/24/sub-img/ic-icon.png" alt="ic-icon" />
                </span>
                <p>정보보안 컨설팅</p>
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
            <p className="secure-txt">
              - IT에서 산축되는경영정보 및
              <br />
              &nbsp;&nbsp;외부와의 정보보안에 관련된
              <br />
              &nbsp;&nbsp;대책을 수립해드립니다.
            </p>
          </div>
          <div id="recover-box">
            <div id="recover-topBox">
              <div className="i-topBox-title">
                <span>
                  <img src="/images/24/sub-img/ic-icon.png" alt="ic-icon" />
                </span>
                <p>재해복구 컨설팅</p>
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
            <p className="recover-txt">
              - 기업이 보유한 H/W, S/W, Network 등
              <br />
              &nbsp;&nbsp;재해, 응급상황 발생 시에 대비한
              <br />
              &nbsp;&nbsp;Plan을 수립하여 드립니다.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
