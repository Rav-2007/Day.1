# Vēlos Wellness Companion — Complete Redesign Specification

**Date:** April 1, 2026  
**Version:** 2.0 — AI-Supported Daily Wellness Coaching  
**Status:** Implementation-Ready  
**Target:** HTML/CSS/JS + Express Backend

---

## Executive Summary

**From:** Performance-tracking fitness dashboard (metric-heavy, gamified, comparison-focused)  
**To:** Daily wellness companion powered by AI coaching (guidance-first, personalized, supportive, low-pressure)

**Core Philosophy:**
- The AI is always present, contextually aware, and human-centered
- Every interaction reduces friction and builds confidence
- Metrics support the narrative, not the reverse
- Daily rhythms (greeting → intention → action → reflection) replace achievement hierarchies

---

## 1️⃣ Product Language Transformation

### OLD vs. NEW Framing

| OLD (Performance-Tracking) | NEW (AI Wellness Coaching) |
|---|---|
| "Track Your Stats" | "Your Daily Companion Cares" |
| "Break Your Record" | "Build Sustainable Wins" |
| "Achieve Your Goals" | "Progress at Your Pace" |
| "Workout Completed!" | "You Moved Your Body — Well Done" |
| "Consistency Streak: 45 Days" | "45 Days of Showing Up for Yourself" |
| "Calories Burned: 850" | "Your Body Moved With Purpose Today" |
| "You Missed Yesterday's Goal" | "Tomorrow's a Fresh Chance" |
| "Compare with Friends" | "Your Journey is Unique" |
| "Personal Record" | "Your Best Self Today" |
| "Maximize Performance" | "Find Your Rhythm" |

### Key Linguistic Principles

**✅ DO:**
- Use "we," "together," "your," "journey" to signal partnership
- Emphasize feeling, progress, and self-compassion
- Use warm, conversational language ("Let's," "How are you?", "Take a breath")
- Frame barriers as normal ("Life happens," "Rest is progress")
- Celebrate effort, not just outcomes

**❌ DON'T:**
- Use "crush," "dominate," "destroy," "earn"
- Compare or rank users
- Use clinical language ("adherence," "compliance," "protocol")
- Shame or guilt ("You skipped," "You failed")
- Make everything about improvement ("5% better than yesterday")

### Example AI Message Transformations

**OLD:** "You completed 3 of 5 workouts this week. Complete tomorrow's to stay on track."

**NEW:** "You've moved intentionally 3 times this week. That's real progress. Tomorrow, let's do what feels right instead of what's hard."

---

**OLD:** "Energy: 6/10. You should rest."

**NEW:** "Your energy feels moderate today. That's perfect for steady movement or restorative practice. What calls to you?"

---

**OLD:** "30 Days Strong! Don't Break the Streak!"

**NEW:** "30 Days of Choosing Yourself. That takes courage. Today is just about one small step."

---

## 2️⃣ Information Architecture Redesign

### Mental Model Shift

**OLD IA:** Disconnected cards showing fitness metrics in parallel  
```
[Stats Dashboard]
  ├─ Daily Metrics (steps, calories, etc.)
  ├─ Activity Log
  ├─ Goals Tracker
  └─ Progress Charts
```

**NEW IA:** Cohesive daily journey reflecting human rhythms  
```
Daily Journey
  1. Morning Greeting (AI contextual greeting)
  2. Energy Check-In (emotional + physical state)
  3. Today's Guidance (AI-recommended action)
  4. Your Plan (what's happening today)
  5. Wellness Routine (5 core pillars)
  6. Progress Moments (encouragement, not metrics)
  7. Evening Reflection (wind-down, journaling)
```

### Screen Flow (Single Page with Progressive Disclosure)

```
┌─ PAGE: "TODAY" (page-today) ─────────────────────────┐
│                                                        │
│ [STICKY HEADER] Time of Day + Live Status            │
│                                                        │
│ [SECTION 1] GREETING                                  │
│   "Good morning, Arjun 🌅"                            │
│   "You're 8 days of showing up strong"                │
│                                                        │
│ [SECTION 2] ENERGY CHECK-IN (Low Friction)            │
│   "Before we go further — how's your energy?"         │
│   [Mood Options: Low, Neutral, Good, Amazing]         │
│                                                        │
│ [SECTION 3] TODAY'S GUIDANCE (AI Primary Card)        │
│   └─ Coach-generated next-best-action                 │
│   └─ Reasoning ("Your energy is high...")             │
│   └─ Clear primary CTA ("Let's Go" / "Tell Me More")  │
│                                                        │
│ [SECTION 4] YOUR PLAN (Today's Activities)            │
│   ├─ Coach Plan items (what coach recommends)         │
│   ├─ Duration + priority indicators                   │
│   └─ Simple checkoff (no pressure)                    │
│                                                        │
│ [SECTION 5] WELLNESS ROUTINE PILLARS (5 Items)        │
│   ├─ Hydration, Sleep, Nutrition, Movement, Mindful   │
│   └─ Quick status indicators                          │
│                                                        │
│ [SECTION 6] PROGRESS MOMENTS                          │
│   ├─ Habit streak (encouragement tone)                │
│   └─ Weekly progress (soft, not pushy)                │
│                                                        │
│ [SECTION 7] EVENING REFLECTION (Progressive Reveal)   │
│   ├─ "How did today feel?"                            │
│   └─ Quick reflection prompt                          │
│                                                        │
└────────────────────────────────────────────────────────┘
```

