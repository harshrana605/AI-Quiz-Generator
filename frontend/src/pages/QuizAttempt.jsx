// client/src/pages/QuizAttempt.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/Button';
import OptionCard from '../components/OptionCard';
import ResultModal from '../components/ResultModal';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const QuizAttempt = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useAuth();

  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [userAnswers, setUserAnswers] = useState([]);
  const [score, setScore] = useState(0);
  const [showResultModal, setShowResultModal] = useState(false);
  const [quizAttemptData, setQuizAttemptData] = useState(null);
  const [timer, setTimer] = useState(state?.quizMode === 'Timed' ? (state.numQuestions * 60) : null); // e.g., 60 seconds per question
  const timerRef = useRef(null);

  useEffect(() => {
    if (!isAuthenticated || !state?.quizQuestions || !state?.topic || !state?.difficulty) {
      navigate('/quiz/create', { replace: true });
      return;
    }
    setQuizQuestions(state.quizQuestions);

    if (state.quizMode === 'Timed' && timer !== null) {
      timerRef.current = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleNextQuestion(true); // Automatically submit if time runs out
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isAuthenticated, state, navigate, user?.id]);


  if (!quizQuestions.length) {
    return <div className="text-center text-neon-blue mt-20">Preparing your quiz...</div>;
  }

  const currentQuestion = quizQuestions[currentQuestionIndex];

  const handleOptionSelect = (option) => {
    if (currentQuestion.questionType === 'multiple') {
      setSelectedOptions((prev) =>
        prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
      );
    } else {
      setSelectedOptions([option]);
    }
  };

  const processAndStoreAnswer = () => {
    let isCorrect = false;
    if (selectedOptions.length > 0) {
        if (currentQuestion.questionType === 'single') {
            // FIX #1: Compare elements directly, not arrays.
            isCorrect = selectedOptions[0] === currentQuestion.correctAnswers[0];
        } else { // Multiple choice
            const allCorrectSelected = currentQuestion.correctAnswers.every(correctOpt => selectedOptions.includes(correctOpt));
            const noIncorrectSelected = selectedOptions.every(selectedOpt => currentQuestion.correctAnswers.includes(selectedOpt));
            isCorrect = allCorrectSelected && noIncorrectSelected && selectedOptions.length === currentQuestion.correctAnswers.length;
        }
    }

    if (isCorrect) {
        setScore((prevScore) => prevScore + 1);
    }

    setUserAnswers((prevAnswers) => [
        ...prevAnswers,
        {
            questionIndex: currentQuestionIndex,
            selectedOptions: selectedOptions,
            isCorrect: isCorrect,
        },
    ]);

    return isCorrect; // Return correctness for immediate use
  };

  const handleNextQuestion = (isFinalQuestion = false) => {
    const isCorrect = processAndStoreAnswer(); // Process the current answer first

    setSelectedOptions([]); // Clear selected options for next question

    if (currentQuestionIndex < quizQuestions.length - 1) {
        setCurrentQuestionIndex((prevIndex) => prevIndex + 1);
    } else {
        // This is the final question, now submit
        if (timerRef.current) clearInterval(timerRef.current);
        const finalScore = score + (isCorrect ? 1 : 0);
        handleSubmitQuiz(finalScore);
    }
  };


  const handleSubmitQuiz = async (finalScore) => {
    // This function now only handles the API submission
    // The final answer is already processed by handleNextQuestion
    try {
      const token = localStorage.getItem('token');
      const config = {
        headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
      };

      const payload = {
        topic: state.topic,
        difficulty: state.difficulty,
        questions: quizQuestions,
        userAnswers: userAnswers,
        totalQuestions: quizQuestions.length,
        score: finalScore,
        timeTakenSeconds: state.quizMode === 'Timed' ? ((state.numQuestions * 60) - timer) : null,
        quizMode: state.quizMode,
      };

      const res = await axios.post('http://localhost:5000/api/quiz/submit', payload, config);
      setQuizAttemptData(res.data);
      setShowResultModal(true);
    } catch (err) {
      console.error('Error submitting quiz:', err);
      if (err.response && err.response.status === 401) {
        logout();
        navigate('/login');
      }
    }
  };


  const formatTime = (seconds) => {
    if (seconds < 0) seconds = 0;
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleRetakeQuiz = () => {
    setShowResultModal(false);
    navigate('/quiz/create', { state: { topic: state.topic, difficulty: state.difficulty } });
  };

  const handleCloseResults = () => {
    setShowResultModal(false);
    navigate('/dashboard');
  };

  return (
    <div className="py-8">
      <h1 className="text-4xl font-extrabold text-center text-neon-blue mb-8 drop-shadow-neon-sm shadow-neon-blue">
        {state.topic} Quiz - Question {currentQuestionIndex + 1} / {quizQuestions.length}
      </h1>

      {state.quizMode === 'Timed' && timer !== null && (
        <div className="text-center text-3xl font-bold mb-6 text-neon-pink drop-shadow-md shadow-neon-pink">
          Time Left: {formatTime(timer)}
        </div>
      )}

      <div className="card-neon max-w-3xl mx-auto bg-dark-card border-neon-purple shadow-neon-lg shadow-neon-purple/50 p-8">
        <p className="text-2xl font-semibold mb-6 text-gray-100">
          {currentQuestion.questionText}
        </p>

        {currentQuestion.questionType === 'multiple' && (
          <p className="text-sm text-gray-400 mb-4">
            (Select all correct options)
          </p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, index) => (
            <OptionCard
              key={index}
              option={option}
              isSelected={selectedOptions.includes(option)}
              onSelect={handleOptionSelect}
              questionType={currentQuestion.questionType}
            />
          ))}
        </div>

        <div className="mt-8 flex justify-end">
          <Button onClick={handleNextQuestion} disabled={selectedOptions.length === 0} className="px-8 py-3">
            {currentQuestionIndex === quizQuestions.length - 1 ? 'Submit Quiz' : 'Next Question'}
          </Button>
        </div>
      </div>

      {showResultModal && (
        <ResultModal
          quizAttempt={quizAttemptData}
          onClose={handleCloseResults}
          onRetake={handleRetakeQuiz}
        />
      )}
    </div>
  );
};

export default QuizAttempt;