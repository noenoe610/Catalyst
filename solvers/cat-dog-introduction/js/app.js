// APP.JS - Cat-Dog Introduction Protocol
// Enhanced version with support for complex nested solution structures

class CatDogIntroductionSolver {
  constructor() {
    this.currentQuestionIndex = 0;
    this.answers = {};
    this.visibleQuestions = [];
    this.STORAGE_KEY = 'catalyst_catdog_progress';
    
    this.init();
  }

  init() {
    // Check if returning user viewing solution
    const urlParams = new URLSearchParams(window.location.search);
    const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
    
    if (urlParams.get('view') === 'solution' && solverSolutions['cat_dog_intro']) {
      const savedData = solverSolutions['cat_dog_intro'];
      this.answers = savedData.answers;
      this.isReturningUser = true;
      
      const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
      const thisSolver = activeSolvers.find(s => s.name === 'Cat-Dog Introduction');
      if (thisSolver) {
        const startDate = new Date(thisSolver.startDate);
        const today = new Date();
        const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
        thisSolver.day = Math.min(daysSinceStart, thisSolver.totalDays);
        thisSolver.progress = Math.round((thisSolver.day / thisSolver.totalDays) * 100);
        
        const solverIndex = activeSolvers.findIndex(s => s.name === 'Cat-Dog Introduction');
        activeSolvers[solverIndex] = thisSolver;
        localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
      }
      
      this.showSolution(savedData.solutionId);
      return;
    }
    
    this.isReturningUser = false;
    this.checkForSavedProgress();
    this.updateVisibleQuestions();
    this.renderQuestion();
    this.updateProgress();
  }

  // ═══════════════════════════════════════════════════════════════
  // SAVE & RESUME FUNCTIONALITY
  // ═══════════════════════════════════════════════════════════════
  
  checkForSavedProgress() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      const shouldResume = confirm(
        "We found a saved assessment in progress. Would you like to resume where you left off?"
      );
      
