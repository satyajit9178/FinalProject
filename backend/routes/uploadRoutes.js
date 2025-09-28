const multer = require('multer');

// Use memoryStorage when processing files with AI so you don't have to save them to disk first
const storage = multer.memoryStorage();

const upload = multer({ storage: storage });

// ✅ CORRECT: Export the configured multer instance directly.
module.exports = upload;

// ❌ INCORRECT: Do NOT export it as an object like this:
// module.exports = { upload };