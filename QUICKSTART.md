# 🚀 Quick Start Guide - Vēlos AI Wellness Companion

## What's New

Your fitness dashboard has been **restructured into a modular AI wellness companion** that implements:

- ✅ **Adaptive Coaching Engine** - Personalized daily guidance
- ✅ **Behavioral Intelligence** - Pattern recognition & context awareness
- ✅ **Emotional Design System** - Supportive tone + empathetic feedback
- ✅ **Next-Best-Action Engine** - Smart, friction-free recommendations
- ✅ **Check-In Flow** - Emotional intelligence through structured interactions

---

## Installation

```bash
# Install dependencies
npm install

# Run the refactored server
npm start

# Development with auto-reload
npm run dev
```

Server runs on `http://localhost:5000`

---

## Core Architecture at a Glance

### 📊 Services (Backend Logic)

| Service | Purpose | Location |
|---------|---------|----------|
| **CoachingEngine** | Adaptive coaching with supportive tones | `src/services/CoachingEngine.js` |
| **ContextEngine** | Behavioral analysis & smart defaults | `src/services/ContextEngine.js` |
| **RecommendationLayer** | Next-best-action determination | `src/services/RecommendationLayer.js` |
| **CheckInFlowService** | Emotional check-ins & reflection | `src/services/CheckInFlowService.js` |

### 📦 Models (Data Layer)

| Model | Purpose | Location |
|-------|---------|----------|
| **UserState** | Holistic user context | `src/models/UserState.js` |

### 🎨 Components (Frontend)

| Component | Purpose | Location |
|-----------|---------|----------|
| **CoachCard** | Coaching prompts UI | `public/js/coach-card.js` + `public/css/coach-card.css` |
| **CheckInFlow** | Check-in wizard UI | `public/js/checkin-flow.js` + `public/css/checkin-flow.css` |

---

## Key Concepts Explained

### 🟢 **Coach Card**
Generates next-best-action guidance based on user state:

```
User's State: Low energy, but building momentum
     ↓
Coaching Engine: Select "gentle" tone
     ↓
Coach Card Output: "Take your time. One step at a time. 
                   Want to start Light Movement?"
     ↓
UI: Renders supportive card with primary action + backup
```

### 🟡 **Check-In Flow**
Structured emotional intelligence through 5 stages:

```
Morning → Greeting (mood?)
        → Intention (what matters today?)
        → Energy Check (energy level?)
        → Barrier Scan (any obstacles?)
        → Action Plan (here's your plan)
```

### 🔵 **Next-Best-Action (NBA)**
Synthesizes all engines to recommend one action:

```
Context Analysis (pattern + barriers)
         ↓
Coaching Prompt (empathetic message)
         ↓
Recommendation Ranking (friction scoring)
         ↓
>>> PRIMARY RECOMMENDATION <<<
         +
Alternate options + Friction analysis
```

### 🟣 **Supportive Tone System**
4 adaptive tones based on user state:

| Tone | When | Example |
|------|------|---------|
| 🔥 Encouraging | High momentum, good energy | "You're crushing it! Keep going!" |
| 🧘 Gentle | Low energy, needs support | "Take your time. One step at a time." |
| ✨ Reassuring | Recovery focused | "Rest is productive. Recovery matters." |
| 💙 Empathetic | Low mood/motivation | "That's okay. Tomorrow is fresh." |

---

## API Examples

### Get Coach Card
```bash
curl http://localhost:5000/api/wellness/coach-card
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "coach_1234567890",
    "type": "coach-card",
    "tone": "encouraging",
    "title": "Rise & Thrive 🌅",
    "prompt": "Great work! You're crushing it. Keep that momentum going. Ready to start Morning Strength?",
    "action": {
      "type": "action",
      "goal": { "name": "Morning Strength" },
      "verb": "start",
      "progressPercent": 33
    },
    "urgency": "low",
    "timing": "now"
  }
}
```

