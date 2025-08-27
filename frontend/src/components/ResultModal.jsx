// client/src/components/ResultModal.jsx
import React from 'react';
import Button from './Button';

const ResultModal = ({ quizAttempt, onClose, onRetake }) => {
  if (!quizAttempt) return null;

  const { score, totalQuestions, percentageScore, questions, userAnswers, topic, difficulty } = quizAttempt;

  const getDifficultyColor = (diff) => {
    switch (diff) {
      case 'Easy': return 'text-neon-green';
      case 'Medium': return 'text-yellow-400';
      case 'Hard': return 'text-neon-pink';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="fixed inset-0 bg-dark-bg bg-opacity-95 z-50 flex justify-center items-center p-4 overflow-y-auto">
      <div className="card-neon w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-dark-card border-neon-blue shadow-neon-xl shadow-neon-blue/60 p-8">
        <h2 className="text-4xl font-extrabold text-center text-neon-blue mb-6 drop-shadow-neon-md shadow-neon-blue">Quiz Results</h2>

        <div className="text-center mb-8">
          <p className="text-2xl font-semibold text-gray-200">Topic: <span className="capitalize">{topic}</span></p>
          <p className="text-xl text-gray-300">Difficulty: <span className={`${getDifficultyColor(difficulty)} font-semibold`}>{difficulty}</span></p>
          <p className="text-3xl font-bold text-neon-green mt-4">Your Score: {score} / {totalQuestions}</p>
          <p className="text-4xl font-extrabold text-neon-purple mt-2">{percentageScore.toFixed(0)}%</p>
        </div>

        <div className="space-y-8 mt-8">
          {questions.map((q, qIndex) => {
            const userAnswer = userAnswers.find(ua => ua.questionIndex === qIndex);
            const isQuestionCorrect = userAnswer ? userAnswer.isCorrect : false;

            return (
              <div key={qIndex} className="card-neon p-6 bg-gray-800 border-gray-700 shadow-lg shadow-gray-900">
                <p className="text-xl font-semibold mb-3 text-white">
                  {qIndex + 1}. {q.questionText}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                  {q.options.map((option, optIndex) => {
                    const isOptionSelected = userAnswer?.selectedOptions.includes(option);
                    const isOptionCorrect = q.correctAnswers.includes(option);

                    let optionClasses = "p-3 rounded-md border text-lg transition-all duration-200 ";

                    if (isOptionCorrect && isOptionSelected) {
                      optionClasses += "bg-neon-green/20 border-neon-green text-neon-green shadow-inner-neon shadow-neon-green/50";
                    } else if (isOptionCorrect && !isOptionSelected) {
                      optionClasses += "bg-green-700/20 border-green-500 text-green-300"; // Correct but not selected
                    } else if (!isOptionCorrect && isOptionSelected) {
                      optionClasses += "bg-neon-pink/20 border-neon-pink text-neon-pink line-through shadow-inner-neon shadow-neon-pink/50";
                    } else {
                      optionClasses += "bg-gray-700 border-gray-600 text-gray-300 opacity-70";
                    }

                    return (
                      <div key={optIndex} className={optionClasses}>
                        {option}
                      </div>
                    );
                  })}
                </div>
                <p className="text-sm font-medium text-gray-300 mt-4">
                  <span className={`${isQuestionCorrect ? 'text-neon-green' : 'text-neon-pink'} font-bold`}>
                    {isQuestionCorrect ? 'Correct!' : 'Incorrect.'}
                  </span>
                </p>
                <p className="text-md text-gray-400 mt-2">
                  <span className="font-semibold text-white">Explanation:</span> {q.explanation}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex justify-center space-x-4">
          <Button onClick={onRetake} className="px-8 py-3">Retake Quiz</Button>
          <Button onClick={onClose} className="px-8 py-3 bg-gray-600 hover:bg-gray-700">Close Results</Button>
        </div>
      </div>
    </div>
  );
};

export default ResultModal;