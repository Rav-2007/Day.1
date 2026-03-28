const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ────── DATABASE SIMULATION ──────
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
      time: '6:00 PM',
      name: 'HIIT Class',
      coach: 'Coach Priya',
      location: 'Studio B',
      tag: 'Cardio',
      color: '#ef4444',
    },
    {
      id: uuidv4(),
      time: '7:30 AM',
      name: 'Yoga Flow',
      coach: 'Instructor Meera',
      location: 'Online',
      tag: 'Flexibility',
      color: '#8b5cf6',
    },
    {
      id: uuidv4(),
      time: 'Tomorrow',
      name: 'Lower Body Strength',
      coach: 'Coach Raj',
      location: 'Gym Floor',
      tag: 'Strength',
      color: '#3b82f6',
    },
    {
      id: uuidv4(),
      time: 'Wed',
      name: '5k Run',
      coach: 'Self',
      location: 'Outdoor Track',
      tag: 'Running',
      color: '#22c55e',
    },
  ],
  personalRecords: [
    { exercise: 'Squat', weight: '140 kg', improve: '+5 kg' },
    { exercise: 'Bench', weight: '102 kg', improve: '+2.5 kg' },
    { exercise: 'Deadlift', weight: '180 kg', improve: 'PR ✓' },
    { exercise: 'OHP', weight: '72 kg', improve: '+2.5 kg' },
  ],
  week: [
    { day: '10', letter: 'M', done: true },
    { day: '11', letter: 'T', done: true },
    { day: '12', letter: 'W', done: true },
    { day: '13', letter: 'T', done: true },
    { day: '14', letter: 'F', done: true },
    { day: '15', letter: 'S', done: false },
    { day: '16', letter: 'S', done: false, today: true },
  ],
  connections: {
    followers: [
      { id: uuidv4(), avatar: 'RV', name: 'Riya Venkat', meta: 'Follows since Mar 2025', following: true, online: true },
      { id: uuidv4(), avatar: 'SM', name: 'Sai Murthy', meta: 'Follows since Jan 2025', following: false, online: false },
      { id: uuidv4(), avatar: 'KR', name: 'Karan Reddy', meta: 'Follows since Mar 2025', following: false, online: false },
      { id: uuidv4(), avatar: 'AS', name: 'Ananya Singh', meta: 'Follows since Jan 2026', following: false, online: true },
      { id: uuidv4(), avatar: 'MN', name: 'Meera Nair', meta: 'Follows since Feb 2026', following: true, online: false },
      { id: uuidv4(), avatar: 'VT', name: 'Vikram Teja', meta: 'Follows since Dec 2024', following: false, online: false },
      { id: uuidv4(), avatar: 'PD', name: 'Priya Das', meta: 'Follows since Nov 2025', following: true, online: true },
    ],
    following: [
      { id: uuidv4(), avatar: 'RV', name: 'Riya Venkat', meta: 'Power Block · Week 12', following: true, online: true },
      { id: uuidv4(), avatar: 'SM', name: 'Sai Murthy', meta: 'HIIT · Week 8', following: true, online: false },
      { id: uuidv4(), avatar: 'PD', name: 'Priya Das', meta: 'Apex Athlete · Week 3', following: true, online: true },
      { id: uuidv4(), avatar: 'CR', name: 'Coach Raj', meta: 'Certified Strength Coach', following: true, online: false },
      { id: uuidv4(), avatar: 'MP', name: 'Meera Patel', meta: 'Yoga & Mobility Expert', following: true, online: true },
    ],
    friends: [
      { id: uuidv4(), avatar: 'RV', name: 'Riya Venkat', meta: 'Power Block · Week 12', following: true, online: true },
      { id: uuidv4(), avatar: 'SM', name: 'Sai Murthy', meta: 'HIIT · Week 8', following: true, online: false },
      { id: uuidv4(), avatar: 'PD', name: 'Priya Das', meta: 'Apex Athlete · Week 3', following: true, online: true },
    ],
    channels: [
      { id: uuidv4(), avatar: '🏋️', name: 'Vēlos Strength Hub', meta: '1.2k members · Daily tips', badge: 'Admin' },
      { id: uuidv4(), avatar: '🥗', name: 'Clean Bulk Nutrition', meta: '3.4k members · Meal plans', badge: 'Member' },
      { id: uuidv4(), avatar: '🧘', name: 'Recovery & Mobility', meta: '870 members · Weekly sessions', badge: 'Member' },
      { id: uuidv4(), avatar: '🏃', name: 'Chennai Runners Club', meta: '560 members · Weekend runs', badge: 'Member' },
      { id: uuidv4(), avatar: '⚡', name: 'HIIT Warriors', meta: '2.1k members · Daily challenges', badge: 'Member' },
    ],
  },
};

