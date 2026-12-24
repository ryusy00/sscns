import { useNavigate } from 'react-router-dom';

export default function NoticeDetailPage() {
  const navigate = useNavigate();

  return (
    <>
      <section id="notice-wrap">
        <img src="/images/24/animate-dot1.png" className="n-dot1" alt="dot1" />
        <img src="/images/24/animate-dot1.png" className="n-dot2" alt="dot2" />
        <span className="n-dot3"></span>
        <img src="/images/24/animate=dot2.png" className="n-dot4" alt="dot2" />
        <div id="notice-title">
          <h2>Our Notice</h2>
          {/* <p class="n-typing"></p> */}
        </div>
        <div className="container2">
          <div className="notice-detail">
            <div className="title">
              <b>2020년 11월 13-14일 워크샵 안내</b>
            </div>
            <div className="info">
              <b>작성자</b> &nbsp;관리자&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; <b>등록일</b>{' '}
              &nbsp;2020-11-11&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp; <b>조회수</b> &nbsp;572
            </div>
            <div className="cont">
              안녕하세요!
              <br />
              <br />
              2020년도 11월 워크샵 공지안내 드립니다.
              <br />
              참고하시어 일정에 차질 없으시기 바랍니다.
              <br />
              <br />
              - 일시 : 2020년 11월 13일(금) ~ 11월 14일(토) 1박 2일 (사무실에서 모두 함께 출발합니다.)
              <br />
              - 장소 : 전라남도 영암군 군서면 월암길 116-11
              <br />
              <br />
              월출산 달빛정원 펜션 (청월방)
              <br />
            </div>
            {/* <div class="content-btn">
                    <input type="list" type="button" value="목록" onclick="">
                </div> */}
            <button className="content-btn" onClick={() => navigate('/notice')}>
              목록
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
