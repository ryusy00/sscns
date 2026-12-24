import { useReveal, useSequentialFade } from '../hooks/useReveal';

export default function HistoryPage() {
  useReveal(['h-title']);
  useSequentialFade(['.stairs', '.person1', '.person2', '.person3'], 800);
  useSequentialFade(['.history1', '.history2', '.history3', '.history4'], 600);

  return (
    <>
      <section id="history-wrap">
        <img src="/images/24/animate-dot1.png" className="dot1" alt="dot1" />
        <img src="/images/24/animate-dot1.png" className="dot2" alt="dot2" />
        <span className="dot3"></span>
        <span className="dot4"></span>
        <img src="/images/24/animate=dot2.png" className="dot5" alt="dot2" />
        <div id="h-title">
          <h2>Our History</h2>
          <p className="h-typing"></p>
        </div>
        <div id="h-content">
          <img src="/images/sub-img/stairs.png" alt="계단 배경" className="stairs" />
          <img src="/images/sub-img/person-icon1.png" alt="사람 아이콘1" className="person person1" />
          <img src="/images/sub-img/person-icon2.png" alt="사람 아이콘2" className="person person2" />
          <img src="/images/sub-img/person-icon3.png" alt="사람 아이콘3" className="person person3" />
          <div className="history1">
            <h3>2020 ~ 2023</h3>
            <ul>
              <li>· 교육플랫폼 공동개발 협약 ( 데이터 이음 )</li>
              <li>· 카카오 클라우드 협력업체</li>
              <li>· 광주광역시장 표창 수여 ( 지역사회 발전 공로 )</li>
              <li>· NHN Cloud MSP 체결</li>
            </ul>
          </div>
          <div className="history2">
            <h3>2018 ~ 2019</h3>
            <ul>
              <li>· 성산드론교육원 창립</li>
              <li>· 비디오물 제작업 등록</li>
              <li>· 기술혁신형 중소기업 (INNO-BIZ) 확인 ( 재인증 )</li>
              <li>· 주 사업자 부설 드론 교육원 설립 ( 국토부 )</li>
              <li>· 여성기업확인 ( 광주, 전남 지방중소벤처 기업청 )</li>
            </ul>
          </div>
          <div className="history3">
            <h3>2015 ~ 2017</h3>
            <ul>
              <li>· 특허획득 ( 휴대단말기 및 인터페이스 제어 )</li>
              <li>· GS인증 획득 ( 도서관통합일지 솔루션 )</li>
              <li>· 특허획득 ( 무선단말기를 이용한 전자투표 )</li>
              <li>· 벤처기업 인증/GS인증 ( SCMS )</li>
              <li>· 광주, 전남지방중소기업청 여성기업 인증</li>
              <li>· 기술혁신형 중소기업( INNO-BIZ ) 선정</li>
            </ul>
          </div>
          <div className="history4">
            <h3>2012 ~ 2014</h3>
            <ul>
              <li>· ㈜성산씨엔에스 창립</li>
              <li>· 소프트웨어 사업자 등록</li>
              <li>· 재가장기요양관리 프로그램 개발</li>
              <li>· 정보통신 공사업 등록</li>
              <li>· IBM 소프트웨어 파트너 등록</li>
              <li>· 서울사무소 개소</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
