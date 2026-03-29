import { useLocation } from 'react-router-dom';
import { getById } from '../../api/index';
import { useTheme } from '../../contexts/theme';
import { useAuth } from '../../contexts/auth';
import useBreadcrumb from '../../utils/breadcrumb';

const RESOURCES = ['clients', 'commissions', 'shoots', 'users'];

export default function PageHeader() {
  const { theme, toggleTheme, textTheme, buttonTheme } = useTheme();
  const { user } = useAuth();
  const location = useLocation();

  const { breadcrumb } = useBreadcrumb({
    getById,
    resources: RESOURCES,
    pathname: location.pathname,
  });

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light bg-${theme} text-${textTheme} bg-gradient shadow-sm sticky-top`}
      style={{ zIndex: 1030 }}
    >
      <div className="container-fluid">
        <div className="d-flex align-items-center gap-2">
          <button
            className={`btn btn-${buttonTheme} ms-3`}
            type='button'
            onClick={toggleTheme}
          >
            {theme === 'black'
              ? <i className="fa-solid fa-moon"></i>
              : <i className="fa-solid fa-sun"></i>}
          </button>
          <i className="fa-solid fa-link fs-3 mx-2 d-none d-xl-block"></i>
          <h3 className="m-0 mb-1 d-none d-xl-block">
            {breadcrumb}
          </h3>
        </div>
        <div className="d-flex align-items-center ms-auto">
          <div className="d-flex flex-column me-3 text-end lh-1">
            <h5 className="mb-0">{user?.name ?? ''}</h5>
            <p className="mb-0 text-primary fw-medium">
              {user?.roles?.[0]
                ? user.roles[0].charAt(0).toUpperCase() + user.roles[0].slice(1)
                : ''}
            </p>
          </div>
          <img
            src="./src/assets/pic.jpg"
            alt="Profile"
            className="rounded-circle img-fluid"
            style={{ width: '45px', height: '45px', objectFit: 'cover' }}
          />
        </div>
      </div>
    </nav>
  );
}