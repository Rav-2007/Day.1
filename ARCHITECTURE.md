# 🏋️ Vēlos - AI Wellness Companion Architecture

## Overview

This document describes the restructured codebase that implements a comprehensive **AI wellness companion** with **behavioral intelligence**, **emotional awareness**, and **adaptive coaching**.

The architecture supports the following design principles:
- **Product Model**: AI wellness companion, daily guidance system, adaptive coaching interface
- **UX Strategy**: Progressive disclosure, goal-gradient effect, behavioral reinforcement, friction reduction
- **Emotional Layer**: Supportive tone system, empathetic feedback, emotional check-in, low-pressure motivation
- **Interaction Design**: Micro-interactions, state transitions, ambient motion, responsive feedback
- **Information Architecture**: Daily focus, today journey, check-in flow, routine stack, reflection loop

---

## Project Structure

```
Trail/
├── src/                           # Backend services & business logic
│   ├── api/
│   │   └── wellnessRoutes.js     # Wellness AI endpoints
│   ├── models/
│   │   └── UserState.js          # Holistic user context model
│   ├── services/
│   │   ├── CoachingEngine.js     # Adaptive coaching + supportive tone
│   │   ├── ContextEngine.js      # Behavioral analysis + smart defaults
│   │   ├── RecommendationLayer.js # Next-best-action determination
│   │   └── CheckInFlowService.js # Emotional check-ins + reflection
│   └── utils/                     # Helper functions (future)
│
├── public/                        # Frontend assets
│   ├── js/
│   │   ├── coach-card.js         # Coach card UI component
│   │   └── checkin-flow.js       # Check-in flow UI component
│   └── css/
│       ├── coach-card.css        # Coach card styling
│       └── checkin-flow.css      # Check-in flow styling
│
├── server-new.js                  # Refactored Express server
├── server.js                      # Original server (legacy)
├── velos_fitness_dashboard.html   # Original HTML (legacy)
├── package.json                   # Dependencies
└── README.md                      # This file
```

---

## Core Architecture

### 1. **User State Model** (`src/models/UserState.js`)

Captures holistic user context with behavioral awareness:

```javascript
UserState {
  // Daily progression context
  todayJourney: {
    phase,           // morning, midday, evening, night
    momentum,        // Calculated based on progress (high, building, neutral, declining)
    goalsCompleted,  // Completed actions today
    streakDays,      // Consistency indicator
  },

  // Behavioral markers
  behaviorContext: {
    adherenceRate,   // Historical consistency (0-100%)
    timeOfDay,       // Current time segment
    checkInStreak,   // Emotional check-in consistency
  },

  // Emotional context
  emotionalState: {
    mood,            // low, neutral, good, great
    energy,          // low, medium, high
    motivation,      // low, medium, high
    readiness,       // Boolean - ready for guidance
  },

  // Friction points (for smart recommendations)
  frictionPoints: {
    barriers,        // Current obstacles
    triggers,        // Opportunities to capitalize on
    blockers,        // Decision paralysis points
  }
}
```

### 2. **Coaching Engine** (`src/services/CoachingEngine.js`)

Generates adaptive coaching with **supportive tone system**:

**Features:**
- **Tone Selection**: Analyzes user state and selects appropriate tone
  - `encouraging` - High momentum, good energy
  - `gentle` - Low energy, needs support
  - `reassuring` - Recovery-focused
  - `empathetic` - Low mood, motivation support

- **Coach Card Generation**: Creates next-best-action with:
  - Title (time-aware)
  - Empathetic prompt
  - Action recommendation
  - Urgency indicator
  - Optimal timing

- **Reflection Prompts**: End-of-day emotional check-ins

**Example Output:**
```json
{
  "type": "coach-card",
  "tone": "encouraging",
  "title": "Rise & Thrive 🌅",
  "prompt": "Great work! You're crushing it. Keep that momentum going. Ready to start Morning Strength?",
  "action": { "verb": "start", "goal": {...} },
  "urgency": "low",
  "timing": "now"
}
```

