const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['physical', 'mental', 'emotional', 'sexual', 'practical'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'beginner'
  },
  isPremium: {
    type: Boolean,
    default: false
  },
  lessons: [{
    title: String,
    content: String,
    type: { type: String, enum: ['text', 'video', 'interactive', 'quiz'] },
    duration: Number, // in minutes
    order: Number,
    resources: [String]
  }],
  prerequisites: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Skill'
  }],
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Professional'
  },
  statistics: {
    enrolledUsers: { type: Number, default: 0 },
    completionRate: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 },
    totalRatings: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Skill', skillSchema);
