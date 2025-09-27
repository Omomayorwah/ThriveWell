const mongoose = require('mongoose');

const professionalSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  license: {
    type: String,
    required: true
  },
  specialty: [{
    type: String,
    enum: ['therapy', 'counseling', 'nutrition', 'fitness', 'life-coaching', 'financial-planning']
  }],
  education: [{
    degree: String,
    institution: String,
    year: Number
  }],
  experience: {
    type: Number, // years of experience
    required: true
  },
  verification: {
    status: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending'
    },
    documents: [String], // file paths
    verifiedAt: Date
  },
  competenceScore: {
    clientSatisfaction: { type: Number, default: 0 },
    contentQuality: { type: Number, default: 0 },
    engagementRate: { type: Number, default: 0 },
    overall: { type: Number, default: 0 }
  },
  statistics: {
    activeClients: { type: Number, default: 0 },
    contentCreated: { type: Number, default: 0 },
    sessionsCompleted: { type: Number, default: 0 },
    communitiesModerated: { type: Number, default: 0 }
  },
  availability: {
    timezone: String,
    schedule: [{
      day: { type: String, enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] },
      startTime: String,
      endTime: String
    }]
  },
  pricing: {
    hourlyRate: Number,
    currency: { type: String, default: 'NGN' }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Professional', professionalSchema);
