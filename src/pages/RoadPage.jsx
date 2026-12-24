import { useReveal } from '../hooks/useReveal';

export default function RoadPage() {
  useReveal(['r-title', 'location-wrap']);

  return (
    <>
      <div id="road-wrap">
        <img src="/images/24/animate-dot1.png" className="r-dot1" alt="dot1" />
        <img src="/images/24/animate-dot1.png" className="r-dot2" alt="dot2" />
        <span className="r-dot3"></span>
        <img src="/images/24/animate=dot2.png" className="r-dot4" alt="dot2" />
        <div id="r-title">
          <h2>Way to come</h2>
          <p className="r-typing"></p>
        </div>
        <div id="location-wrap">
          {/* 지도 */}
          <img src="/images/24/sub-img/map.png" alt="map" />
          <div className="road-info">
            <ul>
              <li>
                <h3>
                  <span>
                    <i className="fa-solid fa-location-dot"></i>
                  </span>
                  Location
                </h3>
                <p>(61981) 광주광역시 서구대남대로 465 광주상공회의소 503호</p>
              </li>
              <li>
                <h3>
                  <span>
                    <i className="fa-solid fa-phone"></i>
                  </span>
                  Tel
                </h3>
                <p>068-676-9960~2</p>
              </li>
              <li>
                <h3>
                  <span>
                    <i className="fa-solid fa-print"></i>
                  </span>
                  Fax
                </h3>
                <p>068-676-4554</p>
              </li>
            </ul>
          </div>
        </div>
        <div className="animated-title">
          <div className="track">
            <div className="content">
              We have everything I need for it business.&nbsp;&nbsp;We have everything I need for it business.&nbsp; We have everything I
              need for it business.&nbsp;&nbsp;We have everything I need for it business.&nbsp; We have everything I need for it
              business.&nbsp;&nbsp;We have everything I need for it business.&nbsp; We have everything I need for it business.&nbsp;&nbsp;
            </div>
          </div>
        </div>
        <div id="transport-wrap">
          <h3>
            <span>
              <i className="fa-solid fa-person-walking"></i>
            </span>
            찾아오시는 길
          </h3>
          <div className="transport">
            <div className="bus">
              <i className="fa-solid fa-bus"></i>
              <div>
                <h4>Bus</h4>
                <p>
                  상공회의소 정류장에서 하차, 맞은편 도보 3분
                  <br />
                  (지원 25, 수완 12, 지원56, 화순 217, 화순 218-1)
                </p>
              </div>
            </div>
            <div className="subway">
              <i className="fa-solid fa-train-subway"></i>
              <div>
                <h4>Subway</h4>
                <p>
                  지하철 1호선 농성역에서 하차 후
                  <br />
                  2번 출구에서 상공회의소 방향으로 도보 100M
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
