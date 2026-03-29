import NavItem from './NavItem';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/auth';

export default function Navbar() { 
  const { logout } = useAuth();
  const navigate = useNavigate();

  const { isAuthed, user } = useAuth();

  const menuItems = [
    { to: '/dashboard',   label: 'Dashboard',   iconClass: 'fa-house' },
    { to: '/clients',     label: 'Clients',     iconClass: 'fa-users' },
    { to: '/commissions', label: 'Commissions', iconClass: 'fa-briefcase' },
    { to: '/shoots',      label: 'Shoots',      iconClass: 'fa-camera' },
    { to: '/financials',  label: 'Financials',  iconClass: 'fa-dollar-sign' },
    ...(isAuthed && user?.roles?.includes('admin')
      ? [{ to: '/users', label: 'Users', iconClass: 'fa-users' }]
      : []),
    { to: '/profile',     label: 'Profile',     iconClass: 'fa-user' },
    { to: '/about',       label: 'About',       iconClass: 'fa-circle-info' },
  ];

  /*{ to: '/settings', label: 'Settings', iconClass: 'fa-solid fa-cog' }*/

  return (
    <nav
      className="bg-black bg-gradient p-3 vh-100 position-fixed d-flex flex-column shadow-sm"
      style={{ width: 250 }}
    >
      <img
        src="./src/assets/prime85-logo.png"
        alt="Profile"
        className="mx-2 mb-4 pb-2 align-self-center"
        style={{ width: '85%', height: 'auto', marginTop: '2px' }}
      />

      <ul className="nav flex-column gap-2">
        {menuItems.map((item) => (
          <li className="nav-item" key={item.to}>
            <NavItem {...item} />
          </li>
        ))}
      </ul>
        
      <div className="mt-auto mb-2">
        <div className='nav-item my-2 mx-sm-3 my-sm-0'>

          <button
            className="nav-link btn border-0 p-2 d-flex align-items-center text-white nav-item"
            onClick={() => {
              logout(); navigate('/login'); 
            }}
            data-cy="logout_btn"
          >
            <i className="fa-solid fa-right-from-bracket me-3" />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}