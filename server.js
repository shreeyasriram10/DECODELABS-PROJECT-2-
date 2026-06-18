// Simple Express server for CareerConnect API Website
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static frontend files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// In-memory data stores (simple arrays)
const users = []; // { name, email, password }
const internships = [
  { id: 1, company: 'TechLabs', role: 'Frontend Developer', location: 'Remote', stipend: '$300/month' },
  { id: 2, company: 'DataWorks', role: 'Data Analyst Intern', location: 'Onsite', stipend: '$400/month' },
  { id: 3, company: 'CloudNine', role: 'Backend Intern', location: 'Remote', stipend: '$350/month' }
];
const applications = []; // { id, studentEmail, internshipId, role, status }

// Helper: simple validation helpers
function isValidEmail(email) {
  return typeof email === 'string' && email.includes('@');
}

// GET /api/internships - return available internships
app.get('/api/internships', (req, res) => {
  res.json({ success: true, internships });
});

// POST /api/register - register a new student
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;

  // Basic validation
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email.' });
  }

  // Check if user already exists
  const existing = users.find(u => u.email === email.toLowerCase());
  if (existing) {
    return res.status(409).json({ success: false, message: 'A user with this email already exists.' });
  }

  // Save user (note: plaintext password for simplicity - not for production)
  users.push({ name, email: email.toLowerCase(), password });
  return res.json({ success: true, message: 'Registration successful.' });
});

// POST /api/login - simple login endpoint
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required.' });
  }

  const user = users.find(u => u.email === email.toLowerCase());
  if (!user || user.password !== password) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' });
  }

  // Return basic user info (do not include password)
  return res.json({ success: true, user: { name: user.name, email: user.email } });
});

// POST /api/apply - apply for an internship
app.post('/api/apply', (req, res) => {
  const { studentEmail, internshipId, role } = req.body;

  // Validate input
  if (!studentEmail || !internshipId || !role) {
    return res.status(400).json({ success: false, message: 'studentEmail, internshipId and role are required.' });
  }
  if (!isValidEmail(studentEmail)) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email.' });
  }

  // Check student exists
  const student = users.find(u => u.email === studentEmail.toLowerCase());
  if (!student) {
    return res.status(404).json({ success: false, message: 'Student not found. Please register first.' });
  }

  // Check internship exists
  const internship = internships.find(i => i.id === Number(internshipId));
  if (!internship) {
    return res.status(404).json({ success: false, message: 'Internship not found.' });
  }

  // Create application
  const appId = applications.length + 1;
  const application = { id: appId, studentEmail: student.email, internshipId: internship.id, role, status: 'Pending' };
  applications.push(application);

  return res.json({ success: true, message: 'Application submitted.', application });
});

// GET /api/applications?email=student@example.com - list applications for a student
app.get('/api/applications', (req, res) => {
  const email = req.query.email;
  if (!email) {
    return res.status(400).json({ success: false, message: 'Email query parameter is required.' });
  }
  if (!isValidEmail(email)) {
    return res.status(400).json({ success: false, message: 'Please provide a valid email.' });
  }

  const list = applications
    .filter(a => a.studentEmail === email.toLowerCase())
    .map(a => {
      const intern = internships.find(i => i.id === a.internshipId) || {};
      return { id: a.id, internship: intern, role: a.role, status: a.status };
    });

  return res.json({ success: true, applications: list });
});

// Fallback: serve index.html for other routes (SPA-friendly)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`CareerConnect API running on http://localhost:${PORT}`);
});
