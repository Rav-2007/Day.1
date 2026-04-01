/**
 * Context Engine - Behavioral awareness & decision simplification
 * Analyzes user behavior patterns to provide contextual insights
 * Principles: smart defaults, progressive disclosure, reduced cognitive load
 */

class ContextEngine {
  /**
   * Analyze user behavior patterns
   */
  static analyzeBehavior(userState, userStats, historicalData = []) {
    return {
      patterns: this.identifyPatterns(historicalData),
      barriers: this.identifyBarriers(userState, userStats),
      triggers: this.identifyTriggers(userState, userStats),
      readiness: this.assessReadiness(userState),
      recommendations: this.generateContextualRecommendations(userState, userStats),
    };
  }

  static identifyPatterns(historicalData) {
    if (!historicalData || historicalData.length === 0) {
      return { consistentTimes: [], bestDays: [], preferredActivities: [] };
    }

    const timeMap = {};
    const dayMap = {};
    const activityFreq = {};

    historicalData.forEach(entry => {
      // Time pattern
      const hour = new Date(entry.timestamp).getHours();
      timeMap[hour] = (timeMap[hour] || 0) + 1;

      // Day pattern
      const day = new Date(entry.timestamp).toLocaleDateString('en-US', { weekday: 'short' });
      dayMap[day] = (dayMap[day] || 0) + 1;

      // Activity preference
      if (entry.activities) {
        entry.activities.forEach(activity => {
          activityFreq[activity] = (activityFreq[activity] || 0) + 1;
        });
      }
    });

    return {
      consistentTimes: Object.entries(timeMap)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([time]) => parseInt(time)),
      bestDays: Object.entries(dayMap)
        .sort((a, b) => b[1] - a[1])
        .map(([day]) => day),
      preferredActivities: Object.entries(activityFreq)
        .sort((a, b) => b[1] - a[1])
        .map(([activity]) => activity),
    };
  }

  static identifyBarriers(userState, userStats) {
    const barriers = [];

    if (userState.emotionalState.energy === 'low') {
      barriers.push({
        type: 'energy',
        severity: 'high',
        suggestion: 'Start small with low-effort activities',
      });
    }

    if (userState.emotionalState.motivation === 'low') {
      barriers.push({
        type: 'motivation',
        severity: 'high',
        suggestion: 'Focus on intrinsic rewards rather than performance',
      });
    }

    const adherenceRate = userState.behaviorContext.adherenceRate;
    if (adherenceRate < 0.5) {
      barriers.push({
        type: 'consistency',
        severity: 'medium',
        suggestion: 'Build smaller wins to create momentum',
      });
    }

    return barriers;
  }

  static identifyTriggers(userState, userStats) {
    const triggers = [];

    if (userState.todayJourney.momentum === 'high') {
      triggers.push({
        type: 'momentum',
        message: 'You\'re in the zone - channel this energy',
        potentialAction: 'Increase challenge level',
      });
    }

    if (userState.behaviorContext.checkInStreak > 3) {
      triggers.push({
        type: 'consistency',
        message: 'Your consistency is inspiring',
        potentialAction: 'Share a win with your community',
      });
    }

    return triggers;
  }

  static assessReadiness(userState) {
    const { energy, motivation, mood } = userState.emotionalState;
    const scores = {
      energy: energy === 'low' ? 0.3 : energy === 'medium' ? 0.6 : 1,
      motivation: motivation === 'low' ? 0.3 : motivation === 'medium' ? 0.6 : 1,
      mood: mood === 'low' ? 0.3 : mood === 'neutral' ? 0.6 : 1,
    };

    const readinessScore = (scores.energy + scores.motivation + scores.mood) / 3;

    return {
      score: Math.round(readinessScore * 100),
      level: readinessScore > 0.7 ? 'high' : readinessScore > 0.4 ? 'medium' : 'low',
      recommendation: this.readinessRecommendation(readinessScore),
    };
  }

  static readinessRecommendation(score) {
    if (score > 0.7) {
      return 'You\'re ready for a challenge - consider a stretch goal today';
    }
    if (score > 0.4) {
      return 'Steady pace is perfect - focus on consistency';
    }
    return 'This is a recovery day - be kind to yourself and do what feels right';
  }

  static generateContextualRecommendations(userState, userStats) {
    const recommendations = [];
    const { momentum } = userState.todayJourney;
    const { energy } = userState.emotionalState;

    if (momentum === 'neutral' || momentum === 'declining') {
      recommendations.push({
        priority: 'high',
        type: 'motivation',
        text: 'Start with one small win to build momentum',
        action: 'startSmallGoal',
      });
    }

    if (energy === 'low') {
      recommendations.push({
        priority: 'high',
        type: 'pacing',
        text: 'Focus on recovery and light movement',
        action: 'suggestLightActivity',
      });
    }

    if (momentum === 'high' && energy === 'high') {
      recommendations.push({
        priority: 'medium',
        type: 'stretch',
        text: 'Push yourself - you\'re in peak condition',
        action: 'offerStretchGoal',
      });
    }

    return recommendations;
  }
}

module.exports = ContextEngine;