### Navigation Redesign

**OLD:** Bottom navbar with [Stats] [Goals] [Profile] [Settings]  
**NEW:** Simplified bottom navbar  
```
Navigation (Sticky Bottom Bar):
├─ Today (home icon) — Daily coaching view [PRIMARY]
├─ You (profile icon) — Personal profile & settings
├─ Journey (chart icon) — Weekly/monthly trends
└─ Check-In (chat icon) — Multi-stage reflection flow
```

---

## 3️⃣ Comprehensive Naming Table

### HTML Class / ID Names

| OLD | NEW | Purpose | Type |
|---|---|---|---|
| `page-home` | `page-today` | Main dashboard page | ID |
| `metric-val` | `focus-metric` | Large numeric display | Class |
| `streak-badge` | `habit-streak` | Celebration indicator | Class |
| `section-card` | `guidance-card` | Primary content card | Class |
| `mood-row` | `emotional-checkin` | Mood/energy selector | Class |
| `progMental` | `wellness-routine-progress` | Routine completion tracker | ID |
| `activity-log` | `coach-plan` | Daily activities list | ID |
| `stats-dashboard` | `daily-snapshot` | Metrics overview | ID |
| `btn-track` | `btn-action` | Primary CTA | Class |
| `goal-item` | `plan-item` | Activity/task item | Class |
| `progress-bar` | `progress-fill` | Progress indicator | Class |
| `user-profile` | `user-identity` | User context section | Class |
| `score-board` | `journey-milestone` | Achievement badge | Class |
| `workout-card` | `coaching-card` | Single coach recommendation | Class |
| `timer-badge` | `duration-hint` | Time indicator | Class |

### CSS Variable / Token Names

**OLD:**
```css
--primary-color: #ff6b6b;
--success-color: #51cf66;
--card-padding: 16px;
--border-radius: 8px;
```

**NEW:**
```css
--accent: #14b8a6;           /* coaching guidance color */
--surface: #ffffff;           /* card backgrounds */
--emphasis: #f59e0b;         /* streak/celebration */
--calm-text: #64748b;        /* supportive messaging */
--border-subtle: #f1f5f9;    /* low-friction UI */
--rhythm-breathing: 3s;      /* ambient motion timing */
--motion-affirmation: 0.4s;  /* confirmation feedback */
```

### JavaScript Variable / Function Names

| OLD | NEW | Purpose |
|---|---|---|
| `trackWorkout()` | `logCoachingAction()` | Record completed activity |
| `calculateStreak()` | `calculateConsistency()` | Track showing-up pattern |
| `getPerformanceScore()` | `getWellnessContext()` | Fetch emotional + behavioral data |
| `submitGoal()` | `setIntention()` | Record daily intention |
| `updateMetrics()` | `refreshContext()` | Refresh coaching context |
| `getAchievements()` | `getMilestones()` | Fetch positive moments |
| `compareStats()` | `reflectOnProgress()` | Provide non-comparative feedback |
| `userLevel` | `userJurney` | User progression state |
| `motivationScore` | `readinessScore` | Contextual readiness (0-100) |
| `performanceMode` | `coachingMode` | App behavior mode |

### API Endpoint / Service Names

| OLD | NEW | Purpose |
|---|---|---|
| `/api/fitness/stats` | `/api/wellness/context` | Fetch emotional + behavioral state |
| `/api/goals/track` | `/api/coaching/action` | Record completed action |
| `/api/user/achievements` | `/api/milestones/today` | Fetch encouragement prompts |
| `/api/performance/compare` | `/api/reflection/insights` | Provide non-comparative reflection |

---

## 4️⃣ UI Copy & Messaging Overhaul

### Header/Navigation Labels

