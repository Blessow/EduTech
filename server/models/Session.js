const mongoose = require('mongoose');

const StepSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  reasoning: String,
  code: String,
  feedback: Object // Stores the AI response
});

const SessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  problemTitle: String,
  domain: String,
  steps: [StepSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Session', SessionSchema);