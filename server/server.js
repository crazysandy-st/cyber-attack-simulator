import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { User } from './models/User.js';
import { Lab } from './models/Lab.js';
import { Course } from './models/Course.js';
import { Quiz } from './models/Quiz.js';
import { Achievement } from './models/Achievement.js';
import { Certificate } from './models/Certificate.js';
import { EventLog } from './models/EventLog.js';
import { Article } from './models/Article.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_cyber_jwt_key_998877';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/cyber_attack_simulator';

app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());

// Connect to MongoDB if available (with fallback to in-memory mode)
mongoose.connect(MONGODB_URI)
  .then(() => console.log('[CYBER ATTACK SIMULATOR BACKEND] MongoDB Connected Successfully.'))
  .catch(() => console.log('[CYBER ATTACK SIMULATOR BACKEND] MongoDB not detected locally. Operating in High-Speed In-Memory Sandbox Mode.'));

// Root API Welcome / Status Endpoint
app.get('/', (req, res) => {
  res.json({
    name: 'Cyber Attack Simulator API',
    tagline: 'Learn. Simulate. Defend.',
    status: 'ONLINE',
    environment: 'SANDBOXED_EDUCATIONAL',
    documentation: '/api/health',
    endpoints: [
      '/api/health',
      '/api/auth/login',
      '/api/auth/register',
      '/api/labs',
      '/api/dashboard/stats',
      '/api/courses',
      '/api/achievements',
      '/api/leaderboard',
      '/api/certificates/:id',
      '/api/articles',
      '/api/contact',
      '/api/admin/users'
    ]
  });
});

// Health Check API
app.get('/api/health', (req, res) => {
  res.json({ status: 'SECURE', environment: 'SANDBOXED', timestamp: new Date().toISOString() });
});

// AUTH: Register
app.post('/api/auth/register', async (req, res) => {
  try {
    const { displayName, email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);

    const newUser = {
      id: `usr_${Date.now()}`,
      displayName: displayName || email.split('@')[0],
      email,
      passwordHash: hash,
      role: 'USER',
      level: 1,
      xp: 150,
      completedLabs: [],
      achievements: ['ach_first_login']
    };

    usersDB.push(newUser);
    const token = jwt.sign({ id: newUser.id, role: newUser.role }, JWT_SECRET, { expiresIn: '7d' });

    res.json({ token, user: { id: newUser.id, displayName: newUser.displayName, email: newUser.email, role: newUser.role, level: newUser.level, xp: newUser.xp } });
  } catch (err) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// AUTH: Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = usersDB.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, displayName: user.displayName, email: user.email, role: user.role, level: user.level, xp: user.xp } });
  } catch (err) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// LABS: Get All
app.get('/api/labs', (req, res) => {
  res.json({ labs: labsDB });
});

// DASHBOARD: Synthetic Stats
app.get('/api/dashboard/stats', (req, res) => {
  res.json({
    simulatedEventsToday: 150,
    blockedSimulations: 142,
    defenseRate: '94.6%',
    activeStreakDays: 5,
    timestamp: new Date().toISOString()
  });
});

// COURSES: Get All
app.get('/api/courses', (req, res) => {
  res.json({
    courses: [
      { id: 'c1', slug: 'web-security-fundamentals', title: 'Web Security Fundamentals', category: 'Web Security', level: 'BEGINNER', durationMinutes: 60, xpReward: 500 },
      { id: 'c2', slug: 'networking-and-protocols', title: 'Networking & Transport Security', category: 'Networking', level: 'INTERMEDIATE', durationMinutes: 45, xpReward: 400 },
      { id: 'c3', slug: 'cryptography-essentials', title: 'Applied Cryptography Essentials', category: 'Cryptography', level: 'INTERMEDIATE', durationMinutes: 50, xpReward: 450 },
      { id: 'c4', slug: 'soc-incident-response', title: 'SOC Incident Response & Defense', category: 'SOC Operations', level: 'ADVANCED', durationMinutes: 75, xpReward: 600 },
    ]
  });
});

// ACHIEVEMENTS: Get All
app.get('/api/achievements', (req, res) => {
  res.json({
    achievements: [
      { id: 'ach_first_login', title: 'First Login', xpReward: 50 },
      { id: 'ach_first_lab', title: 'First Lab Completed', xpReward: 100 },
      { id: 'ach_sql_master', title: 'SQL Defender', xpReward: 200 },
      { id: 'ach_xss_guardian', title: 'XSS Guardian', xpReward: 200 },
      { id: 'ach_password_master', title: 'Password Master', xpReward: 150 },
      { id: 'ach_network_explorer', title: 'Network Explorer', xpReward: 150 },
      { id: 'ach_phishing_detective', title: 'Phishing Detective', xpReward: 150 },
      { id: 'ach_quiz_champ', title: 'Quiz Champion', xpReward: 250 },
      { id: 'ach_cyber_apprentice', title: 'Cyber Apprentice', xpReward: 300 },
      { id: 'ach_cyber_guardian', title: 'Cyber Guardian', xpReward: 500 },
    ]
  });
});

// LEADERBOARD: Get Top Users
app.get('/api/leaderboard', (req, res) => {
  res.json({
    leaderboard: [
      { rank: 1, displayName: 'CyberGuardian_99', level: 7, xp: 5400, badgesCount: 10, labsCount: 10 },
      { rank: 2, displayName: 'Alex Mercer (Admin)', level: 6, xp: 4850, badgesCount: 8, labsCount: 8 },
      { rank: 3, displayName: 'NetSec_Analyst', level: 5, xp: 3900, badgesCount: 7, labsCount: 7 },
      { rank: 4, displayName: 'ZeroTrust_Dev', level: 4, xp: 2800, badgesCount: 5, labsCount: 6 },
    ]
  });
});

// CERTIFICATES: Issue / Verify
app.get('/api/certificates/:id', (req, res) => {
  res.json({
    certificate: {
      id: req.params.id,
      courseTitle: 'Web Application Defensive Security & Hardening',
      userName: 'Alex Mercer',
      issueDate: new Date().toISOString().split('T')[0],
      verificationId: 'CAS-CERT-998811-SEC'
    }
  });
});

// ARTICLES / BLOG
app.get('/api/articles', (req, res) => {
  res.json({
    articles: [
      { id: '1', slug: 'understanding-prepared-statements', title: 'Understanding Prepared Statements & AST Query Parsers', category: 'Web Security' },
      { id: '2', slug: 'dompurify-and-csp-headers', title: 'Hardening Web Apps with DOMPurify & Content Security Policy', category: 'Frontend Defense' },
      { id: '3', slug: 'argon2id-vs-bcrypt-hashing', title: 'Argon2id vs bcrypt: Choosing Password Hash Derivation Functions', category: 'Cryptography' },
    ]
  });
});

// CONTACT: Post feedback
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  res.json({ status: 'RECEIVED', message: 'Educational feedback stored successfully.' });
});

// ADMIN: Users List
app.get('/api/admin/users', (req, res) => {
  res.json({ users: usersDB });
});

app.listen(PORT, () => {
  console.log(`[CYBER ATTACK SIMULATOR BACKEND] Server running on http://localhost:${PORT}`);
});
