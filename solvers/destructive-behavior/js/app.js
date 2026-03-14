// ============================================================
// CATALYST - Destructive Behavior Solver
// Main App Logic — Layered Reveal + Grouped Answers + Feedback
// ============================================================

const App = (() => {
    let currentQuestion = null;
    let answerHistory = [];
    let questionPath = [];
    let multiSelections = []; // tracks selected answers for multi-select questions
    const totalQuestions = 9;

    const questionContainer = document.getElementById('questionContainer');
    const solutionContainer  = document.getElementById('solutionContainer');
    const progressFill       = document.getElementById('progressFill');
    const progressText       = document.getElementById('progressText');
    const phaseLabel         = document.getElementById('phaseLabel');

    function init() {
        const urlParams = new URLSearchParams(window.location.search);
        const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
        
        if (urlParams.get('view') === 'solution' && solverSolutions['destructive_behavior']) {
            const savedData = solverSolutions['destructive_behavior'];
            answerHistory = savedData.answers;
            
            const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
            const thisSolver = activeSolvers.find(s => s.name === 'Destructive Behavior');
            if (thisSolver) {
                const startDate = new Date(thisSolver.startDate);
                const today = new Date();
                const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
                thisSolver.day = Math.min(daysSinceStart, thisSolver.totalDays);
                thisSolver.progress = Math.round((thisSolver.day / thisSolver.totalDays) * 100);
                
                const solverIndex = activeSolvers.findIndex(s => s.name === 'Destructive Behavior');
                activeSolvers[solverIndex] = thisSolver;
                localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
            }
            
            showSolutions(savedData.solutionIds, true);
            return;
        }
        
        showQuestion('q1');
    }

    function getQuestion(id) {
        return DECISION_TREE.questions.find(q => q.id === id);
    }

    function showQuestion(id) {
        const q = getQuestion(id);
        if (!q) return;
        currentQuestion = q;
        multiSelections = []; // reset multi-selections for each new question
        questionPath.push(id);
        updateProgress(q);
        renderQuestion(q);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updateProgress(q) {
        const pct = Math.round((questionPath.length / totalQuestions) * 100);
        progressFill.style.width = pct + '%';
        progressText.textContent = `Question ${questionPath.length} of ${totalQuestions}`;
        if (phaseLabel && q.phase) {
            phaseLabel.innerHTML = `<span class="phase-icon-sm">${q.phaseIcon || '📋'}</span> ${q.phase}`;
        }
    }

    function renderQuestion(q) {
        const noteHtml = q.note
            ? `<div class="question-note">💡 ${q.note}</div>` : '';

        const isMulti = q.type === 'multi';

        let answersHtml = '';
        if (q.groups) {
            answersHtml = q.groups.map(group => `
                <div class="answer-group">
                    <div class="answer-group-label">${group.label}</div>
                    <div class="answer-options">
                        ${group.answers.map(a => renderAnswerBtn(a, isMulti)).join('')}
                    </div>
                </div>
            `).join('');
        } else {
            answersHtml = `<div class="answer-options">
                ${q.answers.map(a => renderAnswerBtn(a, isMulti)).join('')}
            </div>`;
        }

        // For multi-select, add a Continue button (disabled until at least one selection)
        const continueBtn = isMulti ? `
            <button type="button" class="answer-option" id="multiContinueBtn"
                onclick="App.confirmMulti()"
                style="margin-top:14px; background:var(--primary-darker); color:#fff; border-color:var(--primary-darker); opacity:0.4; cursor:not-allowed; justify-content:center; font-weight:700;"
                disabled>
                Continue →
            </button>` : '';

        questionContainer.innerHTML = `
            <div class="question-card">
                <div class="question-icon">${q.icon}</div>
                <h2 class="question-title">${q.title}</h2>
                <p class="question-subtitle">${q.subtitle}</p>
                ${noteHtml}
                ${answersHtml}
                ${continueBtn}
            </div>`;
    }

    function renderAnswerBtn(a, isMulti) {
        const flagHtml = a.flag
            ? `<span class="answer-flag answer-flag--${a.flag.toLowerCase().replace(/_/g,'-')}">${getFlagLabel(a.flag)}</span>`
            : '';

        const clickHandler = isMulti
            ? `App.toggleMulti('${a.id}')`
            : `App.selectAnswer('${a.id}')`;

        return `
            <button type="button" class="answer-option" id="btn-${a.id}" onclick="${clickHandler}">
                <span class="answer-icon">${a.icon}</span>
                <span class="answer-text">${a.text}</span>
                ${flagHtml}
            </button>`;
    }

    function getFlagLabel(flag) {
        return {
            'VET_REQUIRED':  '🩺 Vet Required',
            'RECOMMEND_VET': '💡 Vet Recommended',
            'EMERGENCY':     '🚨 Emergency',
            'URGENT':        '⚠️ Urgent'
        }[flag] || flag;
    }

    // ── Single-select handler ──
    function selectAnswer(answerId) {
        let answer = null;
        const q = currentQuestion;
        if (q.groups) {
            for (const g of q.groups) {
                answer = g.answers.find(a => a.id === answerId);
                if (answer) break;
            }
        } else {
            answer = q.answers.find(a => a.id === answerId);
        }
        if (!answer) return;

        document.querySelectorAll('.answer-option').forEach(b => b.style.opacity = '0.5');
        const btn = document.getElementById(`btn-${answerId}`);
        if (btn) { btn.classList.add('selected'); btn.style.opacity = '1'; }

        answerHistory.push(answer);

        setTimeout(() => {
            if (answer.next === 'SOLUTION' && answer.solutionIds) {
                showSolutions(answer.solutionIds);
            } else if (answer.next === 'GENERATE') {
                showSolutions(DECISION_TREE.generateSolutions(answerHistory));
            } else if (answer.next) {
                showQuestion(answer.next);
            } else {
                showSolutions(DECISION_TREE.generateSolutions(answerHistory));
            }
        }, 380);
    }

    // ── Multi-select toggle handler ──
    function toggleMulti(answerId) {
        const q = currentQuestion;
        let answer = q.answers.find(a => a.id === answerId);
        if (!answer) return;

        const btn = document.getElementById(`btn-${answerId}`);
        const idx = multiSelections.findIndex(a => a.id === answerId);

        if (idx > -1) {
            // Deselect
            multiSelections.splice(idx, 1);
            if (btn) { btn.classList.remove('selected'); btn.style.opacity = '1'; }
        } else {
            // Select
            multiSelections.push(answer);
            if (btn) { btn.classList.add('selected'); btn.style.opacity = '1'; }
        }

        // Enable/disable the Continue button based on selections
        const continueBtn = document.getElementById('multiContinueBtn');
        if (continueBtn) {
            if (multiSelections.length > 0) {
                continueBtn.disabled = false;
                continueBtn.style.opacity = '1';
                continueBtn.style.cursor = 'pointer';
            } else {
                continueBtn.disabled = true;
                continueBtn.style.opacity = '0.4';
                continueBtn.style.cursor = 'not-allowed';
            }
        }
    }

    // ── Confirm multi-select and advance ──
    function confirmMulti() {
        const q = currentQuestion;
        if (multiSelections.length === 0) return;

        // Push all selected answers into history
        multiSelections.forEach(a => answerHistory.push(a));

        // Use the question-level `next` to determine where to go
        const next = q.next;

        // Dim everything for visual feedback
        document.querySelectorAll('.answer-option').forEach(b => b.style.opacity = '0.5');

        setTimeout(() => {
            if (next === 'SOLUTION') {
                showSolutions(DECISION_TREE.generateSolutions(answerHistory));
            } else if (next === 'GENERATE') {
                showSolutions(DECISION_TREE.generateSolutions(answerHistory));
            } else if (next) {
                showQuestion(next);
            } else {
                showSolutions(DECISION_TREE.generateSolutions(answerHistory));
            }
        }, 380);
    }

    // ── Solutions ──
    function showSolutions(solutionIds, isReturningUser = false) {
        questionContainer.classList.add('hidden');
        document.querySelector('.progress-container').classList.add('hidden');
        if (phaseLabel) phaseLabel.classList.add('hidden');
        solutionContainer.classList.remove('hidden');

        const solutions = getDestructiveSolutions(solutionIds);
        if (!solutions.length) {
            solutionContainer.innerHTML = `<div class="solution-card"><p>Please consult your veterinarian.</p></div>`;
            return;
        }

        const primary = solutions[0];
        const additional = solutions.slice(1);

        let html = buildPrimaryCard(primary);
        if (additional.length) {
            html += `<div class="also-consider-title">Also consider</div>`;
            additional.forEach(s => { if (s) html += buildSecondaryCard(s); });
        }
        
        if (isReturningUser) {
            html += `
                <button class="btn-secondary" onclick="window.location.href='../../dashboard.html'" style="background: var(--primary); color: white; border-color: var(--primary-dark);">
                    ← Back to Dashboard
                </button>
                <button class="btn-secondary" onclick="App.restart()">🔄 Start New Assessment</button>
            `;
        } else {
            html += `
                <button class="btn-secondary" onclick="App.beginSolution()" style="background: var(--primary); color: white; border-color: var(--primary-dark);">
                    Begin Solution
                </button>
                <button class="btn-secondary" onclick="App.restart()">🔄 Start Over</button>
            `;
        }

        solutionContainer.innerHTML = html;
        window.scrollTo({ top: 0, behavior: 'smooth' });

        document.querySelectorAll('.layer-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                const target = document.getElementById(btn.dataset.target);
                const hidden = target.classList.contains('layer-hidden');
                target.classList.toggle('layer-hidden');
                btn.textContent = hidden ? '▲ Show less' : `▼ ${btn.dataset.label}`;
            });
        });
    }

    function buildPrimaryCard(sol) {
        let html = `
            <div class="solution-header-card">
                <div class="solution-header-icon">${sol.icon}</div>
                <h1 class="solution-main-title">${sol.title}</h1>
                ${sol.urgency ? `<div class="urgency-badge urgency-${sol.type}">${sol.urgency}</div>` : ''}
                <div class="layer-1-box">
                    <div class="layer-1-label">Quick answer</div>
                    <p class="layer-1-text">${sol.layer1}</p>
                </div>
                <p class="solution-main-subtitle">${sol.summary}</p>
            </div>`;

        if (sol.why) {
            html += `<div class="solution-card">
                <h3 class="section-heading">🧠 Why This Is Happening</h3>
                <p>${sol.why}</p>
            </div>`;
        }

        if (sol.mainPlan) {
            html += `<div class="solution-card">
                <h3 class="section-heading">📋 ${sol.mainPlan.title}</h3>
                <div class="plan-duration">Duration: ${sol.mainPlan.duration}</div>
                <div class="plan-steps">
                    ${sol.mainPlan.steps.map(s => `
                        <div class="plan-step">
                            <div class="step-label">${s.phase}</div>
                            <div class="step-action">${s.detail}</div>
                        </div>`).join('')}
                </div>
            </div>`;
        }

        if (sol.steps) {
            html += `<div class="solution-card">
                <h3 class="section-heading">📋 What To Do Now</h3>
                <div class="action-steps">
                    ${sol.steps.map(s => `
                        <div class="action-step">
                            <span class="action-step-icon">${s.icon}</span>
                            <span>${s.text}</span>
                        </div>`).join('')}
                </div>
            </div>`;
        }

        if (sol.doNots) {
            html += `<div class="solution-card solution-card--warning">
                <h3 class="section-heading">🚫 What NOT To Do</h3>
                <ul class="solution-list">
                    ${sol.doNots.map(d => `<li>${d}</li>`).join('')}
                </ul>
            </div>`;
        }

        if (sol.tools) {
            html += `<div class="solution-card">
                <h3 class="section-heading">🛒 Helpful Tools</h3>
                <div class="tools-list">
                    ${sol.tools.map(t => `
                        <div class="tool-item">
                            <div class="tool-name">${t.name}</div>
                            <div class="tool-purpose">${t.purpose}</div>
                        </div>`).join('')}
                </div>
            </div>`;
        }

        if (sol.layer3) {
            const layerId = `layer3-${sol.id}`;
            html += `<div class="solution-card">
                <button class="layer-toggle" data-target="${layerId}" data-label="The science behind this">
                    ▼ The science behind this
                </button>
                <div id="${layerId}" class="layer-hidden">
                    <h3 class="section-heading" style="margin-top:16px">${sol.layer3.title}</h3>
                    <p>${sol.layer3.content}</p>
                </div>
            </div>`;
        }

        if (sol.timeline) {
            html += `<div class="solution-card solution-card--timeline">
                <h3 class="section-heading">📅 Expected Timeline</h3>
                <p>${sol.timeline}</p>
                ${sol.successSign ? `<p class="success-sign">✅ ${sol.successSign}</p>` : ''}
            </div>`;
        }

        return html;
    }

    function buildSecondaryCard(sol) {
        return `
            <div class="solution-card solution-card--secondary">
                <div class="secondary-solution-header">
                    <span class="secondary-icon">${sol.icon}</span>
                    <h3>${sol.title}</h3>
                </div>
                <div class="layer-1-box layer-1-box--compact">
                    <p class="layer-1-text">${sol.layer1}</p>
                </div>
                <p style="font-size:14px;color:#4B5563;margin-top:10px;font-weight:400">${sol.summary}</p>
                ${sol.mainPlan ? `
                    <div class="secondary-steps">
                        ${sol.mainPlan.steps.slice(0, 2).map(s => `
                            <div class="secondary-step">
                                <strong>${s.phase}:</strong> ${s.detail}
                            </div>`).join('')}
                    </div>` : ''}
            </div>`;
    }

    function beginSolution() {
        const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
        const existingIndex = activeSolvers.findIndex(s => s.name === 'Destructive Behavior');
        
        const solverData = {
            name: 'Destructive Behavior',
            day: 1,
            totalDays: 14,
            progress: 7,
            href: 'solvers/destructive-behavior/index.html?view=solution',
            startDate: new Date().toISOString(),
            solutionId: 'destructive_behavior'
        };
        
        if (existingIndex >= 0) {
            activeSolvers[existingIndex] = solverData;
        } else {
            if (activeSolvers.length >= 3) activeSolvers.shift();
            activeSolvers.push(solverData);
        }
        
        localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
        
        const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
        let solutionIds;
        const lastAnswer = answerHistory[answerHistory.length - 1];
        if (lastAnswer && lastAnswer.solutionIds) {
            solutionIds = lastAnswer.solutionIds;
        } else {
            solutionIds = DECISION_TREE.generateSolutions(answerHistory);
        }
        
        solverSolutions['destructive_behavior'] = {
            solutionIds: solutionIds,
            answers: answerHistory,
            completedAt: new Date().toISOString()
        };
        localStorage.setItem('catalyst_solver_solutions', JSON.stringify(solverSolutions));
        
        console.log('✅ Saved to dashboard:', solverData);
        window.location.href = '../../dashboard.html';
    }

    function restart() {
        answerHistory = []; questionPath = []; currentQuestion = null; multiSelections = [];
        questionContainer.classList.remove('hidden');
        document.querySelector('.progress-container').classList.remove('hidden');
        if (phaseLabel) phaseLabel.classList.remove('hidden');
        solutionContainer.classList.add('hidden');
        solutionContainer.innerHTML = '';
        init();
    }

    return { init, selectAnswer, toggleMulti, confirmMulti, beginSolution, restart };
})();

document.addEventListener('DOMContentLoaded', App.init);
