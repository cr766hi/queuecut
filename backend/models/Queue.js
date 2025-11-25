const mongoose = require('mongoose');

const queueSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  number: { type: Number, required: true },
  status: { type: String, enum: ['waiting', 'in-progress', 'done'], default: 'waiting' },
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Queue', queueSchema);
