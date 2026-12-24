import { useReveal } from '../hooks/useReveal';

export default function RecruitPage() {
  useReveal(['recruit-title', 'talent-wrap', 'employ-wrap']);

  return (
    <>
      <section id="recruit-wrap">
        <img src="/images/24/animate-dot1.png" className="r-dot1" alt="dot1" />
        <img src="/images/24/animate-dot1.png" className="r-dot2" alt="dot2" />
        <span className="r-dot3"></span>
        <img src="/images/24/animate=dot2.png" className="r-dot4" alt="dot2" />
        <div id="recruit-title">
          <h2>Recruit</h2>
          <p className="r-typing"></p>
        </div>
        <div id="recruit-content">
          <div id="talent-wrap">
            <h2>인재상</h2>
            <div id="t-content-wrap">
              <div className="talent-content">
                <img src="/images/24/sub-img/passion.png" alt="passion" />
                <h3>PASSION</h3>
                <p>
                  꿈과 열정을 가지고
                  <br />
                  도전하는 인재
                </p>
              </div>
              <div className="talent-content">
                <img src="/images/24/sub-img/teamwork.png" alt="teamwork" />
                <h3>TEAMWROK</h3>
                <p>
                  팀웍을 이루며 자율적이고
                  <br />
                  창의적으로 일하는 인재
                </p>
              </div>
              <div className="talent-content">
                <img src="/images/24/sub-img/competition.png" alt="competition" />
                <h3>COMPETITION</h3>
                <p>
                  꾸준히 실력을 배양하여
                  <br />
                  정정당당하게 경쟁하는 인재
                </p>
              </div>
            </div>
          </div>
          <div id="employ-wrap">
            <h2>채용공고</h2>
            <div id="employ-box">
              <div id="employ-topBox">
                <div className="i-topBox-title">
                  <span>
                    <img src="/images/24/sub-img/os-icon.png" alt="os-icon" />
                  </span>
                  <h2>Recruit</h2>
                </div>
                <div id="btn-box">
                  <p className="modal-close">ㅡ</p>
                  <p className="modal-close">ㅁ</p>
                  <p className="modal-close">X</p>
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
              <ul className="employ-txt">
                <li>
                  <h3>* 모집부분</h3>
                  <p>
                    &nbsp;&nbsp;JAVA 개발/.net 개발/프로그램 개발자 (java/jsp/servlet)/C++
                    <br />
                    <br />
                    <br />
                  </p>
                </li>
                <li>
                  <h3>* 자격요건</h3>
                  <p>
                    &nbsp;&nbsp;초대졸이상 (졸업예정자 가능)/경력무관/개발 경험자 우대
                    <br />
                    <br />
                    <br />
                  </p>
                </li>
                <li>
                  <h3>* 채용절차</h3>
                  <p>
                    &nbsp;&nbsp;서류전형 - 면접전형 - 최종합격
                    <br />
                    <br />
                    <br />
                  </p>
                </li>
                <li>
                  <h3>* 지원방법</h3>
                  <p>
                    &nbsp;&nbsp;이메일지원 (sscns@daum.net)
                    <br />
                    <br />
                    <br />
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
