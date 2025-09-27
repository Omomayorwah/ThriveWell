const mongoose = require('mongoose');

const moodSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  mood: {
    type: String,
    enum: ['happy', 'sad', 'stressed', 'tired', 'angry', 'confused', 'excited', 'anxious'],
    required: true
  },
  intensity: {
    type: Number,
    min: 1,
    max: 10,
    default: 5
  },
  entry: {
    type: String,
    maxlength: 2000
  },
  triggers: [String],
  activities: [String],
  aiSuggestions: [{
    category: String,
    suggestion: String,
    priority: { type: Number, default: 1 }
  }],
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Generate AI suggestions based on mood
moodSchema.methods.generateSuggestions = function() {
  const suggestions = {
    stressed: [
      { category: 'mental', suggestion: 'Try a 5-minute breathing exercise', priority: 1 },
      { category: 'practical', suggestion: 'Review if financial concerns are contributing', priority: 2 },
      { category: 'physical', suggestion: 'Take a 10-minute walk outside', priority: 3 }
    ],
    sad: [
      { category: 'emotional', suggestion: 'Reach out to a trusted friend or family member', priority: 1 },
      { category: 'physical', suggestion: 'Engage in light physical activity', priority: 2 },
      { category: 'mental', suggestion: 'Practice gratitude journaling', priority: 3 }
    ],
    anxious: [
      { category: 'mental', suggestion: 'Practice grounding techniques (5-4-3-2-1)', priority: 1 },
      { category: 'physical', suggestion: 'Do progressive muscle relaxation', priority: 2 },
      { category: 'practical', suggestion: 'Break down overwhelming tasks into smaller steps', priority: 3 }
    ]
  };
  
  this.aiSuggestions = suggestions[this.mood] || [];
};

module.exports = mongoose.model('Mood', moodSchema);
