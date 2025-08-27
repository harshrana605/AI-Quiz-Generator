// client/src/components/Navbar.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Button from './Button'; // Use the new Button component

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-dark-card p-4 shadow-xl shadow-gray-900">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-3xl font-extrabold text-neon-blue drop-shadow-neon-sm shadow-neon-blue">
          QuizSphere
        </Link>
        <div className="flex items-center space-x-6">
          <Link to="/" className="text-gray-300 hover:text-neon-blue transition-colors duration-200">Home</Link>
          <Link to="/leaderboard" className="text-gray-300 hover:text-neon-blue transition-colors duration-200">Leaderboard</Link>

          {isAuthenticated ? (
            <>
              <Link to="/quiz/create" className="text-gray-300 hover:text-neon-blue transition-colors duration-200">Take Quiz</Link>
              <Link to="/dashboard" className="text-gray-300 hover:text-neon-blue transition-colors duration-200">Dashboard</Link>
              <Link to="/profile" className="text-gray-300 hover:text-neon-blue transition-colors duration-200">Profile</Link>
              <span className="text-neon-green text-lg font-semibold">Hello, {user?.username}!</span>
              <Button onClick={handleLogout} className="text-sm py-2 px-4">
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="text-gray-300 hover:text-neon-blue transition-colors duration-200">Login</Link>
              <Link to="/register" className="btn-neon text-sm py-2 px-4">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;