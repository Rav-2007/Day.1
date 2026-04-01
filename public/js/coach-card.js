/**
 * Coach Card Component - UI Module
 * Displays AI-generated coaching prompts with next-best-action guidance
 * 
 * Design: Soft hierarchy, reduced card density, calm surfaces
 * Interactions: Micro-interactions, state transitions, responsive feedback
 */

class CoachCardComponent {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.currentCard = null;
    this.animationFrame = null;
  }

  /**
   * Render coach card with adaptive styling
   */
  render(coachCard) {
    this.currentCard = coachCard;
    
    const { tone, title, prompt, action, urgency } = coachCard;
    const urgencyClass = `urgency-${urgency}`;
    const toneClass = `tone-${tone}`;

    const html = `
      <div class="coach-card ${toneClass} ${urgencyClass}" data-card-id="${coachCard.id}">
        <!-- Card Header -->
        <div class="coach-card-header">
          <div class="coach-avatar">
            <span class="coach-icon">${this.getToneIcon(tone)}</span>
          </div>
          <div class="coach-meta">
            <span class="coach-tone">${this.getToneLabel(tone)}</span>
            <span class="coach-timing">${coachCard.timing}</span>
          </div>
          <button class="coach-dismiss" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>

        <!-- Card Content -->
        <div class="coach-card-content">
          <h3 class="coach-title">${title}</h3>
          <p class="coach-prompt">${prompt}</p>
        </div>

        <!-- Action Section -->
        <div class="coach-action">
          <button class="btn-primary coach-action-btn" 
                  onclick="coachCardModule.handleAction('${action.verb}')">
            ${this.getActionButtonText(action)}
          </button>
          <button class="btn-secondary coach-later-btn" 
                  onclick="coachCardModule.handleAction('dismiss')">
            Later
          </button>
        </div>

        <!-- Progress Indicator (if applicable) -->
        ${action.progressPercent !== undefined ? `
          <div class="coach-progress">
            <div class="progress-bar">
              <div class="progress-fill" style="width: ${action.progressPercent}%"></div>
            </div>
            <span class="progress-text">${Math.round(action.progressPercent)}% of goals</span>
          </div>
        ` : ''}

        <!-- Micro-interaction: Animated accent -->
        <div class="coach-accent"></div>
      </div>
    `;

    this.container.innerHTML = html;
    this.animateEntry();
  }

  /**
   * Entry animation - gentle, non-intrusive
   */
  animateEntry() {
    const card = this.container.querySelector('.coach-card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    
    requestAnimationFrame(() => {
      card.style.transition = 'all 0.4s cubic-bezier(0.34, 1.2, 0.64, 1)';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    });
  }

  /**
   * Handle card action
   */
  handleAction(action) {
    if (action === 'dismiss') {
      this.animateExit();
      return;
    }

    // Trigger action with feedback
    this.showFeedback(`Starting: ${this.currentCard.action.message}`);
    setTimeout(() => this.animateExit(), 1500);
  }

  /**
   * Show responsive feedback
   */
  showFeedback(message) {
    const feedback = document.createElement('div');
    feedback.className = 'coach-feedback';
    feedback.textContent = message;
    this.container.appendChild(feedback);

    setTimeout(() => feedback.remove(), 2000);
  }

  /**
   * Exit animation
   */
  animateExit() {
    const card = this.container.querySelector('.coach-card');
    card.style.opacity = '0';
    card.style.transform = 'translateY(-20px)';
    setTimeout(() => card.remove(), 400);
  }

  getToneIcon(tone) {
    const icons = {
      encouraging: '🔥',
      gentle: '🧘',
      reassuring: '✨',
      empathetic: '💙',
    };
    return icons[tone] || '👋';
  }

  getToneLabel(tone) {
    return tone.charAt(0).toUpperCase() + tone.slice(1);
  }

  getActionButtonText(action) {
    const texts = {
      start: `Start: ${action.goal?.name || 'Next'}`,
      reflect: 'Reflect',
      celebrate: 'Celebrate',
      reset: 'Reset',
    };
    return texts[action.verb] || 'Go';
  }
}

// Export for use
const coachCardModule = new CoachCardComponent('coach-card-container');
