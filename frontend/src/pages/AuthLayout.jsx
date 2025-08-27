// client/src/pages/AuthLayout.jsx
import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="flex justify-center items-center min-h-[calc(100vh-80px)] p-4"> {/* Adjust height for navbar */}
      <div className="card-neon w-full max-w-md bg-dark-card border-neon-purple shadow-neon-lg shadow-neon-purple/50">
        <Outlet /> {/* Renders Login or Register */}
      </div>
    </div>
  );
};

export default AuthLayout;