const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

const SEEKER_FIELDS = ['name', 'headline', 'phone', 'location', 'skills', 'bio', 'resumeUrl', 'resumeFileName', 'experienceYears'];
const EMPLOYER_FIELDS = ['name', 'companyName', 'companyWebsite', 'companyDescription', 'companyLogoUrl', 'industry', 'location', 'phone'];

// @route  PUT /api/profile
router.put('/', protect, async (req, res) => {
  try {
    const allowed = req.user.role === 'seeker' ? SEEKER_FIELDS : EMPLOYER_FIELDS;
    const updates = {};
    allowed.forEach((field) => {
      if (req.body[field] !== undefined) updates[field] = req.body[field];
    });
    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true,
    });
    res.json({ user: user.toSafeObject() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  GET /api/profile/:id  (public view of a profile, e.g. employer viewing an applicant)
router.get('/:id', protect, async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ user: user.toSafeObject() });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
