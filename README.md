# ⚡ Sparks-Career

A full-stack MERN (MongoDB, Express, React, Node.js) job-seeking platform. Job seekers
discover and apply to roles; employers post listings and manage candidates — all wrapped
in a dark, vibrant "ignite" visual theme (amber → coral → violet gradients on a deep navy sky).

## Features

- **User Authentication** — registration & login with hashed passwords (bcrypt) and JWT sessions
- **Profile Management** — seeker profiles (skills, resume link, bio) and employer profiles (company info)
- **Job Listings** — employers create, edit, and delete listings (title, description, qualifications, responsibilities, location, salary range)
- **Job Search** — keyword search plus filters for location, job type, and minimum salary
- **Job Application** — seekers apply with an optional cover letter; employers review every applicant
- **Dashboards** — seekers track applied jobs & statuses; employers manage listings and view/update applicant status
- **Extras added on top of the brief**: applicant status pipeline (applied → reviewed → shortlisted → hired/rejected), candidate profile viewer for employers, pagination on search results, and a full design system.

## Tech stack

- **Frontend**: React 18 + Vite, React Router, Axios — no UI framework, hand-built design system in `theme.css`
- **Backend**: Node.js + Express, Mongoose (MongoDB), JWT auth, bcrypt password hashing
- **Database**: MongoDB (local or Atlas)

## Project structure

```
sparks-career/
├── backend/
│   ├── config/db.js          # Mongo connection
│   ├── middleware/auth.js    # JWT protect + role guard
│   ├── models/                # User, Job, Application
│   ├── routes/                 # auth, jobs, applications, profile, users
│   ├── seed.js                # demo data loader
│   └── server.js
└── frontend/
    └── src/
        ├── api/axios.js       # API client with auth header
        ├── context/AuthContext.jsx
        ├── components/         # Navbar, JobCard, JobForm, StatusBadge, SparkMark, ProtectedRoute
        ├── pages/               # Home, Login, Register, JobListings, JobDetails, PostJob, EditJob,
        │                        # Profile, DashboardSeeker, DashboardEmployer, JobApplicants, CandidateProfile
        └── styles/theme.css    # design tokens + component styles
```

## Getting started

### 1. Backend

```bash
cd backend
cp .env.example .env      # edit MONGO_URI / JWT_SECRET as needed
npm install
npm run seed               # optional: loads 2 demo users + 3 demo jobs
npm run dev                 # starts on http://localhost:5000
```

Demo logins after seeding:
- Seeker: `seeker@demo.com` / `password123`
- Employer: `employer@demo.com` / `password123`

You'll need a MongoDB instance — either install MongoDB locally, run it via Docker
(`docker run -d -p 27017:27017 mongo`), or use a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster
and paste its connection string into `MONGO_URI`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env       # points to the backend API, defaults to localhost:5000/api
npm install
npm run dev                 # starts on http://localhost:5173
```

Open `http://localhost:5173` in your browser.


## API overview

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Create a seeker or employer account |
| POST | `/api/auth/login` | Log in, returns JWT |
| GET | `/api/auth/me` | Current user (auth required) |
| PUT | `/api/profile` | Update your own profile |
| GET | `/api/profile/:id` | View another user's profile |
| GET | `/api/jobs` | Search/filter open jobs (`keyword`, `location`, `jobType`, `minSalary`, `page`) |
| GET | `/api/jobs/mine/list` | Employer's own listings |
| GET | `/api/jobs/:id` | Job details |
| POST | `/api/jobs` | Create a job (employer) |
| PUT | `/api/jobs/:id` | Edit a job (owner only) |
| DELETE | `/api/jobs/:id` | Delete a job (owner only) |
| POST | `/api/applications` | Apply to a job (seeker) |
| GET | `/api/applications/mine` | Seeker's own applications |
| GET | `/api/applications/job/:jobId` | Applicants for a specific job (employer) |
| PUT | `/api/applications/:id/status` | Update applicant status (employer) |
| GET/POST | `/api/users/saved-jobs` | Save/unsave jobs (seeker) |


## Clone the Repository

Clone the repository to your local machine:
git clone https://github.com/harshey-gs/spark-carrers.git

Navigate to the project directory:
```bash
cd your-repository
```

If required, install the project dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```
