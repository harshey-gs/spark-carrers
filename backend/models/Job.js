const mongoose = require('mongoose');

const JobSchema = new mongoose.Schema(
  {
    employer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    companyName: { type: String, required: true },
    description: { type: String, required: true },
    qualifications: { type: String, default: '' },
    responsibilities: { type: String, default: '' },
    location: { type: String, required: true },
    jobType: {
      type: String,
      enum: ['Full-time', 'Part-time', 'Contract', 'Internship', 'Remote'],
      default: 'Full-time',
    },
    salaryMin: { type: Number, default: 0 },
    salaryMax: { type: Number, default: 0 },
    keywords: [{ type: String }],
    status: { type: String, enum: ['open', 'closed'], default: 'open' },
    applicantCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

JobSchema.index({ title: 'text', description: 'text', keywords: 'text', companyName: 'text' });

module.exports = mongoose.model('Job', JobSchema);
