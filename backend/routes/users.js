const express = require('express');
const User = require('../models/User');
const { protect, requireRole } = require('../middleware/auth');

const router = express.Router();

// @route  GET /api/users/saved-jobs
router.get('/saved-jobs', protect, requireRole('seeker'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('savedJobs');
    res.json({ savedJobs: user.savedJobs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  POST /api/users/saved-jobs/:jobId  (toggle save/unsave)
router.post('/saved-jobs/:jobId', protect, requireRole('seeker'), async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const idx = user.savedJobs.findIndex((id) => id.toString() === req.params.jobId);
    let saved;
    if (idx > -1) {
      user.savedJobs.splice(idx, 1);
      saved = false;
    } else {
      user.savedJobs.push(req.params.jobId);
      saved = true;
    }
    await user.save();
    res.json({ saved, savedJobs: user.savedJobs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
