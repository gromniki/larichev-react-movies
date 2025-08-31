import MenuList from '../MenuList/MenuList';
import MenuItem from '../MenuItem/MenuItem';
import MenuLink from '../MenuLink/MenuLink';
import './Header.css';

function Header({  }) {
  
  return (
    <header className="header">
      <a className="logo" href="/">
		    <img className="logo__img" src="/img/icons/icon-bookmark.svg" alt="Логотип" />
      </a>

      <MenuList className="menu__list">
        <MenuItem className="menu__item">
          <MenuLink className="menu__link" title="Поиск фильмов" />
        </MenuItem>
        <MenuItem className="menu__item">
          <MenuLink className="menu__link" title="Мои фильмы" />
        </MenuItem>
        <MenuItem className="menu__item">
          <MenuLink className="menu__link" title="Войти" />
        </MenuItem>
      </MenuList>
    </header>
  );
}

export default Header;
