import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-blue-700 to-blue-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-xl font-bold tracking-tight">
              Gym Management
            </Link>
            <div className="hidden md:flex space-x-4">
              <NavLink to="/" label="Dashboard" />
              <NavLink to="/members" label="Members" />
              <NavLink to="/trainers" label="Trainers" />
              <NavLink to="/subscriptions" label="Subscriptions" />
              <NavLink to="/payments" label="Payments" />
              <NavLink to="/reports" label="Reports" />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-blue-200">
              {user?.username} ({user?.role})
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
      <div className="md:hidden bg-blue-800 px-4 py-2 flex space-x-4 overflow-x-auto">
        <NavLink to="/" label="Dashboard" />
        <NavLink to="/members" label="Members" />
        <NavLink to="/trainers" label="Trainers" />
        <NavLink to="/subscriptions" label="Subs" />
        <NavLink to="/payments" label="Payments" />
        <NavLink to="/reports" label="Reports" />
      </div>
    </nav>
  );
};

const NavLink = ({ to, label }) => (
  <Link
    to={to}
    className="text-sm hover:bg-blue-600 px-3 py-2 rounded-lg transition-colors whitespace-nowrap"
  >
    {label}
  </Link>
);

export default Navbar;
