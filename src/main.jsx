import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Login from './Login.jsx';
import RegisterUser from './RegisterUser.jsx';
import Dashboard from './Dashboard.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AuthProvider } from './AuthContext.jsx';
import RegisteredCars from './RegisteredCars.jsx';
import RegisterCar from './RegisterCar.jsx';
import ParkCar from './ParkCar.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Login />,
  },
  {
    path: '/register-user',
    element: <RegisterUser />,
  },
  {
    path: '/dashboard',
    element: <Dashboard />,
  },
  {
    path: '/registered-cars',
    element: <RegisteredCars />,
  },
  {
    path: '/register-car',
    element: <RegisterCar />,
  },
  {
    path: '/park-a-car',
    element: <ParkCar />,
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
);
