/**
 * Refactored API Routes
 * Implements modular architecture for coach cards, recommendations, and AI endpoints
 */

const express = require('express');
const CoachingEngine = require('../services/CoachingEngine');
const ContextEngine = require('../services/ContextEngine');
const RecommendationLayer = require('../services/RecommendationLayer');
const CheckInFlowService = require('../services/CheckInFlowService');
const UserState = require('../models/UserState');

function createWellnessRoutes(db) {
  const router = express.Router();

  // Helper: Create base user state
  function createUserState() {
    const userState = new UserState(db.user.id);
    userState.todayJourney.goalsCompleted = db.today.workouts.length;
    userState.todayJourney.goalsRemaining = Math.max(0, 6 - db.today.workouts.length);
    userState.behaviorContext.streakDays = db.stats.streak;
    userState.behaviorContext.adherenceRate = (db.stats.sessions / (db.stats.sessions + 10)) * 100;
    userState.updateMomentum();
    return userState;
  }

  // Helper: Create goals array
  function createGoalsArray() {
    return Array(db.today.workoutsGoal).fill(null).map((_, i) => ({
      id: i,
      name: `Workout ${i + 1}`,
      completed: i < db.today.workouts.length,
      estimatedMinutes: 45,
    }));
  }

  /**
   * GET /api/wellness/coach-card
   * Returns next best action with coaching prompt + recommendation
   */
  router.get('/coach-card', (req, res) => {
    try {
      const userState = createUserState();
      const coachingEngine = new CoachingEngine();
      const coachCard = coachingEngine.generateCoachCard(userState, {
        goals: createGoalsArray(),
      });

      res.json({
        success: true,
        data: coachCard,
        timestamp: new Date(),
      });
    } catch (error) {
      console.error('Error generating coach card:', error);
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * GET /api/wellness/context
   * Returns behavioral analysis and contextual insights
   */
  router.get('/context', (req, res) => {
    try {
      const userState = createUserState();
      const behaviorAnalysis = ContextEngine.analyzeBehavior(userState, db.stats);

      res.json({
        success: true,
        data: behaviorAnalysis,
        timestamp: new Date(),
      });
    } catch (error) {
      console.error('Error analyzing behavior:', error);
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * GET /api/wellness/next-best-action
   * Comprehensive recommendation combining coaching + context + recommendations
   */
  router.get('/next-best-action', (req, res) => {
    try {
      const userState = createUserState();
      const coachingEngine = new CoachingEngine();
      const userStats = {
        goals: createGoalsArray(),
      };

      const coachCard = coachingEngine.generateCoachCard(userState, userStats);
      const behaviorAnalysis = ContextEngine.analyzeBehavior(userState, db.stats);
      const nba = RecommendationLayer.getNextBestAction(
        userState,
        userStats,
        coachCard,
        behaviorAnalysis
      );

      res.json({
        success: true,
        data: {
          coachCard,
          behaviorAnalysis,
          nextBestAction: nba,
          userState: {
            momentum: userState.todayJourney.momentum,
            emotionalState: userState.emotionalState,
          },
        },
        timestamp: new Date(),
      });
    } catch (error) {
      console.error('Error in NBA:', error);
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * POST /api/wellness/emotional-checkin
   * Log emotional state and receive supportive guidance
   */
  router.post('/emotional-checkin', (req, res) => {
    try {
      const { mood, energy, motivation } = req.body;

      if (!mood || !energy || !motivation) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields: mood, energy, motivation',
        });
      }

      const userState = createUserState();
      userState.updateEmotionalState(mood, energy, motivation);
      userState.behaviorContext.checkInStreak++;

      const coachingEngine = new CoachingEngine();
      const reflectionPrompt = coachingEngine.generateReflectionPrompt(userState);

      res.json({
        success: true,
        data: {
          checkedIn: true,
          state: {
            mood,
            energy,
            motivation,
            streakDays: userState.behaviorContext.checkInStreak,
          },
          supportiveMessage: generateSupportiveMessage(mood, energy),
          nextPrompt: reflectionPrompt.followUp ? reflectionPrompt.followUp[0] : null,
        },
        timestamp: new Date(),
      });
    } catch (error) {
      console.error('Error in emotional check-in:', error);
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * GET /api/wellness/checkin-flow/:stage
   * Initialize and progress through check-in flow stages
   */
  router.get('/checkin-flow/:stage', (req, res) => {
    try {
      const { stage } = req.params;
      const userState = createUserState();

      const stagePrompt = CheckInFlowService.getStagePrompt(stage, userState);

      if (!stagePrompt) {
        return res.status(400).json({
          success: false,
          error: 'Invalid stage',
        });
      }

      res.json({
        success: true,
        data: {
          stage,
          prompt: stagePrompt,
          progress: `Stage ${['greeting', 'intention', 'energy-check', 'barrier-scan', 'action-plan'].indexOf(stage) + 1} of 5`,
        },
        timestamp: new Date(),
      });
    } catch (error) {
      console.error('Error in check-in flow:', error);
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * GET /api/wellness/reflection-flow
   * End-of-day reflection and routine stack
   */
  router.get('/reflection-flow', (req, res) => {
    try {
      const userState = createUserState();
      const dailySummary = {
        goalsCompleted: db.today.workouts.length,
        totalGoals: db.today.workoutsGoal,
        accomplishments: db.workouts.map(w => ({ label: w.name, value: w.name })),
      };

      const reflectionFlow = CheckInFlowService.generateReflectionFlow(dailySummary, userState);
      const routineStack = CheckInFlowService.generateRoutineStack(userState);

      res.json({
        success: true,
        data: {
          reflection: reflectionFlow,
          routineStack,
        },
        timestamp: new Date(),
      });
    } catch (error) {
      console.error('Error in reflection flow:', error);
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * POST /api/wellness/reflection-submit
   * Submit reflection responses and generate next day's guidance
   */
  router.post('/reflection-submit', (req, res) => {
    try {
      const { gratitude, win, learning, tomorrow } = req.body;

      res.json({
        success: true,
        data: {
          reflectionLogged: true,
          tomorrow: {
            inspiration: '🌅 Fresh day ahead - you\'ve got this',
            readinessLevel: 'Medium',
            recommendedFocus: tomorrow || 'Build on today\'s momentum',
          },
        },
        timestamp: new Date(),
      });
    } catch (error) {
      console.error('Error submitting reflection:', error);
      res.status(500).json({
        success: false,
        error: error.message,
      });
    }
  });

  /**
   * Helper: Generate supportive message based on emotional state
   */
  function generateSupportiveMessage(mood, energy) {
    const messages = {
      low_low: 'Rest is productive. Be kind to yourself today.',
      low_medium: 'Gentle movement might help lift your mood.',
      low_high: 'Channel that energy into something positive.',
      neutral_low: 'A short break might refresh you.',
      neutral_medium: 'You\'re in a good place - keep it steady.',
      neutral_high: 'Great energy - use it wisely.',
      good_medium: 'You\'re tracking well - stay consistent.',
      good_high: 'You\'re crushing it - momentum is your friend.',
      great_high: '🔥 You\'re in the zone - this is your moment!',
    };

    return messages[`${mood}_${energy}`] || 'You\'ve got this - one step at a time.';
  }

  return router;
}

module.exports = createWellnessRoutes;