| Section | OLD | NEW | Tone |
|---|---|---|---|
| Main Page Title | "My Fitness Dashboard" | "Today" | Simple, present |
| Profile Section | "Profile" | "You" | Personal, intimate |
| Progress View | "Progress" | "Journey" | Reflective, journey-oriented |
| Historical View | "History" | "Reflections" | Narrative, not clinical |
| Settings | "Settings" | "Preferences" | Collaborative, not commanding |

### Primary CTAs

| Context | OLD | NEW | Why |
|---|---|---|---|
| Start activity | "Start Workout" | "Let's Go" | Warmth, partnership |
| Log completion | "Complete" | "That Counts!" | Affirmation, not transactional |
| Dismiss feeling low | "Push Through" | "Take It Easy" | Compassion, self-care |
| Create goal | "Create Goal" | "What Matters Today?" | Intention-first, not prescription |
| Miss a day | "Failed" / "Retry" | "Tomorrow's Fresh" | Hope, not judgment |

### Empty States & Prompts

| Scenario | OLD | NEW |
|---|---|---|
| No activities today | "You have no workouts scheduled." | "No plan yet? Let's create one together." |
| Low energy | "Energy is low. Rest not recommended." | "Your energy feels low. Rest could be exactly right." |
| First time | "Welcome! Set your goals." | "Welcome. Let's start with how you're feeling." |
| Mid-day check-in | "Keep going to hit today's target!" | "How are you feeling right now?" |
| End of day | "1 goal missed!" | "Well done showing up today. What did you learn?" |

### Coach Messages (AI-Generated Examples)

**Morning Greeting:**
```
"Good morning! ☀️
You're 8 days of showing up for yourself.
Today feels like a day for [activity]. Your energy would love it.
What do you think?"
```

**Midday Nudge:**
```
"Hey — quick check-in.
Your plan is to do [activity] soon.
Energy-wise, you mentioned you're running at about 60%.
That's perfect for steady movement. Still interested?"
```

**Evening Reflection:**
```
"How'd today feel?

You moved your body, you checked in with yourself, you showed up.
That's consistency in action.

What's one thing that went well?"
```

**Barrier Acknowledgment:**
```
"I see you mentioned [barrier] earlier.
That's real. A lot of people hit that.
Here's the thing: [alternative approach].
Worth trying?"
```

---

## 5️⃣ Motion & Interaction Design Principles

### 1. **Ambient Breathing Motion** (Calm, Present)

**Use:** Subtle background movement on key coaching cards  
**Timing:** 4-6 second cycles (respiratory rhythm)  
**CSS:**
```css
.coaching-card {
  animation: breathe 4s ease-in-out infinite;
}

@keyframes breathe {
  0%, 100% { transform: scale(1); opacity: 0.95; }
  50% { transform: scale(1.01); opacity: 1; }
}
```
**Purpose:** Signals "the coach is present and attentive"

---

### 2. **Affirmation Feedback** (Warmth on Interaction)

**Use:** When user completes an action or makes a selection  
**Timing:** 0.3-0.5s smooth motion + haptic (if available)  
**CSS:**
```css
.plan-item.completed {
  animation: confirm 0.4s cubic-bezier(0.34, 1.2, 0.64, 1);
}

@keyframes confirm {
  0% { transform: scale(0.95); opacity: 0.8; }
  50% { transform: scale(1.08); background: var(--accent-light); }
  100% { transform: scale(1); opacity: 1; }
}
```
**Purpose:** Celebratory but calm confirmation ("you did good")

---

### 3. **Progressive Reveal** (Reduce Cognitive Load)

**Use:** Show sections as user scrolls / interacts  
**Timing:** Staggered 0.15s between sections  
**CSS:**
```css
.section-container {
  animation: reveal 0.6s ease-out forwards;
  opacity: 0;
}

.section-container:nth-child(1) { animation-delay: 0s; }
.section-container:nth-child(2) { animation-delay: 0.15s; }
.section-container:nth-child(3) { animation-delay: 0.3s; }

@keyframes reveal {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}
```
**Purpose:** Non-overwhelming introduction of features

---

### 4. **Attention Steering** (Guided Focus)

**Use:** Highlight the primary action with subtle glow  
**Timing:** Soft pulse every 4 seconds  
**CSS:**
```css
.coaching-card .btn-primary {
  animation: gentle-pulse 4s ease-in-out infinite;
}

@keyframes gentle-pulse {
  0%, 100% { box-shadow: 0 4px 12px rgba(20, 184, 166, 0.25); }
  50% { box-shadow: 0 8px 24px rgba(20, 184, 166, 0.4); }
}
```
**Purpose:** Draw eye to next-best-action without pressure