### 3. **Context Engine** (`src/services/ContextEngine.js`)

Provides **behavioral awareness** through pattern analysis:

**Features:**
- **Behavior Pattern Analysis**: Identifies consistent times, best days, preferred activities
- **Barrier Identification**: Detects energy/motivation/consistency issues
- **Readiness Assessment**: Scores user's current readiness (0-100%)
- **Trigger Recognition**: Identifies momentum and consistency opportunities

**Output:**
```json
{
  "patterns": { "consistentTimes": [...], "bestDays": [...] },
  "barriers": [{ "type": "energy", "severity": "high", "suggestion": "..." }],
  "readiness": { "score": 75, "level": "high", "recommendation": "..." },
  "contextualRecommendations": [...]
}
```

### 4. **Recommendation Layer** (`src/services/RecommendationLayer.js`)

Implements **next-best-action engine** with **decision simplification**:

**Features:**
- Generates action candidates ranked by:
  - Alignment with user readiness
  - Time availability
  - Momentum optimization
  - Friction minimization

- Returns:
  - Primary recommendation (highest-scored action)
  - Alternates (backups)
  - Friction analysis

**Goal-Gradient Effect:** Prioritizes quick wins for momentum building

### 5. **Check-In Flow Service** (`src/services/CheckInFlowService.js`)

Manages **emotional intelligence** through structured flows:

**Features:**

**Morning Check-In (5 stages):**
1. Greeting - Emotional state
2. Intention - What matters today
3. Energy Check - Current energy level
4. Barrier Scan - Obstacles identification
5. Action Plan - Personalized recommendations

**Reflection Loop (end-of-day):**
- Gratitude
- Win celebration
- Learning extraction
- Tomorrow's focus

**Routine Stack:** Micro-routines that fit daily rhythm (2-10 minute activities)

---

## API Endpoints

### Core Endpoints (Original)
```
GET  /api/user              - User profile
GET  /api/stats             - Daily stats
GET  /api/today             - Today's data
GET  /api/workouts          - Workout history
GET  /api/meals             - Meal log
GET  /api/schedule          - Schedule
GET  /api/personal-records  - PRs
```

### Wellness AI Endpoints (New)
```
GET  /api/wellness/coach-card
     Returns coaching prompt + next action recommendation
     
GET  /api/wellness/context
     Returns behavioral analysis & contextual insights
     
GET  /api/wellness/next-best-action
     Comprehensive recommendation synthesis
     
POST /api/wellness/emotional-checkin
     Log emotional state, receive supportive guidance
     
GET  /api/wellness/checkin-flow/:stage
     Get specific check-in flow stage prompt
     
GET  /api/wellness/reflection-flow
     End-of-day reflection + routine stack
     
POST /api/wellness/reflection-submit
     Submit reflection responses
```

---

## Frontend Components

### Coach Card Component (`public/js/coach-card.js`)

**Responsibilities:**
- Render adaptive coaching cards
- Handle micro-interactions (hover, active states)
- Manage tone-based styling
- Show responsive feedback
- Smooth state transitions

**Usage:**
```javascript
const coachCard = new CoachCardComponent('coach-card-container');
coachCard.render(coachCardData);
```

**Design Features:**
- Soft hierarchy, calm surfaces
- Tone-specific color schemes
- Ambient motion (floating accent)
- Reduced card density
- Accent restraint

### Check-In Flow Component (`public/js/checkin-flow.js`)

**Responsibilities:**
- Guide users through check-in stages
- Progressive disclosure of questions
- Reactive options & suggestions
- Completion celebration
- Form handling

**Usage:**
```javascript
const checkInFlow = new CheckInFlowComponent('checkin-container');
await checkInFlow.initFlow();
```

**Design Features:**
- Low-pressure interface
- Emotional intelligence
- Friction reduction
- State transitions
- Guided flow

---

## Design Principles Implementation

### ✅ Progressive Disclosure
- Coach cards revealed gradually
- Check-in flow staged (5 stages)
- Reflection loop simple to complex
- Optional sections clearly marked

