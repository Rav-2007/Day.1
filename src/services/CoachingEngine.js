/**
 * Coaching Engine - Adaptive coaching interface
 * Generates supportive, personalized guidance based on user state
 * Principles: empathetic feedback, low-pressure motivation, reassurance cues
 */

class CoachingEngine {
  constructor() {
    this.supportiveTones = {
      encouraging: {
        prefix: ['Great work!', 'You\'re crushing it!', 'Awesome effort!'],
        insight: ['Keep that momentum going', 'You\'re on track', 'Building great habits'],
      },
      gentle: {
        prefix: ['Take your time', 'No pressure', 'Let\'s ease in'],
        insight: ['One step at a time', 'Progress over perfection', 'You\'ve got this'],
      },
      reassuring: {
        prefix: ['You\'re doing well', 'Rest is productive', 'Recovery matters too'],
        insight: ['Balance is key', 'Listen to your body', 'Consistency > intensity'],
      },
      empathetic: {
        prefix: ['That\'s okay', 'We all have those days', 'This happens to everyone'],
        insight: ['What matters is getting back', 'One day doesn\'t define you', 'Tomorrow is fresh'],
      },
    };
  }

  /**
   * Generate coach card - next-best-action for the moment
   * Implements: progressive disclosure, goal-gradient effect, behavioral reinforcement
   */
  generateCoachCard(userState, userStats) {
    const tone = this.selectTone(userState);
    const action = this.determineNextAction(userState, userStats);
    
    return {
      id: `coach_${Date.now()}`,
      type: 'coach-card',
      tone: tone,
      title: this.generateTitle(userState, tone),
      prompt: this.generatePrompt(userState, action, tone),
      action: action,
      urgency: this.calculateUrgency(userState),
      timing: this.getOptimalTiming(userState),
      dismissible: true,
    };
  }

  selectTone(userState) {
    const { mood, energy, motivation } = userState.emotionalState;
    const momentum = userState.todayJourney.momentum;

    if (momentum === 'declining' || energy === 'low') return 'gentle';
    if (mood === 'low' || motivation === 'low') return 'empathetic';
    if (momentum === 'high') return 'encouraging';
    return 'reassuring';
  }

  determineNextAction(userState, userStats) {
    // Goal-gradient effect: suggest easiest win next
    const goalsRemaining = userStats.goals.filter(g => !g.completed);
    
    if (goalsRemaining.length === 0) {
      return { type: 'reflection', message: 'Daily Reflection', verb: 'reflect' };
    }

    // Sort by effort (easy first for friction reduction)
    goalsRemaining.sort((a, b) => (a.estimatedMinutes || 30) - (b.estimatedMinutes || 30));
    
    return {
      type: 'action',
      goal: goalsRemaining[0],
      message: `Next: ${goalsRemaining[0].name}`,
      verb: 'start',
      progressPercent: (userStats.goals.filter(g => g.completed).length / userStats.goals.length) * 100,
    };
  }

  generateTitle(userState, tone) {
    const timeOfDay = userState.behaviorContext.timeOfDay;
    const phase = userState.todayJourney.phase;
    
    const titles = {
      morning: { encouraging: 'Rise & Thrive 🌅', gentle: 'Morning Moment 🌅' },
      afternoon: { encouraging: 'Keep Going 💪', gentle: 'Gentle Pause ☕' },
      evening: { encouraging: 'Strong Finish 🔥', gentle: 'Wind Down 🌙' },
      night: { encouraging: 'Rest Well 😴', gentle: 'Sleep Prep 🌙' },
    };

    return titles[timeOfDay]?.[tone] || 'Vēlos Moment';
  }

  generatePrompt(userState, action, tone) {
    const toneObj = this.supportiveTones[tone];
    const prefix = toneObj.prefix[Math.floor(Math.random() * toneObj.prefix.length)];
    const insight = toneObj.insight[Math.floor(Math.random() * toneObj.insight.length)];

    let prompt = `${prefix} ${insight}`;

    if (action.type === 'action') {
      prompt += `. Ready to ${action.verb} ${action.goal.name}?`;
    } else if (action.type === 'reflection') {
      prompt += `. Let's reflect on today.`;
    }

    return prompt;
  }

  calculateUrgency(userState) {
    const { momentum } = userState.todayJourney;
    if (momentum === 'declining') return 'high';
    if (momentum === 'neutral') return 'medium';
    return 'low';
  }

  getOptimalTiming(userState) {
    const timeOfDay = userState.behaviorContext.timeOfDay;
    const timings = {
      morning: 'now',
      afternoon: 'in 30 min',
      evening: 'after dinner',
      night: 'tomorrow morning',
    };
    return timings[timeOfDay] || 'now';
  }

  /**
   * Generate reflection prompt - emotional check-in for routine stack
   */
  generateReflectionPrompt(userState) {
    return {
      id: `reflection_${Date.now()}`,
      type: 'emotional-checkin',
      question: this.getReflectionQuestion(userState),
      followUp: this.getFollowUpQuestions(userState),
      tone: 'supportive',
      options: [
        { emoji: '😔', label: 'Not great', value: 'low' },
        { emoji: '😐', label: 'Okay', value: 'neutral' },
        { emoji: '🙂', label: 'Good', value: 'good' },
        { emoji: '🤩', label: 'Amazing', value: 'great' },
      ],
    };
  }

  getReflectionQuestion(userState) {
    const timeOfDay = userState.behaviorContext.timeOfDay;
    const questions = {
      morning: 'How are you feeling today?',
      afternoon: 'How\'s your energy holding up?',
      evening: 'How would you rate today?',
      night: 'Reflect on your day',
    };
    return questions[timeOfDay] || 'How are you feeling?';
  }

  getFollowUpQuestions(userState) {
    return [
      'What\'s one win from today?',
      'What could make tomorrow better?',
      'What are you grateful for?',
      'What\'s one thing to celebrate?',
    ];
  }
}

module.exports = CoachingEngine;
