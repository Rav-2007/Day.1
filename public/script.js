// ──────────────────────────────────────────────────────────────
// AI Coach - Intelligent Presence Throughout Interface
// ──────────────────────────────────────────────────────────────
class AICoach {
  constructor() {
    this.userState = {
      energy: 'neutral',
      mood: null,
      streak: 8,
      completionRate: 0.92,
      recentActivities: ['strength', 'walk']
    };
    this.conversationHistory = [];
  }

  // Initialize AI presence on page load
  async initialize(userData, todayData) {
    this.updateUserState(userData, todayData);
    this.showAIContext(userData);
    this.setupReflectiveInsights();
  }

  updateUserState(userData, todayData) {
    if (todayData) {
      this.userState.streak = todayData.streak || 8;
      this.userState.completionRate = todayData.completionRate || 0.92;
    }
  }

  // Show AI's understanding of the user's patterns
  showAIContext(userData) {
    const contextInsights = this.analyzeUserPatterns(userData);
    const contextEl = document.getElementById('ai-context-message');
    if (contextEl) {
      contextEl.textContent = contextInsights;
    }
  }

  analyzeUserPatterns(userData) {
    const insights = [
      "I've noticed you're most energized for morning workouts. Let's lean into that.",
      "Your consistency tells me discipline matters to you. Rest days honor that too.",
      "You value flexibility in your routine — I won't be rigid with suggestions.",
      "Your patterns show you thrive with variety. Let's mix it up today.",
      "I'm learning what 'feeling good' means for you. It's not one thing.",
      "You're building momentum. Each day shapes what comes next."
    ];
    return insights[Math.floor(Math.random() * insights.length)];
  }

  // Emotionally aware responses to energy check-in
  respondToEnergy(energy) {
    const emotionalResponses = {
      low: {
        tone: 'gentle',
        message: "Your energy is telling you something. Let's listen to that today. Gentle movement, rest, or simply being present — all count as progress.",
        toneShift: "A lower-energy day is often when we learn about true self-care.",
        suggestions: ['rest', 'reflection', 'gentle-movement']
      },
      neutral: {
        tone: 'balanced',
        message: "Steady energy is a gift. Today is built for balance — structured goals with flexibility to adapt.",
        toneShift: "Neutral energy is the perfect foundation for sustainable practice.",
        suggestions: ['balanced-workout', 'outdoor-time', 'focused-work']
      },
      good: {
        tone: 'encouraging',
        message: "You're in a solid place. Today's a good day for intention — something that challenges or nourishes you.",
        toneShift: "Good energy often means you're in alignment with what matters.",
        suggestions: ['focused-activity', 'challenge', 'connect']
      },
      amazing: {
        tone: 'celebratory',
        message: "Amazing energy doesn't come every day. Channel it wisely — toward what will feel good to reflect on tonight.",
        toneShift: "Amazing energy is a resource to steward, not a race to sprint.",
        suggestions: ['ambitious-goal', 'deep-work', 'create']
      }
    };

    const response = emotionalResponses[energy] || emotionalResponses.neutral;
    this.userState.energy = energy;
    this.showToneShift(response);
    return response;
  }

  // Display AI's adaptive tone shift
  showToneShift(response) {
    const toneShiftEl = document.getElementById('coaching-tone-shift');
    const toneShiftMsg = document.getElementById('tone-shift-message');
    
    if (toneShiftEl && toneShiftMsg && response.toneShift) {
      toneShiftMsg.textContent = response.toneShift;
      toneShiftEl.style.display = 'block';
    }
  }

  // Generate contextual AI suggestions based on state
  suggestNextActions() {
    const suggestions = this.generateContextualSuggestions();
    const container = document.getElementById('suggestions-container');
    
    if (container) {
      container.innerHTML = suggestions.map((suggestion, idx) => `
        <div class="suggestion-card" onclick="handleSuggestionClick('${suggestion.id}', '${idx}')">
          <div class="suggestion-emoji">${suggestion.emoji}</div>
          <div class="suggestion-name">${suggestion.name}</div>
          <div class="suggestion-reason">${suggestion.reason}</div>
        </div>
      `).join('');
    }
  }

