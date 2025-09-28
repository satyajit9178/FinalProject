const Quiz = require('../models/Quiz');

// @desc    Create a new quiz
// @route   POST /api/quizzes
exports.createQuiz = async (req, res) => {
  try {
    const { title, description, questions } = req.body;
    const newQuiz = new Quiz({
      title,
      description,
      questions,
      createdBy: req.user.id,
    });
    const savedQuiz = await newQuiz.save();
    res.status(201).json(savedQuiz);
  } catch (error) {
    res.status(500).json({ message: 'Server error creating quiz' });
  }
};

// @desc    Get all quizzes created by a teacher
// @route   GET /api/quizzes
exports.getQuizzesForTeacher = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ createdBy: req.user.id });
    res.json(quizzes);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching quizzes' });
  }
};

// @desc    Get a single quiz by ID
// @route   GET /api/quizzes/:id
exports.getQuizById = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }
    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching quiz' });
  }
};