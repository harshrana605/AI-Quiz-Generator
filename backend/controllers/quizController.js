// server/controllers/quizController.js
const { GoogleGenerativeAI } = require('@google/generative-ai');
const QuizAttempt = require('../models/QuizAttempt');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Helper function to parse Gemini API response
const parseGeminiQuizResponse = (text) => {
    try {
        if (text.startsWith('```json')) {
            text = text.replace(/^```json\n/, '').replace(/\n```$/, '');
        }
        return JSON.parse(text);
    } catch (error) {
        console.error("Failed to parse Gemini API response:", error);
        return []; // Return empty array on failure
    }
};

// @desc    Generate quiz questions using Gemini API
// @route   POST /api/quiz/generate
// @access  Private
exports.generateQuiz = async (req, res) => {
    const { topic, difficulty, numQuestions } = req.body;
    try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const prompt = `Generate ${numQuestions} quiz questions about ${topic} with '${difficulty}' difficulty.
      Each question should be either 'single' choice or 'multiple' choice.
      For each question:
      - Provide a 'questionText' (the question itself).
      - Provide an array of 'options' (at least 4 strings).
      - Specify 'questionType' as either 'single' or 'multiple'.
      - Provide an array of 'correctAnswers' (strings matching exactly one or more options).
      - Provide a concise 'explanation' for the correct answer(s).
      
      Format the output strictly as a JSON array of objects, without markdown wrappers.`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = await response.text();
        const quizQuestions = parseGeminiQuizResponse(text);

        if (!quizQuestions || quizQuestions.length === 0) {
            return res.status(500).json({ msg: 'Failed to generate valid quiz questions from AI.' });
        }
        
        res.json({
            quizQuestions,
            topic,
            difficulty,
            numQuestions: quizQuestions.length
        });
    } catch (error) {
        console.error('Error generating quiz:', error);
        res.status(500).json({ msg: 'Failed to generate quiz. Please try again later.' });
    }
};

// @desc    Submit quiz attempt and save results
// @route   POST /api/quiz/submit
// @access  Private
exports.submitQuiz = async (req, res) => {
  const { topic, difficulty, questions, userAnswers, totalQuestions, score, timeTakenSeconds, quizMode } = req.body;
  const userId = req.user.id;
  const username = req.user.username;

  try {
    const newQuizAttempt = new QuizAttempt({
      userId,
      username,
      topic,
      difficulty,
      questions,
      userAnswers,
      totalQuestions,
      score,
      timeTakenSeconds,
      quizMode,
    });
    await newQuizAttempt.save();
    res.status(201).json(newQuizAttempt);
  } catch (err) {
    console.error('Error submitting quiz:', err.message);
    res.status(500).send('Server error during quiz submission');
  }
};

// @desc    Get user's quiz history
// @route   GET /api/quiz/history
// @access  Private
exports.getQuizHistory = async (req, res) => {
  try {
    const quizzes = await QuizAttempt.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      // FIX: Added '_id' to the select statement. This is the crucial change.
      .select('_id topic difficulty score totalQuestions percentageScore createdAt')
      .lean(); // Using .lean() for faster read-only operations

    res.json(quizzes);
  } catch (err) {
    console.error('Error fetching quiz history:', err.message);
    res.status(500).send('Server error while fetching history');
  }
};

// @desc    Get leaderboard (top scores across all users)
// @route   GET /api/quiz/leaderboard
// @access  Public
exports.getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await QuizAttempt.aggregate([
      {
        $group: {
          _id: "$userId",
          username: { $first: "$username" },
          highestScore: { $max: "$score" },
          totalQuizzes: { $sum: 1 },
          lastAttemptDate: { $max: "$createdAt" }
        }
      },
      { $sort: { highestScore: -1, lastAttemptDate: -1 } },
      { $limit: 20 },
      {
        $project: {
          _id: 0,
          userId: "$_id",
          username: 1,
          highestScore: 1,
          totalQuizzes: 1
        }
      }
    ]);
    res.json(leaderboard);
  } catch (err) {
    console.error('Error fetching leaderboard:', err.message);
    res.status(500).send('Server error while fetching leaderboard');
  }
};