  generateContextualSuggestions() {
    const baseEnergy = this.userState.energy;
    const suggestionsByEnergy = {
      low: [
        { id: 'rest', emoji: '🛌', name: 'Rest Intentionally', reason: 'recovery builds strength' },
        { id: 'walk', emoji: '🚶', name: 'Gentle Walk', reason: 'movement without pressure' },
        { id: 'reflect', emoji: '📝', name: 'Reflection', reason: 'understand what you need' }
      ],
      neutral: [
        { id: 'balanced', emoji: '⚖️', name: 'Balanced Flow', reason: 'sustainable progress' },
        { id: 'outdoor', emoji: '🌳', name: 'Nature Time', reason: 'reset + movement' },
        { id: 'focus', emoji: '🎯', name: 'Focused Work', reason: 'harness steady energy' }
      ],
      good: [
        { id: 'challenge', emoji: '💪', name: 'Challenge', reason: 'push your edge' },
        { id: 'connect', emoji: '🤝', name: 'Connect', reason: 'share this energy' },
        { id: 'explore', emoji: '🧭', name: 'Explore New', reason: 'try something fresh' }
      ],
      amazing: [
        { id: 'ambitious', emoji: '🚀', name: 'Ambitious Goal', reason: 'channel peak energy' },
        { id: 'create', emoji: '✨', name: 'Create', reason: 'build something' },
        { id: 'inspire', emoji: '💫', name: 'Share Energy', reason: 'lift others up' }
      ]
    };

    return suggestionsByEnergy[baseEnergy] || suggestionsByEnergy.neutral;
  }

  // Set up reflective insights that appear at the right moments
  setupReflectiveInsights() {
    setTimeout(() => {
      const insight = this.generateInsight();
      if (insight) {
        this.showReflection(insight);
      }
    }, 4000); // Show after user has engaged with page
  }

  generateInsight() {
    const insights = [
      {
        emoji: '🌱',
        label: "I've noticed something...",
        message: "You've shown up 8 days in a row. That's not about perfection — it's about showing up for yourself. The garden grows one day at a time."
      },
      {
        emoji: '📊',
        label: "I've noticed something...",
        message: "Your consistency is 92%. That 8% is rest. Don't see it as gaps — see it as part of the rhythm."
      },
      {
        emoji: '💚',
        label: "I've noticed something...",
        message: "You often choose flexibility over intensity. It seems like you're learning what actually works for you, not what you think should."
      },
      {
        emoji: '🔄',
        label: "I've noticed something...",
        message: "Your mornings are your power hours. Instead of fighting that, let's build today around it."
      }
    ];
    return insights[Math.floor(Math.random() * insights.length)];
  }

  showReflection(insight) {
    const reflectionCard = document.getElementById('reflection-card');
    if (reflectionCard) {
      document.getElementById('reflection-emoji').textContent = insight.emoji;
      document.getElementById('reflection-message').textContent = insight.message;
      reflectionCard.style.display = 'flex';
    }
  }

  // Show AI's reasoning for recommendations
  showAIReasoning(reason) {
    const reasonEl = document.getElementById('ai-reasoning');
    if (reasonEl) {
      reasonEl.textContent = `💡 Why: ${reason}`;
      reasonEl.style.display = 'block';
    }
  }
}

// ──────────────────────────────────────────────────────────────
// Energy Check-in - Enhanced with Emotional Awareness
// ──────────────────────────────────────────────────────────────
class EnergyCheckIn {
  constructor(aiCoach) {
    this.container = document.getElementById('emotional-checkin');
    this.aiCoach = aiCoach;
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
    const mood = button.dataset.mood;

    // Log to API
    this.reportMood(mood);

    // Get emotionally aware response from AI
    const aiResponse = this.aiCoach.respondToEnergy(mood);
    
    // Update the adaptive coaching message
    this.updateAdaptiveMessage(aiResponse);
    
    // Show contextual suggestions based on energy
    this.aiCoach.suggestNextActions();
  }

  updateAdaptiveMessage(aiResponse) {
    const adaptiveEl = document.getElementById('coaching-adaptive');
    if (adaptiveEl) {
      adaptiveEl.textContent = aiResponse.message + ' 💚';
    }
  }

