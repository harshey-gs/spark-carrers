const express = require('express');
const Job = require('../models/Job');
const Application = require('../models/Application');
const { protect, requireRole } = require('../middleware/auth');

const router = express.Router();

// @route  GET /api/jobs   (search + filter, public)
// query params: keyword, location, jobType, minSalary, page, limit
router.get('/', async (req, res) => {
  try {
    const { keyword, location, jobType, minSalary, page = 1, limit = 9 } = req.query;
    const filter = { status: 'open' };

    if (keyword) {
      filter.$or = [
        { title: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { keywords: { $regex: keyword, $options: 'i' } },
        { companyName: { $regex: keyword, $options: 'i' } },
      ];
    }
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (jobType) filter.jobType = jobType;
    if (minSalary) filter.salaryMax = { $gte: Number(minSalary) };

    const skip = (Number(page) - 1) * Number(limit);
    const [jobs, total] = await Promise.all([
      Job.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Job.countDocuments(filter),
    ]);

    res.json({ jobs, total, page: Number(page), pages: Math.ceil(total / Number(limit)) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  GET /api/jobs/mine  (employer's own listings)
router.get('/mine/list', protect, requireRole('employer'), async (req, res) => {
  try {
    const jobs = await Job.find({ employer: req.user._id }).sort({ createdAt: -1 });
    res.json({ jobs });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  GET /api/jobs/:id
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('employer', 'name companyName companyWebsite companyLogoUrl companyDescription');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json({ job });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  POST /api/jobs   (employer only)
router.post('/', protect, requireRole('employer'), async (req, res) => {
  try {
    const { title, description, qualifications, responsibilities, location, jobType, salaryMin, salaryMax, keywords } = req.body;
    if (!title || !description || !location) {
      return res.status(400).json({ message: 'Title, description and location are required' });
    }
    const job = await Job.create({
      employer: req.user._id,
      title,
      companyName: req.user.companyName || req.user.name,
      description,
      qualifications,
      responsibilities,
      location,
      jobType,
      salaryMin,
      salaryMax,
      keywords: Array.isArray(keywords) ? keywords : (keywords || '').split(',').map((k) => k.trim()).filter(Boolean),
    });
    res.status(201).json({ job });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  PUT /api/jobs/:id  (employer only, own job)
router.put('/:id', protect, requireRole('employer'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only edit your own job listings' });
    }
    const fields = ['title', 'description', 'qualifications', 'responsibilities', 'location', 'jobType', 'salaryMin', 'salaryMax', 'status'];
    fields.forEach((f) => {
      if (req.body[f] !== undefined) job[f] = req.body[f];
    });
    if (req.body.keywords !== undefined) {
      job.keywords = Array.isArray(req.body.keywords)
        ? req.body.keywords
        : (req.body.keywords || '').split(',').map((k) => k.trim()).filter(Boolean);
    }
    await job.save();
    res.json({ job });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route  DELETE /api/jobs/:id  (employer only, own job)
router.delete('/:id', protect, requireRole('employer'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found' });
    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only delete your own job listings' });
    }
    await Application.deleteMany({ job: job._id });
    await job.deleteOne();
    res.json({ message: 'Job listing deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
