// client/src/pages/QuizCreate.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/Button';
import Input from '../components/Input';

const QuizCreate = () => {
  const navigate = useNavigate();
  const location = useLocation(); // To get state from navigation (e.g., for retaking quiz)
  const { isAuthenticated, logout } = useAuth();

  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [numQuestions, setNumQuestions] = useState(5);
  const [quizMode, setQuizMode] = useState('Normal'); // 'Normal' or 'Timed'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Pre-fill fields if navigating from retake quiz button on dashboard
    if (location.state?.topic && location.state?.difficulty) {
      setTopic(location.state.topic);
      setDifficulty(location.state.difficulty);
    }
  }, [location.state]);

  const handleGenerateQuiz = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      logout(); // Clear any stale token
      navigate('/login');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: {
          'Content-Type': 'application/json',
          'x-auth-token': token,
        },
      };

      const res = await axios.post(
        'http://localhost:5000/api/quiz/generate',
        { topic, difficulty, numQuestions },
        config
      );

      // Navigate to the quiz attempt page with the generated questions
      navigate('/quiz/attempt', {
        state: {
          quizQuestions: res.data.quizQuestions,
          topic: res.data.topic,
          difficulty: res.data.difficulty,
          quizMode,
          initialTime: quizMode === 'Timed' ? (numQuestions * 60) : null // Example: 60 seconds per question
        },
      });

    } catch (err) {
      console.error('Error generating quiz:', err);
      setError(err.response?.data?.msg || 'Failed to generate quiz. Please try a different topic or fewer questions.');
      if (err.response && err.response.status === 401) {
        logout();
        navigate('/login');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-8">
      <h1 className="text-5xl font-extrabold text-center text-neon-blue mb-10 drop-shadow-neon-md shadow-neon-blue">Create Your Quiz</h1>

      <form onSubmit={handleGenerateQuiz} className="card-neon max-w-xl mx-auto bg-dark-card border-neon-blue shadow-neon-lg shadow-neon-blue/50 p-8">
        <Input
          id="topic"
          label="Topic"
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., JavaScript, History, Science"
          required
        />

        <div className="mb-4">
          <label htmlFor="difficulty" className="block text-gray-300 text-sm font-bold mb-2">Difficulty</label>
          <select
            id="difficulty"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="input-neon bg-dark-card"
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div className="mb-4">
          <label htmlFor="numQuestions" className="block text-gray-300 text-sm font-bold mb-2">Number of Questions</label>
          <input
            id="numQuestions"
            type="number"
            value={numQuestions}
            onChange={(e) => setNumQuestions(Math.max(1, Math.min(e.target.value, 20)))} // Limit 1-20 questions
            min="1"
            max="20"
            className="input-neon"
            required
          />
        </div>

        <div className="mb-6">
          <label htmlFor="quizMode" className="block text-gray-300 text-sm font-bold mb-2">Quiz Mode</label>
          <select
            id="quizMode"
            value={quizMode}
            onChange={(e) => setQuizMode(e.target.value)}
            className="input-neon bg-dark-card"
          >
            <option value="Normal">Normal (No Timer)</option>
            <option value="Timed">Timed (Countdown)</option>
          </select>
        </div>

        {error && <p className="text-neon-pink text-center mb-4">{error}</p>}

        <Button type="submit" disabled={loading || !topic} className="w-full py-3 text-xl">
          {loading ? 'Generating Quiz...' : 'Start Quiz'}
        </Button>
      </form>
    </div>
  );
};

export default QuizCreate;