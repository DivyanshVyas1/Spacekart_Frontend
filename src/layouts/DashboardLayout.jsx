import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './DashboardLayout.css';

const DashboardLayout = ({ children }) => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: '🔔', label: 'Notification' },
    { path: '/bookings', icon: '📅', label: 'Bookings' },
    { path: '/', icon: '🏠', label: 'Home' },
    { path: '/hosting', icon: '💼', label: 'Hosting' },
    { path: '/profile', icon: '👤', label: 'Profile' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="dashboard-layout">
      <Navbar />
      <main className="dashboard-content">{children}</main>
      <nav className="dashboard-bottom-nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`dashboard-nav-item ${isActive(item.path) ? 'active' : ''}`}
          >
            <span className="dashboard-nav-icon">{item.icon}</span>
            <span className="dashboard-nav-label">{item.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default DashboardLayout;
