import { useState } from 'react';
import { NOTICES } from '../data/notices';

export default function NoticePage() {
  const [input, setInput] = useState('');
  const [keyword, setKeyword] = useState('');
  const rows = NOTICES.filter((row) => row.some((cell) => cell.toLowerCase().includes(keyword.toLowerCase())));

  return (
    <>
      <section id="notice-wrap" className="container">
        <img src="/images/24/animate-dot1.png" className="n-dot1" alt="dot1" />
        <img src="/images/24/animate-dot1.png" className="n-dot2" alt="dot2" />
        <span className="n-dot3"></span>
        <img src="/images/24/animate=dot2.png" className="n-dot4" alt="dot2" />
        <div id="notice-title" className="text-center">
          <h2>Our Notice</h2>
          <p className="n-typing"></p>
        </div>
        <div className="container contain">
          <div className="search-container row">
            <input
              type="text"
              id="search-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && setKeyword(input)}
              className="col-xs-8 col-sm-10"
              placeholder="검색어를 입력하세요"
            />{' '}
            <button id="search-btn" onClick={() => setKeyword(input)} className="col-xs-4 col-sm-2">
              검색
            </button>
          </div>
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th>번호</th>
                  <th>제목</th>
                  <th>작성자</th>
                  <th>등록일</th>
                  <th>조회수</th>
                </tr>
              </thead>
              <tbody id="notice-table-body">
                {rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (
                      <td key={i}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
