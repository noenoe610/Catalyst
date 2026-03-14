// APP.JS - Eating Problems Solver
// Proper rendering of answer groups, solutions, and checkboxes

class EatingProblemsSolver {
  constructor() {
    this.currentQuestionIndex = 0;
    this.answers = {};
    this.visibleQuestions = [];
    this.STORAGE_KEY = 'catalyst_eating_progress';
    
    this.init();
  }

  init() {
    // Check if returning user viewing solution
    const urlParams = new URLSearchParams(window.location.search);
    const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
    
    if (urlParams.get('view') === 'solution' && solverSolutions['eating_problems']) {
      const savedData = solverSolutions['eating_problems'];
      this.answers = savedData.answers;
      this.isReturningUser = true;
      
      const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
      const thisSolver = activeSolvers.find(s => s.name === 'Eating Problems');
      if (thisSolver) {
        const startDate = new Date(thisSolver.startDate);
        const today = new Date();
        const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
        thisSolver.day = Math.min(daysSinceStart, thisSolver.totalDays);
        thisSolver.progress = Math.round((thisSolver.day / thisSolver.totalDays) * 100);
        
        const solverIndex = activeSolvers.findIndex(s => s.name === 'Eating Problems');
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
  // SAVE & RESUME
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
        
        ${this.renderAnswerGroups(question)}
      </div>
    `;

    // Add save progress button if past question 2
    if (this.currentQuestionIndex >= 2) {
      html += `
        <button class="save-progress-btn" onclick="solver.saveProgress()">
          💾 Save Progress
        </button>
      `;
    }

    document.getElementById('questionContainer').innerHTML = html;
  }

  renderAnswerGroups(question) {
    let html = '';

    // Check if question has answer groups
    if (question.answerGroups) {
      question.answerGroups.forEach((group, groupIndex) => {
        html += `<div class="answer-group">`;
        html += `<div class="answer-group-label">${group.label}</div>`;
        html += `<div class="answer-options">`;
        
        group.answers.forEach((answer, answerIndex) => {
          const isSelected = this.answers[question.id] === answer.value;
          const selectedClass = isSelected ? 'selected' : '';
          const flagHtml = answer.flag ? `<span class="answer-flag answer-flag--${answer.flag}">${this.getFlagText(answer.flag)}</span>` : '';

          html += `
            <button class="answer-option ${selectedClass}" 
                    onclick="solver.selectAnswer('${question.id}', '${answer.value}', ${answer.terminal || false}, '${answer.solution || ''}')">
              <span class="answer-icon">${answer.icon}</span>
              <span class="answer-text">${answer.text}</span>
              ${flagHtml}
            </button>
          `;
        });
        
        html += `</div></div>`;
      });
    }

    return html;
  }

  getFlagText(flag) {
    const flags = {
      'emergency': 'EMERGENCY',
      'vet-required': 'VET NEEDED',
      'recommend-vet': 'VET RECOMMENDED'
    };
    return flags[flag] || '';
  }

  // ═══════════════════════════════════════════════════════════════
  // USER INTERACTION
  // ═══════════════════════════════════════════════════════════════
  
  selectAnswer(questionId, value, isTerminal, solutionId) {
    this.answers[questionId] = value;

    // Check if this is a terminal answer (immediate solution)
    if (isTerminal && solutionId) {
      this.showSolution(solutionId);
      return;
    }

    // Move to next question
    setTimeout(() => this.nextQuestion(), 300);
  }

  nextQuestion() {
    this.currentQuestionIndex++;
    this.updateVisibleQuestions(); // Recalculate visible questions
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
    try {
      console.log('showSolution called with:', forcedSolutionId);
      
      const solutionId = forcedSolutionId || DECISION_TREE.getSolution(this.answers);
      console.log('Solution ID:', solutionId);
      
      const solution = SOLUTIONS_DATABASE[solutionId];
      console.log('Solution found:', !!solution);

      if (!solution) {
        console.error('Solution not found:', solutionId);
        alert('Error: Solution not found - ' + solutionId);
        return;
      }

      this.clearSavedProgress();

      // Hide question UI
      document.getElementById('questionContainer').classList.add('hidden');
      document.getElementById('progressContainer').classList.add('hidden');
      document.getElementById('phaseLabel').classList.add('hidden');

      // Render solution
      console.log('Rendering solution...');
      const solutionHTML = this.renderSolutionHTML(solution);
      console.log('Solution HTML generated, length:', solutionHTML.length);
      
      document.getElementById('solutionContainer').innerHTML = solutionHTML;
      document.getElementById('solutionContainer').classList.remove('hidden');

      // Initialize checkboxes
      this.initializeCheckboxes();

      window.scrollTo({ top: 0, behavior: 'smooth' });
      console.log('Solution rendered successfully');
    } catch (error) {
      console.error('ERROR in showSolution:', error);
      alert('Error rendering solution: ' + error.message);
    }
  }

  renderSolutionHTML(solution) {
    try {
      console.log('renderSolutionHTML starting for solution:', solution.id);
      
      let html = `
        <!-- Medical Disclaimer (prominent for eating problems) -->
        ${this.renderMedicalDisclaimer()}
        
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

      console.log('Rendering solution sections...');
      // Render all sections dynamically
      html += this.renderSolutionSections(solution);

      // Restart button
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

      console.log('renderSolutionHTML completed successfully');
      return html;
    } catch (error) {
      console.error('ERROR in renderSolutionHTML:', error);
      return `<div class="solution-card"><h2>Error rendering solution</h2><p>${error.message}</p><pre>${error.stack}</pre></div>`;
    }
  }

  renderMedicalDisclaimer() {
    return `
      <div class="medical-disclaimer">
        <div class="disclaimer-icon">⚕️</div>
        <div class="disclaimer-content">
          <h3>Medical Disclaimer</h3>
          <p><strong>This website provides educational information only and cannot diagnose medical conditions.</strong> Eating problems can indicate serious health issues. If your cat shows signs of illness, is not eating, or is losing weight, consult a veterinarian. This tool is not a substitute for professional veterinary care.</p>
        </div>
      </div>
    `;
  }

  renderSolutionSections(solution) {
    let html = '';

    try {
      // Iterate through solution properties and render appropriately
      for (const [key, value] of Object.entries(solution)) {
        try {
          if (['id', 'icon', 'title', 'subtitle', 'urgency', 'layer1_quick_action'].includes(key)) {
            continue; // Already rendered
          }

          if (key === 'action_plan' && value) {
            console.log('Rendering action_plan');
            html += this.renderActionPlan(value);
          }
          else if (key.includes('understanding') || key === 'why_cats_eat_fast' || key === 'why_this_happens' || key === 'why_variety_matters' || key === 'what_is_pica') {
            console.log('Rendering understanding section:', key);
            html += this.renderUnderstandingSection(value);
          }
          else if (key === 'what_not_to_do') {
            console.log('Rendering warning section');
            html += this.renderWarningSection(value);
          }
          else if (key === 'medical_disclaimer' || key === 'disclaimer') {
            console.log('Rendering disclaimer section');
            html += this.renderDisclaimerSection(value);
          }
          else if (key.includes('medical_') || key.includes('why_vet') || key.includes('why_urgent') || key.includes('prepare_for') || key.includes('emergency_risks') || key.includes('behavioral_causes')) {
            // Medical/emergency sections - render as generic
            if (typeof value === 'object' && value.title) {
              console.log('Rendering medical section:', key);
              html += this.renderGenericSection(value);
            }
          }
          else if (key.includes('pro_tips') || key.includes('tips') || key.includes('strategies') || key.includes('timeline') || key.includes('success_') || key.includes('when_to_')) {
            // Tips, strategies, timelines - render as generic
            if (typeof value === 'object' && value.title) {
              console.log('Rendering tips/timeline section:', key);
              html += this.renderGenericSection(value);
            }
          }
          else if (key.includes('multi_cat') || key.includes('specific_') || key.includes('human_food')) {
            // Special case sections - render as generic
            if (typeof value === 'object' && value.title) {
              console.log('Rendering special section:', key);
              html += this.renderGenericSection(value);
            }
          }
          else if (typeof value === 'object' && value.title) {
            console.log('Rendering generic section:', key);
            html += this.renderGenericSection(value);
          }
        } catch (sectionError) {
          console.error(`ERROR rendering section '${key}':`, sectionError);
          html += `<div class="solution-card"><h3>Error in section: ${key}</h3><p>${sectionError.message}</p></div>`;
        }
      }
    } catch (error) {
      console.error('ERROR in renderSolutionSections:', error);
      html += `<div class="solution-card"><h2>Error rendering sections</h2><p>${error.message}</p></div>`;
    }

    return html;
  }

  renderActionPlan(plan) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">✅</div>
        <h3 class="solution-section-title">${plan.title || 'Action Plan'}</h3>
    `;

    // Handle different action plan structures
    if (plan.step1 || plan.solution1 || plan.phase1) {
      // Multi-step or multi-phase plan
      let stepNum = 1;
      while (plan[`step${stepNum}`] || plan[`solution${stepNum}`] || plan[`phase${stepNum}`]) {
        const step = plan[`step${stepNum}`] || plan[`solution${stepNum}`] || plan[`phase${stepNum}`];
        html += this.renderStep(step);
        stepNum++;
      }
    }
    else if (plan.checklist) {
      html += this.renderChecklist(plan.checklist);
    }
    else if (plan.protocol) {
      html += `<ul class="step-list">`;
      plan.protocol.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    html += `</div>`;
    return html;
  }

  renderStep(step) {
    let html = `
      <div class="step-card">
        <div class="step-number">${step.icon || '📋'}</div>
        <h4 class="step-title">${step.title}</h4>
    `;

    if (step.description) {
      html += `<p class="step-description">${step.description}</p>`;
    }

    if (step.goal) {
      html += `<p><strong>Goal:</strong> ${step.goal}</p>`;
    }

    if (step.why) {
      html += `<p><strong>Why:</strong> ${step.why}</p>`;
    }

    if (step.why_it_works) {
      html += `<p><strong>Why it works:</strong> ${step.why_it_works}</p>`;
    }

    if (step.how_it_works) {
      html += `<p><strong>How it works:</strong> ${step.how_it_works}</p>`;
    }

    if (step.warning) {
      html += `<p class="warning-text"><strong>⚠️ Warning:</strong> ${step.warning}</p>`;
    }

    if (step.critical) {
      html += `<p class="warning-text"><strong>⚠️ Critical:</strong> ${step.critical}</p>`;
    }

    if (step.critical_moment) {
      html += `<p class="warning-text"><strong>⚠️ Critical moment:</strong> ${step.critical_moment}</p>`;
    }

    if (step.when_needed) {
      html += `<p><strong>When needed:</strong> ${step.when_needed}</p>`;
    }

    if (step.reality_check) {
      html += `<p><strong>Reality check:</strong> ${step.reality_check}</p>`;
    }

    if (step.patience) {
      html += `<p><em>${step.patience}</em></p>`;
    }

    if (step.duration) {
      html += `<p><em>Duration: ${step.duration}</em></p>`;
    }

    if (step.timeline) {
      html += `<p><strong>Timeline:</strong> ${step.timeline}</p>`;
    }

    if (step.benefit) {
      html += `<p><strong>Benefit:</strong> ${step.benefit}</p>`;
    }

    if (step.works_for) {
      html += `<p><strong>Works for:</strong> ${step.works_for}</p>`;
    }

    if (step.best_for) {
      html += `<p><strong>Best for:</strong> ${step.best_for}</p>`;
    }

    if (step.source) {
      html += `<p><em>Source: ${step.source}</em></p>`;
    }

    if (step.important) {
      html += `<p class="warning-text"><strong>⚠️ Important:</strong> ${step.important}</p>`;
    }

    if (step.protocol && Array.isArray(step.protocol)) {
      html += `<ul class="step-list">`;
      step.protocol.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    if (step.steps && Array.isArray(step.steps)) {
      html += `<ul class="step-list">`;
      step.steps.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    if (step.rules && Array.isArray(step.rules)) {
      html += `<p><strong>Rules:</strong></p><ul class="step-list">`;
      step.rules.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    if (step.setup && Array.isArray(step.setup)) {
      html += `<p><strong>Setup:</strong></p><ul class="step-list">`;
      step.setup.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    if (step.how) {
      if (Array.isArray(step.how)) {
        html += `<ul class="step-list">`;
        step.how.forEach(item => {
          html += `<li>${item}</li>`;
        });
        html += `</ul>`;
      } else {
        html += `<p>${step.how}</p>`;
      }
    }

    // Handle food_recommendations
    if (step.food_recommendations && Array.isArray(step.food_recommendations)) {
      html += `<div style="margin-top: 12px;">`;
      step.food_recommendations.forEach(food => {
        html += `
          <div class="reason-item">
            <div class="reason-icon">🥫</div>
            <div class="reason-content">
              <h4>${food.type}</h4>
              ${food.why ? `<p><strong>Why:</strong> ${food.why}</p>` : ''}
              ${food.examples ? `<p><strong>Examples:</strong> ${food.examples}</p>` : ''}
              ${food.portion ? `<p><strong>Note:</strong> ${food.portion}</p>` : ''}
              ${food.benefit ? `<p><strong>Benefit:</strong> ${food.benefit}</p>` : ''}
            </div>
          </div>
        `;
      });
      html += `</div>`;
    }

    // Handle environmental_enrichment
    if (step.environmental_enrichment && Array.isArray(step.environmental_enrichment)) {
      html += `<p><strong>Environmental Enrichment:</strong></p><ul class="step-list">`;
      step.environmental_enrichment.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    // Handle alternatives_to_food_rewards
    if (step.alternatives_to_food_rewards && Array.isArray(step.alternatives_to_food_rewards)) {
      html += `<p><strong>Alternatives to food rewards:</strong></p><ul class="step-list">`;
      step.alternatives_to_food_rewards.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    // Handle body_condition_check
    if (step.body_condition_check && Array.isArray(step.body_condition_check)) {
      html += `<p><strong>Body Condition Check:</strong></p><ul class="step-list">`;
      step.body_condition_check.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    // Handle medications array
    if (step.medications && Array.isArray(step.medications)) {
      step.medications.forEach(med => {
        html += `
          <div class="reason-item">
            <div class="reason-icon">💊</div>
            <div class="reason-content">
              <h4>${med.medication}</h4>
              ${med.how_it_helps ? `<p>${med.how_it_helps}</p>` : ''}
              ${med.timeline ? `<p><strong>Timeline:</strong> ${med.timeline}</p>` : ''}
              ${med.note ? `<p><em>${med.note}</em></p>` : ''}
            </div>
          </div>
        `;
      });
    }

    // Handle when_you_catch_cat_chewing or similar arrays
    if (step.when_you_catch_cat_chewing && Array.isArray(step.when_you_catch_cat_chewing)) {
      html += `<p><strong>When you catch cat chewing:</strong></p><ul class="step-list">`;
      step.when_you_catch_cat_chewing.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    if (step.if_attention_seeking && Array.isArray(step.if_attention_seeking)) {
      html += `<p><strong>If attention-seeking:</strong></p><ul class="step-list">`;
      step.if_attention_seeking.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    if (step.for_fabric_chewers && Array.isArray(step.for_fabric_chewers)) {
      html += `<p><strong>For fabric chewers:</strong></p><ul class="step-list">`;
      step.for_fabric_chewers.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    if (step.recommendations && Array.isArray(step.recommendations)) {
      if (step.recommendations.length > 0 && typeof step.recommendations[0] === 'string') {
        html += `<p><strong>Recommendations:</strong></p><ul class="step-list">`;
        step.recommendations.forEach(item => {
          html += `<li>${item}</li>`;
        });
        html += `</ul>`;
      } else {
        step.recommendations.forEach(rec => {
          html += `
            <div class="reason-item" style="margin-left: 20px;">
              <div class="reason-icon">⭐</div>
              <div class="reason-content">
                <h4>${rec.name || rec.recommendation}</h4>
                ${rec.description ? `<p>${rec.description}</p>` : ''}
                ${rec.best_for ? `<p><strong>Best for:</strong> ${rec.best_for}</p>` : ''}
                ${rec.cost ? `<p><strong>Cost:</strong> ${rec.cost}</p>` : ''}
              </div>
            </div>
          `;
        });
      }
    }

    if (step.consult_veterinary_behaviorist) {
      html += `<p><strong>Consult Veterinary Behaviorist:</strong> ${step.consult_veterinary_behaviorist}</p>`;
    }

    // Handle methods array
    if (step.methods && Array.isArray(step.methods)) {
      step.methods.forEach(methodItem => {
        html += `
          <div class="reason-item" style="margin-left: 20px;">
            <div class="reason-icon">✓</div>
            <div class="reason-content">
              <h4>${methodItem.method}</h4>
              ${methodItem.how ? `<p>${methodItem.how}</p>` : ''}
              ${methodItem.why ? `<p><em>Why: ${methodItem.why}</em></p>` : ''}
              ${methodItem.options && Array.isArray(methodItem.options) ? `<ul class="step-list">${methodItem.options.map(opt => `<li>${opt}</li>`).join('')}</ul>` : ''}
            </div>
          </div>
        `;
      });
    }

    // Handle activities array
    if (step.activities && Array.isArray(step.activities)) {
      step.activities.forEach(activityItem => {
        html += `
          <div class="reason-item" style="margin-left: 20px;">
            <div class="reason-icon">🎯</div>
            <div class="reason-content">
              <h4>${activityItem.activity}</h4>
              ${activityItem.how ? `<p><strong>How:</strong> ${activityItem.how}</p>` : ''}
              ${activityItem.result ? `<p><strong>Result:</strong> ${activityItem.result}</p>` : ''}
              ${activityItem.examples ? `<p><strong>Examples:</strong> ${activityItem.examples}</p>` : ''}
            </div>
          </div>
        `;
      });
    }

    if (step.pros) html += `<p><strong>Pros:</strong> ${step.pros}</p>`;
    if (step.cons) html += `<p><strong>Cons:</strong> ${step.cons}</p>`;
    if (step.cost) html += `<p><strong>Cost:</strong> ${step.cost}</p>`;

    html += `</div>`;
    return html;
  }

  renderChecklist(checklist) {
    let html = `<div class="checklist">`;
    checklist.forEach((item, index) => {
      const itemText = typeof item === 'string' ? item : item.text;
      const checked = typeof item === 'object' ? item.checked : false;
      
      html += `
        <label class="checkbox-item">
          <input type="checkbox" ${checked ? 'checked' : ''} onchange="solver.toggleCheckbox(this)">
          <span class="checkbox-label">${itemText}</span>
        </label>
      `;
    });
    html += `</div>`;
    return html;
  }

  renderUnderstandingSection(section) {
    let html = `
      <div class="solution-card">
        <div class="solution-section-icon">🧠</div>
        <h3 class="solution-section-title">${section.title}</h3>
    `;

    // Handle all content types
    if (section.content) {
      html += `<p>${section.content}</p>`;
    }

    if (section.definition) {
      html += `<p><strong>Definition:</strong> ${section.definition}</p>`;
    }

    if (section.how_common) {
      html += `<p>${section.how_common}</p>`;
    }

    if (section.danger) {
      html += `<p class="warning-text"><strong>⚠️ Danger:</strong> ${section.danger}</p>`;
    }

    if (section.source) {
      html += `<p><em>${section.source}</em></p>`;
    }

    if (section.important) {
      html += `<p class="warning-text"><strong>⚠️ Important:</strong> ${section.important}</p>`;
    }

    // Handle facts array
    if (section.facts && Array.isArray(section.facts)) {
      html += `<ul class="step-list">`;
      section.facts.forEach(fact => {
        if (typeof fact === 'string') {
          html += `<li>${fact}</li>`;
        } else if (fact.fact) {
          html += `<li><strong>${fact.icon || ''} ${fact.fact}</strong>`;
          if (fact.source) html += ` <em>(${fact.source})</em>`;
          if (fact.impact) html += `<br>${fact.impact}`;
          if (fact.note) html += `<br>${fact.note}`;
          html += `</li>`;
        }
      });
      html += `</ul>`;
    }

    // Handle why_cats_overeat
    if (section.why_cats_overeat && Array.isArray(section.why_cats_overeat)) {
      html += `<ul class="step-list">`;
      section.why_cats_overeat.forEach(item => {
        html += `<li><strong>${item.reason}:</strong> ${item.explanation}</li>`;
      });
      html += `</ul>`;
    }

    // Handle reasons array
    if (section.reasons && Array.isArray(section.reasons)) {
      const hasStringReasons = section.reasons.some(r => typeof r === 'string');
      const hasObjectReasons = section.reasons.some(r => typeof r === 'object');
      
      if (hasStringReasons) {
        html += `<ul class="step-list">`;
        section.reasons.forEach(reason => {
          if (typeof reason === 'string') {
            html += `<li>${reason}</li>`;
          }
        });
        html += `</ul>`;
      }
      
      if (hasObjectReasons) {
        section.reasons.forEach(reason => {
          if (typeof reason === 'object') {
            if (reason.title || reason.reason) {
              html += `
                <div class="reason-item">
                  <div class="reason-icon">${reason.icon || '•'}</div>
                  <div class="reason-content">
                    <h4>${reason.title || reason.reason}</h4>
                    <p>${reason.explanation || reason.description}</p>
                  </div>
                </div>
              `;
            } else if (reason.risk) {
              html += `
                <div class="reason-item">
                  <div class="reason-icon">${reason.icon || '⚠️'}</div>
                  <div class="reason-content">
                    <h4>${reason.risk}</h4>
                    <p>${reason.explanation}</p>
                  </div>
                </div>
              `;
            }
          }
        });
      }
    }

    html += `</div>`;
    return html;
  }

  renderWarningSection(section) {
    let html = `
      <div class="warning-box">
        <h4>⚠️ ${section.title}</h4>
    `;
    
    if (section.mistakes) {
      section.mistakes.forEach(item => {
        if (typeof item === 'string') {
          html += `<p>${item}</p>`;
        } else if (typeof item === 'object' && item.mistake) {
          html += `
            <div class="reason-item">
              <div class="reason-icon">❌</div>
              <div class="reason-content">
                <h4>${item.mistake}</h4>
                ${item.why_bad ? `<p><strong>Why it's bad:</strong> ${item.why_bad}</p>` : ''}
                ${item.instead ? `<p><strong>Instead:</strong> ${item.instead}</p>` : ''}
              </div>
            </div>
          `;
        }
      });
    }
    
    html += `</div>`;
    return html;
  }

  renderDisclaimerSection(section) {
    return `
      <div class="solution-card disclaimer-card">
        <h4 class="disclaimer-title">${section.title}</h4>
        <p class="disclaimer-text">${section.text}</p>
      </div>
    `;
  }

  renderGenericSection(section) {
    let html = `
      <div class="solution-card">
        <h3 class="solution-section-title">${section.title}</h3>
    `;

    // Render intro text fields
    if (section.content) {
      html += `<p>${section.content}</p>`;
    }

    if (section.text) {
      html += `<p>${section.text}</p>`;
    }

    if (section.answer) {
      html += `<p>${section.answer}</p>`;
    }

    if (section.problem) {
      html += `<p><strong>Problem:</strong> ${section.problem}</p>`;
    }

    if (section.challenge) {
      html += `<p><strong>Challenge:</strong> ${section.challenge}</p>`;
    }

    if (section.urgent_message) {
      html += `<p class="warning-text"><strong>⚠️ ${section.urgent_message}</strong></p>`;
    }

    if (section.urgent) {
      html += `<p class="warning-text"><strong>⚠️ ${section.urgent}</strong></p>`;
    }

    if (section.definition) {
      html += `<p><strong>Definition:</strong> ${section.definition}</p>`;
    }

    if (section.how_common) {
      html += `<p>${section.how_common}</p>`;
    }

    if (section.danger) {
      html += `<p class="warning-text"><strong>⚠️ Danger:</strong> ${section.danger}</p>`;
    }

    if (section.source) {
      html += `<p><em>${section.source}</em></p>`;
    }

    if (section.tip) {
      html += `<p><em>💡 Tip: ${section.tip}</em></p>`;
    }

    if (section.important) {
      html += `<p class="warning-text"><strong>⚠️ Important:</strong> ${section.important}</p>`;
    }

    if (section.when) {
      html += `<p><strong>When:</strong> ${section.when}</p>`;
    }

    if (section.concept) {
      html += `<p><strong>Concept:</strong> ${section.concept}</p>`;
    }

    if (section.how_it_helps) {
      html += `<p><strong>How it helps:</strong> ${section.how_it_helps}</p>`;
    }

    if (section.action) {
      html += `<p><strong>Action:</strong> ${section.action}</p>`;
    }

    if (section.maintenance) {
      html += `<p><strong>Maintenance:</strong> ${section.maintenance}</p>`;
    }

    if (section.reality_check) {
      html += `<p><em>${section.reality_check}</em></p>`;
    }

    if (section.if_medical_ruled_out) {
      html += `<p>${section.if_medical_ruled_out}</p>`;
    }

    if (section.how_to_find) {
      html += `<p><strong>How to find:</strong> ${section.how_to_find}</p>`;
    }

    if (section.cost) {
      html += `<p><strong>Cost:</strong> ${section.cost}</p>`;
    }

    // Handle criteria/then/however pattern
    if (section.criteria && Array.isArray(section.criteria)) {
      html += `<ul class="step-list">`;
      section.criteria.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    if (section.then) {
      html += `<p><strong>Then:</strong> ${section.then}</p>`;
    }

    if (section.however) {
      html += `<p><strong>However:</strong> ${section.however}</p>`;
    }

    if (section.checklist) {
      html += this.renderChecklist(section.checklist);
    }

    // Handle when_to_go_to_vet_immediately
    if (section.when_to_go_to_vet_immediately && Array.isArray(section.when_to_go_to_vet_immediately)) {
      html += `<p class="warning-text"><strong>⚠️ Go to vet immediately if:</strong></p><ul class="step-list">`;
      section.when_to_go_to_vet_immediately.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    // Handle seek_specialist_if
    if (section.seek_specialist_if && Array.isArray(section.seek_specialist_if)) {
      html += `<p><strong>Seek specialist if:</strong></p><ul class="step-list">`;
      section.seek_specialist_if.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    // Handle textures array (for texture_guide)
    if (section.textures && Array.isArray(section.textures)) {
      section.textures.forEach(texture => {
        html += `
          <div class="reason-item">
            <div class="reason-icon">🥫</div>
            <div class="reason-content">
              <h4>${texture.type}</h4>
              ${texture.description ? `<p>${texture.description}</p>` : ''}
              ${texture.cats_who_like ? `<p><strong>Good for:</strong> ${texture.cats_who_like}</p>` : ''}
              ${texture.brands ? `<p><strong>Brands:</strong> ${texture.brands}</p>` : ''}
              ${texture.note ? `<p><em>${texture.note}</em></p>` : ''}
            </div>
          </div>
        `;
      });
    }

    // Handle problems array (for troubleshooting)
    if (section.problems && Array.isArray(section.problems)) {
      section.problems.forEach(problem => {
        html += `
          <div class="reason-item">
            <div class="reason-icon">❓</div>
            <div class="reason-content">
              <h4>${problem.issue}</h4>
              <p><strong>Solution:</strong> ${problem.solution}</p>
            </div>
          </div>
        `;
      });
    }

    // Handle causes array (for behavioral causes)
    if (section.causes && Array.isArray(section.causes)) {
      section.causes.forEach(cause => {
        html += `
          <div class="reason-item">
            <div class="reason-icon">💭</div>
            <div class="reason-content">
              <h4>${cause.cause}</h4>
              ${cause.explanation ? `<p>${cause.explanation}</p>` : ''}
              ${cause.most_common_in ? `<p><em>Most common in: ${cause.most_common_in}</em></p>` : ''}
              ${cause.target_items ? `<p><strong>Target items:</strong> ${cause.target_items}</p>` : ''}
              ${cause.triggers ? `<p><strong>Triggers:</strong> ${cause.triggers}</p>` : ''}
              ${cause.reinforcement ? `<p>${cause.reinforcement}</p>` : ''}
              ${cause.source ? `<p><em>${cause.source}</em></p>` : ''}
            </div>
          </div>
        `;
      });
    }

    // Handle reasons array (could be strings or objects)
    if (section.reasons && Array.isArray(section.reasons)) {
      const hasStringReasons = section.reasons.some(r => typeof r === 'string');
      const hasObjectReasons = section.reasons.some(r => typeof r === 'object');
      
      if (hasStringReasons) {
        html += `<ul class="step-list">`;
        section.reasons.forEach(reason => {
          if (typeof reason === 'string') {
            html += `<li>${reason}</li>`;
          }
        });
        html += `</ul>`;
      }
      
      if (hasObjectReasons) {
        section.reasons.forEach(reason => {
          if (typeof reason === 'object') {
            if (reason.title || reason.reason) {
              html += `
                <div class="reason-item">
                  <div class="reason-icon">${reason.icon || '•'}</div>
                  <div class="reason-content">
                    <h4>${reason.title || reason.reason}</h4>
                    <p>${reason.explanation || reason.description}</p>
                  </div>
                </div>
              `;
            } else if (reason.risk) {
              html += `
                <div class="reason-item">
                  <div class="reason-icon">${reason.icon || '⚠️'}</div>
                  <div class="reason-content">
                    <h4>${reason.risk}</h4>
                    <p>${reason.explanation}</p>
                  </div>
                </div>
              `;
            }
          }
        });
      }
    }

    // Handle facts array
    if (section.facts && Array.isArray(section.facts)) {
      html += `<ul class="step-list">`;
      section.facts.forEach(fact => {
        if (typeof fact === 'string') {
          html += `<li>${fact}</li>`;
        } else if (fact.fact) {
          html += `<li><strong>${fact.icon || ''} ${fact.fact}</strong>`;
          if (fact.source) html += ` <em>(${fact.source})</em>`;
          if (fact.impact) html += `<br>${fact.impact}`;
          if (fact.note) html += `<br>${fact.note}`;
          html += `</li>`;
        }
      });
      html += `</ul>`;
    }

    // Handle why_cats_overeat or similar arrays
    if (section.why_cats_overeat && Array.isArray(section.why_cats_overeat)) {
      html += `<ul class="step-list">`;
      section.why_cats_overeat.forEach(item => {
        html += `<li><strong>${item.reason}:</strong> ${item.explanation}</li>`;
      });
      html += `</ul>`;
    }

    // Handle conditions array (medical causes)
    if (section.conditions && Array.isArray(section.conditions)) {
      section.conditions.forEach(condition => {
        html += `
          <div class="reason-item">
            <div class="reason-icon">${condition.icon || '•'}</div>
            <div class="reason-content">
              <h4>${condition.condition || condition.name}</h4>
              ${condition.symptoms ? `<p><strong>Symptoms:</strong> ${condition.symptoms}</p>` : ''}
              ${condition.why_causes_pica ? `<p>${condition.why_causes_pica}</p>` : ''}
              ${condition.why ? `<p>${condition.why}</p>` : ''}
              ${condition.diagnosis ? `<p><strong>Diagnosis:</strong> ${condition.diagnosis}</p>` : ''}
              ${condition.treatment ? `<p><strong>Treatment:</strong> ${condition.treatment}</p>` : ''}
              ${condition.common_in ? `<p><em>Common in: ${condition.common_in}</em></p>` : ''}
              ${condition.note ? `<p><em>${condition.note}</em></p>` : ''}
              ${condition.action ? `<p><strong>Action:</strong> ${condition.action}</p>` : ''}
            </div>
          </div>
        `;
      });
    }

    // Handle tips array
    if (section.tips && Array.isArray(section.tips)) {
      section.tips.forEach(tipItem => {
        html += `
          <div class="reason-item">
            <div class="reason-icon">💡</div>
            <div class="reason-content">
              <h4>${tipItem.tip}</h4>
              <p>${tipItem.explanation}</p>
            </div>
          </div>
        `;
      });
    }

    // Handle mistakes array
    if (section.mistakes && Array.isArray(section.mistakes)) {
      section.mistakes.forEach(mistakeItem => {
        if (typeof mistakeItem === 'string') {
          html += `<p>❌ ${mistakeItem}</p>`;
        } else if (mistakeItem.mistake) {
          html += `
            <div class="reason-item">
              <div class="reason-icon">❌</div>
              <div class="reason-content">
                <h4>${mistakeItem.mistake}</h4>
                ${mistakeItem.why_bad ? `<p><strong>Why it's bad:</strong> ${mistakeItem.why_bad}</p>` : ''}
                ${mistakeItem.instead ? `<p><strong>Instead:</strong> ${mistakeItem.instead}</p>` : ''}
              </div>
            </div>
          `;
        }
      });
    }

    // Handle solutions array
    if (section.solutions && Array.isArray(section.solutions)) {
      section.solutions.forEach(sol => {
        if (typeof sol === 'string') {
          html += `<p>${sol}</p>`;
        } else if (sol.method || sol.strategy || sol.rule || sol.activity) {
          html += `
            <div class="reason-item">
              <div class="reason-icon">✅</div>
              <div class="reason-content">
                <h4>${sol.method || sol.strategy || sol.rule || sol.activity}</h4>
                ${sol.how ? `<p><strong>How:</strong> ${sol.how}</p>` : ''}
                ${sol.explanation ? `<p>${sol.explanation}</p>` : ''}
                ${sol.benefit ? `<p><strong>Benefit:</strong> ${sol.benefit}</p>` : ''}
                ${sol.pros ? `<p><strong>Pros:</strong> ${sol.pros}</p>` : ''}
                ${sol.cons ? `<p><strong>Cons:</strong> ${sol.cons}</p>` : ''}
                ${sol.recommended ? `<p><strong>Recommended:</strong> ${sol.recommended}</p>` : ''}
                ${sol.cost ? `<p><strong>Cost:</strong> ${sol.cost}</p>` : ''}
                ${sol.timeline ? `<p><strong>Timeline:</strong> ${sol.timeline}</p>` : ''}
                ${sol.source ? `<p><em>${sol.source}</em></p>` : ''}
              </div>
            </div>
          `;
        }
      });
    }

    // Handle steps array (simple list)
    if (section.steps && Array.isArray(section.steps)) {
      html += `<ol class="step-list">`;
      section.steps.forEach(step => {
        html += `<li>${step}</li>`;
      });
      html += `</ol>`;
    }

    // Handle setup array (at section level)
    if (section.setup && Array.isArray(section.setup)) {
      html += `<p><strong>Setup:</strong></p><ol class="step-list">`;
      section.setup.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ol>`;
    }

