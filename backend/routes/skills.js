const express = require('express');
const Skill = require('../models/Skill');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all skills
router.get('/', async (req, res) => {
  try {
    const { category, difficulty, isPremium } = req.query;
    const filter = {};
    
    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;
    if (isPremium !== undefined) filter.isPremium = isPremium === 'true';
    
    const skills = await Skill.find(filter).populate('createdBy', 'userId specialty');
    res.json(skills);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get skill by ID
router.get('/:id', async (req, res) => {
  try {
    const skill = await Skill.findById(req.params.id).populate('createdBy', 'userId specialty');
    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }
    res.json(skill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create skill (Professional only)
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.userType !== 'professional') {
      return res.status(403).json({ error: 'Only professionals can create skills' });
    }
    
    const skill = new Skill({
      ...req.body,
      createdBy: req.user.id
    });
    
    await skill.save();
    res.status(201).json(skill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update skill (Professional only)
router.put('/:id', auth, async (req, res) => {
  try {
    if (req.user.userType !== 'professional') {
      return res.status(403).json({ error: 'Only professionals can update skills' });
    }
    
    const skill = await Skill.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user.id },
      req.body,
      { new: true }
    );
    
    if (!skill) {
      return res.status(404).json({ error: 'Skill not found or unauthorized' });
    }
    
    res.json(skill);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
