// client/src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

const Home = () => {
  return (
    <div className="text-center py-20">
      <h1 className="text-7xl font-extrabold mt-10 text-neon-blue drop-shadow-neon-lg shadow-neon-blue animate-pulse">
        QuizSphere
      </h1>
      <p className="mt-8 text-3xl text-gray-200 leading-relaxed">
        Unlock Your Knowledge with AI-Powered Quizzes. <br />
        Choose your topic, difficulty, and challenge yourself.
      </p>
      <div className="mt-12 flex justify-center space-x-6">
        <Link to="/quiz/create">
          <Button className="px-10 py-4 text-xl">
            Start a Quiz
          </Button>
        </Link>
        <Link to="/leaderboard">
          <Button className="px-10 py-4 text-xl bg-gradient-to-r from-neon-purple to-neon-pink">
            Leaderboard
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default Home;