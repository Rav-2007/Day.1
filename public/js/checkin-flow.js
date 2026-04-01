/**
 * Check-In Flow Component - UI Module
 * Guides user through emotional check-in with progressive disclosure
 * 
 * Design: Low-pressure, emotionally intelligent, friction-minimized
 */

class CheckInFlowComponent {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.currentStageIndex = 0;
    this.responses = {};
    this.stages = [
      'greeting', 'intention', 'energy-check', 'barrier-scan', 'action-plan'
    ];
  }

  /**
   * Initialize check-in flow
   */
  async initFlow() {
    await this.loadStage(0);
  }

  /**
   * Load specific stage with progressive disclosure
   */
  async loadStage(index) {
    if (index >= this.stages.length) {
      this.completeFlow();
      return;
    }

    this.currentStageIndex = index;
    const stageName = this.stages[index];

    try {
      const response = await fetch(`/api/wellness/checkin-flow/${stageName}`);
      const data = await response.json();

      if (data.success) {
        this.renderStage(data.data, index);
      }
    } catch (error) {
      console.error('Error loading stage:', error);
    }
  }

  /**
   * Render stage with appropriate component
   */
  renderStage(stageData, index) {
    const { prompt } = stageData;
    const progress = ((index + 1) / this.stages.length) * 100;

    const html = `
      <div class="checkin-stage-container fade-in">
        <!-- Progress Bar -->
        <div class="checkin-progress">
          <div class="progress-track">
            <div class="progress-fill" style="width: ${progress}%"></div>
          </div>
          <span class="progress-text">${index + 1} of ${this.stages.length}</span>
        </div>

        <!-- Stage Content -->
        <div class="checkin-stage">
          <h3 class="stage-title">${prompt.text}</h3>
          ${prompt.reassurance ? `<p class="stage-reassurance">${prompt.reassurance}</p>` : ''}

          <!-- Stage-specific rendering -->
          ${this.renderStageContent(prompt, index)}

          <!-- Navigation -->
          <div class="stage-nav">
            ${index > 0 ? `
              <button class="btn-secondary" onclick="checkInFlow.prevStage()">Back</button>
            ` : ''}
            <button class="btn-primary" onclick="checkInFlow.nextStage()">
              ${index === this.stages.length - 1 ? 'Complete' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    `;

    this.container.innerHTML = html;
    this.animateStageEntry();
  }

  /**
   * Render stage-specific content based on type
   */
  renderStageContent(prompt, index) {
    switch (prompt.type) {
      case 'emotional':
        return this.renderEmotionalOptions(prompt);
      case 'actionable':
        return this.renderActionableInput(prompt);
      case 'cognitive':
        return this.renderCognitiveCheckboxes(prompt);
      default:
        return '';
    }
  }

  renderEmotionalOptions(prompt) {
    return `
      <div class="checkin-options emotional-options">
        ${prompt.options.map(opt => `
          <button class="option-btn emotional-btn" 
                  data-value="${opt.value}"
                  onclick="checkInFlow.selectOption('${opt.value}')">
            <span class="option-emoji">${opt.label.split(' ')[0]}</span>
            <span class="option-label">${opt.label.split(' ').slice(1).join(' ')}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  renderActionableInput(prompt) {
    return `
      <div class="checkin-input-group">
        <textarea class="checkin-input" 
                  placeholder="${prompt.prompt || 'Your answer...'}"
                  maxlength="${prompt.maxLength || 500}"
                  id="stage-input"></textarea>
        ${prompt.suggestions ? `
          <div class="input-suggestions">
            ${prompt.suggestions.map(s => `
              <button class="suggestion-tag" onclick="document.getElementById('stage-input').value='${s}'">
                ${s}
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  renderCognitiveCheckboxes(prompt) {
    return `
      <div class="checkin-checkboxes">
        ${prompt.checkboxes.map((cb, i) => `
          <label class="checkbox-item">
            <input type="checkbox" 
                   value="${cb.value}"
                   onchange="checkInFlow.updateCheckbox('${cb.value}', this.checked)">
            <span class="checkbox-label">${cb.label}</span>
          </label>
        `).join('')}
      </div>
      ${prompt.optional ? '<p class="optional-text">Optional - you can skip this</p>' : ''}
    `;
  }

  selectOption(value) {
    this.responses[this.stages[this.currentStageIndex]] = value;
    this.nextStage();
  }

  updateCheckbox(value, checked) {
    if (!this.responses.barriers) this.responses.barriers = [];
    if (checked) {
      this.responses.barriers.push(value);
    } else {
      this.responses.barriers = this.responses.barriers.filter(b => b !== value);
    }
  }

  nextStage() {
    const input = document.getElementById('stage-input');
    if (input) {
      this.responses[this.stages[this.currentStageIndex]] = input.value;
    }

    this.loadStage(this.currentStageIndex + 1);
  }

  prevStage() {
    this.loadStage(this.currentStageIndex - 1);
  }

  /**
   * Complete flow with celebration
   */
  completeFlow() {
    const html = `
      <div class="checkin-completion fade-in">
        <div class="completion-icon">✨</div>
        <h3>Check-in Complete!</h3>
        <p>Thank you for taking this moment for yourself.</p>
        <p class="completion-message">We've got the perfect plan for you today.</p>
        <button class="btn-primary" onclick="location.reload()">View Your Plan</button>
      </div>
    `;

    this.container.innerHTML = html;
  }

  animateStageEntry() {
    const stage = this.container.querySelector('.checkin-stage-container');
    stage.style.opacity = '0';
    stage.style.transform = 'translateY(10px)';
    
    requestAnimationFrame(() => {
      stage.style.transition = 'all 0.3s ease';
      stage.style.opacity = '1';
      stage.style.transform = 'translateY(0)';
    });
  }
}

const checkInFlow = new CheckInFlowComponent('checkin-container');
