// backend/controllers/uploadController.js
const { extractTextFromPDF, generateQuizFromText } = require('../services/aiService');

exports.generateQuizFromUpload = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }

  try {
    const textContent = await extractTextFromPDF(req.file.buffer);
    const questions = await generateQuizFromText(textContent);
    res.json(questions);
  } catch (error) {
    console.error("AI Generation Error:", error);
    res.status(500).json({ message: error.message || 'Failed to generate quiz from file.' });
  }
};