---

### 5. **Guided Transitions** (Smooth State Changes)

**Use:** Smooth color/state transitions on hover/focus  
**Timing:** 0.2-0.3s  
**CSS:**
```css
.emotional-checkin button {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.emotional-checkin button:hover {
  background: var(--accent-bg);
  border-color: var(--accent);
  transform: translateY(-2px);
}
```
**Purpose:** Responsive, human-feeling interaction

---

### Motion Summary Table

| Principle | Timing | Use Case | CSS Animation |
|---|---|---|---|
| Breathing | 4-6s | Coach card present | `scale + opacity` cycle |
| Affirmation | 0.3-0.5s | Task completion | `scale + color burst` |
| Progressive | 0.15s stagger | Page load | `slide-up + fade` |
| Attention | 4s pulse | Primary CTA | `box-shadow glow` |
| Transition | 0.2-0.3s | Hover states | `smooth property change` |

---

## 6️⃣ Behavioral UX & Habit-Forming Principles

### 1. **Goal-Gradient Effect** (Motivation Through Milestones)

**Problem:** Real-time progress makes goals feel far away  
**Solution:** Break journey into micro-milestones

**Implementation:**
```html
<!-- Instead of: "23 of 30 days to goal" -->
<!-- Show: -->
<div class="milestone-progress">
  <div class="milestone-step completed">✓ Week 1</div>
  <div class="milestone-step completed">✓ Week 2</div>
  <div class="milestone-step active">○ Week 3 (You Are Here)</div>
  <div class="milestone-step pending">Week 4</div>
</div>
```

**UI Behavior:**
- Celebrate completed micro-milestones immediately
- Show "You are here" without pressure about future steps
- Message: "You've completed 2 weeks. One week at a time is how we get there."

---

### 2. **Progressive Disclosure** (Reduce Decision Fatigue)

**Problem:** Dashboard overwhelms with parallel metrics  
**Solution:** Reveal features as user demonstrates readiness

**Implementation Timeline:**
```
0s    → "Good morning" greeting
2s    → Energy check-in revealed
5s    → Today's guidance revealed
8s    → Plan items revealed
12s   → Wellness routine revealed
15s+  → Advanced features (reflection, trends)
```

**UI Behavior:**
```css
.section-container {
  max-height: 0;
  overflow: hidden;
  animation: expand 0.6s ease-out forwards;
}

@keyframes expand {
  from { max-height: 0; opacity: 0; }
  to { max-height: 800px; opacity: 1; }
}
```

---

### 3. **Low-Friction Check-Ins** (Frictionless Data Collection)

**Problem:** Form fields feel clinical, delay engagement  
**Solution:** Conversational, minimal interactions

**Implementation:**
```html
<!-- Instead of: dropdown menus, text fields -->
<!-- Use: -->
<div class="mood-selector">
  <button class="mood-btn" data-mood="low">😔 Low Energy</button>
  <button class="mood-btn" data-mood="neutral">😐 Okay</button>
  <button class="mood-btn" data-mood="good">🙂 Good</button>
  <button class="mood-btn" data-mood="great">🤩 Amazing</button>
</div>
```

**UI Behavior:**
- Single-click selection
- No "submit" button (implicit)
- Optional, not mandatory
- Tone: "Just checking in — no wrong answer"

---

### 4. **Positive Reinforcement** (Celebration Without Pressure)

**Problem:** Gamification creates shame for missing days  
**Solution:** Celebrate effort patterns, not perfection

**Implementation:**

OLD Message:
```
"Consistency: 92% | Missed: 1 day"
```

NEW Message:
```
"You showed up 5 out of 6 days.
That's you being real about life AND staying committed.
That's the pattern that matters."
```

**UI Behavior:**
- Show streaks as "days showing up" (not "days without missing")
- Celebrate consistency patterns (e.g., "You move every Tuesday — that's your signal")
- Reframe gaps as data ("Life happened — that's okay, let's learn from it")

---

### 5. **Contextual Nudging** (Just-Right Timing)

**Problem:** Generic reminders feel spammy  
**Solution:** AI-powered nudges based on user context

**Implementation:**

```javascript
function shouldNudge(userContext) {
  // Only nudge if:
  // - User has energy to engage (readinessScore > 40)
  // - It's 2-3 activities behind plan (not overwhelming)
  // - It's been 4+ hours since last activity
  // - Tone matches time of day
  
  if (userContext.readinessScore > 40 &&
      timesSinceLast > 4 && 
      activitiesBehind === 2) {
    return makeContextualNudge(userContext);
  }
}

function makeContextualNudge(context) {
  const timeOfDay = getTimeOfDay(); // "afternoon", "evening"
  const recentMood = context.lastMood; // "good", "low", etc.
  
  if (timeOfDay === "afternoon" && recentMood === "low") {
    return "Your energy dipped earlier. A 10-min walk might reset it.";
  } else if (timeOfDay === "evening" && recentMood === "good") {
    return "Your energy's still high. Perfect time for that [activity].";
  }
}
```

