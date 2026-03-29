import Navbar from './components/navComponents/Navbar';
import PageHeader from './components/navComponents/PageHeader';
import '@fortawesome/fontawesome-free/css/all.min.css';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import { useThemeColors, useTheme } from './contexts/theme';

export default function App() {
  const { textTheme } = useThemeColors();
  const { secondaryTheme } = useTheme();

  return (
    <div className="container-fluid d-flex p-0">
      <Navbar/>
      <main className={`bg-${secondaryTheme} text-${textTheme} bg-gradient`}
        style={{marginLeft: '250px', width: 'calc(100% - 250px)', minHeight: '100vh'}}>
        <PageHeader/>
        <div className="p-5 pt-4 pb-0d-flex flex-column">
          <Outlet />
          <ScrollRestoration />
        </div>
      </main>
    </div>
  );
}