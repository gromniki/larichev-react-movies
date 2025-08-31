import './MenuLink.css';

function MenuLink({ className, title }) {

  return (
    <a className={className} href="/">{title}</a>
  );
}

export default MenuLink;