  reportMood(mood) {
    console.log('Mood selected:', mood);
    sessionStorage.setItem('currentMood', mood);
    fetch('/api/wellness/emotional-checkin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mood, timestamp: new Date().toISOString() })
    }).catch(err => console.error('Mood check-in failed:', err));
  }

  showContextualGuidance(mood) {
    const messages = {
      low: "Your energy is lower — perfect time for rest, gentle movement, or anything that nurtures you right now.",
      neutral: "Steady energy is ideal for balanced activity. Mix structured and flexible options.",
      good: "You've got solid energy today. Channel it toward what matters most to you.",
      amazing: "Amazing energy! Use it wisely. This is a great day for challenge or care — whatever you choose."
    };

    console.log('Coaching message:', messages[mood]);
  }
}

// ──────────────────────────────────────────────────────────────
// Coach Plan - Interaction & Affirmation (with AI awareness)
// ──────────────────────────────────────────────────────────────
class CoachPlan {
  constructor(aiCoach) {
    this.container = document.getElementById('coach-plan');
    this.aiCoach = aiCoach;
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

    if (isCompleted) {
      // Affirmation animation
      item.animate([
        { transform: 'scale(1)', opacity: 1 },
        { transform: 'scale(1.08)', backgroundColor: 'rgba(20, 184, 166, 0.15)' },
        { transform: 'scale(1)', opacity: 1 }
      ], { duration: 400, easing: 'ease-out' });

      // Update checkbox
      item.querySelector('.plan-checkbox').textContent = '✓';

      // Show affirmation toast
      this.showAffirmation(item);

      // Log to API
      this.logCompletion(item.dataset.planId, true);
    } else {
      item.querySelector('.plan-checkbox').textContent = '';
      
      // Show flexibility message for skipped items
      this.showFlexibilityMessage(item.querySelector('.plan-name').textContent);
      
      this.logCompletion(item.dataset.planId, false);
    }
  }

  showAffirmation(item) {
    const messages = [
      'That counts! 🎯',
      'You\'re building momentum. 💪',
      'Progress in action. ✓',
      'Well done. 🌟',
      'You showed up. 💚',
      'That\'s a win for today. 🌱',
      'You matter, and so does this step. 💫',
      'Keep going at your own pace. 🌊',
      'This is part of your story. 📖',
      'Every step forward is enough. ✨'
    ];

    const msg = messages[Math.floor(Math.random() * messages.length)];

    // Create toast
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(20, 184, 166, 0.95);
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 12px;
      font-weight: 600;
      font-size: 0.95rem;
      z-index: 999;
      pointer-events: none;
      backdrop-filter: blur(10px);
      animation: slideUp 0.4s cubic-bezier(0.34, 1.2, 0.64, 1) forwards;
    `;
    toast.textContent = msg;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideUp 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) reverse forwards';
      setTimeout(() => toast.remove(), 300);
    }, 1500);
  }

  showFlexibilityMessage(activityName) {
    const messages = [
      'Skipping is okay — you know what you need. 💚',
      'Rest is part of the practice. 🌿',
      'You can try this another time. 🌱',
      'Listening to yourself is the real strength. 💫'
    ];

    const msg = messages[Math.floor(Math.random() * messages.length)];

    // Create subtle toast (less prominent than completion)
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      bottom: 2rem;
      left: 50%;
      transform: translateX(-50%);
      background: rgba(113, 128, 150, 0.9);
      color: white;
      padding: 0.8rem 1.2rem;
      border-radius: 12px;
      font-weight: 500;
      font-size: 0.85rem;
      z-index: 999;
      pointer-events: none;
      backdrop-filter: blur(10px);
      animation: slideUp 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) forwards;
    `;
    toast.textContent = msg;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideUp 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) reverse forwards';
      setTimeout(() => toast.remove(), 300);
    }, 2000);
  }

  logCompletion(planId, completed) {
    console.log('Plan action:', { planId, completed });
    // TODO: Send to /api/wellness/action
    fetch('/api/wellness/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        planId,
        completed,
        timestamp: new Date().toISOString()
      })
    }).catch(err => console.error('Plan logging failed:', err));
  }
}

