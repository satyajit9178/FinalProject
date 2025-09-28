const express = require('express');
const { uploadSlide } = require('../middleware/upload');
const { 
  uploadClassSlide, 
  getClasses, 
  createClass, 
  startClass 
} = require('../controllers/classController');
const { 
  getQuizzes, 
  saveQuiz, 
  publishQuiz 
} = require('../controllers/quizController');

const router = express.Router();

// --- Class & Upload Routes ---
router.post('/upload', uploadSlide.single('slide'), uploadClassSlide);
router.get('/classes', getClasses);
router.post('/classes', createClass);
router.post('/classes/:id/start', startClass);

// --- Quiz Routes ---
router.get('/quizzes', getQuizzes);
router.post('/quizzes', saveQuiz);
router.put('/quizzes/:id/publish', publishQuiz); // Use PUT for updating status

module.exports = router;