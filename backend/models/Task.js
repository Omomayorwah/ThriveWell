const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  category: {
    type: String,
    enum: ['physical', 'mental', 'emotional', 'sexual', 'practical'],
    required: true
  },
  type: {
    type: String,
    enum: ['daily', 'weekly', 'custom'],
    default: 'daily'
  },
  completed: {
    type: Boolean,
    default: false
  },
  completedAt: Date,
  dueDate: Date,
  priority: {
    type: Number,
    min: 1,
    max: 5,
    default: 1
  },
  points: {
    type: Number,
    default: 10
  },
  recurring: {
    enabled: { type: Boolean, default: false },
    frequency: { type: String, enum: ['daily', 'weekly', 'monthly'] }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Task', taskSchema);
