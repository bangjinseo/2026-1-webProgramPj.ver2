import { NavLink } from 'react-router-dom';
import menuIcon from '../../assets/menu.svg';
import closeIcon from '../../assets/x.svg';

const menuItems = [
  {
    key: 'home',
    to: '/',
    content: (
      <>
        <span className="sidebar-home-title">Home</span>
        <span className="sidebar-home-welcome">Welcome..</span>
      </>
    ),
  },
  { key: 'bang', to: '/bang', content: '방으로 가기' },
  { key: 'jin', to: '/jin', content: '진으로 가기' },
  { key: 'seo', to: '/seo', content: '서로 가기' },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'is-open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'is-open' : ''}`} aria-label="페이지 메뉴">
        <img className="sidebar-menu-icon" src={menuIcon} alt="" aria-hidden="true" />
        <button className="sidebar-close" type="button" onClick={onClose} aria-label="사이드바 닫기">
          <img src={closeIcon} alt="" aria-hidden="true" />
        </button>
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.key}
              to={item.to}
              onClick={onClose}
              className={`sidebar-section sidebar-section-${item.key}`}
            >
              <span className="sidebar-section-content">{item.content}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
