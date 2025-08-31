import './MenuList.css';

function MenuList({ className, children }) {

  return (
    <ul className={className}>{children}</ul>
  );
}

export default MenuList;
