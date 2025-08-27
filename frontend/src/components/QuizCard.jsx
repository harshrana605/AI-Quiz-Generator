// client/src/components/QuizCard.jsx
import React from 'react';
import Button from './Button';

/**
 * Renders a card displaying information about a past quiz attempt.
 * Used in the Dashboard.
 *
 * @param {object} props - The component props.
 * @param {string} props.topic - The topic of the quiz.
 * @param {string} props.difficulty - The difficulty of the quiz.
 * @param {number} props.score - The score achieved in the quiz.
 * @param {number} props.totalQuestions - Total questions in the quiz.
 * @param {number} props.percentageScore - Score as a percentage.
 * @param {string} props.createdAt - The date the quiz was taken (ISO string).
 * @param {function} [props.onRetake] - Optional function to call when retake button is clicked.
 */
const QuizCard = ({ topic, difficulty, score, totalQuestions, percentageScore, createdAt, onRetake }) => {
  const date = new Date(createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const time = new Date(createdAt).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const getDifficultyColor = (diff) => {
    switch (diff) {
      case 'Easy': return 'text-neon-green';
      case 'Medium': return 'text-yellow-400';
      case 'Hard': return 'text-neon-pink';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="card-neon flex flex-col justify-between h-full bg-dark-card border-gray-700 hover:border-neon-blue shadow-neon-blue/20 hover:shadow-neon-md hover:shadow-neon-blue/40">
      <div>
        <h3 className="text-2xl font-bold text-neon-blue mb-2 capitalize">{topic}</h3>
        <p className="text-gray-400 text-sm mb-1">Difficulty: <span className={`${getDifficultyColor(difficulty)} font-semibold`}>{difficulty}</span></p>
        <p className="text-gray-300 mb-1">Score: <span className="font-bold text-white">{score} / {totalQuestions}</span></p>
        <p className="text-gray-300 mb-4">Percentage: <span className="font-bold text-neon-green">{percentageScore.toFixed(0)}%</span></p>
        <p className="text-gray-500 text-xs">Taken on: {date} at {time}</p>
      </div>
      {onRetake && (
        <Button
          onClick={onRetake}
          className="mt-4 text-sm"
        >
          Retake Quiz
        </Button>
      )}
    </div>
  );
};

export default QuizCard;