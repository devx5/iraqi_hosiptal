import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import About from './about/About';
import ReservationSection from './Home/ReservationSection';
import Reserving from './about/Reserving';
import Service from '../src/service/Service'
import Contact from './contact/Contact';
import BestDoctorSection from './Home/BestDoctorSection';
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
 
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/Reserving",
    element: <Reserving/>,
  },
  {
    path: "/service",
    element: <Service/>,
  },
  {
    path: "/contact",
    element: <Contact/>,
  },
  {
    path: "/Home",
    element: <BestDoctorSection/>,
  },

]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);