---

### 6. **Streaks as Encouragement, Not Pressure** (Reframe Consistency)

**Problem:** Streaks create fear of breaking chain  
**Solution:** Celebrate the pattern, not perfection

**Implementation:**

```html
<!-- OLD: "33 DAYS — DON'T LOSE IT" -->

<!-- NEW: -->
<div class="habit-celebration">
  <div class="streak-icon">🔥</div>
  <div class="streak-text">
    <strong>33 Days</strong>
    <span>of showing up for yourself</span>
  </div>
  <div class="streak-message">
    Your consistency is real. Rest or challenge — both count.
  </div>
</div>
```

**UI Behavior:**
- Reset language: "Rest is part of the pattern"
- If user misses a day: "You broke the numerical streak. But you didn't break yourself. Let's try again today."
- Show multiple streaks (e.g., "Check-in consistency: 27 days", "Reflection streak: 15 days")

---

### Summary: Habit Principles in UI

| Principle | OLD UX | NEW UX | Implementation |
|---|---|---|---|
| Goal-Gradient | Long # to goal | Micro-milestones | Visual timeline with "You Are Here" |
| Progressive | All cards at once | Staggered reveal | `animation-delay` on sections |
| Low-Friction | Forms + submit | Single-click options | Button grid, implicit submit |
| Reinforce | "Days Without Missing" | "Days Showing Up" | Message reframing, color/emoji |
| Nudging | Generic reminders | Context-aware prompts | JS logic checking readiness + time |
| Streaks | "Don't Break It!" | "You're Building Something" | Supportive copy, multiple streak types |

---

## 7️⃣ Implementation-Ready Component Definitions

### Component 1: `CoachGreeting` (Top of Page)

**Purpose:** Set tone, contextualize time of day, build connection  
**Data Inputs:**
- `userName`: string
- `dayNumber`: int (days showing up)
- `timeOfDay`: "morning" | "afternoon" | "evening"
- `currentMood`: "low" | "neutral" | "good" | "amazing"

**HTML Structure:**
```html
<div class="coach-greeting" role="banner">
  <div class="greeting-emoji">🌅</div>
  <p class="greeting-label">Good Morning</p>
  <h1 class="greeting-title">Welcome back, Arjun</h1>
  <p class="greeting-sub">
    You're <strong>8 days</strong> of showing up for yourself.
    Let's see what today brings.
  </p>
</div>
```

**CSS:**
```css
.coach-greeting {
  margin-bottom: 2rem;
  padding: 1.5rem 0;
  text-align: center;
  animation: reveal 0.6s ease-out;
}

.greeting-emoji {
  font-size: 3rem;
  margin-bottom: 0.5rem;
  animation: breathe 4s ease-in-out infinite;
}

.greeting-title {
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1.2;
}

.greeting-sub {
  font-size: 1rem;
  color: var(--calm-text);
  line-height: 1.6;
  max-width: 500px;
  margin: 1rem auto 0;
}
```

---

### Component 2: `EnergyCheckIn` (Conversational)

**Purpose:** Low-friction emotional + physical state capture  
**Data Inputs:**
- `onMoodSelect`: callback function
- `currentMood`: string (for pre-selection)

**HTML Structure:**
```html
<div class="energy-checkin" id="emotional-checkin">
  <p class="checkin-prompt">How's your energy right now?</p>
  <div class="checkin-options">
    <button class="mood-btn" data-mood="low" aria-label="Low energy">
      <span class="mood-emoji">😔</span>
      <span class="mood-label">Low</span>
    </button>
    <button class="mood-btn" data-mood="neutral" aria-label="Neutral energy">
      <span class="mood-emoji">😐</span>
      <span class="mood-label">Neutral</span>
    </button>
    <button class="mood-btn" data-mood="good" aria-label="Good energy">
      <span class="mood-emoji">🙂</span>
      <span class="mood-label">Good</span>
    </button>
    <button class="mood-btn" data-mood="amazing" aria-label="Amazing energy">
      <span class="mood-emoji">🤩</span>
      <span class="mood-label">Amazing</span>
    </button>
  </div>
</div>
```

