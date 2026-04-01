/**
 * User State Model - Captures holistic context for adaptive coaching
 * Supports: behavioral awareness, emotional state, goal gradient
 */

class UserState {
  constructor(userId) {
    this.userId = userId;
    this.timestamp = new Date();
    
    // Daily progression context
    this.todayJourney = {
      phase: 'morning', // morning, midday, evening, night
      goalsCompleted: 0,
      goalsRemaining: 0,
      momentum: 'neutral', // neutral, building, high, declining
      streakDays: 0,
    };

    // Behavioral markers
    this.behaviorContext = {
      lastCheckIn: null,
      checkInStreak: 0,
      timeOfDay: this.getCurrentTimeOfDay(),
      dayOfWeek: new Date().toLocaleDateString('en-US', { weekday: 'short' }),
      recentActivity: [],
      adherenceRate: 0, // 0-100%
    };

    // Emotional context
    this.emotionalState = {
      mood: 'neutral', // low, neutral, good, great
      motivation: 'medium', // low, medium, high
      energy: 'medium', // low, medium, high
      readiness: true, // ready for guidance
      lastEmotionalCheckIn: null,
    };

    // Friction points (for friction reduction)
    this.frictionPoints = {
      barriers: [],
      triggers: [],
      blockers: [],
    };
  }

  getCurrentTimeOfDay() {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    if (hour < 21) return 'evening';
    return 'night';
  }

  updateMomentum() {
    const completionRate = this.todayJourney.goalsCompleted / 
      (this.todayJourney.goalsCompleted + this.todayJourney.goalsRemaining || 1);
    
    if (completionRate >= 0.8) this.todayJourney.momentum = 'high';
    else if (completionRate >= 0.5) this.todayJourney.momentum = 'building';
    else if (completionRate > 0) this.todayJourney.momentum = 'neutral';
    else this.todayJourney.momentum = 'declining';
  }

  updateEmotionalState(mood, energy, motivation) {
    this.emotionalState.mood = mood;
    this.emotionalState.energy = energy;
    this.emotionalState.motivation = motivation;
    this.emotionalState.readiness = (energy !== 'low' && motivation !== 'low');
    this.emotionalState.lastEmotionalCheckIn = new Date();
  }
}

module.exports = UserState;
