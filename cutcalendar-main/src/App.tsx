import './App.css';
import AppointmentRequests from './components/AppointmentRequests';
import BarberList from './components/BarberList';
import BarberProfile from './components/BarberProfile';
import UserManagement from './components/UserManagement';
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import SimpleMenu from './components/SimpleMenu';
import FooterComponent from './components/FooterComponent';
import LogoutPage from './components/LogoutPage';

const App = () => {
  const location = useLocation();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const isLogoutRoute = location.pathname === '/logout';

  return (
    <div className="app">
      {/* Ocultamos SimpleMenu y FooterComponent si el logout está en curso */}
      {!isLoggingOut && !isLogoutRoute && <div className='header'><SimpleMenu /></div>}
      <main className="main">
        <Routes>
          <Route
            path="/"
            element={<PrivateRoute><BarberList /></PrivateRoute>}
          />
          <Route
            path="/appointmentrequests"
            element={<PrivateRoute><AppointmentRequests /></PrivateRoute>}
          />
          <Route
            path="/usermanagement"
            element={<PrivateRoute><UserManagement /></PrivateRoute>}
          />
          <Route
            path="/barberprofile"
            element={<PrivateRoute><BarberProfile /></PrivateRoute>}
          />
          <Route
            path="/logout"
            element={<LogoutPage setIsLoggingOut={setIsLoggingOut} />}
          />
          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </main>
      {!isLoggingOut && !isLogoutRoute && <div className='footer'><FooterComponent /></div>}
    </div>
  );
};

const AppWrapper = () => (
  <Router>
    <App />
  </Router>
);

export default AppWrapper;
