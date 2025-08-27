// client/src/pages/Dashboard.jsx
import React, { useEffect, useState } from 'react';
import QuizCard from '../components/QuizCard';
import { useAuth } from '../hooks/useAuth';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuizHistory = async () => {
      if (!isAuthenticated) {
        navigate('/login');
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const token = localStorage.getItem('token');
        const config = {
          headers: {
            'x-auth-token': token,
          },
        };
        const res = await axios.get('http://localhost:5000/api/quiz/history', config);
        setHistory(res.data);
      } catch (err) {
        console.error('Error fetching quiz history:', err);
        setError('Failed to load quiz history. Please try again.');
        if (err.response && err.response.status === 401) {
          logout();
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchQuizHistory();
  }, [isAuthenticated, navigate, logout]);

  const handleRetakeQuiz = (topic, difficulty) => {
    // Navigate to quiz creation with pre-filled options
    navigate('/quiz/create', { state: { topic, difficulty } });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <p className="text-xl text-neon-blue drop-shadow-md shadow-neon-blue animate-pulse">Loading quiz history...</p>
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
      <h1 className="text-5xl font-extrabold text-center text-neon-blue mb-12 drop-shadow-neon-md shadow-neon-blue">Your Quiz Dashboard</h1>

      {history.length === 0 ? (
        <p className="text-center text-gray-400 text-2xl mt-10">
          You haven't taken any quizzes yet. <br />
          <Link to="/quiz/create" className="text-neon-green hover:underline font-semibold transition-colors duration-200">
            Start your first quiz now!
          </Link>
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {history.map((quiz) => (
            <QuizCard
              key={quiz._id}
              topic={quiz.topic}
              difficulty={quiz.difficulty}
              score={quiz.score}
              totalQuestions={quiz.totalQuestions}
              percentageScore={quiz.percentageScore}
              createdAt={quiz.createdAt}
              onRetake={() => handleRetakeQuiz(quiz.topic, quiz.difficulty)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;