// ──────────────────────────────────────────────────────────────
// Global Action Logger
// ──────────────────────────────────────────────────────────────
function logAction(action) {
  console.log('Action:', action);
  // TODO: Send to /api/wellness/coaching-action
  fetch('/api/wellness/coaching-action', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action,
      timestamp: new Date().toISOString()
    })
  }).catch(err => console.error('Action logging failed:', err));
}

// ──────────────────────────────────────────────────────────────
// API Integration & Data Loading
// ──────────────────────────────────────────────────────────────

class WellnessDataManager {
  constructor() {
    this.userData = null;
    this.todayData = null;
    this.coachCard = null;
  }

  async loadUserData() {
    try {
      const res = await fetch('/api/user');
      const result = await res.json();
      this.userData = result.data;
      return result.data;
    } catch (err) {
      console.error('Failed to load user data:', err);
      return null;
    }
  }

  async loadTodayData() {
    try {
      const res = await fetch('/api/today');
      const result = await res.json();
      this.todayData = result.data;
      return result.data;
    } catch (err) {
      console.error('Failed to load today data:', err);
      return null;
    }
  }

  async loadCoachCard() {
    try {
      const res = await fetch('/api/wellness/coach-card');
      const result = await res.json();
      if (result.success) {
        this.coachCard = result.data;
        return result.data;
      }
    } catch (err) {
      console.error('Failed to load coach card:', err);
      return null;
    }
  }

  async loadAllData() {
    const [user, today, coach] = await Promise.all([
      this.loadUserData(),
      this.loadTodayData(),
      this.loadCoachCard()
    ]);
    return { user, today, coach };
  }
}

const dataManager = new WellnessDataManager();

// ──────────────────────────────────────────────────────────────
// UI Update Functions
// ──────────────────────────────────────────────────────────────

function updateGreeting(user, todayData) {
  if (user && user.name) {
    document.getElementById('greeting-name').textContent = `Welcome back, ${user.name.split(' ')[0]}`;
  }

  // Get time of day
  const hour = new Date().getHours();
  let timeEmoji = '☀️';
  let greeting = 'Good Morning';
  if (hour >= 12 && hour < 17) {
    timeEmoji = '☀️';
    greeting = 'Good Afternoon';
  } else if (hour >= 17) {
    timeEmoji = '🌙';
    greeting = 'Good Evening';
  }

  document.getElementById('greeting-emoji').textContent = timeEmoji;
  document.getElementById('greeting-label').textContent = greeting;

  // Update streak info
  const streak = todayData?.streak || 0;
  document.getElementById('streak-days').textContent = `${streak}-Day Streak`;
  document.getElementById('greeting-subtitle').innerHTML = 
    `${streak} days of showing up for yourself. Let's see what today brings. 🌱`;
}

function updateCoachCard(coachCard) {
  if (coachCard) {
    document.getElementById('coach-title').textContent = coachCard.title || 'Begin with Movement That Feels Right';
    document.getElementById('coach-message').textContent = coachCard.message || 
      'Your energy is bright today. Instead of pushing hard, we recommend something balanced.';
    document.getElementById('coach-context').textContent = coachCard.reasoning || 
      'Based on your energy, patterns, and what matters to you';
  }
}

function updateMetrics(todayData) {
  if (todayData) {
    document.getElementById('metric-steps').textContent = (todayData.steps || 8500).toLocaleString();
    document.getElementById('metric-active').textContent = todayData.activeMinutes || 64;
    document.getElementById('metric-energy').textContent = '8/10';

    const stepsProgress = ((todayData.steps || 8500) / (todayData.stepsGoal || 10000) * 100).toFixed(0);
    const activeProgress = ((todayData.activeMinutes || 64) / (todayData.activeMinutesGoal || 90) * 100).toFixed(0);

    document.getElementById('metric-steps-insight').textContent = 
      stepsProgress >= 85 ? '✓ Getting close to goal' : `${stepsProgress}% of daily goal`;
    document.getElementById('metric-active-insight').textContent = 
      `${todayData.activeMinutes || 64} of ${todayData.activeMinutesGoal || 90} min`;

    // Get energy message
    const mood = sessionStorage.getItem('currentMood') || 'good';
    const energyMessages = {
      low: 'Lower energy — listening to your body counts as self-care',
      neutral: 'Steady energy — perfect for balanced progress',
      good: 'Good energy — ideal for meaningful movement',
      amazing: 'Amazing energy — channel it toward what matters'
    };
    document.getElementById('metric-energy-insight').textContent = 
      energyMessages[mood] || 'You\'re moving at your own pace, and that\'s perfect';
  }
}

