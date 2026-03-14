// APP.JS - Separation Anxiety Solver
// COMPREHENSIVE RECURSIVE RENDERING ENGINE

class SeparationAnxietySolver {
  constructor() {
    this.currentQuestionIndex = 0;
    this.answers = {};
    this.visibleQuestions = [];
    this.STORAGE_KEY = 'catalyst_separationanxiety_progress';
    this.init();
  }

  init() {
    // Check if returning user viewing solution
    const urlParams = new URLSearchParams(window.location.search);
    const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
    
    if (urlParams.get('view') === 'solution' && solverSolutions['separation_anxiety']) {
      const savedData = solverSolutions['separation_anxiety'];
      this.answers = savedData.answers;
      this.isReturningUser = true;
      
      const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
      const thisSolver = activeSolvers.find(s => s.name === 'Separation Anxiety');
      if (thisSolver) {
        const startDate = new Date(thisSolver.startDate);
        const today = new Date();
        const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
        thisSolver.day = Math.min(daysSinceStart, thisSolver.totalDays);
        thisSolver.progress = Math.round((thisSolver.day / thisSolver.totalDays) * 100);
        
        const solverIndex = activeSolvers.findIndex(s => s.name === 'Separation Anxiety');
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

    if (isMultiSelect) {
      html += `<button class="continue-btn" onclick="solver.continueFromMultiSelect()">Continue →</button>`;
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
      if (!this.answers[questionId]) this.answers[questionId] = [];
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
    
    // Check if we've completed all questions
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

    // IMPROVED: Recursively render ALL solution properties
    html += this.renderAllSections(solution);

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

  // IMPROVED: Completely recursive rendering that catches EVERYTHING
  renderAllSections(obj, depth = 0) {
    if (depth > 10) return ''; // Prevent infinite loops
    
    let html = '';
    const skip = ['id', 'icon', 'title', 'subtitle', 'urgency', 'layer1_quick_action'];
    
    for (const [key, value] of Object.entries(obj)) {
      if (skip.includes(key) || !value) continue;
      
      if (typeof value === 'object' && !Array.isArray(value)) {
        // It's an object - render as section
        html += this.renderObjectAsSection(key, value, depth);
      } else if (Array.isArray(value)) {
        // It's an array - render as list
        html += this.renderArrayAsList(key, value);
      }
    }
    
    return html;
  }

  renderObjectAsSection(key, obj, depth) {
    let html = `<div class="solution-card">`;
    
    // Render title if present
    if (obj.title) {
      if (obj.icon) html += `<div class="solution-section-icon">${obj.icon}</div>`;
      html += `<h3 class="solution-section-title">${obj.title}</h3>`;
    }
    
    // Render simple string properties - COMPREHENSIVE LIST  
    const textProps = ['why', 'what', 'goal', 'note', 'when', 'how', 'benefit', 'problem', 'reason', 'solution',
                       'explanation', 'prevalence', 'result', 'then', 'cost', 'everyone', 'instead', 'temporary',
                       'how_it_causes_aggression', 'consult', 'reality', 'condition', 'timing', 'timeline', 'med',
                       'strategy', 'action', 'rule', 'difficulty', 'consider', 'trigger', 'immediate', 'long_term',
                       'key', 'accept', 'critical', 'setup', 'label', 'text', 'for_humans', 'for_cats', 'opportunity',
                       'week1_2', 'week3_4', 'week6_8', 'month3', 'individual', 'days_1_7', 'weeks_2_3', 'weeks_4_6',
                       'weeks_8_12', 'months_3_6', 'individual_variation', 'even_with_preparation', 'success',
                       'danger', 'what_happens', 'who_at_risk', 'fatal', 'caution', 'not_before_death',
                       'hands', 'sudden_movements', 'being_cornered', 'raised_voices', 'specific_demographics', 'objects',
                       'months_0_6', 'months_6_12', 'months_12_24', 'beyond_24', 'brain_science', 're_traumatization',
                       'cannot_fix', 'must_do', 'hard_truth', 'once_safe', 'your_role', 'realistic', 'reference',
                       'not_failure', 'if', 'path', 'ideal_foster', 'be_honest', 'what_to_do',
                       'months_6_4_before', 'months_3_2_before', 'month_1_before', 'after_arrival', 'months_4_6_before',
                       'months_1_3_before', 'practice', 'maintain', 'important', 'enforcement', 'example', 'acknowledge',
                       'bare_minimum', 'activity', 'age_appropriate', 'always', 'alternative',
                       'question', 'if_yes', 'if_no', 'not_eating_24hr', 'not_using_box', 'both_problems', 'assess',
                       'hiding_100', 'hiding_frequent', 'cautious', 'best', 'not_ideal', 'placement', 'type', 'bring',
                       'accept_limitations', 'avoid', 'airport', 'abbreviate', 'at_destination', 'better',
                       'before_travel', 'during_drive', 'at_hotel', 'water', 'disposable', 'regular', 'item',
                       'early', 'sign', 'inform', 'check', 'last_to_leave', 'during', 'rest_stops', 'drive', 'park',
                       'offer', 'dont_open', 'morning', 'evening', 'never', 'book_early', 'line', 'quiet_corner',
                       'clip', 'airport_tips', 'secure', 'use', 'where', 'add',
                       'follow', 'extended', 'support', 'months_6_plus', 'months_4_6', 'months_2_3', 'month_1',
                       'travel_day', 'arrival', 'every_country_different', 'month1', 'some_never', 'catio_changes',
                       'urgent', 'not_advice', 'transport', 'do_not', 'common', 'vicious_cycle', 'what_it_is',
                       'why_happens', 'dose', 'effectiveness', 'cannot_skip', 'emergency', 'both', 'chronic',
                       'if_pica', 'if_self_harm', 'medication_essential', 'supervision', 'tail_injury', 'spinal_arthritis',
                       'nerve_damage', 'seizures', 'hyperesthesia', 'engage', 'fabric', 'plastic', 'rubber', 'paper',
                       'litter', 'prevention_100', 'medication_needed', 'emergency_plan', 'if_cleared', 'if_medical',
                       'ongoing', 'if_behavioral', 'when_needed', 'vet_prescribes', 'combination', 'mild', 'moderate',
                       'severe', 'allow', 'allows_healing', 'consequences', 'disrupts', 'even_if_seems_behavioral',
                       'truth', 'not_one_time', 'not_substitute', 'never_skip', 'not_veterinary_advice', 'purpose',
                       'treating_wrong_thing', 'essential',
                       'abbreviated_overview', 'accept_reality', 'acute_relief', 'after', 'age', 'avoid_absences',
                       'bonding', 'boring', 'brief_desensitization', 'can_be_very_effective', 'cat_adapted', 'cat_can',
                       'cat_tv', 'choose', 'choosing_companion', 'commitment', 'companionship', 'companionship_critical',
                       'companionship_option', 'composure', 'consistency', 'core_protocol', 'daily_schedule', 'departures',
                       'desensitization', 'desensitization_severe', 'destruction', 'discuss_medication', 'discuss_vet',
                       'do', 'dont', 'dont_always_play', 'door_open', 'duration', 'elimination', 'encourage', 'enrichment',
                       'enrichment_critical', 'environmental_solutions', 'environmental_support', 'examples', 'extreme_distress',
                       'feeding', 'feliway', 'financial', 'find', 'focus', 'food_puzzles', 'frequency', 'full_protocol',
                       'full_routine', 'gender', 'go_outside', 'honest', 'how_works', 'ideal', 'ideal_solution',
                       'if_adopting', 'if_anxious_cat', 'if_cat_social', 'if_cat_struggling', 'if_destructive',
                       'if_doesnt_work', 'if_impossible', 'if_over_grooming', 'if_possible', 'if_quality_life',
                       'if_regression', 'if_sudden_return', 'if_want_to', 'if_you_have_young_kitten', 'immediate_interventions',
                       'increase', 'increments', 'independent_play', 'instinct', 'interactive_toys', 'introduction',
                       'introduction_critical', 'kitten_class', 'learning', 'lifestyle', 'listen', 'lockdown',
                       'look_for', 'massive_enrichment', 'may_worsen', 'medical_disclaimer', 'medication', 'medication_consideration',
                       'medication_protocol', 'medication_recommended', 'meet_and_greet', 'midday_support', 'monitor',
                       'music', 'never_trigger_full_anxiety', 'normal_development', 'not_eating', 'not_essential',
                       'not_forever', 'not_instant', 'not_solution', 'one_step_at_a_time', 'orphan_difference',
                       'pace', 'patience', 'personality_match', 'pheromones', 'play', 'pre_departure', 'pre_departure_cues',
                       'prevent_self_harm', 'prevention', 'professional_help', 'progress_slowly', 'progression', 'proper_intro',
                       'provide', 'prozac', 'prozac_fluoxetine', 'quality_of_life', 'realistic_timeline', 'repeat',
                       'resist', 'return', 'return_before', 'return_before_distress', 'return_home_protocol', 'return_to_work',
                       'returns', 'rotate', 'rotation', 'routine', 'routine_consistency', 'rule_out_medical', 'rushing',
                       'scenarios', 'scent', 'second_cat', 'self_harm', 'sensory', 'sensory_enrichment', 'sequence',
                       'setbacks', 'setbacks_normal', 'severe_suffering', 'shock', 'side_effects', 'sitter_does',
                       'socialize_with_cats', 'solliquin', 'space', 'standard_protocol', 'start', 'strategies',
                       'supplements', 'tempting', 'textures', 'this_is_suffering', 'time', 'timeline_reality',
                       'treat', 'treatment_if_already_anxious', 'typical_dose', 'ultra_gradual', 'understanding_post_covid',
                       'understanding_severity', 'variability', 'vertical', 'very_common', 'very_effective', 'vet_visit_urgent',
                       'weekends', 'weeks', 'what_happened', 'what_qualifies', 'who', 'why_highest_risk', 'wont_work',
                       'works_best', 'worth_it', 'you_are_mother', 'zylkene', 'calming_aids', 'calming_aids_mild',
                       'when_second_cat_helps', 'when_second_cat_wont_help', 'when_to_start', 'very_common',
                       'consider_companionship', 'critical_rules', 'options', 'toys'];
    
    textProps.forEach(prop => {
      if (typeof obj[prop] === 'string') {
        const label = this.formatPropertyLabel(prop);
        html += `<p><strong>${label}:</strong> ${obj[prop]}</p>`;
      }
    });
    
    // Handle checklists specially
    if (obj.checklist) {
      html += this.renderChecklist(obj.checklist);
    }
    
    // COMPREHENSIVE: Handle ALL arrays (not just hardcoded list)
    for (const [key, value] of Object.entries(obj)) {
      if (Array.isArray(value)) {
        html += this.renderArrayAsList(key, value);
      }
    }
    
    // Recursively render numbered steps/rules/options/phases/solutions/challenges
    let num = 1;
    while (obj[`step${num}`] || obj[`rule${num}`] || obj[`option${num}`] || obj[`phase${num}`] || 
           obj[`solution${num}`] || obj[`challenge${num}`] || obj[`week${num}`]) {
      const nested = obj[`step${num}`] || obj[`rule${num}`] || obj[`option${num}`] || 
                     obj[`phase${num}`] || obj[`solution${num}`] || obj[`challenge${num}`] || obj[`week${num}`];
      html += this.renderNestedItem(nested);
      num++;
    }
    
    // Handle specially named nested objects - COMPREHENSIVE
    const nestedObjProps = ['ouch_method', 'redirect_before_bite', 'appropriate_outlets', 'frequency', 'duration', 
     'hunt_sequence', 'toy_movement_rules', 'best_toys', 'ending_session', 'arthritis_treatment',
     'hyperthyroid_treatment', 'cognitive_support', 'gentler_play', 'mental_stimulation', 'address_triggers',
     'senior_play_approach'];
    
    nestedObjProps.forEach(prop => {
      if (obj[prop] && typeof obj[prop] === 'object' && !Array.isArray(obj[prop])) {
        html += this.renderNestedItem(obj[prop]);
      }
    });
    
    // CATCH-ALL: Render ANY remaining nested objects not in the lists above
    const handledProps = ['title', 'icon', 'why', 'what', 'goal', 'note', 'when', 'how', 'benefit', 'problem', 'reason', 'solution',
                          'explanation', 'prevalence', 'result', 'then', 'cost', 'everyone', 'instead', 'temporary',
                          'how_it_causes_aggression', 'consult', 'reality', 'condition', 'timing', 'med',
                          'strategy', 'action', 'rule', 'checklist', 'difficulty', 'consider', 'trigger',
                          ...nestedObjProps];
    
    for (const [key, value] of Object.entries(obj)) {
      if (handledProps.includes(key)) continue;
      // Skip arrays - they're handled above
      if (Array.isArray(value)) continue;
      // Skip numbered properties - they're handled by numbered loop above
      if (/^(step|rule|option|phase|solution|challenge|week)\d+$/.test(key)) continue;
      // Render unhandled nested objects
      if (value && typeof value === 'object') {
        html += this.renderNestedItem(value);
      }
    }
    
    html += `</div>`;
    return html;
  }

  renderNestedItem(item) {
    if (!item || typeof item !== 'object') return '';
    
    let html = `<div class="step-card">`;
    
    // Render headers (title-like properties)
    if (item.icon) html += `<div class="step-number">${item.icon}</div>`;
    const headerProps = ['title', 'step', 'phase', 'condition', 'strategy', 'toy', 'option', 'challenge', 'product', 'issue', 'reason', 'solution'];
    headerProps.forEach(prop => {
      if (item[prop] && typeof item[prop] === 'string') {
        html += `<h4 class="step-title">${item[prop]}</h4>`;
      }
    });
    
    // COMPREHENSIVE: Handle ALL properties - CHECK ARRAYS FIRST, THEN STRINGS
    const skipProps = ['icon', 'title', 'step', 'phase', 'condition', 'strategy', 'toy', 'option', 'challenge', 'product', 'issue', 'reason', 'solution', 'checklist'];
    
    for (const [key, value] of Object.entries(item)) {
      if (skipProps.includes(key)) continue;
      
      if (Array.isArray(value)) {
        // It's an array - handle it FIRST (before string check)
        if (value.length > 0 && typeof value[0] === 'object') {
          // Array of objects - render each as a sub-item
          value.forEach(obj => {
            html += `<div style="margin-left: 20px; margin-top: 8px; padding: 10px; background: #f9fafb; border-radius: 6px;">`;
            
            // Render object properties
            for (const [objKey, objVal] of Object.entries(obj)) {
              if (typeof objVal === 'string') {
                const label = this.formatPropertyLabel(objKey);
                html += `<p style="margin: 4px 0;"><strong>${label}:</strong> ${objVal}</p>`;
              }
            }
            html += `</div>`;
          });
        } else {
          // Array of strings - render as list
          html += `<ul class="step-list">`;
          value.forEach(str => {
            html += `<li>${str}</li>`;
          });
          html += `</ul>`;
        }
      } else if (typeof value === 'string') {
        // It's a text property - render it (AFTER checking for arrays)
        const label = this.formatPropertyLabel(key);
        html += `<p class="step-description"><strong>${label}:</strong> ${value}</p>`;
      } else if (typeof value === 'object' && value !== null) {
        // It's a nested object - recursively render it
        html += this.renderNestedItem(value);
      }
    }
    
    // Handle checklist specifically
    if (item.checklist) {
      html += this.renderChecklist(item.checklist);
    }
    
    html += `</div>`;
    return html;
  }

  renderArrayAsList(key, arr) {
    if (!arr || arr.length === 0) return '';
    
    // Check if array contains objects with rich structure
    const hasComplexObjects = arr.length > 0 && typeof arr[0] === 'object' && 
                               (arr[0].title || arr[0].condition || arr[0].strategy || arr[0].med || arr[0].icon || 
                                arr[0].option || arr[0].who || arr[0].what || arr[0].reason || arr[0].issue ||
                                arr[0].challenge || arr[0].product || arr[0].toy || arr[0].phase || arr[0].solution);
    
    if (hasComplexObjects) {
      // Render as nested cards for complex objects
      let html = '';
      arr.forEach(item => {
        html += this.renderNestedItem(item);
      });
      return html;
    } else {
      // Render as simple list
      let html = `<ul class="step-list">`;
      arr.forEach(item => {
        if (typeof item === 'string') {
          html += `<li>${item}</li>`;
        } else if (typeof item === 'object') {
          // Simple object - extract best text property
          const text = item.text || item.description || item.title || item.action || 
                       item.step || item.rule || item.benefit || item.explanation ||
                       JSON.stringify(item);
          html += `<li>${text}</li>`;
        }
      });
      html += `</ul>`;
      return html;
    }
  }

  renderChecklist(checklist) {
    let html = `<div class="checklist">`;
    checklist.forEach(item => {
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

  capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  formatPropertyLabel(prop) {
    // Convert property names to readable labels
    const specialLabels = {
      'how_it_causes_aggression': 'How it causes aggression',
      'med': 'Medication',
      'everyone': 'Important',
      'instead': 'What to do instead',
      'condition': 'Condition',
      'how': 'How',
      'then': 'What to do',
      'why_wand_toys': 'Why wand toys',
      'safety': 'Safety Note',
      'per_session': 'Per session',
      'stop_when': 'Stop when',
      'young_kittens': 'Young kittens',
      'minimum': 'Minimum',
      'ideal_times': 'Ideal times',
      'toy_movement': 'Toy movement',
      'end': 'End',
      'important': 'Important',
      'critical': 'Critical',
      'not_malicious': 'Important',
      'reality': 'Reality',
      'accept': 'Important',
      'when': 'When',
      'who': 'Who',
      'option': 'Option',
      'what': 'What',
      'toy': 'Toy',
      'cost': 'Cost',
      'trigger': 'Trigger',
      'difficulty': 'Difficulty',
      'consider': 'Consider',
      'immediate': 'Immediate',
      'long_term': 'Long Term',
      'key': 'Key',
      'right_approach': 'Right Approach',
      'for_humans': 'For Humans',
      'for_cats': 'For Cats',
      'opportunity': 'The Opportunity',
      'week1_2': 'Week 1-2',
      'week3_4': 'Week 3-4',
      'week6_8': 'Week 6-8',
      'month3': 'Month 3',
      'individual': 'Individual Variation',
      'days_1_7': 'Days 1-7',
      'weeks_2_3': 'Weeks 2-3',
      'weeks_4_6': 'Weeks 4-6',
      'weeks_8_12': 'Weeks 8-12',
      'months_3_6': 'Months 3-6',
      'individual_variation': 'Individual Variation',
      'even_with_preparation': 'Important',
      'success': 'Success',
      'not_before_death': 'Critical',
      'hands': 'Hands',
      'sudden_movements': 'Sudden Movements',
      'being_cornered': 'Being Cornered',
      'raised_voices': 'Raised Voices',
      'specific_demographics': 'Specific People',
      'objects': 'Objects',
      'months_0_6': 'Months 0-6',
      'months_6_12': 'Months 6-12',
      'months_12_24': 'Months 12-24',
      'beyond_24': 'Beyond 24 Months',
      'brain_science': 'Brain Science',
      're_traumatization': 'Re-traumatization Risk',
      'cannot_fix': 'Cannot Fix While Ongoing',
      'must_do': 'Must Do',
      'hard_truth': 'Hard Truth',
      'once_safe': 'Once Cat Is Safe',
      'your_role': 'Your Role',
      'realistic': 'Realistic Expectations',
      'reference': 'Reference',
      'not_failure': 'Important',
      'ideal_foster': 'Ideal Foster',
      'be_honest': 'Be Honest',
      'what_to_do': 'What to Do',
      'follow': 'Follow',
      'extended': 'Extended Timeline',
      'support': 'Support Needed',
      'months_6_plus': 'Months 6+',
      'months_4_6': 'Months 4-6',
      'months_2_3': 'Months 2-3',
      'month_1': 'Month 1',
      'travel_day': 'Travel Day',
      'arrival': 'Arrival',
      'every_country_different': 'Important',
      'month1': 'Month 1',
      'some_never': 'Important Note',
      'catio_changes': 'Catio Impact',
      'before_travel': 'Before Travel',
      'during_drive': 'During Drive',
      'at_hotel': 'At Hotel',
      'water': 'Water',
      'disposable': 'Disposable Option',
      'regular': 'Regular Box Option'
    };
    
    if (specialLabels[prop]) return specialLabels[prop];
    
    // Convert snake_case to Title Case
    return prop.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  }

  getUrgencyText(urgency) {
    const texts = {
      'emergency': '🚨 URGENT',
      'vet_required': '⚠️ ACTION REQUIRED'
    };
    return texts[urgency] || urgency;
  }

  initializeCheckboxes() {
    // Checkboxes ready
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
    const existingIndex = activeSolvers.findIndex(s => s.name === 'Separation Anxiety');
    
    const solverData = {
      name: 'Separation Anxiety',
      day: 1,
      totalDays: 21,
      progress: 5,
      href: 'solvers/separation-anxiety/index.html?view=solution',
      startDate: new Date().toISOString(),
      solutionId: 'separation_anxiety'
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
    
    solverSolutions['separation_anxiety'] = {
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
  solver = new SeparationAnxietySolver();
});
