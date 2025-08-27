// client/src/pages/Leaderboard.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrophy } from 'react-icons/fa'; // npm install react-icons

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get('http://localhost:5000/api/quiz/leaderboard');
        setLeaderboard(res.data);
      } catch (err) {
        console.error('Error fetching leaderboard:', err);
        setError('Failed to load leaderboard. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-xl text-neon-blue drop-shadow-md shadow-neon-blue animate-pulse">Loading leaderboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-xl text-neon-pink">{error}</p>
      </div>
    );
  }

  return (
    <div className="py-8">
      <h1 className="text-5xl font-extrabold text-center text-neon-green mb-12 drop-shadow-neon-md shadow-neon-green">
        <FaTrophy className="inline-block mr-4 text-yellow-400" size={40} />
        Global Leaderboard
        <FaTrophy className="inline-block ml-4 text-yellow-400" size={40} />
      </h1>

      {leaderboard.length === 0 ? (
        <p className="text-center text-gray-400 text-2xl mt-10">No scores recorded yet. Be the first!</p>
      ) : (
        <div className="card-neon max-w-2xl mx-auto bg-dark-card border-neon-purple shadow-neon-lg shadow-neon-purple/50">
          <div className="grid grid-cols-4 font-bold text-neon-blue text-lg pb-4 border-b border-gray-700">
            <span className="text-center">Rank</span>
            <span className="col-span-2">Username</span>
            <span className="text-right">Highest Score</span>
          </div>
          {leaderboard.map((entry, index) => (
            <div
              key={entry.userId}
              className={`grid grid-cols-4 items-center py-4 border-b border-gray-800 last:border-b-0 ${
                index < 3 ? 'text-yellow-300 text-xl font-extrabold' : 'text-gray-200'
              }`}
            >
              <span className="text-center">
                {index === 0 && <span className="text-yellow-400">🥇</span>}
                {index === 1 && <span className="text-gray-300">🥈</span>}
                {index === 2 && <span className="text-amber-700">🥉</span>}
                {index >= 3 && `#${index + 1}`}
              </span>
              <span className="col-span-2 text-lg">{entry.username}</span>
              <span className="text-right text-neon-green text-xl font-bold">{entry.highestScore}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Leaderboard;