// ──────────────────────────────────────────────────────────────
// Initialize on Page Load
// ──────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', async () => {
  console.log('Vēlos Wellness Companion initializing...');

  // Initialize AI Coach (intelligent presence throughout)
  const aiCoach = new AICoach();

  // Load all data in parallel
  const { user, today, coach } = await dataManager.loadAllData();

  // Initialize AI with user context
  if (user || today) {
    aiCoach.initialize(user, today);
  }

  // Update UI with loaded data
  if (user || today) {
    updateGreeting(user, today);
  }

  if (coach) {
    updateCoachCard(coach);
  }

  if (today) {
    updateMetrics(today);
  }

  // Initialize interactive components with AI awareness
  const energyCheckIn = new EnergyCheckIn(aiCoach);
  const coachPlan = new CoachPlan(aiCoach);

  console.log('✅ Vēlos Wellness Companion ready');
  console.log('📊 Loaded data:', { user, today, coach });
  console.log('🤖 AI Coach initialized');
});

// ──────────────────────────────────────────────────────────────
// Helper Functions for AI Interactions
// ──────────────────────────────────────────────────────────────

function handleSuggestionClick(suggestionId, index) {
  console.log('Suggestion selected:', suggestionId);
  const toast = document.createElement('div');
  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    background: rgba(20, 184, 166, 0.95);
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    font-weight: 600;
    font-size: 0.9rem;
    z-index: 999;
    backdrop-filter: blur(10px);
    animation: slideUp 0.4s cubic-bezier(0.34, 1.2, 0.64, 1) forwards;
  `;
  
  const suggestionMessages = {
    rest: "Let's honor what your body needs today. 🛌",
    walk: "A walk is always a good idea. 🚶",
    reflect: "Reflection is a form of wisdom. 📝",
    balanced: "Balance is the path. ⚖️",
    outdoor: "Nature has a way of resetting us. 🌳",
    focus: "Channel that steady energy. 🎯",
    challenge: "You've got this. Push your edge. 💪",
    connect: "Share what you're feeling. 🤝",
    explore: "Try something new. 🧭",
    ambitious: "Dream big. 🚀",
    create: "Make something. ✨",
    inspire: "Lift others up. 💫"
  };
  
  toast.textContent = suggestionMessages[suggestionId] || 'Great choice!';
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = 'slideUp 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);

  // Log to API
  fetch('/api/wellness/coaching-action', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: `suggestion_${suggestionId}`,
      timestamp: new Date().toISOString()
    })
  }).catch(err => console.error('Suggestion logging failed:', err));
}

function acknowledgeReflection() {
  const reflectionCard = document.getElementById('reflection-card');
  reflectionCard.style.animation = 'slideUp 0.3s cubic-bezier(0.34, 1.2, 0.64, 1) reverse forwards';
  
  setTimeout(() => {
    reflectionCard.style.display = 'none';
    reflectionCard.style.animation = 'slideUp 0.6s cubic-bezier(0.39, 0.575, 0.565, 1)';
  }, 300);

  console.log('Reflection acknowledged');
  fetch('/api/wellness/coaching-action', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      action: 'reflection_acknowledged',
      timestamp: new Date().toISOString()
    })
  }).catch(err => console.error('Reflection logging failed:', err));
}

// Add keyframe animation for toast
const style = document.createElement('style');
style.textContent = `
  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translate(-50%, calc(-50% + 20px));
    }
    to {
      opacity: 1;
      transform: translate(-50%, -50%);
    }
  }
`;
document.head.appendChild(style);
