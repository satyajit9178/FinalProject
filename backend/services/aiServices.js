const { GoogleGenerativeAI } = require('@google/generative-ai');
const pdf = require('pdf-parse');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function extractTextFromPDF(buffer) {
  const data = await pdf(buffer);
  return data.text;
}

async function generateQuizFromText(textContent) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
    Based on the following text content from a classroom lecture, generate 5 multiple-choice quiz questions.
    Each question should have 4 options and a single correct answer.
    Your response MUST be a valid JSON array of objects. Do not include any text before or after the JSON.
    The format for each object in the array should be:
    {
      "question": "Your question here?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0
    }
    Where 'correctAnswer' is the zero-based index of the correct option in the 'options' array.

    Here is the text content:
    ---
    ${textContent.substring(0, 4000)} 
    ---
  `;

  const result = await model.generateContent(prompt);
  const response = await result.response;
  const jsonResponse = response.text().replace(/```json/g, '').replace(/```/g, '').trim();

  try {
    return JSON.parse(jsonResponse);
  } catch (error) {
    console.error("Failed to parse AI JSON response:", error);
    throw new Error("AI failed to generate a valid quiz format.");
  }
}

module.exports = { extractTextFromPDF, generateQuizFromText };