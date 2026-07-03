const express = require('express');
const Application = require('../models/Application');
const Job = require('../models/Job');
const { protect, requireRole } = require('../middleware/auth');

const router = express.Router();

// @route  POST /api/applications  (seeker applies to a job)
router.post('/', protect, requireRole('seeker'), async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;
    if (!jobId) return res.status(400).json({ message: 'jobId is required' });

    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.status !== 'open') return res.status(400).json({ message: 'This job is no longer accepting applications' });

    const existing = await Application.findOne({ job: jobId, applicant: req.user._id });
    if (existing) return res.status(400).json({ message: 'You have already applied to this job' });

    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      employer: job.employer,
      coverLetter,
      resumeUrl: req.user.resumeUrl,
    });

    job.applicantCount += 1;
    await job.save();

    res.status(201).json({ application });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ message: 'You have already applied to this job' });
    res.status(500).json({ message: err.message });
  }
});

// @route  GET /api/applications/mine  (seeker: applications they submitted)
router.get('/mine', protect, requireRole('seeker'), async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate('job', 'title companyName location jobType status')
      .sort({ createdAt: -1 });
    res.json({ applications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  GET /api/applications/job/:jobId  (employer: applicants for a job they posted)
router.get('/job/:jobId', protect, requireRole('employer'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only view applicants for your own job listings' });
    }
    const applications = await Application.find({ job: req.params.jobId })
      .populate('applicant', 'name email phone location skills bio resumeUrl experienceYears headline')
      .sort({ createdAt: -1 });
    res.json({ applications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  GET /api/applications/employer  (employer: all applications across all their jobs)
router.get('/employer', protect, requireRole('employer'), async (req, res) => {
  try {
    const applications = await Application.find({ employer: req.user._id })
      .populate('applicant', 'name email skills location')
      .populate('job', 'title')
      .sort({ createdAt: -1 });
    res.json({ applications });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  PUT /api/applications/:id/status  (employer updates applicant status)
router.put('/:id/status', protect, requireRole('employer'), async (req, res) => {
  try {
    const { status } = req.body;
    const valid = ['applied', 'reviewed', 'shortlisted', 'rejected', 'hired'];
    if (!valid.includes(status)) return res.status(400).json({ message: 'Invalid status' });

    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ message: 'Application not found' });
    if (application.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this application' });
    }
    application.status = status;
    await application.save();
    res.json({ application });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
