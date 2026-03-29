import '@fortawesome/fontawesome-free/css/all.min.css';
import { Outlet, ScrollRestoration } from 'react-router-dom';

export default function Layout() {

  return (
    <div className="bg-black bg-gradient">
      <Outlet />
      <ScrollRestoration />
    </div>
  );
}