import menuIcon from '../../assets/menu.svg';

export default function MenuButton({ onClick, label = '메뉴 열기' }) {
  return (
    <button className="menu-button" type="button" onClick={onClick} aria-label={label}>
      <img src={menuIcon} alt="" aria-hidden="true" />
    </button>
  );
}