**JavaScript Behavior:**
```javascript
class EnergyCheckIn {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.setupButtons();
  }

  setupButtons() {
    this.container.querySelectorAll('.mood-btn').forEach(btn => {
      btn.addEventListener('click', () => this.selectMood(btn));
    });
  }

  selectMood(button) {
    // Remove previous selection
    this.container.querySelectorAll('.mood-btn').forEach(b => {
      b.classList.remove('selected');
    });
    
    // Add selection with animation
    button.classList.add('selected');
    this.triggerAffirmationFeedback(button);
    
    // Send to API
    const mood = button.dataset.mood;
    this.reportMood(mood);
  }

  triggerAffirmationFeedback(button) {
    button.animate([
      { transform: 'scale(1)', opacity: 1 },
      { transform: 'scale(1.15)', opacity: 0.8 },
      { transform: 'scale(1)', opacity: 1 }
    ], { duration: 400, easing: 'ease-out' });
  }

  reportMood(mood) {
    fetch('/api/wellness/emotional-checkin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mood, timestamp: new Date() })
    }).catch(err => console.error('Mood check-in failed:', err));
  }
}
```

---

### Component 3: `CoachingCard` (Primary AI Recommendation)

**Purpose:** Present today's AI-recommended next-best-action with reasoning  
**Data Inputs:**
- `title`: string
- `message`: string (reasoning)
- `primaryAction`: { label, callback }
- `secondaryAction`: { label, callback }
- `urgency`: "gentle" | "moderate" | "encouraging"

**HTML Structure:**
```html
<div class="coaching-card focus-card accent">
  <div class="coaching-header">
    <span class="coaching-label">Today's Guidance</span>
    <span class="coaching-ai-badge">AI Coach</span>
  </div>
  
  <h2 class="coaching-title">Start with Movement That Feels Good</h2>
  
  <p class="coaching-message">
    Your energy is strong today. Instead of pushing hard, let's try 
    something balanced: 30 minutes of what you enjoy, then recovery.
    This compounds your wins without burnout.
  </p>
  
  <div class="coaching-actions">
    <button class="btn-primary action-btn" data-action="accept">
      Let's Go 💪
    </button>
    <button class="btn-secondary action-btn" data-action="details">
      Tell Me More
    </button>
  </div>
  
  <div class="coaching-footer">
    <p class="coaching-context">
      <small>Based on your energy, past patterns, and what matters to you</small>
    </p>
  </div>
</div>
```

**CSS:**
```css
.coaching-card {
  background: linear-gradient(135deg, var(--accent-bg), rgba(255, 255, 255, 0.5));
  border: 2px solid var(--accent);
  border-radius: 20px;
  padding: 2rem;
  margin-bottom: 2.5rem;
  position: relative;
  overflow: hidden;
  animation: breathe 4s ease-in-out infinite;
}

.coaching-card::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(20, 184, 166, 0.1), transparent);
  border-radius: 50%;
  pointer-events: none;
}

.coaching-label {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--accent);
}

.coaching-ai-badge {
  display: inline-block;
  font-size: 0.65rem;
  background: var(--accent);
  color: white;
  padding: 0.3rem 0.7rem;
  border-radius: 12px;
  font-weight: 600;
  margin-left: 0.8rem;
}

.coaching-title {
  font-size: 1.6rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0.8rem 0;
}

.coaching-message {
  font-size: 0.95rem;
  line-height: 1.8;
  color: #475569;
  margin-bottom: 1.5rem;
}

.coaching-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.coaching-footer {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(20, 184, 166, 0.2);
}

.coaching-context {
  color: var(--calm-text);
  font-size: 0.8rem;
  font-style: italic;
}
```

---

### Component 4: `CoachPlan` (Today's Activities)

**Purpose:** Simple checklist of recommended activities, not overwhelming  
**Data Inputs:**
- `items`: array of { id, name, coach, duration, completed }

**HTML Structure:**
```html
<div class="coach-plan-section" id="coach-plan">
  <h2 class="section-title">🎯 Coach Plan</h2>
  
  <div class="plan-items">
    <div class="plan-item" data-plan-id="plan-001">
      <button class="plan-checkbox" aria-label="Mark as done"></button>
      <div class="plan-info">
        <div class="plan-name">Morning Strength</div>
        <div class="plan-meta">with Coach Alex</div>
      </div>
      <div class="plan-time">45 min</div>
    </div>
    
    <div class="plan-item" data-plan-id="plan-002">
      <button class="plan-checkbox" aria-label="Mark as done"></button>
      <div class="plan-info">
        <div class="plan-name">Midday Walk</div>
        <div class="plan-meta">Solo</div>
      </div>
      <div class="plan-time">15 min</div>
    </div>
  </div>
</div>
```