    // Handle dangers/risks array
    if (section.dangers && Array.isArray(section.dangers)) {
      section.dangers.forEach(danger => {
        html += `
          <div class="reason-item">
            <div class="reason-icon">${danger.icon || '⚠️'}</div>
            <div class="reason-content">
              <h4>${danger.condition || danger.danger}</h4>
              ${danger.description ? `<p>${danger.description}</p>` : ''}
              ${danger.how_it_happens ? `<p>${danger.how_it_happens}</p>` : ''}
              ${danger.timeline ? `<p><strong>Timeline:</strong> ${danger.timeline}</p>` : ''}
              ${danger.symptoms ? `<p><strong>Symptoms:</strong> ${danger.symptoms}</p>` : ''}
              ${danger.treatment ? `<p><strong>Treatment:</strong> ${danger.treatment}</p>` : ''}
              ${danger.fatality_risk ? `<p><strong>Risk:</strong> ${danger.fatality_risk}</p>` : ''}
              ${danger.most_dangerous_items ? `<p><strong>Most dangerous:</strong> ${danger.most_dangerous_items}</p>` : ''}
              ${danger.toxic_items ? `<p><strong>Toxic items:</strong> ${danger.toxic_items}</p>` : ''}
              ${danger.high_risk_items ? `<p><strong>High risk items:</strong> ${danger.high_risk_items}</p>` : ''}
            </div>
          </div>
        `;
      });
    }

