import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/Theme.context';
import { AuthProvider } from './contexts/Auth.context';

import './index.css';
import Layout from './Layout.jsx';
import App from './App.jsx';
import PrivateRoute from './components/session/PrivateRoute.jsx';
import Dashboard from './pages/dashboard/Dashboard.jsx';
import ClientTable from './pages/clients/ClientTable.jsx';
import ClientDetail from './pages/clients/ClientDetail.jsx';
import ClientAddOrEditPage from './pages/clients/ClientAddOrEditPage.jsx';
import CommissionTablePage from './pages/commissions/CommissionTablePage.jsx';
import CommissionDetail from './pages/commissions/CommissionDetail.jsx';
import CommissionAddOrEditPage from './pages/commissions/CommissionAddOrEditPage.jsx';
import ShootTablePage from './pages/shoots/ShootTablePage.jsx';
import ShootDetail from './pages/shoots/ShootDetail.jsx';
import Financials from './pages/financials/Financials.jsx';
import UserTablePage from './pages/users/UserTablePage.jsx';
import UserDetail from './pages/users/UserDetail.jsx';
import UserAddOrEditPage from './pages/users/UserAddOrEditPage.jsx';
import About from './pages/about/About.jsx';
import ShootAddOrEditPage from './pages/shoots/ShootAddOrEditPage.jsx';
import Login from './pages/session/Login.jsx';
import Logout from './pages/session/Logout.jsx';
import Register from './pages/session/Register.jsx';
import OAuthCallback from './pages/session/OAuthCallback.jsx';

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        element: <App />,
        children: [
          {
            path: '/',
            element: <Navigate replace to='/dashboard'/>,
          },
          {
            path: '/dashboard',
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                element: <Dashboard />,
              },
              {
                path: 'edit/:userId',
                element: <UserAddOrEditPage />,
              },
              {
                path: '/dashboard/shoots',
                element: <PrivateRoute />,
                children: [
                  {
                    path: ':shootId',
                    element: <ShootDetail/>,
                  },
                  {
                    path: 'add',
                    element: <ShootAddOrEditPage />,
                  },
                  {
                    path: 'edit/:shootId',
                    element: <ShootAddOrEditPage />,
                  },
                ],
              },
            ],
          },
          {
            path: '/profile',
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                element: <UserDetail me />,
              },
              {
                path: 'edit/:userId',
                element: <UserAddOrEditPage />,
              },
              {
                path: '/profile/shoots',
                element: <PrivateRoute />,
                children: [
                  {
                    path: ':shootId',
                    element: <ShootDetail/>,
                  },
                  {
                    path: 'add',
                    element: <ShootAddOrEditPage />,
                  },
                  {
                    path: 'edit/:shootId',
                    element: <ShootAddOrEditPage />,
                  },
                ],
              },
            ],
          },
          {
            path: '/clients',
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                element: <ClientTable/>,
              },
              {
                path: 'add',
                element: <ClientAddOrEditPage />,
              },
              {
                path: 'edit/:clientId',
                element: <ClientAddOrEditPage />,
              },
              {
                path: ':clientId',
                element: <PrivateRoute />,
                children: [
                  {
                    index: true,
                    element: <ClientDetail />,
                  },
                  {
                    path: '/clients/:clientId/commissions',
                    element: <PrivateRoute />,
                    children: [
                      {
                        path: 'add',
                        element: <CommissionAddOrEditPage />,
                      },
                      {
                        path: 'edit/:commissionId',
                        element: <CommissionAddOrEditPage />,
                      },
                      {
                        path: ':commissionId',
                        element: <PrivateRoute />,
                        children: [
                          {
                            index: true,
                            element: <CommissionDetail />,
                          },
                          {
                            path: '/clients/:clientId/commissions/:commissionId/shoots',
                            element: <PrivateRoute />,
                            children: [
                              {
                                path: ':shootId',
                                element: <ShootDetail/>,
                              },
                              {
                                path: 'add',
                                element: <ShootAddOrEditPage />,
                              },
                              {
                                path: 'edit/:shootId',
                                element: <ShootAddOrEditPage />,
                              },
                            ],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            path: '/commissions',
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                element: <CommissionTablePage/>,
              },
              {
                path: 'add',
                element: <CommissionAddOrEditPage />,
              },
              {
                path: 'edit/:commissionId',
                element: <CommissionAddOrEditPage />,
              },
              {
                path: ':commissionId',
                element: <PrivateRoute />,
                children: [
                  {
                    index: true,
                    element: <CommissionDetail />,
                  },
                  {
                    path: '/commissions/:commissionId/shoots',
                    element: <PrivateRoute />,
                    children: [
                      {
                        index: true,
                        element: <ShootTablePage/>,
                      },
                      {
                        path: ':shootId',
                        element: <ShootDetail/>,
                      },
                      {
                        path: 'add',
                        element: <ShootAddOrEditPage />,
                      },
                      {
                        path: 'edit/:shootId',
                        element: <ShootAddOrEditPage />,
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            path: '/shoots',
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                element: <ShootTablePage/>,
              },
              {
                path: ':shootId',
                element: <ShootDetail/>,
              },
              {
                path: 'add',
                element: <ShootAddOrEditPage />,
              },
              {
                path: 'edit/:shootId',
                element: <ShootAddOrEditPage />,
              },
            ],
          },
          {
            path: '/users',
            element: <PrivateRoute />,
            children: [
              {
                index: true,
                element: <UserTablePage/>,
              },
              {
                path: ':userId',
                element: <UserDetail/>,
              },
              {
                path: 'add',
                element: <UserAddOrEditPage />,
              },
              {
                path: 'edit/:userId',
                element: <UserAddOrEditPage />,
              },
              {
                path: '/users/:userId/shoots',
                element: <PrivateRoute />,
                children: [
                  {
                    path: ':shootId',
                    element: <ShootDetail/>,
                  },
                  {
                    path: 'edit/:shootId',
                    element: <ShootAddOrEditPage />,
                  },
                ],
              },
            ],
          },
          {
            path: '/financials',
            element: <PrivateRoute />,
            children: [
              { index: true, element: <Financials /> },  // was: { path: true, ... }
            ],
          },
          {
            path: '/about',
            element: <PrivateRoute />,
            children: [
              { index: true, element: <About /> },  // was: { path: true, ... }
            ],
          },
        ],
      },
      {
        path: '/login',
        children: [
          {
            index: true,
            element: <Login />,
          },
          {
            path: 'about',
            element: <About />,
          },
          
        ],
      },
      {
        path: '/oauth/callback',
        element: <OAuthCallback />,
      },
      {
        path: '/logout',
        element: <Logout />,
      },
      {
        path: '/register',
        element: <Register />,
      },  
      { 
        path: '*',
        element: <Navigate replace to='/dashboard'/>,
      },
    ]},
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </AuthProvider>
  </StrictMode>,
);
