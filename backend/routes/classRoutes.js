const express = require('express');
const { protect, isTeacher } = require('../middleware/authMiddleware');
const { createClass, getClasses, joinClass, startClass } = require('../controllers/classController');
const router = express.Router();

router.route('/')
  .get(protect, getClasses)
  .post(protect, isTeacher, createClass);

router.post('/join', protect, joinClass);
router.post('/:id/start', protect, isTeacher, startClass);

module.exports = router;