// ────── API ENDPOINTS ──────

// Get user profile
app.get('/api/user', (req, res) => {
  res.json({ success: true, data: db.user });
});

// Get all stats
app.get('/api/stats', (req, res) => {
  res.json({ success: true, data: db.stats });
});

// Get today's data
app.get('/api/today', (req, res) => {
  res.json({ success: true, data: db.today });
});

// Get workouts
app.get('/api/workouts', (req, res) => {
  res.json({ success: true, data: db.workouts });
});

// Log new workout
app.post('/api/workouts', (req, res) => {
  const { name, time, calories, exercises } = req.body;
  const workout = {
    id: uuidv4(),
    name,
    time,
    calories,
    exercises: exercises || [],
    timestamp: new Date().toISOString(),
  };
  db.workouts.push(workout);
  res.json({ success: true, data: workout });
});

// Get meals
app.get('/api/meals', (req, res) => {
  res.json({ success: true, data: db.meals });
});

// Log meal
app.post('/api/meals', (req, res) => {
  const { name, calories } = req.body;
  const meal = {
    id: uuidv4(),
    name,
    calories,
    timestamp: new Date().toISOString(),
  };
  db.meals.push(meal);
  res.json({ success: true, data: meal });
});

// Get schedule
app.get('/api/schedule', (req, res) => {
  res.json({ success: true, data: db.schedule });
});

// Get personal records
app.get('/api/records', (req, res) => {
  res.json({ success: true, data: db.personalRecords });
});

// Update personal record
app.put('/api/records/:exercise', (req, res) => {
  const { exercise } = req.params;
  const { weight, improve } = req.body;
  const record = db.personalRecords.find(r => r.exercise === exercise);
  if (record) {
    record.weight = weight;
    record.improve = improve;
    res.json({ success: true, data: record });
  } else {
    res.status(404).json({ success: false, error: 'Record not found' });
  }
});

// Get week data
app.get('/api/week', (req, res) => {
  res.json({ success: true, data: db.week });
});

// Get connections
app.get('/api/connections/:type', (req, res) => {
  const { type } = req.params;
  const connections = db.connections[type];
  if (connections) {
    res.json({ success: true, data: connections });
  } else {
    res.status(404).json({ success: false, error: 'Connection type not found' });
  }
});

// Update connection status
app.post('/api/connections/:type/:id/toggle', (req, res) => {
  const { type, id } = req.params;
  const connections = db.connections[type];
  if (connections) {
    const connection = connections.find(c => c.id === id);
    if (connection && 'following' in connection) {
      connection.following = !connection.following;
      res.json({ success: true, data: connection });
    } else {
      res.status(404).json({ success: false, error: 'Connection not found' });
    }
  } else {
    res.status(404).json({ success: false, error: 'Connection type not found' });
  }
});

// Update user stats
app.put('/api/user', (req, res) => {
  const updates = req.body;
  db.user = { ...db.user, ...updates };
  res.json({ success: true, data: db.user });
});

// Update today's metrics
app.put('/api/today/:metric', (req, res) => {
  const { metric } = req.params;
  const { value } = req.body;
  if (metric in db.today) {
    db.today[metric] = value;
    res.json({ success: true, data: { [metric]: value } });
  } else {
    res.status(404).json({ success: false, error: 'Metric not found' });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✅ Vēlos Fitness Dashboard Backend`);
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}/api/*`);
  console.log(`\nAvailable endpoints:`);
  console.log(`  GET  /api/user`);
  console.log(`  GET  /api/stats`);
  console.log(`  GET  /api/today`);
  console.log(`  GET  /api/workouts`);
  console.log(`  POST /api/workouts`);
  console.log(`  GET  /api/meals`);
  console.log(`  POST /api/meals`);
  console.log(`  GET  /api/schedule`);
  console.log(`  GET  /api/records`);
  console.log(`  PUT  /api/records/:exercise`);
  console.log(`  GET  /api/week`);
  console.log(`  GET  /api/connections/:type`);
  console.log(`  POST /api/connections/:type/:id/toggle`);
  console.log(`  PUT  /api/user`);
  console.log(`  PUT  /api/today/:metric\n`);
});
