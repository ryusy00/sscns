import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MENU } from '../data/menu';

const HIGHLIGHT = { backgroundColor: '#92FFF1' };

// PC 드롭다운: 마우스를 올리면 펼치고, 벗어나면 0.3초 뒤 접습니다.
function DesktopItem({ item, label, highlight }) {
  const list = useRef(null);
  const timer = useRef(null);

  const slide = (open) => {
    const el = list.current;
    const from = el.style.display === 'block' ? el.offsetHeight : 0;
    el.getAnimations().forEach((a) => a.cancel());
    el.style.display = 'block';
    el.style.overflow = 'hidden';
    const animation = el.animate({ height: [`${from}px`, `${open ? el.scrollHeight : 0}px`] }, 400);
    animation.onfinish = () => {
      el.style.overflow = '';
      if (!open) el.style.display = '';
    };
  };

  return (
    <li
      onMouseEnter={() => {
        clearTimeout(timer.current);
        slide(true);
      }}
      onMouseLeave={() => {
        timer.current = setTimeout(() => list.current && slide(false), 300);
      }}
    >
      <Link to={item.to}>{label}</Link>
      <ul className="sub1" ref={list}>
        {item.sub.map(([text, to]) => (
          <li key={to} style={to === highlight ? HIGHLIGHT : undefined}>
            <Link to={to}>{text}</Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

// 모바일 메뉴: 하위 메뉴가 있으면 한 번에 하나만 펼치고, 없으면 바로 이동합니다.
function MobileMenu({ visible }) {
  const [openIndex, setOpenIndex] = useState(null);
  const lists = useRef([]);
  const items = useRef([]);
  const navigate = useNavigate();

  const select = (event, index) => {
    event.preventDefault();
    if (MENU[index].mobileSub === false) return navigate(MENU[index].to);
    const next = openIndex === index ? null : index;
    items.current.forEach((li) => {
      li.style.marginBottom = '';
    });
    lists.current.forEach((ul) => {
      if (ul) ul.style.display = '';
    });
    if (next !== null) {
      const ul = lists.current[next];
      ul.style.display = 'block';
      items.current[next].style.marginBottom = `${ul.scrollHeight + 20}px`;
    }
    setOpenIndex(next);
  };

  return (
    <div id="gnb" className={`menu-box${visible ? ' visible' : ''}`}>
      <ul>
        {MENU.map((item, index) => (
          <li
            key={item.label}
            ref={(el) => {
              items.current[index] = el;
            }}
          >
            <a href={item.to} onClick={(e) => select(e, index)}>
              {item.label}
            </a>
            {item.mobileSub !== false && (
              <ul
                className="sub"
                ref={(el) => {
                  lists.current[index] = el;
                }}
              >
                {item.sub.map(([text, to, mobileText]) => (
                  <li key={to}>
                    <Link to={to}>{mobileText ?? text}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header({ id, menuId = 'menu2', highlight, newsLabel, scrolled }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header id={id} className={scrolled ? 'scrolled' : undefined}>
      <div id="header-wrap">
        <div className="logo-home">
          <Link to="/">
            <img src="/images/24/main-logo.png" alt="헤더 로고" />
          </Link>
        </div>
        <ul id={menuId}>
          {MENU.map((item) => (
            <DesktopItem
              key={item.label}
              item={item}
              label={item.label === 'News' ? (newsLabel ?? item.label) : item.label}
              highlight={highlight}
            />
          ))}
        </ul>
        <div className="hamburgerBtn">
          <a
            href="/"
            className={`menuBtn${menuOpen ? ' active' : ''}`}
            aria-label="메뉴 열기"
            onClick={(e) => {
              e.preventDefault();
              setMenuOpen((open) => !open);
            }}
          >
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </a>
        </div>
      </div>
      <MobileMenu visible={menuOpen} />
    </header>
  );
}
