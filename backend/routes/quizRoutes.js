const express = require('express');
const { protect, isTeacher } = require('../middleware/authMiddleware');
const {
  createQuiz,
  getQuizzesForTeacher,
  getQuizById,
} = require('../controllers/quizController');

const router = express.Router();

router.route('/')
  .post(protect, isTeacher, createQuiz)
  .get(protect, isTeacher, getQuizzesForTeacher);

router.get('/:id', protect, getQuizById);

module.exports = router;