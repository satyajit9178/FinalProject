const mongoose = require('mongoose');
const ClassSchema = new mongoose.Schema({
  name: { type: String, required: true },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  status: { type: String, enum: ['active', 'scheduled'], default: 'scheduled' },
  classCode: { type: String, required: true, unique: true },
}, { timestamps: true });
module.exports = mongoose.model('Class', ClassSchema);