// src/pages/Quiz.jsx
import React, { useState } from 'react';

const Quiz = () => {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Easy');
  const [numQuestions, setNumQuestions] = useState(5);
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const generateQuiz = async () => {
    // API call to backend to generate quiz
    // This is mock data
    const mockQuiz = [
      {
        question: 'What is 2 + 2?',
        options: ['3', '4', '5', '6'],
        correctAnswer: '4',
      },
      // Add more questions
    ];
    setQuiz(mockQuiz);
  };

  const handleAnswer = (option) => {
    if (option === quiz[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
    // Move to the next question
    if (currentQuestion < quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // End of quiz
      alert(`Quiz finished! Your score: ${score}`);
    }
  };

  if (quiz) {
    return (
      <div>
        <h2 className="text-2xl mb-4">{quiz[currentQuestion].question}</h2>
        <div>
          {quiz[currentQuestion].options.map((option, index) => (
            <button key={index} onClick={() => handleAnswer(option)} className="block w-full text-left p-2 my-2 bg-gray-700 hover:bg-cyan-500 rounded">
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">Create a Quiz</h1>
      <div className="mb-4">
        <label className="block mb-2">Topic</label>
        <input type="text" value={topic} onChange={(e) => setTopic(e.target.value)} className="w-full p-2 rounded bg-gray-700 border border-gray-600" />
      </div>
      <div className="mb-4">
        <label className="block mb-2">Difficulty</label>
        <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-full p-2 rounded bg-gray-700 border border-gray-600">
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="block mb-2">Number of Questions</label>
        <input type="number" value={numQuestions} onChange={(e) => setNumQuestions(e.target.value)} className="w-full p-2 rounded bg-gray-700 border border-gray-600" />
      </div>
      <button onClick={generateQuiz} className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded">
        Start Quiz
      </button>
    </div>
  );
};

export default Quiz;