/**
 * Check-In Flow Service - Emotional check-in & reflection loop
 * Implements: emotional check-in, reassurance cues, low-pressure motivation
 * Information Architecture: check-in flow, reflection loop, routine stack
 */

class CheckInFlowService {
  /**
   * Initialize daily check-in flow
   */
  static initializeDailyCheckIn(userState) {
    return {
      phase: 'start',
      stages: [
        { id: 'greeting', label: 'Morning Greeting', emotional: true },
        { id: 'intention', label: 'Set Intention', actionable: true },
        { id: 'energy-check', label: 'Energy Check', emotional: true },
        { id: 'barrier-scan', label: 'Barrier Scan', cognitive: true },
        { id: 'action-plan', label: 'Action Plan', actionable: true },
      ],
      completedStages: [],
      currentStage: 0,
      timestamp: new Date(),
    };
  }

  /**
   * Generate stage-specific prompts with progressive disclosure
   */
  static getStagePrompt(stage, userState) {
    const prompts = {
      greeting: {
        text: 'How are you today?',
        type: 'emotional',
        options: [
          { label: 'Energized 🔥', value: 'energized', impact: 'high-energy' },
          { label: 'Balanced ⚖️', value: 'balanced', impact: 'medium-energy' },
          { label: 'Calm 🧘', value: 'calm', impact: 'low-energy' },
          { label: 'Challenged 😤', value: 'challenged', impact: 'variable-energy' },
        ],
        reassurance: 'Whatever you\'re feeling is valid and we\'ll work with it',
      },
      intention: {
        text: 'What matters most today?',
        type: 'actionable',
        prompt: 'Set one intention that feels right for today',
        maxLength: 60,
        suggestions: ['Build strength', 'Move with joy', 'Recover well', 'Stay consistent'],
        friction: 'low',
      },
      'energy-check': {
        text: 'Rate your current energy',
        type: 'emotional',
        options: [
          { label: '🔴 Low', value: 'low', suggestAction: 'light-activity' },
          { label: '🟡 Medium', value: 'medium', suggestAction: 'balanced-activity' },
          { label: '🟢 High', value: 'high', suggestAction: 'challenge-activity' },
        ],
        helpText: 'This helps us suggest the right activities for you',
      },
      'barrier-scan': {
        text: 'Any obstacles today?',
        type: 'cognitive',
        checkboxes: [
          { label: 'Time constraints', value: 'time' },
          { label: 'Motivation dip', value: 'motivation' },
          { label: 'Physical soreness', value: 'soreness' },
          { label: 'Mental fatigue', value: 'fatigue' },
          { label: 'No barriers', value: 'none' },
        ],
        followUp: 'We\'ll adapt recommendations based on this',
        optional: true,
      },
      'action-plan': {
        text: 'Your action plan',
        type: 'actionable',
        personalized: true,
        suggestion: 'Based on your check-in, here\'s what works best',
      },
    };

    return prompts[stage] || null;
  }

  /**
   * Generate reflection loop prompt (end-of-day)
   */
  static generateReflectionFlow(dailySummary, userState) {
    const completionRate = dailySummary.goalsCompleted / dailySummary.totalGoals;
    
    return {
      phase: 'reflection',
      stages: [
        {
          id: 'gratitude',
          label: 'One Gratitude',
          prompt: 'What\'s one thing you\'re grateful for today?',
          type: 'emotional',
          shortAnswer: true,
        },
        {
          id: 'win',
          label: 'Celebrate a Win',
          prompt: 'What went well today?',
          type: 'emotional',
          options: dailySummary.accomplishments,
        },
        {
          id: 'learning',
          label: 'Learning',
          prompt: 'What did you learn about yourself?',
          type: 'cognitive',
          shortAnswer: true,
          optional: true,
        },
        {
          id: 'tomorrow',
          label: 'Tomorrow\'s Focus',
          prompt: 'One thing you\'d like to focus on tomorrow',
          type: 'actionable',
          shortAnswer: true,
        },
      ],
      insights: this.generateReflectionInsights(completionRate, userState),
      tone: this.selectReflectionTone(completionRate, userState),
    };
  }

  static generateReflectionInsights(completionRate, userState) {
    const insights = [];

    if (completionRate >= 0.8) {
      insights.push({
        type: 'celebration',
        message: '🎉 Outstanding effort today!',
        subtext: 'You crushed your goals',
      });
    } else if (completionRate >= 0.5) {
      insights.push({
        type: 'balanced',
        message: '✨ Solid day - you caught some wins',
        subtext: 'and stayed consistent',
      });
    } else if (completionRate > 0) {
      insights.push({
        type: 'growth',
        message: '🌱 You showed up today',
        subtext: 'and that matters',
      });
    } else {
      insights.push({
        type: 'reset',
        message: '🔄 Today was a reset day',
        subtext: 'Tomorrow is a fresh start',
      });
    }

    return insights;
  }

  static selectReflectionTone(completionRate, userState) {
    if (completionRate >= 0.8) return 'celebrating';
    if (completionRate >= 0.5) return 'balanced';
    if (completionRate > 0) return 'encouraging';
    return 'compassionate';
  }

  /**
   * Routine stack - micro-routines that fit into daily rhythm
   */
  static generateRoutineStack(userState) {
    const timeOfDay = userState.behaviorContext.timeOfDay;
    
    const routines = {
      morning: [
        {
          id: 'morning-hydration',
          name: 'Morning Hydration',
          duration: 2,
          description: 'Start with water',
          friction: 'minimal',
          impact: 'immediate-energy',
        },
        {
          id: 'morning-intention',
          name: 'Set Intention',
          duration: 3,
          description: 'What matters most today?',
          friction: 'minimal',
          impact: 'focus',
        },
        {
          id: 'morning-movement',
          name: 'Light Movement',
          duration: 10,
          description: 'Stretch or walk',
          friction: 'low',
          impact: 'activation',
        },
      ],
      afternoon: [
        {
          id: 'afternoon-break',
          name: 'Movement Break',
          duration: 5,
          description: 'Step away, stretch',
          friction: 'minimal',
          impact: 'energy-boost',
        },
        {
          id: 'afternoon-hydration',
          name: 'Hydration Check',
          duration: 1,
          description: 'Water + snack',
          friction: 'minimal',
          impact: 'sustained-energy',
        },
      ],
      evening: [
        {
          id: 'evening-reflection',
          name: 'Day Reflection',
          duration: 5,
          description: 'What went well?',
          friction: 'minimal',
          impact: 'psychological-closure',
        },
        {
          id: 'evening-prep',
          name: 'Tomorrow Prep',
          duration: 3,
          description: 'Lay out workout gear',
          friction: 'minimal',
          impact: 'friction-reduction',
        },
      ],
    };

    return {
      timeOfDay,
      routines: routines[timeOfDay] || [],
      philosophy: 'Micro-routines create lasting habits without overwhelming friction',
    };
  }
}

module.exports = CheckInFlowService;
