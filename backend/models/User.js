const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  userType: {
    type: String,
    enum: ['basic', 'professional'],
    default: 'basic'
  },
  age: {
    type: Number,
    required: true
  },
  ageGroup: {
    type: String,
    enum: ['Adolescents', 'Youth', 'Adults'],
    required: true
  },
  subscription: {
    type: String,
    enum: ['free', 'premium'],
    default: 'free'
  },
  thriveScore: {
    physical: { type: Number, default: 50 },
    mental: { type: Number, default: 50 },
    emotional: { type: Number, default: 50 },
    sexual: { type: Number, default: 50 },
    practical: { type: Number, default: 50 },
    overall: { type: Number, default: 50 }
  },
  competenceScore: {
    type: Number,
    default: 0
  },
  streak: {
    type: Number,
    default: 0
  },
  lastActiveDate: {
    type: Date,
    default: Date.now
  },
  onboardingComplete: {
    type: Boolean,
    default: false
  },
  skillTrees: [{
    skillId: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill' },
    progress: { type: Number, default: 0 },
    unlockedAt: { type: Date, default: Date.now }
  }],
  preferences: {
    notifications: { type: Boolean, default: true },
    dataSharing: { type: Boolean, default: false },
    theme: { type: String, enum: ['light', 'dark'], default: 'light' }
  }
}, {
  timestamps: true
});

// Calculate overall thrive score
userSchema.methods.calculateThriveScore = function() {
  const scores = this.thriveScore;
  this.thriveScore.overall = Math.round(
    (scores.physical + scores.mental + scores.emotional + scores.sexual + scores.practical) / 5
  );
};

// Update streak
userSchema.methods.updateStreak = function() {
  const today = new Date();
  const lastActive = new Date(this.lastActiveDate);
  const daysDiff = Math.floor((today - lastActive) / (1000 * 60 * 60 * 24));
  
  if (daysDiff === 1) {
    this.streak += 1;
  } else if (daysDiff > 1) {
    this.streak = 0;
  }
  
  this.lastActiveDate = today;
};

module.exports = mongoose.model('User', userSchema);