### ✅ Goal-Gradient Effect
- Quick wins prioritized for momentum
- Smallest actions suggested when energy is low
- Progress visualization
- Achievement celebration

### ✅ Behavioral Reinforcement
- Streak tracking
- Consistency recognition
- Pattern-based recommendations
- Contextual encouragement

### ✅ Friction Reduction
- One-tap actions
- Smart defaults
- Minimal required inputs
- Suggestion tags for faster responses

### ✅ Supportive Tone System
- 4 tones (encouraging, gentle, reassuring, empathetic)
- Tone selection based on user state
- Empathetic prompts
- Reassurance cues embedded

### ✅ Emotional Check-In
- Multiple daily moments
- Morning, midday, evening options
- Safety/psychological closure
- Non-judgmental framing

### ✅ Low-Pressure Motivation
- "Recovery is productive" messaging
- Compassionate language for missed goals
- Focus on consistency, not perfection
- Celebration of small wins

### ✅ Micro-Interactions
- Entry/exit animations
- Hover state feedback
- Button press feedback
- Progress visualization
- Ambient motion

### ✅ Soft Hierarchy
- Large, warm type
- Reduced card density
- Calm color palette (teals, soft grays)
- Clear primary action
- Secondary options available

---

## Configuration & Running

### Install Dependencies
```bash
npm install
```

### Run Server
```bash
# New refactored server
node server-new.js

# Or original server
node server.js
```

Server runs on `http://localhost:5000`

### Frontend Integration
The frontend components expect:
1. Coach card container: `<div id="coach-card-container"></div>`
2. Check-in container: `<div id="checkin-container"></div>`
3. CSS imports:
   - `public/css/coach-card.css`
   - `public/css/checkin-flow.css`
4. JS imports:
   - `public/js/coach-card.js`
   - `public/js/checkin-flow.js`

---

## Key Features

### 🧠 **Behavioral Intelligence**
- Pattern recognition (activity times, best days)
- Barrier detection (energy, motivation, consistency)
- Readiness scoring (0-100%)
- Contextual recommendations

### 💝 **Emotional Design**
- Supportive tone system (4 adaptive tones)
- Empathetic feedback loops
- Emotional check-in prompts
- Reassurance messaging

### 🎯 **Adaptive Coaching**
- Next-best-action engine
- Momentum-aware recommendations
- Friction minimization
- Goal-gradient effect

### ✨ **Micro-Interactions**
- Smooth animations
- Responsive feedback
- State transitions
- Ambient motion

### 🔄 **Reflection Loop**
- Morning check-ins
- Daily check-ins
- Evening reflections
- Routine stack integration

---

## Extensibility

This architecture is designed for future enhancements:

- **More Tones**: Add advisor, challenger, friend tones
- **Deeper Analytics**: Integrate historical data analysis
- **User Preferences**: Save user tone preferences, friction points
- **Community**: Add social reinforcement (sharing wins)
- **Notifications**: Time-based coaching prompts
- **Integration**: Connect to wearables (Apple Watch, Fitbit)
- **Personalization**: ML-based recommendation refinement

---

## Best Practices

1. **Always update UserState** before generating recommendations
2. **Use CoachingEngine** for customer-facing messages (consistent tone)
3. **Consult ContextEngine** for adaptive recommendations
4. **Leverage RecommendationLayer** for ranking actions
5. **Progressive disclosure** - don't overwhelm users
6. **Emotional first** - prioritize motivation over metrics
7. **Friction last** - minimize barriers at every step

---

## Next Steps

1. ✅ **Core Architecture** - Complete
2. ⬜ **API Integration** - Connect to frontend
3. ⬜ **Database** - Replace simulation with actual data
4. ⬜ **Authentication** - User sessions & persistence
5. ⬜ **Analytics** - Track coach card effectiveness
6. ⬜ **ML Integration** - Personalize recommendations
7. ⬜ **Mobile App** - Native implementation
8. ⬜ **Community Features** - Social engagement

---

## Support

For questions about the architecture, refer to specific service documentation in their respective files.