      if (shouldResume) {
        const data = JSON.parse(saved);
        this.answers = data.answers || {};
        this.currentQuestionIndex = data.currentQuestionIndex || 0;
        this.showToast("✅ Progress restored!");
      } else {
        this.clearSavedProgress();
      }
    }
  }

  saveProgress() {
    const data = {
      answers: this.answers,
      currentQuestionIndex: this.currentQuestionIndex,
      timestamp: new Date().toISOString()
    };
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
    this.showToast("💾 Progress saved!");
  }

  clearSavedProgress() {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  // ═══════════════════════════════════════════════════════════════
  // CONDITIONAL QUESTION LOGIC
  // ═══════════════════════════════════════════════════════════════
  
  updateVisibleQuestions() {
    this.visibleQuestions = DECISION_TREE.questions.filter(q => 
      DECISION_TREE.shouldShowQuestion(q, this.answers)
    );
  }

  getCurrentQuestion() {
    return this.visibleQuestions[this.currentQuestionIndex];
  }

  getTotalQuestions() {
    return this.visibleQuestions.length;
  }

  // ═══════════════════════════════════════════════════════════════
  // RENDERING
  // ═══════════════════════════════════════════════════════════════
  
  renderQuestion() {
    const question = this.getCurrentQuestion();
    if (!question) {
      this.showSolution();
      return;
    }

    // Update phase label
    const phase = DECISION_TREE.phases[question.phase];
    document.getElementById('phaseLabel').innerHTML = `
      <span class="phase-icon-sm">${phase.icon}</span> ${phase.label}
    `;

    // Build question HTML
    let html = `
      <div class="question-card">
        <div class="question-icon">${question.icon}</div>
        <h2 class="question-title">${question.title}</h2>
        <p class="question-subtitle">${question.subtitle}</p>
        ${question.note ? `<div class="question-note">💡 ${question.note}</div>` : ''}
        
        ${this.renderAnswers(question)}
      </div>
    `;

    // Add save progress button if past question 3
    if (this.currentQuestionIndex >= 2) {
      html += `
        <button class="save-progress-btn" onclick="solver.saveProgress()">
          💾 Save Progress
        </button>
      `;
    }

    document.getElementById('questionContainer').innerHTML = html;
  }

  renderAnswers(question) {
    let html = '<div class="answer-options">';

    question.answers.forEach((answer, index) => {
      const isSelected = question.multiSelect 
        ? (this.answers[question.id] || []).includes(answer.value)
        : this.answers[question.id] === answer.value;

      const selectedClass = isSelected ? 'selected' : '';
      const flagHtml = answer.flag ? `<span class="answer-flag answer-flag--${answer.flag}">${this.getFlagText(answer.flag)}</span>` : '';

      html += `
        <button class="answer-option ${selectedClass}" 
                onclick="solver.selectAnswer('${question.id}', '${answer.value}', ${question.multiSelect || false})">
          <span class="answer-icon">${answer.icon}</span>
          <span class="answer-text">${answer.text}</span>
          ${flagHtml}
        </button>
      `;
    });

    html += '</div>';
    
    // Add continue button for multi-select questions
    if (question.multiSelect) {
      html += `
        <button class="answer-option" 
                style="background: var(--primary); color: white; margin-top: 16px; justify-content: center; border-color: var(--primary-dark);"
                onclick="solver.continueFromMultiSelect()">
          Continue →
        </button>
      `;
    }
    
    return html;
  }

  getFlagText(flag) {
    const flags = {
      'emergency': 'STOP',
      'vet-required': 'CAUTION',
      'recommend-vet': 'ADVICE'
    };
    return flags[flag] || '';
  }

  // ═══════════════════════════════════════════════════════════════
  // USER INTERACTION
  // ═══════════════════════════════════════════════════════════════
  
  selectAnswer(questionId, value, isMultiSelect) {
    const question = this.getCurrentQuestion();

    if (isMultiSelect) {
      // Multi-select logic
      if (!this.answers[questionId]) {
        this.answers[questionId] = [];
      }

      const index = this.answers[questionId].indexOf(value);
      if (index > -1) {
        this.answers[questionId].splice(index, 1);
      } else {
        this.answers[questionId].push(value);
      }

      this.renderQuestion(); // Re-render to show selection
    } else {
      // Single select logic
      this.answers[questionId] = value;

      // Check if this is a terminal answer (immediate solution)
      const selectedAnswer = question.answers.find(a => a.value === value);
      if (selectedAnswer && selectedAnswer.terminal) {
        this.showSolution(selectedAnswer.solution);
        return;
      }

      // Move to next question
      setTimeout(() => this.nextQuestion(), 300);
    }
  }

  nextQuestion() {
    // For multi-select, need explicit "Continue" button
    const question = this.getCurrentQuestion();
    if (question.multiSelect) {
      return; // Don't auto-advance for multi-select
    }

    this.currentQuestionIndex++;
    this.updateVisibleQuestions(); // Recalculate visible questions
    this.renderQuestion();
    this.updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  continueFromMultiSelect() {
    this.currentQuestionIndex++;
    this.updateVisibleQuestions();
    this.renderQuestion();
    this.updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ═══════════════════════════════════════════════════════════════
  // PROGRESS BAR
  // ═══════════════════════════════════════════════════════════════
  
  updateProgress() {
    const current = this.currentQuestionIndex + 1;
    const total = this.getTotalQuestions();
    const percentage = (current / total) * 100;

    document.getElementById('progressFill').style.width = `${percentage}%`;
    document.getElementById('progressText').textContent = `Question ${current} of ${total}`;
  }

  // ═══════════════════════════════════════════════════════════════
  // SOLUTION DISPLAY
  // ═══════════════════════════════════════════════════════════════
  
  showSolution(forcedSolutionId = null) {
    const solutionId = forcedSolutionId || DECISION_TREE.getSolution(this.answers);
    const solution = SOLUTIONS_DATABASE[solutionId];

    if (!solution) {
      console.error('Solution not found:', solutionId);
      return;
    }

    this.clearSavedProgress(); // Clear saved progress once solution is shown

    // Hide question container, show solution
    document.getElementById('questionContainer').classList.add('hidden');
    document.getElementById('progressContainer').classList.add('hidden');
    document.getElementById('phaseLabel').classList.add('hidden');

    // Render solution
    document.getElementById('solutionContainer').innerHTML = this.renderSolutionHTML(solution);
    document.getElementById('solutionContainer').classList.remove('hidden');

    // Restore checklist state after rendering
    this.restoreChecklistState();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ═══════════════════════════════════════════════════════════════
  // CHECKLIST STATE MANAGEMENT
  // ═══════════════════════════════════════════════════════════════
  
  saveChecklistState() {
    const checkboxes = document.querySelectorAll('.checklist-checkbox');
    const state = {};
    
    checkboxes.forEach(checkbox => {
      state[checkbox.id] = checkbox.checked;
    });
    
    localStorage.setItem('catalyst_checklist_state', JSON.stringify(state));
  }

  restoreChecklistState() {
    const saved = localStorage.getItem('catalyst_checklist_state');
    if (!saved) return;
    
    const state = JSON.parse(saved);
    
    Object.keys(state).forEach(checkboxId => {
      const checkbox = document.getElementById(checkboxId);
      if (checkbox) {
        checkbox.checked = state[checkboxId];
      }
    });
  }

  renderSolutionHTML(solution) {
    let html = `
      <!-- Solution Header -->
      <div class="solution-header-card">
        <div class="solution-header-icon">${solution.icon}</div>
        ${solution.urgency && solution.urgency !== 'none' ? `
          <div class="urgency-badge urgency-${solution.urgency}">
            ${this.getUrgencyText(solution.urgency)}
          </div>
        ` : ''}
        <h1 class="solution-main-title">${solution.title}</h1>
        <p class="solution-main-subtitle">${solution.subtitle}</p>
      </div>
    `;

    // Layer 1: Quick Action
    if (solution.layer1_quick_action) {
      html += `
        <div class="layer-1-box">
          <div class="layer-1-label">${solution.layer1_quick_action.label}</div>
          <div class="layer-1-text">${solution.layer1_quick_action.text}</div>
        </div>
      `;
    }

    // Reasoning
    if (solution.reasoning) {
      html += `
        <div class="solution-card">
          <div class="solution-section-icon">🧠</div>
          <h3 class="solution-section-title">Why This Matters</h3>
          <p>${solution.reasoning}</p>
        </div>
      `;
    }

    // Timeline Overview (with markdown conversion)
    if (solution.timeline_overview) {
      html += this.renderTimelineOverview(solution.timeline_overview);
    }

    // Action Plan (handles both simple and complex structures)
    if (solution.action_plan) {
      html += this.renderActionPlan(solution.action_plan);
    }

    // Mental Preparation
    if (solution.mental_preparation) {
      html += this.renderMentalPreparation(solution.mental_preparation);
    }

    // What to Watch For
    if (solution.what_to_watch_for) {
      html += this.renderWhatToWatchFor(solution.what_to_watch_for);
    }

    // Dog Training During Phase
    if (solution.dog_training_during_phase) {
      html += this.renderDogTraining(solution.dog_training_during_phase);
    }

    // Environment Check
    if (solution.environment_check) {
      html += this.renderEnvironmentCheck(solution.environment_check);
    }

    // When to Advance
    if (solution.when_to_advance) {
      html += this.renderWhenToAdvance(solution.when_to_advance);
    }

    // Next Phase Preview
    if (solution.next_phase_preview) {
      html += this.renderNextPhasePreview(solution.next_phase_preview);
    }

    // Timeline (simple version)
    if (solution.timeline) {
      html += this.renderTimeline(solution.timeline);
    }

    // Assessment
    if (solution.assessment) {
      html += this.renderAssessment(solution.assessment);
    }

    // If Dangerous/Concerning/Healthy (for already_living_together)
    if (solution.if_dangerous) {
      html += this.renderConditionalSection(solution.if_dangerous, '🚨');
    }
    if (solution.if_concerning) {
      html += this.renderIfConcerning(solution.if_concerning);
    }
    if (solution.if_healthy) {
      html += this.renderIfHealthy(solution.if_healthy);
    }

    // Immediate Steps (for backtrack solutions)
    if (solution.immediate_steps) {
      html += this.renderImmediateSteps(solution.immediate_steps);
    }

    // Restart Protocol
    if (solution.restart_protocol) {
      html += this.renderRestartProtocol(solution.restart_protocol);
    }

    // Extra Precautions
    if (solution.extra_precautions) {
      html += this.renderExtraPrecautions(solution.extra_precautions);
    }

    // When to Give Up
    if (solution.when_to_give_up) {
      html += this.renderWhenToGiveUp(solution.when_to_give_up);
    }

    // Red Flags
    if (solution.red_flags) {
      html += this.renderRedFlags(solution.red_flags);
    }

    // Resources
    if (solution.resources) {
      solution.resources.forEach(resource => {
        html += `
          <div class="solution-card">
            <h3 class="solution-section-title">${resource.title}</h3>
            <ul class="step-list">
              ${resource.items.map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        `;
      });
    }

    // Expert consensus
    if (solution.expert_consensus) {
      html += `
        <div class="solution-card" style="background: var(--primary-bg); border-color: var(--primary);">
          <div class="solution-section-icon">👨‍🔬</div>
          <h3 class="solution-section-title">Expert Consensus</h3>
          <p><em>${solution.expert_consensus}</em></p>
        </div>
      `;
    }

    // Layer 3 detail (expandable)
    if (solution.layer3_detail) {
      html += `
        <button class="layer-toggle" onclick="this.nextElementSibling.classList.toggle('layer-hidden')">
          📖 Read More: ${solution.layer3_detail.title}
        </button>
        <div class="solution-card layer-hidden">
          <p>${solution.layer3_detail.content}</p>
        </div>
      `;
    }

    // Action buttons
    if (this.isReturningUser) {
      html += `
        <button class="btn-secondary" onclick="window.location.href='../../dashboard.html'" style="background: var(--primary); color: white; border-color: var(--primary-dark);">
          ← Back to Dashboard
        </button>
        <button class="btn-secondary" onclick="solver.restart()">🔄 Start New Assessment</button>
      `;
    } else {
      html += `
        <button class="btn-secondary" onclick="solver.beginSolution()" style="background: var(--primary); color: white; border-color: var(--primary-dark);">
          Begin Solution
        </button>
        <button class="btn-secondary" onclick="solver.restart()">🔄 Start Over</button>
      `;
    }

    return html;
  }

  // ═══════════════════════════════════════════════════════════════
  // SPECIALIZED RENDERING FUNCTIONS FOR COMPLEX STRUCTURES
  // ═══════════════════════════════════════════════════════════════

  convertMarkdown(text) {
    // Convert **bold** to <strong>
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  }

  renderTimelineOverview(timeline) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">📅</div>
        <h3 class="solution-section-title">${timeline.title}</h3>
        <ul class="step-list">
    `;
    
    timeline.phases.forEach(phase => {
      html += `<li>${this.convertMarkdown(phase)}</li>`;
    });
    
    html += `</ul></div>`;
    return html;
  }

  renderActionPlan(plan) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">✅</div>
        <h3 class="solution-section-title">${plan.title || 'Action Plan'}</h3>
        <p class="checklist-subtitle">Check off items as you complete them</p>
    `;

    // Handle immediate_steps array (simple format)
    if (plan.immediate_steps) {
      plan.immediate_steps.forEach((step, stepIndex) => {
        html += `
          <div class="step-card">
            <div class="step-number">${step.icon}</div>
            <h4 class="step-title">${step.title}</h4>
            <p class="step-description">${step.description}</p>
        `;

        // Handle nested arrays as checklists
        if (step.checklist) {
          html += '<ul class="checklist-items">';
          step.checklist.forEach((item, itemIndex) => {
            const checkId = `check-${stepIndex}-checklist-${itemIndex}`;
            html += `
              <li class="checklist-item">
                <label class="checklist-label">
                  <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                  <span class="checklist-text">${item}</span>
                </label>
              </li>
            `;
          });
          html += '</ul>';
        }

        if (step.items) {
          html += '<ul class="checklist-items">';
          step.items.forEach((item, itemIndex) => {
            const checkId = `check-${stepIndex}-items-${itemIndex}`;
            html += `
              <li class="checklist-item">
                <label class="checklist-label">
                  <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                  <span class="checklist-text">${item}</span>
                </label>
              </li>
            `;
          });
          html += '</ul>';
        }

        if (step.training_steps) {
          html += '<ul class="checklist-items">';
          step.training_steps.forEach((item, itemIndex) => {
            const checkId = `check-${stepIndex}-training-${itemIndex}`;
            html += `
              <li class="checklist-item">
                <label class="checklist-label">
                  <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                  <span class="checklist-text">${item}</span>
                </label>
              </li>
            `;
          });
          html += '</ul>';
        }

        if (step.activities) {
          html += '<ul class="checklist-items">';
          step.activities.forEach((item, itemIndex) => {
            const checkId = `check-${stepIndex}-activities-${itemIndex}`;
            html += `
              <li class="checklist-item">
                <label class="checklist-label">
                  <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                  <span class="checklist-text">${item}</span>
                </label>
              </li>
            `;
          });
          html += '</ul>';
        }

        if (step.protocol) {
          html += '<ul class="checklist-items">';
          step.protocol.forEach((item, itemIndex) => {
            const checkId = `check-${stepIndex}-protocol-${itemIndex}`;
            html += `
              <li class="checklist-item">
                <label class="checklist-label">
                  <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                  <span class="checklist-text">${item}</span>
                </label>
              </li>
            `;
          });
          html += '</ul>';
        }

        if (step.specs) {
          html += '<ul class="checklist-items">';
          step.specs.forEach((item, itemIndex) => {
            const checkId = `check-${stepIndex}-specs-${itemIndex}`;
            html += `
              <li class="checklist-item">
                <label class="checklist-label">
                  <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                  <span class="checklist-text">${item}</span>
                </label>
              </li>
            `;
          });
          html += '</ul>';
        }

        if (step.where_to_buy) {
          html += `<p class="step-description"><em>${step.where_to_buy}</em></p>`;
        }

        if (step.locations) {
          html += '<ul class="checklist-items">';
          step.locations.forEach((item, itemIndex) => {
            const checkId = `check-${stepIndex}-locations-${itemIndex}`;
            html += `
              <li class="checklist-item">
                <label class="checklist-label">
                  <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                  <span class="checklist-text">${item}</span>
                </label>
              </li>
            `;
          });
          html += '</ul>';
        }

        html += '</div>';
      });
    }

    // Handle section1, section2, etc. (complex nested format)
    for (let i = 1; i <= 10; i++) {
      const section = plan[`section${i}`];
      if (section) {
        html += `<div class="section-divider"></div>`;
        html += `<h4 class="section-title">${section.title}</h4>`;
        if (section.description) {
          html += `<p class="section-description">${section.description}</p>`;
        }
        if (section.why) {
          html += `<p class="section-why"><em>Why: ${section.why}</em></p>`;
        }

        // Handle requirements array
        if (section.requirements) {
          section.requirements.forEach((req, reqIndex) => {
            html += `
              <div class="requirement-box">
                <div class="requirement-icon">${req.icon}</div>
                <h5 class="requirement-title">${req.title}</h5>
            `;
            
            if (req.checklist) {
              html += '<ul class="checklist-items">';
              req.checklist.forEach((item, itemIndex) => {
                const checkId = `check-sec${i}-req${reqIndex}-checklist-${itemIndex}`;
                html += `
                  <li class="checklist-item">
                    <label class="checklist-label">
                      <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                      <span class="checklist-text">${item}</span>
                    </label>
                  </li>
                `;
              });
              html += '</ul>';
            }

            if (req.items) {
              html += '<ul class="checklist-items">';
              req.items.forEach((item, itemIndex) => {
                const checkId = `check-sec${i}-req${reqIndex}-items-${itemIndex}`;
                html += `
                  <li class="checklist-item">
                    <label class="checklist-label">
                      <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                      <span class="checklist-text">${item}</span>
                    </label>
                  </li>
                `;
              });
              html += '</ul>';
            }

            if (req.specs) {
              html += '<ul class="checklist-items">';
              req.specs.forEach((item, itemIndex) => {
                const checkId = `check-sec${i}-req${reqIndex}-specs-${itemIndex}`;
                html += `
                  <li class="checklist-item">
                    <label class="checklist-label">
                      <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                      <span class="checklist-text">${item}</span>
                    </label>
                  </li>
                `;
              });
              html += '</ul>';
            }

            if (req.where_to_buy) {
              html += `<p class="step-description"><em>${req.where_to_buy}</em></p>`;
            }

            if (req.locations) {
              html += '<ul class="checklist-items">';
              req.locations.forEach((item, itemIndex) => {
                const checkId = `check-sec${i}-req${reqIndex}-locations-${itemIndex}`;
                html += `
                  <li class="checklist-item">
                    <label class="checklist-label">
                      <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                      <span class="checklist-text">${item}</span>
                    </label>
                  </li>
                `;
              });
              html += '</ul>';
            }

            html += '</div>';
          });
        }

        // Handle shopping_list
        if (section.shopping_list) {
          section.shopping_list.forEach(item => {
            html += `
              <div class="shopping-item">
                <div class="shopping-icon">${item.icon}</div>
                <div>
                  <h5 class="shopping-title">${item.title}</h5>
                  <p class="shopping-details">${item.details}</p>
                  ${item.budget ? `<p class="shopping-budget"><strong>Budget:</strong> ${item.budget}</p>` : ''}
                </div>
              </div>
            `;
          });
        }

        // Handle setup array
        if (section.setup) {
          section.setup.forEach((item, setupIndex) => {
            html += `
              <div class="setup-item">
                <div class="setup-icon">${item.icon}</div>
                <h5 class="setup-title">${item.title}</h5>
            `;
            
            if (item.cat) html += `<p><strong>Cat:</strong> ${item.cat}</p>`;
            if (item.dog) html += `<p><strong>Dog:</strong> ${item.dog}</p>`;
            if (item.why) html += `<p><em>${item.why}</em></p>`;
            if (item.tip) html += `<p><em>Tip: ${item.tip}</em></p>`;
            
            if (item.requirements) {
              html += '<ul class="checklist-items">';
              item.requirements.forEach((req, itemIndex) => {
                const checkId = `check-sec${i}-setup${setupIndex}-req-${itemIndex}`;
                html += `
                  <li class="checklist-item">
                    <label class="checklist-label">
                      <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                      <span class="checklist-text">${req}</span>
                    </label>
                  </li>
                `;
              });
              html += '</ul>';
            }
            
            html += '</div>';
          });
        }

        // Handle essential_supplies
        if (section.essential_supplies) {
          html += '<ul class="checklist-items">';
          section.essential_supplies.forEach((item, itemIndex) => {
            const checkId = `check-sec${i}-supplies-${itemIndex}`;
            html += `
              <li class="checklist-item">
                <label class="checklist-label">
                  <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
                  <span class="checklist-text">${item}</span>
                </label>
              </li>
            `;
          });
          html += '</ul>';
        }

        if (section.total_budget) {
          html += `<p class="total-budget"><strong>${section.total_budget}</strong></p>`;
        }

        if (section.pro_tip) {
          html += `<div class="pro-tip">💡 <strong>Pro Tip:</strong> ${section.pro_tip}</div>`;
        }
      }
    }

    // Handle setup/session protocol structures
    if (plan.setup) {
      html += this.renderProtocolSection(plan.setup);
    }

    for (let i = 1; i <= 10; i++) {
      const session = plan[`session${i}`];
      if (session) {
        html += this.renderProtocolSection(session);
      }
    }

    // Handle body_language_guide
    if (plan.body_language_guide) {
      html += this.renderBodyLanguageGuide(plan.body_language_guide);
    }

    // Handle progression
    if (plan.progression) {
      html += this.renderProgression(plan.progression);
    }

    // Handle feeding_through_barrier, key_training, feeding_together
    if (plan.feeding_through_barrier) {
      html += this.renderProtocolSection(plan.feeding_through_barrier);
    }
    if (plan.key_training) {
      html += this.renderProtocolSection(plan.key_training);
    }
    if (plan.feeding_together) {
      html += this.renderProtocolSection(plan.feeding_together);
    }

    // Handle never_attempt array
    if (plan.never_attempt) {
      html += '<div class="warning-box">';
      html += '<h4>⚠️ Never Attempt:</h4>';
      html += '<ul>';
      plan.never_attempt.forEach(item => html += `<li>${item}</li>`);
      html += '</ul></div>';
    }

    html += '</div>';
    return html;
  }

  renderProtocolSection(section) {
    if (!section) return '';
    
    let html = `
      <div class="protocol-section">
        ${section.icon ? `<div class="protocol-icon">${section.icon}</div>` : ''}
        <h4 class="protocol-title">${section.title}</h4>
    `;

    if (section.requirements && Array.isArray(section.requirements)) {
      html += '<ul class="checklist-items">';
      section.requirements.forEach((item, index) => {
        const checkId = `check-protocol-req-${Math.random().toString(36).substr(2, 9)}-${index}`;
        html += `
          <li class="checklist-item">
            <label class="checklist-label">
              <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
              <span class="checklist-text">${item}</span>
            </label>
          </li>
        `;
      });
      html += '</ul>';
    }

    if (section.protocol && Array.isArray(section.protocol)) {
      html += '<ul class="checklist-items">';
      section.protocol.forEach((item, index) => {
        const checkId = `check-protocol-steps-${Math.random().toString(36).substr(2, 9)}-${index}`;
        html += `
          <li class="checklist-item">
            <label class="checklist-label">
              <input type="checkbox" class="checklist-checkbox" id="${checkId}" onchange="solver.saveChecklistState()">
              <span class="checklist-text">${item}</span>
            </label>
          </li>
        `;
      });
      html += '</ul>';
    }

    if (section.key_rule) {
      html += `<p class="key-rule"><strong>Key Rule:</strong> ${section.key_rule}</p>`;
    }

    if (section.frequency) {
      html += `<p class="frequency"><strong>Frequency:</strong> ${section.frequency}</p>`;
    }

    if (section.why) {
      html += `<p class="why-section"><em>${section.why}</em></p>`;
    }

    if (section.goal) {
      html += `<p class="goal-section"><strong>Goal:</strong> ${section.goal}</p>`;
    }

    html += '</div>';
    return html;
  }

  renderBodyLanguageGuide(guide) {
    let html = `
      <div class="body-language-guide">
        <h4 class="guide-title">${guide.title}</h4>
    `;

    if (guide.dog_signals) {
      html += `<h5 class="signal-category">🐕 Dog Signals</h5>`;
      
      if (guide.dog_signals.good) {
        html += '<div class="signal-box good-signals">';
        html += '<p class="signal-label">Good Signs:</p>';
        html += '<ul>';
        guide.dog_signals.good.forEach(item => html += `<li>${item}</li>`);
        html += '</ul></div>';
      }

      if (guide.dog_signals.concerning) {
        html += '<div class="signal-box concerning-signals">';
        html += '<p class="signal-label">Concerning Signs:</p>';
        html += '<ul>';
        guide.dog_signals.concerning.forEach(item => html += `<li>${item}</li>`);
        html += '</ul></div>';
      }

      if (guide.dog_signals.dangerous) {
        html += '<div class="signal-box dangerous-signals">';
        html += '<p class="signal-label">Dangerous Signs:</p>';
        html += '<ul>';
        guide.dog_signals.dangerous.forEach(item => html += `<li>${item}</li>`);
        html += '</ul></div>';
      }
    }

    if (guide.cat_signals) {
      html += `<h5 class="signal-category">🐱 Cat Signals</h5>`;
      
      if (guide.cat_signals.good) {
        html += '<div class="signal-box good-signals">';
        html += '<p class="signal-label">Good Signs:</p>';
        html += '<ul>';
        guide.cat_signals.good.forEach(item => html += `<li>${item}</li>`);
        html += '</ul></div>';
      }

      if (guide.cat_signals.concerning) {
        html += '<div class="signal-box concerning-signals">';
        html += '<p class="signal-label">Concerning Signs:</p>';
        html += '<ul>';
        guide.cat_signals.concerning.forEach(item => html += `<li>${item}</li>`);
        html += '</ul></div>';
      }

      if (guide.cat_signals.fearful) {
        html += '<div class="signal-box dangerous-signals">';
        html += '<p class="signal-label">Fearful Signs:</p>';
        html += '<ul>';
        guide.cat_signals.fearful.forEach(item => html += `<li>${item}</li>`);
        html += '</ul></div>';
      }
    }

    if (guide.if_concerning_or_dangerous) {
      html += `<div class="warning-box"><p>${guide.if_concerning_or_dangerous}</p></div>`;
    }

    html += '</div>';
    return html;
  }

  renderProgression(progression) {
    let html = `
      <div class="progression-section">
        ${progression.icon ? `<div class="progression-icon">${progression.icon}</div>` : ''}
        <h4 class="progression-title">${progression.title}</h4>
    `;

    ['week1', 'week2', 'week3', 'week4'].forEach(week => {
      if (progression[week]) {
        const weekData = progression[week];
        html += `
          <div class="week-section">
            <h5 class="week-title">${weekData.title}</h5>
        `;
        
        if (weekData.protocol) {
          html += '<ul class="step-list">';
          weekData.protocol.forEach(item => html += `<li>${item}</li>`);
          html += '</ul>';
        }
        
        html += '</div>';
      }
    });

    html += '</div>';
    return html;
  }

  renderMentalPreparation(mental) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">🧠</div>
        <h3 class="solution-section-title">${mental.title}</h3>
    `;

    if (mental.realistic_expectations) {
      html += '<ul class="step-list">';
      mental.realistic_expectations.forEach(item => html += `<li>${this.convertMarkdown(item)}</li>`);
      html += '</ul>';
    }

    if (mental.success_factors) {
      html += '<h4 class="subsection-title">Success Factors:</h4>';
      html += '<ul class="step-list">';
      mental.success_factors.forEach(item => html += `<li>${this.convertMarkdown(item)}</li>`);
      html += '</ul>';
    }

    html += '</div>';
    return html;
  }

  renderWhatToWatchFor(watch) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">👀</div>
        <h3 class="solution-section-title">${watch.title}</h3>
    `;

    if (watch.good_signs) {
      html += '<div class="watch-section good">';
      html += '<h4>Good Signs:</h4><ul>';
      watch.good_signs.forEach(item => html += `<li>${item}</li>`);
      html += '</ul></div>';
    }

    if (watch.concerning_signs) {
      html += '<div class="watch-section concerning">';
      html += '<h4>Concerning Signs:</h4><ul>';
      watch.concerning_signs.forEach(item => html += `<li>${item}</li>`);
      html += '</ul></div>';
    }

    if (watch.if_concerning) {
      html += `<div class="warning-box"><p><strong>If concerning:</strong> ${watch.if_concerning}</p></div>`;
    }

    html += '</div>';
    return html;
  }

  renderDogTraining(training) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">🎓</div>
        <h3 class="solution-section-title">${training.title}</h3>
    `;

    if (training.commands_to_practice) {
      html += '<ul class="step-list">';
      training.commands_to_practice.forEach(cmd => html += `<li>${cmd}</li>`);
      html += '</ul>';
    }

    if (training.goal) {
      html += `<p class="training-goal"><strong>Goal:</strong> ${training.goal}</p>`;
    }

    html += '</div>';
    return html;
  }

  renderEnvironmentCheck(check) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">🏠</div>
        <h3 class="solution-section-title">${check.title}</h3>
        <ul class="step-list">
    `;

    check.checklist.forEach(item => html += `<li>${item}</li>`);
    html += '</ul></div>';
    return html;
  }

  renderWhenToAdvance(advance) {
    let html = `
      <div class="solution-card" style="background: #F0FDF4; border-color: #86EFAC;">
        <div class="solution-section-icon">✅</div>
        <h3 class="solution-section-title">${advance.title}</h3>
        <ul class="step-list">
    `;

    advance.requirements.forEach(req => html += `<li>${req}</li>`);
    html += '</ul>';

    if (advance.if_not_ready) {
      html += `<div class="warning-box" style="background: #FEF9C3;"><p>${advance.if_not_ready}</p></div>`;
    }

    html += '</div>';
    return html;
  }

  renderNextPhasePreview(preview) {
    let html = `
      <div class="solution-card" style="background: var(--primary-bg);">
        <div class="solution-section-icon">🔜</div>
        <h3 class="solution-section-title">${preview.title}</h3>
        <p>${preview.description}</p>
      </div>
    `;
    return html;
  }

  renderTimeline(timeline) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">📅</div>
        <h3 class="solution-section-title">Timeline</h3>
    `;

    if (timeline.current_phase) {
      html += `<p><strong>Current Phase:</strong> ${timeline.current_phase}</p>`;
    }

    if (timeline.next_phase) {
      html += `<p><strong>Next Phase:</strong> ${timeline.next_phase}</p>`;
    }

    html += '</div>';
    return html;
  }

  renderAssessment(assessment) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">🔍</div>
        <h3 class="solution-section-title">${assessment.title || 'Assessment'}</h3>
    `;

    if (assessment.healthy_coexistence) {
      html += '<div class="assessment-section healthy">';
      html += '<h4>✅ Healthy Coexistence Signs:</h4><ul>';
      assessment.healthy_coexistence.forEach(item => html += `<li>${item}</li>`);
      html += '</ul></div>';
    }

    if (assessment.concerning_signs) {
      html += '<div class="assessment-section concerning">';
      html += '<h4>⚠️ Concerning Signs:</h4><ul>';
      assessment.concerning_signs.forEach(item => html += `<li>${item}</li>`);
      html += '</ul></div>';
    }

    if (assessment.dangerous_situation) {
      html += '<div class="assessment-section dangerous">';
      html += '<h4>❌ Dangerous Situation:</h4><ul>';
      assessment.dangerous_situation.forEach(item => html += `<li>${item}</li>`);
      html += '</ul></div>';
    }

    html += '</div>';
    return html;
  }

  renderConditionalSection(section, icon) {
    let html = `
      <div class="solution-card" style="background: #FEE2E2; border-color: #FCA5A5;">
        <div class="solution-section-icon">${icon}</div>
        <h3 class="solution-section-title">${section.title}</h3>
        <p>${section.protocol}</p>
      </div>
    `;
    return html;
  }

  renderIfConcerning(section) {
    let html = `
      <div class="solution-card" style="background: #FEF9C3; border-color: #FDE68A;">
        <div class="solution-section-icon">⚠️</div>
        <h3 class="solution-section-title">${section.title}</h3>
    `;

    if (section.action_plan) {
      section.action_plan.forEach(action => {
        html += `
          <div class="action-item">
            <div class="action-icon">${action.icon}</div>
            <h4 class="action-title">${action.title}</h4>
            <ul class="step-list">
        `;
        action.steps.forEach(step => html += `<li>${step}</li>`);
        html += '</ul></div>';
      });
    }

    html += '</div>';
    return html;
  }

  renderIfHealthy(section) {
    let html = `
      <div class="solution-card" style="background: #F0FDF4; border-color: #86EFAC;">
        <div class="solution-section-icon">✅</div>
        <h3 class="solution-section-title">${section.title}</h3>
    `;

    if (section.improvements) {
      section.improvements.forEach(improvement => {
        html += `
          <div class="improvement-item">
            <div class="improvement-icon">${improvement.icon}</div>
            <h4 class="improvement-title">${improvement.title}</h4>
            <ul class="step-list">
        `;
        improvement.tips.forEach(tip => html += `<li>${tip}</li>`);
        html += '</ul></div>';
      });
    }

    html += '</div>';
    return html;
  }

  renderImmediateSteps(section) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">⚡</div>
        <h3 class="solution-section-title">${section.title}</h3>
    `;

    if (section.actions) {
      section.actions.forEach(action => {
        html += `
          <div class="step-card">
            <div class="step-number">${action.icon}</div>
            <h4 class="step-title">${action.title}</h4>
        `;

        if (action.protocol) {
          html += '<ul class="step-list">';
          action.protocol.forEach(item => html += `<li>${item}</li>`);
          html += '</ul>';
        }

        if (action.questions) {
          html += '<ul class="step-list">';
          action.questions.forEach(item => html += `<li>${item}</li>`);
          html += '</ul>';
        }

        html += '</div>';
      });
    }

    html += '</div>';
    return html;
  }

  renderRestartProtocol(protocol) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">🔄</div>
        <h3 class="solution-section-title">${protocol.title}</h3>
        <p><strong>Phase:</strong> ${protocol.phase}</p>
        <p><strong>Timeline:</strong> ${protocol.timeline}</p>
        <p class="why-section"><em>${protocol.why_start_over}</em></p>
    `;

    if (protocol.steps) {
      protocol.steps.forEach(step => {
        html += `
          <div class="restart-step">
            <h4>${step.phase}</h4>
            <p>${step.protocol}</p>
          </div>
        `;
      });
    }

    html += '</div>';
    return html;
  }

  renderExtraPrecautions(precautions) {
    let html = `
      <div class="solution-card" style="background: #FEF9C3;">
        <div class="solution-section-icon">🛡️</div>
        <h3 class="solution-section-title">${precautions.title}</h3>
        <ul class="step-list">
    `;

    precautions.measures.forEach(measure => html += `<li>${measure}</li>`);
    html += '</ul></div>';
    return html;
  }

  renderWhenToGiveUp(section) {
    let html = `
      <div class="solution-card" style="background: #FEE2E2; border-color: #FCA5A5;">
        <div class="solution-section-icon">💔</div>
        <h3 class="solution-section-title">${section.title}</h3>
        <ul class="step-list">
    `;

    section.signs.forEach(sign => html += `<li>${sign}</li>`);
    html += '</ul>';

    if (section.options) {
      html += `<p class="options-text"><strong>Options:</strong> ${section.options}</p>`;
    }

    html += '</div>';
    return html;
  }

  renderRedFlags(flags) {
    let html = `
      <div class="solution-card" style="background: #FEF2F2; border-color: #FEE2E2;">
        <div class="solution-section-icon">🚩</div>
        <h3 class="solution-section-title">${flags.title}</h3>
        <ul class="step-list">
    `;

    flags.scenarios.forEach(scenario => html += `<li>${scenario}</li>`);
    html += '</ul></div>';
    return html;
  }

  getUrgencyText(urgency) {
    const texts = {
      'emergency': '🚨 EMERGENCY',
      'vet_required': '⚠️ ACTION REQUIRED',
      'recommend_vet': '💡 RECOMMENDED'
    };
    return texts[urgency] || urgency;
  }

  // ═══════════════════════════════════════════════════════════════
  // UTILITIES
  // ═══════════════════════════════════════════════════════════════
  
  showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      bottom: 90px;
      left: 50%;
      transform: translateX(-50%);
      background: #1F2937;
      color: white;
      padding: 12px 20px;
      border-radius: 999px;
      font-size: 14px;
      font-weight: 600;
      z-index: 600;
      animation: fadeIn 0.3s ease-out;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }

  beginSolution() {
    const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
    const existingIndex = activeSolvers.findIndex(s => s.name === 'Cat-Dog Introduction');
    
    const solverData = {
      name: 'Cat-Dog Introduction',
      day: 1,
      totalDays: 21,
      progress: 5,
      href: 'solvers/cat-dog-introduction/index.html?view=solution',
      startDate: new Date().toISOString(),
      solutionId: 'cat_dog_intro'
    };
    
    if (existingIndex >= 0) {
      activeSolvers[existingIndex] = solverData;
    } else {
      if (activeSolvers.length >= 3) activeSolvers.shift();
      activeSolvers.push(solverData);
    }
    
    localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
    
    const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
    const solutionId = DECISION_TREE.getSolution(this.answers);
    
    solverSolutions['cat_dog_intro'] = {
      solutionId: solutionId,
      answers: this.answers,
      completedAt: new Date().toISOString()
    };
    localStorage.setItem('catalyst_solver_solutions', JSON.stringify(solverSolutions));
    
    console.log('✅ Saved to dashboard:', solverData);
    window.location.href = '../../dashboard.html';
  }

  restart() {
    this.currentQuestionIndex = 0;
    this.answers = {};
    this.visibleQuestions = [];
    this.isReturningUser = false;
    this.clearSavedProgress();
    
    document.getElementById('questionContainer').classList.remove('hidden');
    document.getElementById('progressContainer').classList.remove('hidden');
    document.getElementById('phaseLabel').classList.remove('hidden');
    document.getElementById('solutionContainer').classList.add('hidden');
    document.getElementById('solutionContainer').innerHTML = '';
    
    this.updateVisibleQuestions();
    this.renderQuestion();
    this.updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ═══════════════════════════════════════════════════════════════
// INITIALIZE
// ═══════════════════════════════════════════════════════════════

let solver;
window.addEventListener('DOMContentLoaded', () => {
  solver = new CatDogIntroductionSolver();
});

// Enhanced styles for all the new components
const style = document.createElement('style');
style.textContent = `
  .save-progress-btn {
    width: 100%;
    padding: 14px;
    background: var(--gray-100);
    border: 2px solid var(--gray-300);
    border-radius: 12px;
    font-size: 14px;
    font-weight: 600;
    color: var(--gray-700);
    cursor: pointer;
    transition: all 0.2s;
    margin-top: 16px;
    font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', system-ui, sans-serif;
  }
  
  .save-progress-btn:hover {
    background: var(--gray-200);
    border-color: var(--gray-400);
  }

  .step-card {
    background: var(--gray-50);
    border-radius: 12px;
    padding: 16px;
    margin: 16px 0;
  }

  .step-number {
    font-size: 32px;
    margin-bottom: 8px;
  }

  .step-title {
    font-size: 16px;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 8px;
  }

  .step-description {
    font-size: 14px;
    color: var(--gray-700);
    margin-bottom: 12px;
    line-height: 1.6;
  }

  .step-list {
    list-style: none;
    padding-left: 0;
    margin: 12px 0;
  }

  .step-list li {
    padding: 8px 0 8px 24px;
    position: relative;
    font-size: 14px;
    color: var(--gray-700);
    line-height: 1.6;
  }

  .step-list li:before {
    content: "•";
    position: absolute;
    left: 8px;
    color: var(--primary-darker);
    font-weight: bold;
  }

  .warning-box {
    background: #FEF2F2;
    border: 2px solid #FEE2E2;
    border-radius: 12px;
    padding: 16px;
    margin: 16px 0;
  }

  .warning-box h4 {
    color: #991B1B;
    margin-bottom: 12px;
    font-size: 15px;
  }

  .warning-box ul {
    list-style: none;
    padding-left: 0;
  }

  .warning-box li {
    padding: 6px 0 6px 24px;
    position: relative;
    color: #7F1D1D;
    font-size: 14px;
  }

  .warning-box li:before {
    content: "✗";
    position: absolute;
    left: 8px;
    color: #DC2626;
    font-weight: bold;
  }

  /* Section styles */
  .section-divider {
    height: 2px;
    background: var(--gray-200);
    margin: 24px 0;
  }

  .section-title {
    font-size: 18px;
    font-weight: 700;
    color: var(--primary-darker);
    margin: 20px 0 12px 0;
  }

  .section-description {
    font-size: 14px;
    color: var(--gray-700);
    margin-bottom: 16px;
    line-height: 1.6;
  }

  .section-why {
    font-size: 14px;
    color: var(--gray-600);
    font-style: italic;
    margin-bottom: 16px;
    padding: 12px;
    background: var(--primary-bg);
    border-radius: 8px;
  }

  /* Requirement boxes */
  .requirement-box {
    background: white;
    border: 2px solid var(--gray-200);
    border-radius: 10px;
    padding: 14px;
    margin: 12px 0;
  }

  .requirement-icon {
    font-size: 24px;
    margin-bottom: 8px;
  }

  .requirement-title {
    font-size: 15px;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 8px;
  }

  /* Shopping list styles */
  .shopping-item {
    display: flex;
    gap: 12px;
    padding: 14px;
    background: white;
    border: 2px solid var(--gray-200);
    border-radius: 10px;
    margin: 12px 0;
  }

  .shopping-icon {
    font-size: 28px;
    flex-shrink: 0;
  }

  .shopping-title {
    font-size: 15px;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 6px;
  }

  .shopping-details {
    font-size: 14px;
    color: var(--gray-700);
    margin-bottom: 6px;
    line-height: 1.5;
  }

  .shopping-budget {
    font-size: 13px;
    color: var(--primary-darker);
  }

  /* Setup item styles */
  .setup-item {
    padding: 14px;
    background: var(--gray-50);
    border-radius: 10px;
    margin: 12px 0;
  }

  .setup-icon {
    font-size: 24px;
    margin-bottom: 8px;
  }

  .setup-title {
    font-size: 15px;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 10px;
  }

  .total-budget {
    font-size: 14px;
    color: var(--primary-darker);
    margin-top: 16px;
    padding: 12px;
    background: var(--primary-bg);
    border-radius: 8px;
  }

  .pro-tip {
    font-size: 14px;
    padding: 12px 16px;
    background: #FEF9C3;
    border: 1px solid #FDE68A;
    border-radius: 8px;
    margin-top: 16px;
    line-height: 1.6;
  }

  /* Protocol section styles */
  .protocol-section {
    padding: 16px;
    background: var(--gray-50);
    border-radius: 10px;
    margin: 16px 0;
  }

  .protocol-icon {
    font-size: 32px;
    margin-bottom: 12px;
  }

  .protocol-title {
    font-size: 16px;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 12px;
  }

  .key-rule, .frequency, .goal-section {
    font-size: 14px;
    margin-top: 12px;
    padding: 10px;
    background: white;
    border-radius: 6px;
    line-height: 1.5;
  }

  .why-section {
    font-size: 14px;
    color: var(--gray-600);
    font-style: italic;
    margin-top: 12px;
    padding: 10px;
    background: var(--primary-bg);
    border-radius: 6px;
  }

  /* Body language guide */
  .body-language-guide {
    margin: 20px 0;
  }

  .guide-title {
    font-size: 17px;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 16px;
  }

  .signal-category {
    font-size: 16px;
    font-weight: 700;
    color: var(--primary-darker);
    margin: 16px 0 12px 0;
  }

  .signal-box {
    padding: 12px;
    border-radius: 8px;
    margin: 10px 0;
  }

  .signal-box.good-signals {
    background: #F0FDF4;
    border: 2px solid #86EFAC;
  }

  .signal-box.concerning-signals {
    background: #FEF9C3;
    border: 2px solid #FDE68A;
  }

  .signal-box.dangerous-signals {
    background: #FEE2E2;
    border: 2px solid #FCA5A5;
  }

  .signal-label {
    font-weight: 700;
    margin-bottom: 8px;
  }

  .signal-box ul {
    list-style: none;
    padding-left: 0;
    margin: 8px 0;
  }

  .signal-box li {
    padding: 4px 0 4px 20px;
    position: relative;
    font-size: 14px;
    line-height: 1.5;
  }

  .signal-box li:before {
    content: "•";
    position: absolute;
    left: 6px;
    font-weight: bold;
  }

  /* Progression section */
  .progression-section {
    margin: 20px 0;
  }

  .progression-icon {
    font-size: 32px;
    margin-bottom: 12px;
  }

  .progression-title {
    font-size: 17px;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 16px;
  }

  .week-section {
    padding: 14px;
    background: var(--gray-50);
    border-radius: 10px;
    margin: 12px 0;
  }

  .week-title {
    font-size: 15px;
    font-weight: 700;
    color: var(--primary-darker);
    margin-bottom: 10px;
  }

  /* Watch section */
  .watch-section {
    padding: 12px;
    border-radius: 8px;
    margin: 12px 0;
  }

  .watch-section.good {
    background: #F0FDF4;
    border: 2px solid #86EFAC;
  }

  .watch-section.concerning {
    background: #FEF9C3;
    border: 2px solid #FDE68A;
  }

  .watch-section h4 {
    font-size: 15px;
    font-weight: 700;
    margin-bottom: 8px;
  }

  .watch-section ul {
    list-style: none;
    padding-left: 0;
  }

  .watch-section li {
    padding: 4px 0 4px 20px;
    position: relative;
    font-size: 14px;
    line-height: 1.5;
  }

  .watch-section li:before {
    content: "•";
    position: absolute;
    left: 6px;
    font-weight: bold;
  }

  /* Training section */
  .training-goal {
    font-size: 14px;
    margin-top: 12px;
    padding: 12px;
    background: var(--primary-bg);
    border-radius: 8px;
  }

  /* Assessment sections */
  .assessment-section {
    padding: 12px;
    border-radius: 8px;
    margin: 12px 0;
  }

  .assessment-section.healthy {
    background: #F0FDF4;
    border: 2px solid #86EFAC;
  }

  .assessment-section.concerning {
    background: #FEF9C3;
    border: 2px solid #FDE68A;
  }

  .assessment-section.dangerous {
    background: #FEE2E2;
    border: 2px solid #FCA5A5;
  }

  .assessment-section h4 {
    font-size: 15px;
    font-weight: 700;
    margin-bottom: 10px;
  }

  .assessment-section ul {
    list-style: none;
    padding-left: 0;
  }

  .assessment-section li {
    padding: 4px 0 4px 20px;
    position: relative;
    font-size: 14px;
    line-height: 1.5;
  }

  .assessment-section li:before {
    content: "•";
    position: absolute;
    left: 6px;
    font-weight: bold;
  }

  /* Action items */
  .action-item, .improvement-item {
    padding: 14px;
    background: white;
    border: 2px solid var(--gray-200);
    border-radius: 10px;
    margin: 12px 0;
  }

  .action-icon, .improvement-icon {
    font-size: 28px;
    margin-bottom: 8px;
  }

  .action-title, .improvement-title {
    font-size: 15px;
    font-weight: 700;
    color: var(--gray-900);
    margin-bottom: 10px;
  }

  /* Restart protocol */
  .restart-step {
    padding: 14px;
    background: var(--gray-50);
    border-radius: 10px;
    margin: 12px 0;
  }

  .restart-step h4 {
    font-size: 15px;
    font-weight: 700;
    color: var(--primary-darker);
    margin-bottom: 8px;
  }

  .options-text {
    font-size: 14px;
    margin-top: 16px;
    padding: 12px;
    background: var(--primary-bg);
    border-radius: 8px;
    line-height: 1.6;
  }

  #progressContainer {
    transition: opacity 0.3s;
  }

  .hidden {
    display: none !important;
  }

  /* Subsection title */
  .subsection-title {
    font-size: 16px;
    font-weight: 700;
    color: var(--gray-800);
    margin: 16px 0 10px 0;
  }

  /* Checklist Styles */
  .checklist-subtitle {
    font-size: 13px;
    color: var(--gray-600);
    margin: -8px 0 16px 0;
    font-style: italic;
    font-weight: 400;
  }

  .checklist-items {
    list-style: none;
    padding-left: 0;
    margin: 12px 0;
  }

  .checklist-item {
    margin: 8px 0;
    transition: all 0.2s ease;
  }

  .checklist-label {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    cursor: pointer;
    padding: 10px;
    border-radius: 8px;
    transition: background 0.2s ease;
  }

  .checklist-label:hover {
    background: var(--gray-50);
  }

  .checklist-checkbox {
    width: 20px;
    height: 20px;
    min-width: 20px;
    margin-top: 2px;
    cursor: pointer;
    accent-color: var(--primary-darker);
  }

  .checklist-text {
    flex: 1;
    font-size: 14px;
    line-height: 1.6;
    color: var(--gray-700);
    transition: all 0.2s ease;
  }

  .checklist-checkbox:checked + .checklist-text {
    color: var(--gray-400);
    text-decoration: line-through;
  }
`;
document.head.appendChild(style);
