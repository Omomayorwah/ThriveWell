const express = require('express');
const Task = require('../models/Task');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Get daily tasks
router.get('/daily', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const tasks = await Task.find({
      userId: req.user.id,
      $or: [
        { type: 'daily' },
        { dueDate: { $gte: today, $lt: tomorrow } }
      ]
    }).sort({ priority: -1, createdAt: 1 });
    
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create task
router.post('/', auth, async (req, res) => {
  try {
    const task = new Task({
      ...req.body,
      userId: req.user.id
    });
    
    await task.save();
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Complete task
router.put('/:id/complete', auth, async (req, res) => {
  try {
    const task = await Task.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { 
        completed: true,
        completedAt: new Date()
      },
      { new: true }
    );
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    // Update relevant thrive score
    const user = await User.findById(req.user.id);
    const currentScore = user.thriveScore[task.category];
    const newScore = Math.min(100, currentScore + Math.floor(task.points / 10));
    
    await User.findByIdAndUpdate(req.user.id, {
      [`thriveScore.${task.category}`]: newScore
    });
    
    res.json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
