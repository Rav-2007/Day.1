/**
 * Refactored Server - Vēlos Fitness Dashboard
 * Modular architecture supporting AI wellness companion paradigm
 * 
 * Architecture:
 * - Services Layer: CoachingEngine, ContextEngine, RecommendationLayer, CheckInFlowService
 * - Models Layer: UserState
 * - API Routes: Modular wellness endpoints
 * - Data Layer: Database simulation
 */

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const createWellnessRoutes = require('./src/api/wellnessRoutes');

// ─────────────────────────────────────────────────────────────
// Server Setup
// ─────────────────────────────────────────────────────────────
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// ─────────────────────────────────────────────────────────────
// Database Simulation - User Data & Context
// ─────────────────────────────────────────────────────────────
let db = {
  user: {
    id: 'user_001',
    name: 'Arjun Kumar',
    email: 'arjun@velos.com',
    role: 'Performance Athlete',
    avatar: 'AK',
    elite: true,
    joinDate: 'Jan 2024',
    level: 7,
  },
  stats: {
    sessions: 87,
    streak: 14,
    followers: 248,
    following: 134,
    friends: 12,
    channels: 5,
  },
  today: {
    date: 'March 16, 2025',
    dayOfWeek: 'Monday',
    steps: 8500,
    stepsGoal: 10000,
    distance: 5.4,
    activeMinutes: 64,
    activeMinutesGoal: 90,
    calories: {
      burned: 720,
      burnedGoal: 800,
      consumed: 1800,
      consumedGoal: 2300,
    },
    workouts: 2,
    workoutsGoal: 6,
    heartRate: 72,
    heartRateZone: 'Fat Burn Zone',
    restingHR: 58,
    peakHR: 164,
    sleep: {
      duration: '7h 24m',
      durationMinutes: 444,
      quality: 85,
      deep: 130,
      rem: 105,
      light: 209,
    },
    hydration: {
      consumed: 2.5,
      goal: 3.3,
      percentage: 75,
    },
    weight: 75.0,
    weightChange: -0.5,
    bodyComp: {
      fat: 18.2,
      lean: 61.4,
      bmi: 22.4,
    },
  },
  workouts: [
    {
      id: uuidv4(),
      name: 'Strength Training',
      time: '45 min',
      calories: 380,
      exercises: ['Bench', 'Rows', 'OHP'],
      timestamp: '2025-03-16T08:00:00Z',
    },
    {
      id: uuidv4(),
      name: 'Morning Run',
      time: '30 min',
      calories: 340,
      timestamp: '2025-03-16T06:00:00Z',
    },
  ],
  meals: [
    { id: uuidv4(), name: 'Breakfast', calories: 480, timestamp: '2025-03-16T07:00:00Z' },
    { id: uuidv4(), name: 'Lunch', calories: 620, timestamp: '2025-03-16T12:30:00Z' },
    { id: uuidv4(), name: 'Dinner', calories: 580, timestamp: '2025-03-16T19:00:00Z' },
    { id: uuidv4(), name: 'Snacks', calories: 120, timestamp: '2025-03-16T15:30:00Z' },
  ],
  schedule: [
    {
      id: uuidv4(),
      time: '6:00 AM',
      name: 'Morning Strength',
      coach: 'Coach Alex',
      location: 'Home Gym',
      tag: 'Strength',
      color: '#3b82f6',
    },
    {
      id: uuidv4(),
      time: '12:00 PM',
      name: 'Lunch Break Walk',
      coach: 'Self',
      location: 'Office Park',
      tag: 'Cardio',
      color: '#22c55e',
    },
    {
      id: uuidv4(),
      time: '6:00 PM',
      name: 'HIIT Class',
      coach: 'Coach Priya',
      location: 'Studio B',
      tag: 'Cardio',
      color: '#ef4444',
    },
  ],
  personalRecords: [
    { exercise: 'Squat', weight: '140 kg', improve: '+5 kg' },
    { exercise: 'Bench', weight: '102 kg', improve: '+2.5 kg' },
    { exercise: 'Deadlift', weight: '180 kg', improve: 'PR ✓' },
    { exercise: 'OHP', weight: '72 kg', improve: '+2.5 kg' },
  ],
  historicalData: [], // For behavior pattern analysis
};

// ─────────────────────────────────────────────────────────────
// Core API Routes - Existing Endpoints
// ─────────────────────────────────────────────────────────────

app.get('/api/user', (req, res) => {
  res.json({ success: true, data: db.user });
});

app.get('/api/stats', (req, res) => {
  res.json({ success: true, data: db.stats });
});

app.get('/api/today', (req, res) => {
  res.json({ success: true, data: db.today });
});

app.get('/api/workouts', (req, res) => {
  res.json({ success: true, data: db.workouts });
});

app.get('/api/meals', (req, res) => {
  res.json({ success: true, data: db.meals });
});

app.get('/api/schedule', (req, res) => {
  res.json({ success: true, data: db.schedule });
});

app.get('/api/personal-records', (req, res) => {
  res.json({ success: true, data: db.personalRecords });
});

// ─────────────────────────────────────────────────────────────
// NEW: Wellness & AI Routes
// ─────────────────────────────────────────────────────────────
const wellnessRoutes = createWellnessRoutes(db);
app.use('/api/wellness', wellnessRoutes);

// ─────────────────────────────────────────────────────────────
// Server Startup
// ─────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════════════════════╗
║         🏋️ Vēlos - AI Wellness Companion API 🏋️             ║
╚══════════════════════════════════════════════════════════════╝

Server running on http://localhost:${PORT}

📡 Core Endpoints:
   ├─ GET  /api/user              (User Profile)
   ├─ GET  /api/stats             (Daily Stats)
   ├─ GET  /api/today             (Today's Data)
   ├─ GET  /api/workouts          (Workout History)
   ├─ GET  /api/meals             (Meal Log)
   ├─ GET  /api/schedule          (Schedule)
   └─ GET  /api/personal-records  (Personal Records)

🤖 Wellness AI Endpoints:
   ├─ GET  /api/wellness/coach-card       (Next Action + Coaching)
   ├─ GET  /api/wellness/context          (Behavioral Analysis)
   ├─ GET  /api/wellness/next-best-action (NBA Engine)
   ├─ POST /api/wellness/emotional-checkin (Emotional State)
   ├─ GET  /api/wellness/checkin-flow/:stage (Check-in Flow)
   ├─ GET  /api/wellness/reflection-flow  (Reflection + Routines)
   └─ POST /api/wellness/reflection-submit (Log Reflection)

📚 Architecture:
   ✓ CoachingEngine         (Adaptive coaching + supportive tone)
   ✓ ContextEngine          (Behavioral awareness + smart defaults)
   ✓ RecommendationLayer    (Next-best-action determination)
   ✓ CheckInFlowService     (Emotional check-ins + reflection loop)
   ✓ UserState Model        (Holistic user context)

🎨 Design Principles Implemented:
   ✓ Progressive Disclosure
   ✓ Goal-Gradient Effect
   ✓ Behavioral Reinforcement
   ✓ Friction Reduction
   ✓ Supportive Tone System
   ✓ Empathetic Feedback
   ✓ Emotional Check-in
   ✓ Low-Pressure Motivation

  `);
});

module.exports = app;
