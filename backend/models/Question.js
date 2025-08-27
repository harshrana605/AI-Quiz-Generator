// server/models/Question.js
const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  questionText: {
    type: String,
    required: true,
    trim: true,
  },
  options: [{ // Array of strings for multiple-choice options
    type: String,
    required: true,
  }],
  questionType: { // 'single' for single-choice, 'multiple' for multiple-choice
    type: String,
    enum: ['single', 'multiple'],
    default: 'single',
    required: true,
  },
  correctAnswers: [{ // Array of strings matching the correct options
    type: String,
    required: true,
  }],
  explanation: { // Explanation for the correct answer(s)
    type: String,
    required: false, // Optional explanation
  },
  topic: { // To categorize questions
    type: String,
    required: true,
    trim: true,
  },
  difficulty: { // Difficulty level
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    required: true,
  },
  // You could add fields like 'createdBy' if users can contribute questions
  // createdBy: {
  //   type: mongoose.Schema.Types.ObjectId,
  //   ref: 'User',
  // },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Question', QuestionSchema);