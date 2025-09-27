const express = require('express');
const Mood = require('../models/Mood');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Log mood
router.post('/', auth, async (req, res) => {
  try {
    const { mood, intensity, entry, triggers, activities } = req.body;
    
    const moodEntry = new Mood({
      userId: req.user.id,
      mood,
      intensity,
      entry,
      triggers,
      activities
    });
    
    // Generate AI suggestions
    moodEntry.generateSuggestions();
    
    await moodEntry.save();
    
    // Update user's emotional thrive score based on mood patterns
    const recentMoods = await Mood.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(7);
    
    const positiveModds = ['happy', 'excited'];
    const positiveCount = recentMoods.filter(m => positiveModds.includes(m.mood)).length;
    const emotionalScore = Math.min(100, Math.max(20, (positiveCount / recentMoods.length) * 100));
    
    await User.findByIdAndUpdate(req.user.id, {
      'thriveScore.emotional': Math.round(emotionalScore)
    });
    
    res.status(201).json(moodEntry);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get mood history
router.get('/', auth, async (req, res) => {
  try {
    const { page = 1, limit = 20, days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    const moods = await Mood.find({
      userId: req.user.id,
      createdAt: { $gte: startDate }
    })
    .sort({ createdAt: -1 })
    .limit(parseInt(limit))
    .skip((parseInt(page) - 1) * parseInt(limit));
    
    res.json(moods);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get mood analytics
router.get('/analytics', auth, async (req, res) => {
  try {
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    const moodAnalytics = await Mood.aggregate([
      {
        $match: {
          userId: req.user._id,
          createdAt: { $gte: startDate }
        }
      },
      {
        $group: {
          _id: '$mood',
          count: { $sum: 1 },
          averageIntensity: { $avg: '$intensity' }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);
    
    res.json(moodAnalytics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
