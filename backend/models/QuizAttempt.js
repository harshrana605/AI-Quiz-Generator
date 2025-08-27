// server/models/QuizAttempt.js
const mongoose = require('mongoose');

/**
 * Defines the schema for a single question within a quiz attempt.
 * This schema is embedded directly into the QuizAttemptSchema.
 */
const embeddedQuestionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: true,
    trim: true,
  },
  options: [{
    type: String,
    required: true,
  }],
  questionType: {
    type: String,
    enum: ['single', 'multiple'],
    default: 'single',
    required: true,
  },
  correctAnswers: [{ // Array to support multiple correct answers
    type: String,
    required: true,
  }],
  explanation: { // Explanation for the correct answer(s)
    type: String,
    default: 'No explanation provided.',
  },
}, { _id: false }); // _id is not needed for subdocuments in this case

/**
 * Defines the schema for the user's answer to a specific question.
 */
const userAnswerSchema = new mongoose.Schema({
    questionIndex: {
        type: Number,
        required: true,
    },
    selectedOptions: [{ // Array to store potentially multiple selected options
        type: String,
    }],
    isCorrect: {
        type: Boolean,
        required: true,
    },
}, { _id: false });


/**
 * Main schema for a quiz attempt. Each document represents one completed quiz session.
 */
const QuizAttemptSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Establishes a reference to the User model
    required: true,
    index: true, // Index for faster querying of a user's history
  },
  username: { // Denormalized for easier display on leaderboards and history without extra lookups
    type: String,
    required: true,
  },
  topic: {
    type: String,
    required: true,
    trim: true,
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true,
  },
  questions: [embeddedQuestionSchema], // The actual questions presented in this quiz
  userAnswers: [userAnswerSchema], // The user's submitted answers for this quiz
  score: {
    type: Number,
    required: true,
    default: 0,
    min: 0,
  },
  totalQuestions: {
    type: Number,
    required: true,
    min: 1,
  },
  percentageScore: { // Calculated automatically before saving
    type: Number,
    default: 0,
  },
  timeTakenSeconds: { // Only relevant for 'Timed' mode
    type: Number,
  },
  quizMode: {
    type: String,
    enum: ['Normal', 'Timed'],
    default: 'Normal',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

/**
 * Mongoose middleware that runs before a 'QuizAttempt' document is saved.
 * It automatically calculates the 'percentageScore' based on the score and total questions.
 */
QuizAttemptSchema.pre('save', function (next) {
  if (this.totalQuestions > 0) {
    this.percentageScore = (this.score / this.totalQuestions) * 100;
  } else {
    this.percentageScore = 0;
  }
  next(); // Continue with the save operation
});

// Compile the schema into a model and export it
module.exports = mongoose.model('QuizAttempt', QuizAttemptSchema);