**JavaScript:**
```javascript
class CoachPlan {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.setupCheckboxes();
  }

  setupCheckboxes() {
    this.container.querySelectorAll('.plan-item').forEach(item => {
      const checkbox = item.querySelector('.plan-checkbox');
      checkbox.addEventListener('click', (e) => {
        e.preventDefault();
        this.togglePlanItem(item);
      });
    });
  }

  togglePlanItem(item) {
    const isCompleted = item.classList.toggle('completed');
    
    // Affirmation animation
    if (isCompleted) {
      item.animate([
        { transform: 'scale(1)', opacity: 1 },
        { transform: 'scale(1.05)', background: 'var(--accent-bg)' },
        { transform: 'scale(1)', opacity: 1 }
      ], { duration: 400 });
      
      this.showAffirmationMessage(item);
    }
    
    // Log to API
    const planId = item.dataset.planId;
    this.logCompletion(planId, isCompleted);
  }

  showAffirmationMessage(item) {
    const messages = [
      "That counts! 🎯",
      "You're building something. 💪",
      "Progress in action. ✓",
      "Well done. 🌟"
    ];
    
    const msg = messages[Math.floor(Math.random() * messages.length)];
    
    // Show toast or inline message
    const toast = document.createElement('div');
    toast.className = 'affirmation-toast';
    toast.textContent = msg;
    item.appendChild(toast);
    
    setTimeout(() => toast.remove(), 2000);
  }

  logCompletion(planId, completed) {
    fetch('/api/wellness/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ planId, completed, timestamp: new Date() })
    }).catch(err => console.error('Plan logging failed:', err));
  }
}
```

---

### Component 5: `WellnessRoutine` (5-Pillar System)

**Purpose:** Show wellness foundations at a glance, not metric-heavy  
**Data Inputs:**
- `pillars`: array of { name, emoji, status }

**HTML Structure:**
```html
<div class="wellness-routine-progress">
  <h2 class="section-title">🧘 Daily Wellness Routine</h2>
  
  <div class="routine-pillars">
    <div class="pillar" data-pillar="hydration">
      <div class="pillar-emoji">💧</div>
      <div class="pillar-name">Hydration</div>
      <div class="pillar-status">On track</div>
      <div class="pillar-indicator"></div>
    </div>
    
    <div class="pillar" data-pillar="sleep">
      <div class="pillar-emoji">😴</div>
      <div class="pillar-name">Sleep</div>
      <div class="pillar-status">8h 24m</div>
      <div class="pillar-indicator"></div>
    </div>
    
    <!-- nutrition, movement, mindfulness -->
  </div>
</div>
```

---

### Component 6: `HabitStreak` (Celebration, Not Pressure)

**Purpose:** Show consistency pattern with supportive language  
**Data Inputs:**
- `dayCount`: int
- `message`: string (contextual)

**HTML Structure:**
```html
<div class="habit-celebration">
  <div class="streak-icon">🔥</div>
  <div class="streak-content">
    <strong class="streak-count">33 Days</strong>
    <p class="streak-message">
      of showing up for yourself. Rest or challenge — both count.
    </p>
  </div>
  <button class="streak-detail-btn" aria-label="See more about your streak">
    →
  </button>
</div>
```

**CSS:**
```css
.habit-celebration {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: rgba(245, 158, 11, 0.08);
  border: 1px solid rgba(245, 158, 11, 0.3);
  border-radius: 16px;
  margin: 1.5rem 0;
}

.streak-icon {
  font-size: 1.8rem;
  animation: gentle-pulse 3s ease-in-out infinite;
}

.streak-count {
  display: block;
  font-size: 1.3rem;
  font-weight: 700;
  color: #b45309;
}

.streak-message {
  font-size: 0.85rem;
  color: #92400e;
  line-height: 1.5;
  margin-top: 0.3rem;
}
```

---

## 8️⃣ API Integration Points

### Endpoints to Call

| Endpoint | When | Purpose | Response |
|---|---|---|---|
| `GET /api/wellness/context` | Page load | Fetch user state, mood, energy | `{ mood, energy, readiness, lastCheckIn }` |
| `POST /api/wellness/emotional-checkin` | Energy selection | Record mood/energy | `{ savedAt, coachingAdjustment }` |
| `GET /api/wellness/coach-card` | After check-in | Fetch AI recommendation | `{ title, message, action, reasoning }` |
| `GET /api/wellness/coach-plan` | Page load | Fetch today's activities | `{ items: [...], summary }` |
| `POST /api/wellness/action` | Plan item clicked | Log completion | `{ logged, feedback }` |
| `GET /api/milestones/today` | After action | Get encouragement | `{ message, milestone }` |
| `POST /api/reflection/evening` | Evening check-in | Log evening reflection | `{ saved, insight }` |

