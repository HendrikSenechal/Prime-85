import { NavLink } from 'react-router-dom';

export default function NavbarButton({ to, label, iconClass, className = '' }) {
  return (
    <NavLink  className={`nav-link btn border-0 p-2 d-flex align-items-center
    btn-hover-highlight text-white ${className}`} to={to}>
      <i className={`fa-solid ${iconClass} me-3`} />
      {label}
    </NavLink >
  );
}
