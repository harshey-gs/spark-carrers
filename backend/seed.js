require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Job = require('./models/Job');
const Application = require('./models/Application');

const run = async () => {
  await connectDB();
  console.log('Clearing existing data...');
  await Promise.all([User.deleteMany({}), Job.deleteMany({}), Application.deleteMany({})]);

  console.log('Creating demo users...');
  const employer = await User.create({
    name: 'Priya Sharma',
    email: 'employer@demo.com',
    password: 'password123',
    role: 'employer',
    companyName: 'Nimbus Tech',
    companyWebsite: 'https://nimbustech.example.com',
    companyDescription: 'Nimbus Tech builds cloud-native tools for creative teams.',
    industry: 'Software',
    location: 'Bengaluru, India',
  });

  const seeker = await User.create({
    name: 'Arjun Mehta',
    email: 'seeker@demo.com',
    password: 'password123',
    role: 'seeker',
    headline: 'Frontend Developer | React & TypeScript',
    location: 'Bengaluru, India',
    skills: ['React', 'JavaScript', 'CSS', 'Node.js'],
    bio: 'Frontend developer with 3 years of experience building delightful web apps.',
    experienceYears: 3,
  });

  console.log('Creating demo jobs...');
  const jobs = await Job.insertMany([
    {
      employer: employer._id,
      title: 'Frontend Engineer',
      companyName: employer.companyName,
      description: 'Build and maintain user-facing features using React and TypeScript.',
      qualifications: '2+ years with React, strong CSS fundamentals.',
      responsibilities: 'Ship UI features, collaborate with designers, write tests.',
      location: 'Bengaluru, India',
      jobType: 'Full-time',
      salaryMin: 800000,
      salaryMax: 1400000,
      keywords: ['react', 'javascript', 'frontend'],
    },
    {
      employer: employer._id,
      title: 'Backend Engineer (Node.js)',
      companyName: employer.companyName,
      description: 'Design and build scalable REST APIs powering our platform.',
      qualifications: 'Experience with Node.js, Express, MongoDB.',
      responsibilities: 'Own services end to end, mentor juniors, review PRs.',
      location: 'Remote',
      jobType: 'Remote',
      salaryMin: 1000000,
      salaryMax: 1800000,
      keywords: ['node', 'express', 'mongodb', 'backend'],
    },
    {
      employer: employer._id,
      title: 'Product Design Intern',
      companyName: employer.companyName,
      description: 'Support the design team on UX research and interface design.',
      qualifications: 'Portfolio showing UI/UX work, Figma proficiency.',
      responsibilities: 'Wireframes, prototypes, user testing support.',
      location: 'Bengaluru, India',
      jobType: 'Internship',
      salaryMin: 200000,
      salaryMax: 300000,
      keywords: ['design', 'figma', 'ux'],
    },
  ]);

  console.log('Creating a demo application...');
  await Application.create({
    job: jobs[0]._id,
    applicant: seeker._id,
    employer: employer._id,
    coverLetter: "I'd love to bring my React experience to this role.",
    status: 'applied',
  });
  jobs[0].applicantCount = 1;
  await jobs[0].save();

  console.log('Seed complete!');
  console.log('Employer login -> employer@demo.com / password123');
  console.log('Seeker login   -> seeker@demo.com / password123');
  mongoose.connection.close();
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
