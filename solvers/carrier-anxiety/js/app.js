// APP.JS - Carrier/Travel Anxiety Solver
// Complete solution rendering with comprehensive property support

class CarrierAnxietySolver {
  constructor() {
    this.currentQuestionIndex = 0;
    this.answers = {};
    this.visibleQuestions = [];
    this.STORAGE_KEY = 'catalyst_carrier_progress';
    this.init();
  }

  init() {
    // Check if returning user viewing solution
    const urlParams = new URLSearchParams(window.location.search);
    const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
    
    if (urlParams.get('view') === 'solution' && solverSolutions['carrier_anxiety']) {
      const savedData = solverSolutions['carrier_anxiety'];
      this.answers = savedData.answers;
      this.isReturningUser = true;
      
      const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
      const thisSolver = activeSolvers.find(s => s.name === 'Carrier/Travel Anxiety');
      if (thisSolver) {
        const startDate = new Date(thisSolver.startDate);
        const today = new Date();
        const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
        thisSolver.day = Math.min(daysSinceStart, thisSolver.totalDays);
        thisSolver.progress = Math.round((thisSolver.day / thisSolver.totalDays) * 100);
        
        const solverIndex = activeSolvers.findIndex(s => s.name === 'Carrier/Travel Anxiety');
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

  checkForSavedProgress() {
    const saved = localStorage.getItem(this.STORAGE_KEY);
    if (saved) {
      const shouldResume = confirm("We found a saved assessment. Resume where you left off?");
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

  renderQuestion() {
    const question = this.getCurrentQuestion();
    if (!question) {
      this.showSolution();
      return;
    }

    const phase = DECISION_TREE.phases[question.phase];
    document.getElementById('phaseLabel').innerHTML = `
      <span class="phase-icon-sm">${phase.icon}</span> ${phase.label}
    `;

    let html = `
      <div class="question-card">
        <div class="question-icon">${question.icon}</div>
        <h2 class="question-title">${question.title}</h2>
        <p class="question-subtitle">${question.subtitle}</p>
        ${question.note ? `<div class="question-note">💡 ${question.note}</div>` : ''}
        ${this.renderAnswerGroups(question)}
      </div>
    `;

    if (this.currentQuestionIndex >= 2) {
      html += `<button class="save-progress-btn" onclick="solver.saveProgress()">💾 Save Progress</button>`;
    }

    document.getElementById('questionContainer').innerHTML = html;
  }

  renderAnswerGroups(question) {
    let html = '';
    const isMultiSelect = question.multiSelect;

    if (question.answerGroups) {
      question.answerGroups.forEach(group => {
        html += `<div class="answer-group">`;
        html += `<div class="answer-group-label">${group.label}</div>`;
        html += `<div class="answer-options">`;
        
        group.answers.forEach(answer => {
          const isSelected = isMultiSelect 
            ? (this.answers[question.id] || []).includes(answer.value)
            : this.answers[question.id] === answer.value;
          
          const selectedClass = isSelected ? 'selected' : '';
          const flagHtml = answer.flag ? `<span class="answer-flag answer-flag--${answer.flag}">${this.getFlagText(answer.flag)}</span>` : '';

          html += `
            <button class="answer-option ${selectedClass}" 
                    onclick="solver.selectAnswer('${question.id}', '${answer.value}', ${isMultiSelect}, ${answer.terminal || false}, '${answer.solution || ''}')">
              <span class="answer-icon">${answer.icon}</span>
              <span class="answer-text">${answer.text}</span>
              ${flagHtml}
            </button>
          `;
        });
        
        html += `</div></div>`;
      });
    }

    // If multi-select, add Continue button
    if (isMultiSelect) {
      html += `
        <button class="continue-btn" onclick="solver.continueFromMultiSelect()">
          Continue →
        </button>
      `;
    }

    return html;
  }

  getFlagText(flag) {
    const flags = {
      'emergency': 'URGENT',
      'vet-required': 'VET NEEDED',
      'recommend-vet': 'RECOMMENDED'
    };
    return flags[flag] || '';
  }

  selectAnswer(questionId, value, isMultiSelect, isTerminal, solutionId) {
    if (isMultiSelect) {
      if (!this.answers[questionId]) {
        this.answers[questionId] = [];
      }
      const index = this.answers[questionId].indexOf(value);
      if (index > -1) {
        this.answers[questionId].splice(index, 1);
      } else {
        this.answers[questionId].push(value);
      }
      this.renderQuestion();
    } else {
      this.answers[questionId] = value;
      if (isTerminal && solutionId) {
        this.showSolution(solutionId);
        return;
      }
      setTimeout(() => this.nextQuestion(), 300);
    }
  }

  continueFromMultiSelect() {
    const question = this.getCurrentQuestion();
    if (!this.answers[question.id] || this.answers[question.id].length === 0) {
      alert('Please select at least one option');
      return;
    }
    this.nextQuestion();
  }

  nextQuestion() {
    this.currentQuestionIndex++;
    this.updateVisibleQuestions();
    
    // Check if we're past the last question
    if (this.currentQuestionIndex >= this.getTotalQuestions()) {
      this.showSolution();
      return;
    }
    
    this.renderQuestion();
    this.updateProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  updateProgress() {
    const current = this.currentQuestionIndex + 1;
    const total = this.getTotalQuestions();
    const percentage = (current / total) * 100;
    document.getElementById('progressFill').style.width = `${percentage}%`;
    document.getElementById('progressText').textContent = `Question ${current} of ${total}`;
  }

  showSolution(forcedSolutionId = null) {
    const solutionId = forcedSolutionId || DECISION_TREE.getSolution(this.answers);
    const solution = SOLUTIONS_DATABASE[solutionId];

    if (!solution) {
      console.error('Solution not found:', solutionId);
      alert('Error: Solution not found - ' + solutionId);
      return;
    }

    this.clearSavedProgress();
    document.getElementById('questionContainer').classList.add('hidden');
    document.getElementById('progressContainer').classList.add('hidden');
    document.getElementById('phaseLabel').classList.add('hidden');
    document.getElementById('solutionContainer').innerHTML = this.renderSolutionHTML(solution);
    document.getElementById('solutionContainer').classList.remove('hidden');
    this.initializeCheckboxes();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  renderSolutionHTML(solution) {
    let html = `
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

    if (solution.layer1_quick_action) {
      html += `
        <div class="layer-1-box">
          <div class="layer-1-label">${solution.layer1_quick_action.label}</div>
          <div class="layer-1-text">${solution.layer1_quick_action.text}</div>
        </div>
      `;
    }

    // Render all other sections
    for (const [key, value] of Object.entries(solution)) {
      if (['id', 'icon', 'title', 'subtitle', 'urgency', 'layer1_quick_action'].includes(key)) continue;
      
      if (value && typeof value === 'object') {
        html += this.renderSection(key, value);
      }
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

  renderSection(key, section) {
    if (!section.title && !section.why && !section.goal) return '';

    let html = `<div class="solution-card">`;
    
    // Section header
    if (section.icon) html += `<div class="solution-section-icon">${section.icon}</div>`;
    if (section.title) html += `<h3 class="solution-section-title">${section.title}</h3>`;
    
    // Text properties
    if (section.why) html += `<p><strong>Why:</strong> ${section.why}</p>`;
    if (section.what) html += `<p><strong>What:</strong> ${section.what}</p>`;
    if (section.goal) html += `<p><strong>Goal:</strong> ${section.goal}</p>`;
    if (section.note) html += `<p class="note-text">${section.note}</p>`;
    if (section.reality) html += `<p><em>${section.reality}</em></p>`;
    if (section.overview) html += `<p>${section.overview}</p>`;
    if (section.key_principle) html += `<p class="warning-text"><strong>Key Principle:</strong> ${section.key_principle}</p>`;
    if (section.when) html += `<p><strong>When:</strong> ${section.when}</p>`;
    if (section.benefit) html += `<p><strong>Benefit:</strong> ${section.benefit}</p>`;
    if (section.pace) html += `<p><strong>Pace:</strong> ${section.pace}</p>`;
    if (section.important) html += `<p class="warning-text"><strong>⚠️ Important:</strong> ${section.important}</p>`;
    if (section.worth_it) html += `<p><em>${section.worth_it}</em></p>`;
    if (section.frequency) html += `<p><strong>Frequency:</strong> ${section.frequency}</p>`;
    if (section.features) html += `<p><strong>Features:</strong> ${section.features}</p>`;
    if (section.recovery) html += `<p><strong>Recovery:</strong> ${section.recovery}</p>`;
    if (section.action) html += `<p><strong>Action:</strong> ${section.action}</p>`;
    
    // Handle checklists
    if (section.checklist) {
      html += this.renderChecklist(section.checklist);
    }
    
    // Handle various array properties (strings only)
    const arrayProps = ['steps', 'protocol', 'rules', 'important_notes', 'watch_for', 'scenarios', 'solutions', 'benefits', 'timeline', 'success_markers', 'success_criteria', 'before_leaving', 'at_clinic', 'immediate', 'next_steps', 'ongoing', 'signs'];
    arrayProps.forEach(prop => {
      if (section[prop] && Array.isArray(section[prop]) && section[prop].length > 0 && typeof section[prop][0] === 'string') {
        html += `<ul class="step-list">`;
        section[prop].forEach(item => {
          html += `<li>${item}</li>`;
        });
        html += `</ul>`;
      }
    });

    // Handle activities array (objects with activity, how, frequency, benefit)
    if (section.activities && Array.isArray(section.activities)) {
      section.activities.forEach(item => {
        html += `
          <div class="step-card">
            <h4 class="step-title">${item.activity}</h4>
            ${item.how ? `<p>${item.how}</p>` : ''}
            ${item.frequency ? `<p><strong>Frequency:</strong> ${item.frequency}</p>` : ''}
            ${item.benefit ? `<p><strong>Benefit:</strong> ${item.benefit}</p>` : ''}
          </div>
        `;
      });
    }

    // Handle scenarios array (can be objects or strings)
    if (section.scenarios && Array.isArray(section.scenarios) && section.scenarios.length > 0) {
      if (typeof section.scenarios[0] === 'object') {
        section.scenarios.forEach(item => {
          html += `
            <div class="step-card">
              <h4 class="step-title">${item.situation || item.problem}</h4>
              ${item.solution ? `<p><strong>Solution:</strong> ${item.solution}</p>` : ''}
              ${item.preparation && Array.isArray(item.preparation) ? `<ul class="step-list">${item.preparation.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
            </div>
          `;
        });
      }
    }

    // Handle solutions array in special_situations
    if (section.solutions && Array.isArray(section.solutions) && section.solutions.length > 0 && typeof section.solutions[0] === 'object') {
      section.solutions.forEach(item => {
        html += `
          <div class="step-card">
            <h4 class="step-title">${item.situation}</h4>
            ${item.preparation && Array.isArray(item.preparation) ? `<ul class="step-list">${item.preparation.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
            ${item.tips && Array.isArray(item.tips) ? `<ul class="step-list">${item.tips.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}
          </div>
        `;
      });
    }

    // Handle options array (can be objects or strings)
    if (section.options && Array.isArray(section.options)) {
      if (section.options.length > 0 && typeof section.options[0] === 'object') {
        section.options.forEach(opt => {
          html += `
            <div class="step-card">
              <h4 class="step-title">${opt.med || opt.option || opt.name}</h4>
              ${opt.dose ? `<p><strong>Dose:</strong> ${opt.dose}</p>` : ''}
              ${opt.timing ? `<p><strong>Timing:</strong> ${opt.timing}</p>` : ''}
              ${opt.note ? `<p><em>${opt.note}</em></p>` : ''}
              ${opt.how ? `<p>${opt.how}</p>` : ''}
              ${opt.benefit ? `<p><strong>Benefit:</strong> ${opt.benefit}</p>` : ''}
              ${opt.cost ? `<p><strong>Cost:</strong> ${opt.cost}</p>` : ''}
            </div>
          `;
        });
      } else {
        html += `<ul class="step-list">`;
        section.options.forEach(opt => {
          html += `<li>${opt}</li>`;
        });
        html += `</ul>`;
      }
    }

    // Handle ALL nested objects generically
    for (const [key, value] of Object.entries(section)) {
      // Skip if already handled
      if (['title', 'icon', 'why', 'what', 'goal', 'note', 'reality', 'overview', 'key_principle', 'when', 'benefit', 'pace', 'important', 'worth_it', 'frequency', 'features', 'recovery', 'action', 'checklist', 'steps', 'protocol', 'rules', 'important_notes', 'watch_for', 'scenarios', 'solutions', 'benefits', 'timeline', 'success_markers', 'success_criteria', 'before_leaving', 'at_clinic', 'immediate', 'next_steps', 'ongoing', 'signs', 'activities', 'options'].includes(key)) {
        continue;
      }
      
      // If it's a nested object (not an array), render it
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        html += this.renderNestedObject(value);
      }
    }
    
    // Handle weekly progression objects
    const weeklyKeys = ['week_1_2', 'week_3_4', 'week_5_6', 'week_7_8', 'week_9', 'week_10_11', 'week_12'];
    weeklyKeys.forEach(weekKey => {
      if (section[weekKey]) {
        html += this.renderNestedObject(section[weekKey]);
      }
    });
    
    // Handle options array (can be objects or strings)
    if (section.options && Array.isArray(section.options)) {
      if (section.options.length > 0 && typeof section.options[0] === 'object') {
        section.options.forEach(opt => {
          html += `
            <div class="step-card">
              <h4 class="step-title">${opt.med || opt.option || opt.name}</h4>
              ${opt.dose ? `<p><strong>Dose:</strong> ${opt.dose}</p>` : ''}
              ${opt.timing ? `<p><strong>Timing:</strong> ${opt.timing}</p>` : ''}
              ${opt.note ? `<p><em>${opt.note}</em></p>` : ''}
              ${opt.how ? `<p>${opt.how}</p>` : ''}
              ${opt.cost ? `<p><strong>Cost:</strong> ${opt.cost}</p>` : ''}
            </div>
          `;
        });
      } else {
        html += `<ul class="step-list">`;
        section.options.forEach(opt => {
          html += `<li>${opt}</li>`;
        });
        html += `</ul>`;
      }
    }

    // Handle nested phases/steps/options (phase1, phase2, step1, step2, etc.)
    let stepNum = 1;
    while (section[`step${stepNum}`] || section[`option${stepNum}`] || section[`phase${stepNum}`]) {
      const step = section[`step${stepNum}`] || section[`option${stepNum}`] || section[`phase${stepNum}`];
      html += this.renderStep(step);
      stepNum++;
    }

    html += `</div>`;
    return html;
  }

  renderNestedObject(obj) {
    let html = `<div class="reason-item">`;
    html += `<div class="reason-icon">•</div>`;
    html += `<div class="reason-content">`;
    
    if (obj.title) html += `<h4>${obj.title}</h4>`;
    if (obj.what) html += `<p><strong>What:</strong> ${obj.what}</p>`;
    if (obj.why) html += `<p><strong>Why:</strong> ${obj.why}</p>`;
    if (obj.how) {
      if (typeof obj.how === 'string') {
        html += `<p><strong>How:</strong> ${obj.how}</p>`;
      } else if (Array.isArray(obj.how)) {
        html += `<p><strong>How:</strong></p><ul class="step-list">`;
        obj.how.forEach(item => html += `<li>${item}</li>`);
        html += `</ul>`;
      }
    }
    if (obj.when) html += `<p><strong>When:</strong> ${obj.when}</p>`;
    if (obj.dose) html += `<p><strong>Dose:</strong> ${obj.dose}</p>`;
    if (obj.timing) html += `<p><strong>Timing:</strong> ${obj.timing}</p>`;
    if (obj.timeline) html += `<p><strong>Timeline:</strong> ${obj.timeline}</p>`;
    if (obj.effects) html += `<p><strong>Effects:</strong> ${obj.effects}</p>`;
    if (obj.safety) html += `<p class="warning-text"><strong>Safety:</strong> ${obj.safety}</p>`;
    if (obj.get_it) html += `<p><strong>Get it:</strong> ${obj.get_it}</p>`;
    if (obj.note) html += `<p><em>${obj.note}</em></p>`;
    if (obj.med) html += `<p><strong>Medication:</strong> ${obj.med}</p>`;
    if (obj.rule) html += `<p class="warning-text"><strong>Rule:</strong> ${obj.rule}</p>`;
    if (obj.treats) html += `<p><strong>Treats:</strong> ${obj.treats}</p>`;
    if (obj.important) html += `<p class="warning-text"><strong>⚠️ Important:</strong> ${obj.important}</p>`;
    if (obj.consult) html += `<p><em>${obj.consult}</em></p>`;
    if (obj.benefit) html += `<p><strong>Benefit:</strong> ${obj.benefit}</p>`;
    if (obj.cost) html += `<p><strong>Cost:</strong> ${obj.cost}</p>`;
    if (obj.worth_it) html += `<p><em>${obj.worth_it}</em></p>`;
    if (obj.frequency) html += `<p><strong>Frequency:</strong> ${obj.frequency}</p>`;
    if (obj.features) html += `<p><strong>Features:</strong> ${obj.features}</p>`;
    if (obj.goal) html += `<p><strong>Goal:</strong> ${obj.goal}</p>`;
    if (obj.critical) html += `<p class="warning-text"><strong>⚠️ Critical:</strong> ${obj.critical}</p>`;
    if (obj.key_principle) html += `<p class="warning-text"><strong>Key Principle:</strong> ${obj.key_principle}</p>`;
    if (obj.pace) html += `<p><strong>Pace:</strong> ${obj.pace}</p>`;
    if (obj.watch_for) {
      if (typeof obj.watch_for === 'string') {
        html += `<p class="warning-text"><strong>Watch For:</strong> ${obj.watch_for}</p>`;
      }
    }
    if (obj.progression && typeof obj.progression === 'string') {
      html += `<p><strong>Progression:</strong> ${obj.progression}</p>`;
    }
    
    // Handle week properties (week5, week6, week7, week8, etc.) - these are text strings in progression objects
    for (let i = 1; i <= 20; i++) {
      const weekKey = `week${i}`;
      if (obj[weekKey] && typeof obj[weekKey] === 'string') {
        html += `<p><strong>Week ${i}:</strong> ${obj[weekKey]}</p>`;
      }
    }
    if (obj.increase && typeof obj.increase === 'string') {
      html += `<p><strong>Progression:</strong> ${obj.increase}</p>`;
    }
    
    // Handle checklist within nested object
    if (obj.checklist) {
      html += this.renderChecklist(obj.checklist);
    }
    
    // Handle arrays within nested object - EXPANDED LIST
    const arrayProps = ['steps', 'protocol', 'how_to_give', 'options', 'activities', 'setup', 'preparation', 'stationary_car', 'short_drives', 'stationary', 'progression', 'success_markers', 'before_leaving', 'at_clinic', 'immediate', 'next_steps', 'tips', 'schedule', 'phases', 'watch_for'];
    arrayProps.forEach(prop => {
      if (obj[prop] && Array.isArray(obj[prop])) {
        if (obj[prop].length > 0 && typeof obj[prop][0] === 'object') {
          // Array of objects
          obj[prop].forEach(item => {
            html += `<div style="margin-left: 20px; margin-top: 8px; padding: 10px; background: #f9fafb; border-radius: 6px;">`;
            if (item.med || item.name) html += `<strong>${item.med || item.name}:</strong> `;
            if (item.dose) html += `${item.dose} `;
            if (item.timing) html += `(${item.timing}) `;
            if (item.how) html += `<br>${item.how}`;
            if (item.timeline) html += `<br><em>Timeline: ${item.timeline}</em>`;
            if (item.benefit) html += `<br><em>Benefit: ${item.benefit}</em>`;
            if (item.note) html += `<br><em>${item.note}</em>`;
            html += `</div>`;
          });
        } else {
          // Array of strings
          html += `<ul class="step-list">`;
          obj[prop].forEach(item => {
            html += `<li>${typeof item === 'string' ? item : item.text || ''}</li>`;
          });
          html += `</ul>`;
        }
      }
    });
    
    html += `</div></div>`;
    return html;
  }

  renderStep(step) {
    if (!step || typeof step !== 'object') return '';
    
    let html = `<div class="step-card">`;
    if (step.icon) html += `<div class="step-number">${step.icon}</div>`;
    if (step.title) html += `<h4 class="step-title">${step.title}</h4>`;
    if (step.description) html += `<p class="step-description">${step.description}</p>`;
    if (step.why) html += `<p><strong>Why:</strong> ${step.why}</p>`;
    if (step.what) html += `<p><strong>What:</strong> ${step.what}</p>`;
    if (step.goal) html += `<p><strong>Goal:</strong> ${step.goal}</p>`;
    if (step.note) html += `<p><em>${step.note}</em></p>`;
    if (step.critical) html += `<p class="warning-text"><strong>⚠️ Critical:</strong> ${step.critical}</p>`;
    if (step.important) html += `<p class="warning-text"><strong>⚠️ Important:</strong> ${step.important}</p>`;
    if (step.week) html += `<p><strong>Week:</strong> ${step.week}</p>`;
    if (step.frequency) html += `<p><strong>Frequency:</strong> ${step.frequency}</p>`;
    if (step.action) html += `<p><strong>Action:</strong> ${step.action}</p>`;
    
    if (step.how) {
      if (typeof step.how === 'string') {
        html += `<p>${step.how}</p>`;
      } else if (Array.isArray(step.how)) {
        html += `<ul class="step-list">`;
        step.how.forEach(item => html += `<li>${item}</li>`);
        html += `</ul>`;
      }
    }

    // Handle nested arrays
    const arrayProps = ['protocol', 'steps', 'setup', 'activities', 'requirements', 'timeline', 'stationary', 'stationary_car', 'short_drives'];
    arrayProps.forEach(prop => {
      if (step[prop] && Array.isArray(step[prop])) {
        html += `<ul class="step-list">`;
        step[prop].forEach(item => {
          html += `<li>${typeof item === 'string' ? item : item.text || ''}</li>`;
        });
        html += `</ul>`;
      }
    });
    
    // Handle progression specifically (can be array OR object)
    if (step.progression) {
      if (Array.isArray(step.progression)) {
        html += `<ul class="step-list">`;
        step.progression.forEach(item => {
          html += `<li>${typeof item === 'string' ? item : item.text || ''}</li>`;
        });
        html += `</ul>`;
      } else if (typeof step.progression === 'object') {
        html += this.renderNestedObject(step.progression);
      }
    }

    if (step.checklist) html += this.renderChecklist(step.checklist);
    if (step.cost) html += `<p class="cost-text"><strong>Cost:</strong> ${step.cost}</p>`;
    if (step.effectiveness) html += `<p><strong>Effectiveness:</strong> ${step.effectiveness}</p>`;
    
    // Handle nested objects within steps
    for (const [key, value] of Object.entries(step)) {
      if (['icon', 'title', 'description', 'why', 'what', 'goal', 'note', 'critical', 'important', 'week', 'frequency', 'action', 'how', 'protocol', 'steps', 'setup', 'activities', 'requirements', 'timeline', 'progression', 'stationary', 'stationary_car', 'short_drives', 'checklist', 'cost', 'effectiveness'].includes(key)) {
        continue; // Already handled
      }
      
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        // It's a nested object - render it
        html += this.renderNestedObject(value);
      }
    }
    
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
          <input type="checkbox" ${checked ? 'checked' : ''}>
          <span class="checkbox-label">${itemText}</span>
        </label>
      `;
    });
    html += `</div>`;
    return html;
  }

  getUrgencyText(urgency) {
    const texts = {
      'emergency': '🚨 URGENT',
      'vet_required': '⚠️ ACTION REQUIRED'
    };
    return texts[urgency] || urgency;
  }

  initializeCheckboxes() {
    // Checkboxes ready to use
  }

  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }

  beginSolution() {
    const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
    const existingIndex = activeSolvers.findIndex(s => s.name === 'Carrier/Travel Anxiety');
    
    const solverData = {
      name: 'Carrier/Travel Anxiety',
      day: 1,
      totalDays: 14,
      progress: 7,
      href: 'solvers/carrier-anxiety/index.html?view=solution',
      startDate: new Date().toISOString(),
      solutionId: 'carrier_anxiety'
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
    
    solverSolutions['carrier_anxiety'] = {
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

let solver;
window.addEventListener('DOMContentLoaded', () => {
  solver = new CarrierAnxietySolver();
});