### Submit Emotional Check-In
```bash
curl -X POST http://localhost:5000/api/wellness/emotional-checkin \
  -H "Content-Type: application/json" \
  -d '{"mood": "good", "energy": "medium", "motivation": "high"}'
```

### Get Reflection Flow
```bash
curl http://localhost:5000/api/wellness/reflection-flow
```

---

## Design Principles in Action

### Progressive Disclosure
Coach cards show titles first, details on hover
Check-in asks one question at a time (5 stages)

### Goal-Gradient Effect
Recommends easiest win next (low effort first)
Shows progress percentage to build momentum

### Friction Reduction
- One-tap actions
- Smart suggestions pre-filled
- Optional sections clearly marked
- No required fields on reflection

### Supportive Tone
Every message is empathetic and encouraging
Language focuses on progress, not perfection

### Behavioral Reinforcement
- Builds on user patterns
- Recognizes consistency streaks
- Adapts recommendations based on time of day
- Learns user's best times

---

## File Structure

```
src/
  ├── api/
  │   └── wellnessRoutes.js     ← All wellness endpoints
  ├── models/
  │   └── UserState.js          ← User context data model
  ├── services/
  │   ├── CoachingEngine.js      ← Adaptive coaching
  │   ├── ContextEngine.js       ← Behavior analysis
  │   ├── RecommendationLayer.js ← NBA engine
  │   └── CheckInFlowService.js  ← Emotional flows
  └── utils/                     ← (Future) helpers

public/
  ├── js/
  │   ├── coach-card.js          ← Coach card UI
  │   └── checkin-flow.js        ← Check-in wizard UI
  └── css/
      ├── coach-card.css        ← Coach card styles
      └── checkin-flow.css      ← Check-in styles

server-new.js                    ← Refactored server
server.js                        ← Original (legacy)
ARCHITECTURE.md                  ← Full docs
```

---

## Integration Example

To display a coach card in your HTML:

```html
<!-- Add container -->
<div id="coach-card-container"></div>

<!-- Include CSS -->
<link rel="stylesheet" href="/css/coach-card.css">

<!-- Include JS -->
<script src="/js/coach-card.js"></script>

<!-- Fetch and render -->
<script>
  fetch('/api/wellness/coach-card')
    .then(r => r.json())
    .then(data => {
      if (data.success) {
        coachCardModule.render(data.data);
      }
    });
</script>
```

---

## Next Steps

1. **Test the APIs**
   ```bash
   npm start
   curl http://localhost:5000/api/wellness/coach-card
   ```

2. **Review Services**
   - Examine `src/services/CoachingEngine.js`
   - Check how `UserState` flows through the system

3. **Integrate Frontend**
   - Add coach card container to your HTML
   - Include CSS and JS modules
   - Fetch API data and render components

4. **Customize**
   - Modify tone messages in CoachingEngine
   - Add more reflection questions
   - Adjust urgency/readiness scoring

5. **Extend**
   - Add database persistence
   - Implement user authentication
   - Add analytics tracking
   - Integrate ML recommendations

---

## Design Principles Checklist

- ✅ Progressive Disclosure
- ✅ Goal-Gradient Effect
- ✅ Behavioral Reinforcement
- ✅ Friction Reduction
- ✅ Supportive Tone System
- ✅ Empathetic Feedback
- ✅ Emotional Check-Ins
- ✅ Low-Pressure Motivation
- ✅ Micro-Interactions
- ✅ State Transitions
- ✅ Ambient Motion
- ✅ Soft Hierarchy
- ✅ Reduced Card Density
- ✅ Calm Surfaces

---

## Support

For detailed information, see:
- **Full Architecture**: `ARCHITECTURE.md`
- **Service Details**: Individual service files in `src/services/`
- **API Spec**: Check `src/api/wellnessRoutes.js`

---

**Happy building! 🚀**

Your wellness companion is ready to guide users with empathy, intelligence, and support.
