const express = require('express');
const Professional = require('../models/Professional');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all professionals
router.get('/', async (req, res) => {
  try {
    const { specialty, verified } = req.query;
    const filter = {};
    
    if (specialty) filter.specialty = specialty;
    if (verified !== undefined) {
      filter['verification.status'] = verified === 'true' ? 'verified' : 'pending';
    }
    
    const professionals = await Professional.find(filter)
      .populate('userId', 'name email ageGroup')
      .sort({ 'competenceScore.overall': -1 });
    
    res.json(professionals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get professional by ID
router.get('/:id', async (req, res) => {
  try {
    const professional = await Professional.findById(req.params.id)
      .populate('userId', 'name email ageGroup');
    
    if (!professional) {
      return res.status(404).json({ error: 'Professional not found' });
    }
    
    res.json(professional);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create professional profile
router.post('/', auth, async (req, res) => {
  try {
    if (req.user.userType !== 'professional') {
      return res.status(403).json({ error: 'Only professional users can create professional profiles' });
    }
    
    // Check if professional profile already exists
    const existingProfessional = await Professional.findOne({ userId: req.user.id });
    if (existingProfessional) {
      return res.status(400).json({ error: 'Professional profile already exists' });
    }
    
    const professional = new Professional({
      ...req.body,
      userId: req.user.id
    });
    
    await professional.save();
    res.status(201).json(professional);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update professional profile
router.put('/:id', auth, async (req, res) => {
  try {
    const professional = await Professional.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      req.body,
      { new: true }
    ).populate('userId', 'name email ageGroup');
    
    if (!professional) {
      return res.status(404).json({ error: 'Professional profile not found or unauthorized' });
    }
    
    res.json(professional);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify professional (Admin only - placeholder)
router.put('/:id/verify', auth, async (req, res) => {
  try {
    // In a real application, you'd check if the user is an admin
    const { status } = req.body;
    
    const professional = await Professional.findByIdAndUpdate(
      req.params.id,
      { 
        'verification.status': status,
        'verification.verifiedAt': status === 'verified' ? new Date() : null
      },
      { new: true }
    ).populate('userId', 'name email ageGroup');
    
    if (!professional) {
      return res.status(404).json({ error: 'Professional not found' });
    }
    
    res.json(professional);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
