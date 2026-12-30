import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import { useSlides } from '../hooks/useSlides';

export default function SolutionPage() {
  useReveal(['s-title']);
  const { slideClass, next } = useSlides(4);
  const [modal, setModal] = useState(null);
  const modalStyle = (id) => (modal === id ? { display: 'block' } : undefined);

  return (
    <>
      <section id="solution-wrap">
        <span className="click1">
          click!
          <br />↓
        </span>
        <div className="slider-left">
          <img src="/images/24/sub-img/solution_slide-txt.png" alt="slide-txt" />
          <img src="/images/24/sub-img/solution_slide-txt.png" alt="slide-txt" />
          <img src="/images/24/sub-img/solution_slide-txt.png" alt="slide-txt" />
          <img src="/images/24/sub-img/solution_slide-txt.png" alt="slide-txt" />
        </div>
        <div id="s-title">
          <h2>Our Solution</h2>
          <p className="s-typing"></p>
        </div>
        <div id="s-content">
          <div className="monitor">
            <img src="/images/24/sub-img/solution-computer.png" alt="computer-mockup" className="computer-mockup" />
            <ul className="screen">
              <li className={slideClass(0)}>
                <img src="/images/24/sub-img/solution-yescare.jpg" alt="yes-care" />
                <button className="read-more" onClick={() => setModal('modal-yescare')}>
                  READ MORE{' '}
                  <span>
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </span>
                </button>
                <p>▲ YES CARE (재가장기요양 업무관리 프로그램)</p>
              </li>
              <li className={slideClass(1)}>
                <img src="/images/24/sub-img/solution-library.jpg" alt="il" />
                <button className="read-more" onClick={() => setModal('modal-library')}>
                  READ MORE{' '}
                  <span>
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </span>
                </button>
                <p>▲ 도서관 통합일지 솔루션</p>
              </li>
              <li className={slideClass(2)}>
                <img src="/images/24/sub-img/solution-scms.jpg" alt="scms" />
                <button className="read-more" onClick={() => setModal('modal-scms')}>
                  READ MORE{' '}
                  <span>
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </span>
                </button>
                <p>▲ SCMS(웹 콘텐츠 관리 시스템)</p>
              </li>
              <li className={slideClass(3)}>
                <img src="/images/24/sub-img/solution-permanent.jpg" alt="permanent" />
                <button className="read-more" onClick={() => setModal('modal-permanent')}>
                  READ MORE{' '}
                  <span>
                    <i className="fa-solid fa-magnifying-glass"></i>
                  </span>
                </button>
                <p>▲ 영구임대보증금 지원관리 시스템</p>
              </li>
            </ul>
          </div>
          {/* <div id="prev-btn" class="nav-btn"><img src="images/24/prev-btn.png" alt="prev"></div> */}
          <div id="next-btn" className="nav-btn" onClick={next}>
            <img src="/images/24/sub-img/mouse.png" alt="next" />
          </div>
        </div>
        <div
          className="modal"
          id="modal-yescare"
          style={modalStyle('modal-yescare')}
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
        >
          <div className="modal-content">
            <div id="yescare-box">
              <div id="yescare-topBox">
                <div className="i-topBox-title">
                  <span>
                    <img src="/images/24/sub-img/ic-icon.png" alt="ic-icon" />
                  </span>
                  <h2>Yes Care(재가장기요양 업무관리 프로그램)</h2>
                </div>
                <div id="btn-box">
                  <p className="modal-close">ㅡ</p>
                  <p className="modal-close">ㅁ</p>
                  <p className="modal-close" onClick={() => setModal(null)}>
                    X
                  </p>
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
              <p className="yescare-txt">
                • 주요소개
                <br />
                - 요양센터의 업무를 신속 정확하게 효율적으로
                <br />
                &nbsp;&nbsp;운영할 수 있도록 지원하는 시스템
                <br />
                <br />
                <br />
                • 특기사항
                <br />
                - 한국 저작권위원회 등록
                <br />
                <br />
                <br />
                • 주요기능
                <br />
                - 수급자관리/요양보호사관리/일정관리/급여관리/각종출력물관리
                <br />
                <br />
              </p>
            </div>
          </div>
        </div>
        {/* Modal 2 */}
        <div
          className="modal"
          id="modal-library"
          style={modalStyle('modal-library')}
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
        >
          <div className="modal-content">
            <div id="library-box">
              <div id="library-topBox">
                <div className="i-topBox-title">
                  <span>
                    <img src="/images/24/sub-img/ic-icon.png" alt="ic-icon" />
                  </span>
                  <h2>도서관 통합일지 솔루션</h2>
                </div>
                <div id="btn-box">
                  <p className="modal-close">ㅡ</p>
                  <p className="modal-close">ㅁ</p>
                  <p className="modal-close" onClick={() => setModal(null)}>
                    X
                  </p>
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
              <p className="library-txt">
                • 주요소개
                <br />
                - 도서관 운영에 필요한 일지관리를 통합으로
                <br />
                &nbsp;&nbsp;관리할 수 있도록 지원하는 시스템
                <br />
                <br />
                <br />
                • 특기사항
                <br />
                - 한국정보통신기술협회(TTA) GS인증 획득
                <br />
                <br />
                <br />
                • 주요기능
                <br />
                - 개관일관리/전자도서관관리/이용인원현황/대출현황관리
                <br />
                &nbsp;&nbsp;/회원증발급현황/이용자료현황/DVD현황/365책바다현황/상호대차현황
                <br />
                <br />
              </p>
            </div>
          </div>
        </div>
        {/* Modal 3 */}
        <div
          className="modal"
          id="modal-scms"
          style={modalStyle('modal-scms')}
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
        >
          <div className="modal-content">
            <div id="scms-box">
              <div id="scms-topBox">
                <div className="i-topBox-title">
                  <span>
                    <img src="/images/24/sub-img/ic-icon.png" alt="ic-icon" />
                  </span>
                  <h2>SCMS(웹 콘텐츠 관리 시스템)</h2>
                </div>
                <div id="btn-box">
                  <p className="modal-close">ㅡ</p>
                  <p className="modal-close">ㅁ</p>
                  <p className="modal-close" onClick={() => setModal(null)}>
                    X
                  </p>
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
              <p className="scms-txt">
                • 주요소개
                <br />
                - 전자정부표준프레임워크 기반의 웹 콘텐츠관리시스템으로써
                <br />
                &nbsp;&nbsp;웹사이트 운영을 효율적으로 관리할 수 있는 시스템
                <br />
                <br />
                • 특기사항
                <br />
                - 한국정보통신기술협회(TTA) GS인증 휙득
                <br />
                <br />
                <br />
                • 주요기능
                <br />
                - 사이트관리/게시판관리/사용현황관리/메인화면관리/콘텐츠관리
                <br />
                &nbsp;&nbsp;/프로그램관리/사용자관리/사용자권환관리/메뉴관리/코드관리
                <br />
                <br />
              </p>
            </div>
          </div>
        </div>
        {/* Modal 4 */}
        <div
          className="modal"
          id="modal-permanent"
          style={modalStyle('modal-permanent')}
          onClick={(e) => e.target === e.currentTarget && setModal(null)}
        >
          <div className="modal-content">
            <div id="permanent-box">
              <div id="permanent-topBox">
                <div className="i-topBox-title">
                  <span>
                    <img src="/images/24/sub-img/ic-icon.png" alt="ic-icon" />
                  </span>
                  <h2>영구임대보증금 지원관리 시스템</h2>
                </div>
                <div id="btn-box">
                  <p className="modal-close">ㅡ</p>
                  <p className="modal-close">ㅁ</p>
                  <p className="modal-close" onClick={() => setModal(null)}>
                    X
                  </p>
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
              <p className="permanent-txt">
                • 주요소개
                <br />
                - 도서관 운영에 필요한 일지관리를 통합으로
                <br />
                관리할 수 있도록 지원하는 시스템
                <br />
                <br />
                <br />
                • 주요기능
                <br />
                - 대상자관리/대상별종합현황/각종통계데이터
                <br />
                &nbsp;&nbsp;/수납의뢰/수납처리및자료등록/과오납관리
                <br />
                <br />
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
