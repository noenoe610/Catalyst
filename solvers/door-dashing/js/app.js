// APP.JS - Door Dashing/Escape Artist Solver
// Complete solution rendering with comprehensive property support

class DoorDashingSolver {
  constructor() {
    this.currentQuestionIndex = 0;
    this.answers = {};
    this.visibleQuestions = [];
    this.STORAGE_KEY = 'catalyst_doordashing_progress';
    this.init();
  }

  init() {
    // Check if returning user viewing solution
    const urlParams = new URLSearchParams(window.location.search);
    const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
    
    if (urlParams.get('view') === 'solution' && solverSolutions['door_dashing']) {
      const savedData = solverSolutions['door_dashing'];
      this.answers = savedData.answers;
      this.isReturningUser = true;
      
      const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
      const thisSolver = activeSolvers.find(s => s.name === 'Door Dashing');
      if (thisSolver) {
        const startDate = new Date(thisSolver.startDate);
        const today = new Date();
        const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
        thisSolver.day = Math.min(daysSinceStart, thisSolver.totalDays);
        thisSolver.progress = Math.round((thisSolver.day / thisSolver.totalDays) * 100);
        
        const solverIndex = activeSolvers.findIndex(s => s.name === 'Door Dashing');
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
    if (!section.title && !section.why && !section.goal && !section.males && !section.females) return '';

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
    if (section.exception) html += `<p><strong>Exception:</strong> ${section.exception}</p>`;
    if (section.temptation) html += `<p><strong>Temptation:</strong> ${section.temptation}</p>`;
    if (section.overview) html += `<p>${section.overview}</p>`;
    if (section.enrichment_impact) html += `<p><strong>Enrichment impact:</strong> ${section.enrichment_impact}</p>`;
    if (section.training_impact) html += `<p><strong>Training impact:</strong> ${section.training_impact}</p>`;
    if (section.long_term) html += `<p><strong>Long term:</strong> ${section.long_term}</p>`;
    if (section.effectiveness) html += `<p><strong>Effectiveness:</strong> ${section.effectiveness}</p>`;
    if (section.timing) html += `<p><strong>Timing:</strong> ${section.timing}</p>`;
    if (section.diy_vs_buy) html += `<p><strong>DIY vs Buy:</strong> ${section.diy_vs_buy}</p>`;
    if (section.worth_it) html += `<p><em>${section.worth_it}</em></p>`;
    if (section.transition) html += `<p><strong>Transition:</strong> ${section.transition}</p>`;
    if (section.priority) html += `<p class="warning-text"><strong>Priority:</strong> ${section.priority}</p>`;
    if (section.who) html += `<p><strong>Who:</strong> ${section.who}</p>`;
    if (section.cost) html += `<p><strong>Cost:</strong> ${section.cost}</p>`;
    
    // Handle nested males/females objects
    if (section.males) {
      html += this.renderNestedObject(section.males);
    }
    if (section.females) {
      html += this.renderNestedObject(section.females);
    }
    
    // Handle other nested objects (sit_stay_protocol, go_to_mat, ideal_solution, etc.)
    if (section.sit_stay_protocol) {
      html += this.renderNestedObject(section.sit_stay_protocol);
    }
    if (section.go_to_mat) {
      html += this.renderNestedObject(section.go_to_mat);
    }
    if (section.ideal_solution) {
      html += this.renderNestedObject(section.ideal_solution);
    }
    if (section.alternative_command) {
      html += this.renderNestedObject(section.alternative_command);
    }
    
    // Handle checklists
    if (section.checklist) {
      html += this.renderChecklist(section.checklist);
    }
    
    // Handle various array properties (strings only)
    const arrayProps = ['actions', 'steps', 'protocol', 'rules', 'requirements', 'signs', 'behaviors', 'timeline', 'key_points', 'benefits', 'reality', 'within_24_hours', 'success_factors', 'ongoing', 'health', 'population'];
    arrayProps.forEach(prop => {
      if (section[prop] && Array.isArray(section[prop])) {
        html += `<ul class="step-list">`;
        section[prop].forEach(item => {
          html += `<li>${typeof item === 'string' ? item : item.text || item.title || ''}</li>`;
        });
        html += `</ul>`;
      }
    });

    // Handle must_haves array (objects with item, why, setup, cost, etc.)
    if (section.must_haves && Array.isArray(section.must_haves)) {
      section.must_haves.forEach(item => {
        html += `
          <div class="step-card">
            <h4 class="step-title">${item.item}</h4>
            ${item.why ? `<p><strong>Why:</strong> ${item.why}</p>` : ''}
            ${item.setup ? `<p><strong>Setup:</strong> ${item.setup}</p>` : ''}
            ${item.tools ? `<p><strong>Tools:</strong> ${item.tools}</p>` : ''}
            ${item.schedule ? `<p><strong>Schedule:</strong> ${item.schedule}</p>` : ''}
            ${item.products ? `<p><strong>Products:</strong> ${item.products}</p>` : ''}
            ${item.cost ? `<p><strong>Cost:</strong> ${item.cost}</p>` : ''}
          </div>
        `;
      });
    }

    // Handle nested steps (step1, step2, etc.)
    let stepNum = 1;
    while (section[`step${stepNum}`] || section[`option${stepNum}`] || section[`phase${stepNum}`]) {
      const step = section[`step${stepNum}`] || section[`option${stepNum}`] || section[`phase${stepNum}`];
      html += this.renderStep(step);
      stepNum++;
    }

    // Handle 'options' array with objects
    if (section.options && Array.isArray(section.options)) {
      section.options.forEach(opt => {
        if (typeof opt === 'object' && opt.resource) {
          // It's a resource option
          html += `
            <div class="step-card">
              <h4 class="step-title">${opt.resource}</h4>
              ${opt.how ? `<p>${opt.how}</p>` : ''}
              ${opt.cost ? `<p><strong>Cost:</strong> ${opt.cost}</p>` : ''}
            </div>
          `;
        } else {
          html += this.renderStep(opt);
        }
      });
    }

    // Handle 'products' array with objects
    if (section.products && Array.isArray(section.products)) {
      section.products.forEach(product => {
        html += `
          <div class="step-card">
            <h4 class="step-title">${product.name}</h4>
            ${product.description ? `<p>${product.description}</p>` : ''}
            ${product.cost ? `<p><strong>Cost:</strong> ${product.cost}</p>` : ''}
            ${product.where ? `<p><strong>Where:</strong> ${product.where}</p>` : ''}
            ${product.features ? `<p><strong>Features:</strong> ${product.features}</p>` : ''}
          </div>
        `;
      });
    }

    // Handle 'essentials' array with objects
    if (section.essentials && Array.isArray(section.essentials)) {
      section.essentials.forEach(item => {
        html += `
          <div class="step-card">
            <h4 class="step-title">${item.item}</h4>
            ${item.why ? `<p><strong>Why:</strong> ${item.why}</p>` : ''}
            ${item.setup ? `<p><strong>Setup:</strong> ${item.setup}</p>` : ''}
            ${item.add ? `<p><strong>Add:</strong> ${item.add}</p>` : ''}
            ${item.activities && Array.isArray(item.activities) ? `<ul class="step-list">${item.activities.map(a => `<li>${a}</li>`).join('')}</ul>` : ''}
          </div>
        `;
      });
    }

    // Handle 'types' array with objects
    if (section.types && Array.isArray(section.types)) {
      section.types.forEach(typeItem => {
        html += `
          <div class="step-card">
            <h4 class="step-title">${typeItem.type}</h4>
            ${typeItem.description ? `<p>${typeItem.description}</p>` : ''}
            ${typeItem.cost ? `<p><strong>Cost:</strong> ${typeItem.cost}</p>` : ''}
            ${typeItem.best_for ? `<p><strong>Best for:</strong> ${typeItem.best_for}</p>` : ''}
          </div>
        `;
      });
    }

    // Handle 'scenarios' array (can be strings or objects)
    if (section.scenarios && Array.isArray(section.scenarios)) {
      if (section.scenarios.length > 0 && typeof section.scenarios[0] === 'string') {
        html += `<ul class="step-list">`;
        section.scenarios.forEach(scenario => {
          html += `<li>${scenario}</li>`;
        });
        html += `</ul>`;
      } else {
        section.scenarios.forEach(scenario => {
          html += `
            <div class="step-card">
              <h4 class="step-title">${scenario.situation || scenario.scenario}</h4>
              ${scenario.solution ? `<p><strong>Solution:</strong> ${scenario.solution}</p>` : ''}
              ${scenario.action ? `<p><strong>Action:</strong> ${scenario.action}</p>` : ''}
            </div>
          `;
        });
      }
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
    if (obj.overview) html += `<p>${obj.overview}</p>`;
    if (obj.effectiveness) html += `<p><strong>Effectiveness:</strong> ${obj.effectiveness}</p>`;
    if (obj.priority) html += `<p class="warning-text"><strong>Priority:</strong> ${obj.priority}</p>`;
    
    // Handle checklist within nested object
    if (obj.checklist) {
      html += this.renderChecklist(obj.checklist);
    }
    
    // Handle essentials array within nested object
    if (obj.essentials && Array.isArray(obj.essentials)) {
      obj.essentials.forEach(item => {
        html += `
          <div style="margin-left: 20px; margin-top: 12px; padding: 12px; background: #f9fafb; border-radius: 8px;">
            <h5 style="font-weight: 600; margin-bottom: 6px;">${item.item}</h5>
            ${item.why ? `<p><strong>Why:</strong> ${item.why}</p>` : ''}
            ${item.setup ? `<p><strong>Setup:</strong> ${item.setup}</p>` : ''}
            ${item.add ? `<p><strong>Add:</strong> ${item.add}</p>` : ''}
            ${item.how ? `<p>${item.how}</p>` : ''}
            ${item.activities && Array.isArray(item.activities) ? `<ul class="step-list">${item.activities.map(a => `<li>${a}</li>`).join('')}</ul>` : ''}
          </div>
        `;
      });
    }
    
    // Handle behaviors array
    if (obj.behaviors && Array.isArray(obj.behaviors)) {
      html += `<ul class="step-list">`;
      obj.behaviors.forEach(behavior => {
        html += `<li>${behavior}</li>`;
      });
      html += `</ul>`;
    }
    
    // Handle key_points array
    if (obj.key_points && Array.isArray(obj.key_points)) {
      html += `<ul class="step-list">`;
      obj.key_points.forEach(point => {
        html += `<li>${point}</li>`;
      });
      html += `</ul>`;
    }
    
    // Handle protocol array
    if (obj.protocol && Array.isArray(obj.protocol)) {
      html += `<ul class="step-list">`;
      obj.protocol.forEach(step => {
        html += `<li>${step}</li>`;
      });
      html += `</ul>`;
    }
    
    // Handle options array (for ideal_solution)
    if (obj.options && Array.isArray(obj.options)) {
      html += `<ul class="step-list">`;
      obj.options.forEach(option => {
        html += `<li>${option}</li>`;
      });
      html += `</ul>`;
    }
    
    // Other text properties
    if (obj.hormone) html += `<p><em>${obj.hormone}</em></p>`;
    if (obj.description) html += `<p>${obj.description}</p>`;
    if (obj.note) html += `<p><em>${obj.note}</em></p>`;
    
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
    if (step.note) html += `<p><em>${step.note}</em></p>`;
    if (step.priority) html += `<p class="warning-text"><strong>Priority:</strong> ${step.priority}</p>`;
    if (step.critical) html += `<p class="warning-text"><strong>⚠️ Critical:</strong> ${step.critical}</p>`;
    if (step.goal) html += `<p><strong>Goal:</strong> ${step.goal}</p>`;
    if (step.what) html += `<p><strong>What:</strong> ${step.what}</p>`;
    if (step.overview) html += `<p>${step.overview}</p>`;
    if (step.exception) html += `<p><strong>Exception:</strong> ${step.exception}</p>`;
    if (step.transition) html += `<p><strong>Transition:</strong> ${step.transition}</p>`;
    if (step.temptation) html += `<p><strong>Temptation:</strong> ${step.temptation}</p>`;
    if (step.diy_vs_buy) html += `<p><strong>DIY vs Buy:</strong> ${step.diy_vs_buy}</p>`;
    if (step.website) html += `<p><strong>Website:</strong> ${step.website}</p>`;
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
    // First handle arrays that are STRINGS ONLY
    const stringArrayProps = ['protocol', 'actions', 'steps', 'activities', 'requirements', 'timeline', 'immediate_actions', 'toys', 'equipment', 'key_points', 'rules', 'signs', 'health', 'population', 'reality', 'ongoing', 'behavior'];
    stringArrayProps.forEach(prop => {
      if (step[prop] && Array.isArray(step[prop])) {
        html += `<ul class="step-list">`;
        step[prop].forEach(item => {
          html += `<li>${typeof item === 'string' ? item : item.text || ''}</li>`;
        });
        html += `</ul>`;
      }
    });

    // Handle setup array (objects with item, how, cost, impact, products)
    if (step.setup && Array.isArray(step.setup)) {
      step.setup.forEach(setupItem => {
        if (typeof setupItem === 'object') {
          html += `
            <div class="step-card" style="margin-left: 20px;">
              <h5 style="font-weight: 600; margin-bottom: 8px;">${setupItem.item}</h5>
              ${setupItem.how ? `<p>${setupItem.how}</p>` : ''}
              ${setupItem.impact ? `<p><strong>Impact:</strong> ${setupItem.impact}</p>` : ''}
              ${setupItem.products ? `<p><strong>Products:</strong> ${setupItem.products}</p>` : ''}
              ${setupItem.cost ? `<p><strong>Cost:</strong> ${setupItem.cost}</p>` : ''}
            </div>
          `;
        } else {
          html += `<p>${setupItem}</p>`;
        }
      });
    }

    // Handle products array (objects with name, description, cost, best_for)
    if (step.products && Array.isArray(step.products)) {
      step.products.forEach(product => {
        if (typeof product === 'object') {
          html += `
            <div class="step-card" style="margin-left: 20px;">
              <h5 style="font-weight: 600; margin-bottom: 8px;">${product.name}</h5>
              ${product.description ? `<p>${product.description}</p>` : ''}
              ${product.best_for ? `<p><strong>Best for:</strong> ${product.best_for}</p>` : ''}
              ${product.features ? `<p><strong>Features:</strong> ${product.features}</p>` : ''}
              ${product.cost ? `<p><strong>Cost:</strong> ${product.cost}</p>` : ''}
            </div>
          `;
        } else {
          html += `<p>${product}</p>`;
        }
      });
    }

    // Handle ideas array (objects with item, how, cost, note)
    if (step.ideas && Array.isArray(step.ideas)) {
      step.ideas.forEach(idea => {
        if (typeof idea === 'object') {
          html += `
            <div class="step-card" style="margin-left: 20px;">
              <h5 style="font-weight: 600; margin-bottom: 8px;">${idea.item}</h5>
              ${idea.how ? `<p>${idea.how}</p>` : ''}
              ${idea.note ? `<p><em>${idea.note}</em></p>` : ''}
              ${idea.cost ? `<p><strong>Cost:</strong> ${idea.cost}</p>` : ''}
            </div>
          `;
        } else {
          html += `<p>${idea}</p>`;
        }
      });
    }

    // Handle options array (objects with option, how, cost, effectiveness, etc.)
    if (step.options && Array.isArray(step.options)) {
      step.options.forEach(opt => {
        if (typeof opt === 'object') {
          html += `
            <div class="step-card" style="margin-left: 20px;">
              <h5 style="font-weight: 600; margin-bottom: 8px;">${opt.option || opt.name}</h5>
              ${opt.how ? `<p>${opt.how}</p>` : ''}
              ${opt.effectiveness ? `<p><strong>Effectiveness:</strong> ${opt.effectiveness}</p>` : ''}
              ${opt.best_for ? `<p><strong>Best for:</strong> ${opt.best_for}</p>` : ''}
              ${opt.install ? `<p><strong>Install:</strong> ${opt.install}</p>` : ''}
              ${opt.cost ? `<p><strong>Cost:</strong> ${opt.cost}</p>` : ''}
            </div>
          `;
        } else {
          html += `<p>${opt}</p>`;
        }
      });
    }

    if (step.checklist) html += this.renderChecklist(step.checklist);
    
    // Handle nested objects within steps/phases (like safety, enrichment in phase1)
    for (const [key, value] of Object.entries(step)) {
      if (['icon', 'title', 'description', 'why', 'note', 'priority', 'critical', 'goal', 'what', 'overview', 'exception', 'transition', 'temptation', 'diy_vs_buy', 'website', 'how', 'protocol', 'actions', 'steps', 'activities', 'requirements', 'timeline', 'immediate_actions', 'toys', 'equipment', 'key_points', 'rules', 'signs', 'health', 'population', 'reality', 'ongoing', 'behavior', 'setup', 'products', 'ideas', 'options', 'checklist', 'cost', 'effectiveness', 'timing', 'how_it_works', 'mistake', 'safety'].includes(key)) {
        continue; // Already handled
      }
      
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        // It's a nested object - render it
        html += this.renderNestedObject(value);
      }
    }
    
    if (step.cost) html += `<p class="cost-text"><strong>Cost:</strong> ${step.cost}</p>`;
    if (step.effectiveness) html += `<p><strong>Effectiveness:</strong> ${step.effectiveness}</p>`;
    if (step.timing) html += `<p><strong>Timing:</strong> ${step.timing}</p>`;
    if (step.how_it_works) html += `<p><strong>How it works:</strong> ${step.how_it_works}</p>`;
    if (step.mistake) html += `<p class="warning-text"><strong>⚠️ Common mistake:</strong> ${step.mistake}</p>`;
    if (step.safety) html += `<p class="warning-text"><strong>⚠️ Safety:</strong> ${step.safety}</p>`;
    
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
    const existingIndex = activeSolvers.findIndex(s => s.name === 'Door Dashing');
    
    const solverData = {
      name: 'Door Dashing',
      day: 1,
      totalDays: 14,
      progress: 7,
      href: 'solvers/door-dashing/index.html?view=solution',
      startDate: new Date().toISOString(),
      solutionId: 'door_dashing'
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
    
    solverSolutions['door_dashing'] = {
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
  solver = new DoorDashingSolver();
});
