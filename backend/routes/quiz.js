// routes/quiz.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // Import authentication middleware
const {
  generateQuiz,
  submitQuiz,
  getQuizHistory,
  getLeaderboard,
} = require('../controllers/quizController');

// @route   POST /api/quiz/generate
// @desc    Generate a new quiz based on user's topic, difficulty, and number of questions
// @access  Private (requires authentication)
router.post('/generate', auth, generateQuiz);

// @route   POST /api/quiz/submit
// @desc    Submit quiz results (user ID, topic, and score) to be saved in the database
// @access  Private (requires authentication)
router.post('/submit', auth, submitQuiz);

// @route   GET /api/quiz/history
// @desc    Fetch the quiz history for the authenticated user
// @access  Private (requires authentication)
router.get('/history', auth, getQuizHistory);

// @route   GET /api/quiz/leaderboard
// @desc    Fetch the global leaderboard
// @access  Public (no authentication needed for viewing leaderboard)
router.get('/leaderboard', getLeaderboard);

module.exports = router;