    // Handle risks array
    if (section.risks && Array.isArray(section.risks)) {
      section.risks.forEach(risk => {
        html += `
          <div class="reason-item">
            <div class="reason-icon">⚠️</div>
            <div class="reason-content">
              <h4>${risk.danger}</h4>
              ${risk.how_it_happens ? `<p>${risk.how_it_happens}</p>` : ''}
              ${risk.symptoms ? `<p><strong>Symptoms:</strong> ${risk.symptoms}</p>` : ''}
              ${risk.treatment ? `<p><strong>Treatment:</strong> ${risk.treatment}</p>` : ''}
            </div>
          </div>
        `;
      });
    }

    // Handle timeline or realistic_expectations arrays
    if (section.timeline && Array.isArray(section.timeline)) {
      html += `<ul class="step-list">`;
      section.timeline.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    if (section.realistic_expectations && Array.isArray(section.realistic_expectations)) {
      html += `<ul class="step-list">`;
      section.realistic_expectations.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    // Handle good_signs and red_flags
    if (section.good_signs && Array.isArray(section.good_signs)) {
      html += `<p><strong>Good signs:</strong></p><ul class="step-list">`;
      section.good_signs.forEach(sign => {
        html += `<li>${sign}</li>`;
      });
      html += `</ul>`;
    }

    if (section.red_flags && Array.isArray(section.red_flags)) {
      html += `<p><strong>Red flags:</strong></p><ul class="step-list">`;
      section.red_flags.forEach(flag => {
        html += `<li>${flag}</li>`;
      });
      html += `</ul>`;
    }

    // Handle safe_actions and do_not arrays
    if (section.safe_actions && Array.isArray(section.safe_actions)) {
      html += `<p><strong>Safe actions:</strong></p><ul class="step-list">`;
      section.safe_actions.forEach(action => {
        html += `<li>${action}</li>`;
      });
      html += `</ul>`;
    }

    if (section.do_not && Array.isArray(section.do_not)) {
      html += `<p class="warning-text"><strong>Do NOT:</strong></p><ul class="step-list">`;
      section.do_not.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    // Handle implement array
    if (section.implement && Array.isArray(section.implement)) {
      html += `<p><strong>How to implement:</strong></p><ul class="step-list">`;
      section.implement.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    // Handle signs array
    if (section.signs && Array.isArray(section.signs)) {
      html += `<p><strong>Signs:</strong></p><ul class="step-list">`;
      section.signs.forEach(item => {
        html += `<li>${item}</li>`;
      });
      html += `</ul>`;
    }

    // Handle recommendations (can be strings or objects)
    if (section.recommendations && Array.isArray(section.recommendations)) {
      if (section.recommendations.length > 0 && typeof section.recommendations[0] === 'string') {
        // String array
        html += `<ul class="step-list">`;
        section.recommendations.forEach(rec => {
          html += `<li>${rec}</li>`;
        });
        html += `</ul>`;
      } else {
        // Object array
        section.recommendations.forEach(rec => {
          html += `
            <div class="reason-item">
              <div class="reason-icon">⭐</div>
              <div class="reason-content">
                <h4>${rec.name || rec.recommendation}</h4>
                ${rec.description ? `<p>${rec.description}</p>` : ''}
                ${rec.best_for ? `<p><strong>Best for:</strong> ${rec.best_for}</p>` : ''}
                ${rec.cost ? `<p><strong>Cost:</strong> ${rec.cost}</p>` : ''}
              </div>
            </div>
          `;
        });
      }
    }

    // Handle rules
    if (section.rules && Array.isArray(section.rules)) {
      html += `<ul class="step-list">`;
      section.rules.forEach(rule => {
        html += `<li>${rule}</li>`;
      });
      html += `</ul>`;
    }

    // Handle scenarios
    if (section.scenarios && Array.isArray(section.scenarios)) {
      section.scenarios.forEach(scenario => {
        html += `
          <div class="reason-item">
            <div class="reason-icon">📋</div>
            <div class="reason-content">
              <h4>${scenario.scenario}</h4>
              ${scenario.action ? `<p><strong>Action:</strong> ${scenario.action}</p>` : ''}
              ${scenario.requirements && Array.isArray(scenario.requirements) ? `<ul class="step-list">${scenario.requirements.map(r => `<li>${r}</li>`).join('')}</ul>` : ''}
            </div>
          </div>
        `;
      });
    }

    // Handle any other array properties generically
    for (const [key, value] of Object.entries(section)) {
      if (['title', 'content', 'text', 'answer', 'tip', 'important', 'when', 'concept', 'how_it_helps', 'action', 'problem', 'challenge', 'urgent_message', 'urgent', 'definition', 'how_common', 'danger', 'source', 'maintenance', 'reality_check', 'if_medical_ruled_out', 'how_to_find', 'cost', 'criteria', 'then', 'however', 'checklist', 'reasons', 'facts', 'conditions', 'tips', 'mistakes', 'solutions', 'steps', 'dangers', 'risks', 'timeline', 'realistic_expectations', 'good_signs', 'red_flags', 'why_cats_overeat', 'when_to_go_to_vet_immediately', 'seek_specialist_if', 'safe_actions', 'do_not', 'implement', 'signs', 'recommendations', 'rules', 'scenarios', 'causes', 'textures', 'problems', 'setup'].includes(key)) {
        continue; // Already handled
      }
      
      if (Array.isArray(value) && value.length > 0) {
        html += `<p><strong>${this.formatKey(key)}:</strong></p><ul class="step-list">`;
        value.forEach(item => {
          if (typeof item === 'string') {
            html += `<li>${item}</li>`;
          }
        });
        html += `</ul>`;
      } else if (typeof value === 'string' && value.length > 0 && !['icon'].includes(key)) {
        html += `<p><strong>${this.formatKey(key)}:</strong> ${value}</p>`;
      }
    }

    html += `</div>`;
    return html;
  }

  formatKey(key) {
    return key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  }

  getUrgencyText(urgency) {
    const texts = {
      'emergency': '🚨 EMERGENCY',
      'vet_required': '⚠️ VET REQUIRED',
      'recommend_vet': '💡 VET RECOMMENDED'
    };
    return texts[urgency] || urgency;
  }

  // ═══════════════════════════════════════════════════════════════
  // INTERACTIVE ELEMENTS
  // ═══════════════════════════════════════════════════════════════
  
  initializeCheckboxes() {
    // Checkboxes are functional on render
    // Can add analytics tracking here if needed
  }

  toggleCheckbox(checkbox) {
    // Optional: Save checkbox state to localStorage
    // For now, just visual feedback
  }

  // ═══════════════════════════════════════════════════════════════
  // UTILITIES
  // ═══════════════════════════════════════════════════════════════
  
  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }

  beginSolution() {
    const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
    const existingIndex = activeSolvers.findIndex(s => s.name === 'Eating Problems');
    
    const solverData = {
      name: 'Eating Problems',
      day: 1,
      totalDays: 14,
      progress: 7,
      href: 'solvers/eating-problems/index.html?view=solution',
      startDate: new Date().toISOString(),
      solutionId: 'eating_problems'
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
    
    solverSolutions['eating_problems'] = {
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
  solver = new EatingProblemsSolver();
});
