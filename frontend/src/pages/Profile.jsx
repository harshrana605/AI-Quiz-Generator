// client/src/pages/Profile.jsx
import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Profile = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <div className="text-center text-neon-pink text-xl mt-20">
        Please log in to view your profile.
      </div>
    );
  }

  return (
    <div className="py-8 text-center">
      <h1 className="text-5xl font-extrabold text-neon-green mb-10 drop-shadow-neon-md shadow-neon-green">Your Profile</h1>
      <div className="card-neon max-w-lg mx-auto bg-dark-card border-neon-blue shadow-neon-lg shadow-neon-blue/50 p-8">
        <p className="text-2xl text-gray-200 mb-4">
          Username: <span className="font-bold text-white">{user.username}</span>
        </p>
        <p className="text-lg text-gray-400">
          User ID: <span className="font-mono text-gray-300">{user.id}</span>
        </p>
        {/* Add more profile details here */}
        <p className="mt-8 text-gray-500">
          This is a placeholder for future profile features like changing password, viewing stats, etc.
        </p>
      </div>
    </div>
  );
};

export default Profile;