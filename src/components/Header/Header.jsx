import './Header.css';

function Header({  }) {
  
  return (
    <header>
      <a className="logo" href="/">
		    <img className="logo__img" src="/logo.svg" alt="Логотип журнала" />
      </a>
    </header>
  );
}

export default Header;
