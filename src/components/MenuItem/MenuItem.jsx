import { Children } from 'react';
import './MenuItem.css';

function MenuItem({ className, children }) {

  return (
    <li className={className}>{children}</li>
  );
}

export default MenuItem;
