/**
 * Recommendation Layer - Next-best-action engine
 * Determines the optimal next action based on context, state, and goals
 * Principles: decision simplification, friction reduction, smart defaults
 */

class RecommendationLayer {
  /**
   * Get next best action - synthesizes coaching engine + context engine
   */
  static getNextBestAction(userState, userStats, coachCard, behaviorAnalysis) {
    const candidates = this.generateActionCandidates(userState, userStats, behaviorAnalysis);
    const ranked = this.rankActions(candidates, userState, behaviorAnalysis);
    
    return {
      primary: ranked[0],
      alternates: ranked.slice(1, 3),
      rationale: this.getRationale(ranked[0], userState),
      friction: this.calculateFriction(ranked[0], userState),
    };
  }

  static generateActionCandidates(userState, userStats, behaviorAnalysis) {
    const candidates = [];
    const { readiness } = behaviorAnalysis;
    const timeOfDay = userState.behaviorContext.timeOfDay;

    // Candidate 1: Primary goal for today phase
    if (readiness.score > 50) {
      candidates.push({
        type: 'primary-goal',
        action: 'Complete next primary goal',
        difficulty: 'medium',
        estimatedTime: 45,
        energyRequired: 'medium',
        reward: 'high',
        frictionPoints: [],
      });
    }

    // Candidate 2: Quick win for momentum
    candidates.push({
      type: 'quick-win',
      action: 'Complete a quick micro-habit',
      difficulty: 'low',
      estimatedTime: 5,
      energyRequired: 'low',
      reward: 'medium',
      frictionPoints: [],
    });

    // Candidate 3: Recovery or reflection
    if (userState.emotionalState.energy === 'low' || readiness.score < 40) {
      candidates.push({
        type: 'recovery',
        action: 'Recovery & Reflection',
        difficulty: 'low',
        estimatedTime: 10,
        energyRequired: 'low',
        reward: 'medium',
        frictionPoints: [],
      });
    }

    // Candidate 4: Community engagement
    if (readiness.score > 60 && userState.todayJourney.momentum === 'high') {
      candidates.push({
        type: 'community',
        action: 'Share progress with community',
        difficulty: 'low',
        estimatedTime: 5,
        energyRequired: 'low',
        reward: 'medium-high',
        frictionPoints: [],
      });
    }

    return candidates;
  }

  static rankActions(candidates, userState, behaviorAnalysis) {
    return candidates.sort((a, b) => {
      // Score each action
      const scoreA = this.scoreAction(a, userState, behaviorAnalysis);
      const scoreB = this.scoreAction(b, userState, behaviorAnalysis);
      return scoreB - scoreA;
    });
  }

  static scoreAction(action, userState, behaviorAnalysis) {
    let score = 0;

    // Alignment with readiness
    const { readiness } = behaviorAnalysis;
    if (action.energyRequired === 'low' && readiness.score < 50) score += 30;
    if (action.energyRequired === 'medium' && readiness.score > 50) score += 25;
    if (action.energyRequired === 'high' && readiness.score > 70) score += 20;

    // Time alignment
    const timeOfDay = userState.behaviorContext.timeOfDay;
    if (timeOfDay === 'morning' && action.estimatedTime < 30) score += 15;
    if (timeOfDay === 'evening' && action.estimatedTime < 15) score += 15;

    // Momentum alignment
    const momentum = userState.todayJourney.momentum;
    if (momentum === 'high' && action.difficulty === 'medium') score += 20;
    if (momentum === 'declining' && action.difficulty === 'low') score += 20;

    // Friction
    score -= action.frictionPoints.length * 5;

    return score;
  }

  static getRationale(action, userState) {
    const reasons = [];
    const { energy, motivation } = userState.emotionalState;

    if (action.type === 'quick-win') {
      reasons.push('Quick wins build momentum');
      if (energy === 'low') reasons.push('Perfect for where you are right now');
    }

    if (action.type === 'primary-goal') {
      reasons.push('This moves you toward your goal');
      if (userState.todayJourney.momentum === 'high') reasons.push('You\'re ready for this');
    }

    if (action.type === 'recovery') {
      reasons.push('Rest is productive');
      reasons.push('Recovery fuels tomorrow\'s wins');
    }

    return reasons;
  }

  static calculateFriction(action, userState) {
    let friction = 0;

    // Decision paralysis reduction
    if (action.difficulty === 'low') friction -= 10;

    // Cognitive load
    if (action.estimatedTime < 10) friction -= 8;

    // Resistance from low state
    if (userState.emotionalState.energy === 'low') friction += 15;
    if (userState.emotionalState.motivation === 'low') friction += 15;

    return Math.max(0, Math.min(100, friction));
  }
}

module.exports = RecommendationLayer;