---

## 9️⃣ Implementation Checklist

### HTML/Structure Changes
- [ ] Rename `page-home` to `page-today`
- [ ] Replace "Fitness Dashboard" title with "Today"
- [ ] Reorder sections: greeting → check-in → guidance → plan → routine → progress → reflection
- [ ] Create `coaching-card` as focal point (gradient bg, 2px accent border, breathing animation)
- [ ] Replace "Activity Summary" with "Today's Snapshot"
- [ ] Replace "Workout Log" with "Coach Plan"
- [ ] Create low-friction mood selector (4 emoji buttons)
- [ ] Add "Wellness Routine" 5-pillar section
- [ ] Rename streak display to `habit-celebration`

### CSS/Styling Changes
- [ ] Update CSS variables: `--accent`, `--surface`, `--calm-text`, `--rhythm-breathing`
- [ ] Add `@keyframes breathe` (4s ambient animation)
- [ ] Add `@keyframes confirm` (0.4s affirmation feedback)
- [ ] Add `@keyframes reveal` (0.6s staggered progressive disclosure)
- [ ] Add `@keyframes gentle-pulse` (4s attention steering)
- [ ] Create `.coaching-card` styling (gradient, glow effect)
- [ ] Update button styling (remove gamification, add warmth)
- [ ] Add transitional states (all 0.2-0.3s)

### JavaScript Changes
- [ ] Refactor `.onclick` handlers to use class-based components
- [ ] Create `EnergyCheckIn` class for low-friction mood selection
- [ ] Create `CoachPlan` class for plan item interaction
- [ ] Add `showAffirmationMessage()` function for completions
- [ ] Update API calls to use new endpoints (`/wellness/`, not `/fitness/`)
- [ ] Add context-aware nudging logic in `shouldNudge()`
- [ ] Implement progressive disclosure with animation delays
- [ ] Add emotional state to all API payloads

### Content/Copy Changes
- [ ] Rewrite all headings (see Section 4)
- [ ] Replace CTAs: "Start Workout" → "Let's Go"
- [ ] Update coach messages (see Section 4 examples)
- [ ] Reframe empty states (see Section 4)
- [ ] Update all tone: remove performance language, add supportive language
- [ ] Add contextual helper text on each section
- [ ] Rewrite streak language (celebration, not pressure)

### Backend API Changes
- [ ] Update endpoints to return coaching context (not just metrics)
- [ ] Add AI message generation to `CoachingEngine`
- [ ] Update response format: include reasoning, context, affirmation
- [ ] Ensure emotional state is captured and considered
- [ ] Add readiness score calculation

---

## 🔟 File Structure After Redesign

```
/home/ravi-kiran/Documents/Trail/
├── public/
│   ├── wellness-companion.html        [NEW - comprehensive redesign]
│   ├── wellness-companion.css         [NEW - all motion/styling]
│   ├── wellness-companion.js          [NEW - class-based components]
│   └── index.html                     [Keep for API testing]
├── src/
│   ├── services/
│   │   ├── CoachingEngine.js          [Update messaging]
│   │   ├── ContextEngine.js           [Add readiness calc]
│   │   ├── RecommendationLayer.js     [Enhance with reasoning]
│   │   └── CheckInFlowService.js      [Keep as-is]
│   ├── models/
│   │   └── UserState.js               [Add emotional context]
│   └── api/
│       └── wellnessRoutes.js          [Update response format]
├── WELLNESS_REDESIGN_SPEC.md          [THIS FILE]
└── server-new.js                      [Update with new routes]
```

---

## 🎯 Success Metrics

### Before Redesign (Performance Dashboard)
- User experience: task-oriented, metric-heavy, gamified
- Language: performance, achievement, competition
- Interaction: transactional, instant gratification
- Tone: clinical, robotic

### After Redesign (AI Wellness Companion)
- User experience: journey-oriented, coaching-first, compassionate
- Language: supportive, growth-focused, non-comparative
- Interaction: conversational, progressive, affirmative
- Tone: warm, intelligent, human-centered

**Success = User feels like they have a caring, intelligent partner in their wellness journey, not a performance tracker.**

---

**End of Specification**

This spec is implementation-ready. Each component, CSS pattern, and JavaScript behavior can be directly applied to your HTML/CSS/JS stack. Start with the Component Definitions (Section 7) and Implementation Checklist (Section 9) for fastest execution.
