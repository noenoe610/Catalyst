// ============================================================
// CATALYST - Excessive Vocalization Solver
// Main App Logic
// ============================================================

const App = (() => {
    // ── State ──
    let currentQuestion = null;
    let answerHistory = [];   // Array of selected answer objects
    let questionPath = [];    // Array of question IDs visited
    let totalQuestions = 10;

    // ── DOM refs ──
    const questionContainer = document.getElementById('questionContainer');
    const solutionContainer = document.getElementById('solutionContainer');
    const progressFill = document.getElementById('progressFill');
    const progressText = document.getElementById('progressText');

    // ── Init ──
    function init() {
        // Check if user is returning to view their solution
        const urlParams = new URLSearchParams(window.location.search);
        const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
        
        if (urlParams.get('view') === 'solution' && solverSolutions['excessive_vocalization']) {
            // User has an existing solution - show it
            const savedData = solverSolutions['excessive_vocalization'];
            answerHistory = savedData.answers;
            
            // Update progress based on days since start
            const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
            const thisSolver = activeSolvers.find(s => s.name === 'Excessive Vocalization');
            if (thisSolver) {
                const startDate = new Date(thisSolver.startDate);
                const today = new Date();
                const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
                thisSolver.day = Math.min(daysSinceStart, thisSolver.totalDays);
                thisSolver.progress = Math.round((thisSolver.day / thisSolver.totalDays) * 100);
                
                const solverIndex = activeSolvers.findIndex(s => s.name === 'Excessive Vocalization');
                activeSolvers[solverIndex] = thisSolver;
                localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
            }
            
            // Display the solution
            showSolutions(savedData.solutionIds, true);
            return;
        }
        
        showQuestion('q1');
    }

    // ── Find question by ID ──
    function getQuestion(id) {
        return DECISION_TREE.questions.find(q => q.id === id);
    }

    // ── Get all answers from a question (handles both flat and grouped) ──
    function getAllAnswers(question) {
        if (question.answers) return question.answers;
        if (question.groups) return question.groups.flatMap(g => g.answers);
        return [];
    }

    // ── Show a question ──
    function showQuestion(id) {
        const question = getQuestion(id);
        if (!question) {
            console.error('Question not found:', id);
            return;
        }

        currentQuestion = question;
        questionPath.push(id);
        updateProgress();
        renderQuestion(question);
    }

    // ── Update progress bar ──
    function updateProgress() {
        const current = questionPath.length;
        const pct = Math.round((current / totalQuestions) * 100);
        progressFill.style.width = pct + '%';
        progressText.textContent = `Question ${current} of ${totalQuestions}`;
    }

    // ── Render a single answer button ──
    function renderAnswerButton(answer) {
        const flagHtml = answer.flag
            ? `<span class="answer-flag answer-flag--${answer.flag.toLowerCase()}">${getFlagLabel(answer.flag)}</span>`
            : '';
        return `
            <button class="answer-option" data-answer-id="${answer.id}" onclick="App.selectAnswer('${answer.id}')">
                <span class="answer-icon">${answer.icon}</span>
                <span class="answer-text">${answer.text}</span>
                ${flagHtml}
            </button>
        `;
    }

    // ── Render a question card ──
    function renderQuestion(question) {
        const noteHtml = question.note
            ? `<div class="question-note">💡 ${question.note}</div>`
            : '';

        // Support both flat `answers` and grouped `groups` structure
        let answersHtml = '';
        if (question.groups) {
            answersHtml = question.groups.map(group => `
                <div class="answer-group-label">${group.label}</div>
                ${group.answers.map(renderAnswerButton).join('')}
            `).join('');
        } else {
            answersHtml = question.answers.map(renderAnswerButton).join('');
        }

        questionContainer.innerHTML = `
            <div class="question-card">
                <div class="question-icon">${question.icon}</div>
                <h2 class="question-title">${question.title}</h2>
                <p class="question-subtitle">${question.subtitle}</p>
                ${noteHtml}
                <div class="answer-options">
                    ${answersHtml}
                </div>
            </div>
        `;

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ── Handle answer selection ──
    function selectAnswer(answerId) {
        // Use getAllAnswers so grouped questions (like q3) work correctly
        const answer = getAllAnswers(currentQuestion).find(a => a.id === answerId);
        if (!answer) return;

        // Visual feedback
        const btn = document.querySelector(`.answer-option[data-answer-id="${answerId}"]`);
        if (btn) {
            btn.classList.add('selected');
            document.querySelectorAll('.answer-option').forEach(b => {
                if (b !== btn) b.style.opacity = '0.5';
            });
        }

        // Store answer
        answerHistory.push(answer);

        // Delay before advancing (let user see their selection)
        setTimeout(() => {
            // Route based on next value
            if (answer.next === 'SOLUTION' && answer.solutionIds) {
                showSolutions(answer.solutionIds);
            } else if (answer.next === 'GENERATE') {
                const solutionIds = DECISION_TREE.generateSolutions(answerHistory);
                showSolutions(solutionIds);
            } else if (answer.next) {
                showQuestion(answer.next);
            } else {
                const solutionIds = DECISION_TREE.generateSolutions(answerHistory);
                showSolutions(solutionIds);
            }
        }, 400);
    }

    // ── Get flag label ──
    function getFlagLabel(flag) {
        const labels = {
            'EMERGENCY':        '🚨 Emergency',
            'VET_SOON':         '⚠️ See Vet',
            'VET_URGENT':       '🚨 Vet Urgent',
            'VET_REQUIRED':     '⚠️ See Vet',
            'RECOMMEND_VET':    '💡 Vet Recommended',
            'SPAY/NEUTER_RECOMMENDED': '✂️ Spay/Neuter'
        };
        return labels[flag] || flag;
    }

    // ── Show solution(s) ──
    function showSolutions(solutionIds, isReturningUser = false) {
        questionContainer.classList.add('hidden');
        document.querySelector('.progress-container').classList.add('hidden');
        solutionContainer.classList.remove('hidden');

        const solutions = getVocalSolutions(solutionIds);

        if (!solutions.length) {
            solutionContainer.innerHTML = `<div class="solution-card"><p>We couldn't determine a specific solution. Please consult your veterinarian.</p></div>`;
            return;
        }

        const primarySolution = solutions[0];
        const additionalSolutions = solutions.slice(1);

        // Build primary solution card
        let html = `
            <div class="solution-header-card">
                <div class="solution-header-icon">${primarySolution.icon}</div>
                <h1 class="solution-main-title">${primarySolution.title}</h1>
                <p class="solution-main-subtitle">${primarySolution.summary}</p>
                ${primarySolution.urgency ? `<div class="urgency-badge urgency-${primarySolution.type}">${primarySolution.urgency}</div>` : ''}
            </div>
        `;

        // Why section
        if (primarySolution.why) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">🧠 Why This Is Happening</h3>
                    <p>${primarySolution.why}</p>
                </div>
            `;
        }

        // Main plan / Steps
        if (primarySolution.mainPlan) {
            const plan = primarySolution.mainPlan;
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">📋 ${plan.title}</h3>
                    <div class="plan-duration">Duration: ${plan.duration}</div>
                    <div class="plan-steps">
                        ${plan.steps.map(step => `
                            <div class="plan-step">
                                <div class="step-label">${step.phase || step.day}</div>
                                <div class="step-action">${step.detail || step.action}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // Steps (for medical/emergency solutions)
        if (primarySolution.steps) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">📋 What To Do Now</h3>
                    <div class="action-steps">
                        ${primarySolution.steps.map(step => `
                            <div class="action-step">
                                <span class="action-step-icon">${step.icon}</span>
                                <span>${step.text}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // Treatments (medical)
        if (primarySolution.treatments) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">💊 Treatment Options</h3>
                    <ul class="solution-list">
                        ${primarySolution.treatments.map(t => `<li>${t}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Critical rules
        if (primarySolution.criticalRules) {
            html += `
                <div class="solution-card solution-card--warning">
                    <h3 class="section-heading">⚠️ Critical Rules</h3>
                    <ul class="solution-list">
                        ${primarySolution.criticalRules.map(r => `<li>${r}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Do nots
        if (primarySolution.doNots) {
            html += `
                <div class="solution-card solution-card--warning">
                    <h3 class="section-heading">🚫 What NOT To Do</h3>
                    <ul class="solution-list">
                        ${primarySolution.doNots.map(d => `<li>${d}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Products / Tools
        const tools = primarySolution.products || primarySolution.tools || primarySolution.calming_tools;
        if (tools) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">🛒 Helpful Tools & Products</h3>
                    <div class="tools-list">
                        ${tools.map(t => `
                            <div class="tool-item">
                                <div class="tool-name">${t.name}</div>
                                <div class="tool-purpose">${t.purpose}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // Enrichment ideas (boredom solution)
        if (primarySolution.enrichmentIdeas) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">💡 Enrichment Ideas</h3>
                    <ul class="solution-list">
                        ${primarySolution.enrichmentIdeas.map(e => `<li>${e}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Red flags
        const redFlags = primarySolution.redFlags;
        if (redFlags) {
            html += `
                <div class="solution-card solution-card--alert">
                    <h3 class="section-heading">🚩 Red Flags — See a Vet If:</h3>
                    <ul class="solution-list">
                        ${redFlags.map(f => `<li>${f}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Health benefits
        if (primarySolution.healthBenefits) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">✅ Health Benefits of Spaying/Neutering</h3>
                    <ul class="solution-list">
                        ${primarySolution.healthBenefits.map(b => `<li>${b}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Timeline
        if (primarySolution.timeline) {
            html += `
                <div class="solution-card solution-card--timeline">
                    <h3 class="section-heading">📅 Expected Timeline</h3>
                    <p>${primarySolution.timeline}</p>
                    ${primarySolution.successSign ? `<p class="success-sign">✅ ${primarySolution.successSign}</p>` : ''}
                    ${primarySolution.warning ? `<p class="warning-note">${primarySolution.warning}</p>` : ''}
                </div>
            `;
        }

        // Common causes (medical)
        if (primarySolution.commonCauses) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">🔍 Common Medical Causes</h3>
                    <ul class="solution-list">
                        ${primarySolution.commonCauses.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Vet info
        if (primarySolution.vetInfo) {
            html += `
                <div class="solution-card solution-card--vet">
                    <h3 class="section-heading">🩺 What Your Vet Will Do</h3>
                    <p>${primarySolution.vetInfo}</p>
                </div>
            `;
        }

        // Note (breed)
        if (primarySolution.note) {
            html += `
                <div class="solution-card">
                    <p><strong>📌 Note:</strong> ${primarySolution.note}</p>
                </div>
            `;
        }

        // Additional solutions
        if (additionalSolutions.length > 0) {
            html += `<div class="also-consider-title">Also Consider</div>`;
            additionalSolutions.forEach(sol => {
                if (!sol) return;
                html += `
                    <div class="solution-card solution-card--secondary">
                        <div class="secondary-solution-header">
                            <span class="secondary-icon">${sol.icon}</span>
                            <h3>${sol.title}</h3>
                        </div>
                        <p>${sol.summary}</p>
                        ${sol.mainPlan ? `
                            <div class="secondary-steps">
                                ${sol.mainPlan.steps.slice(0, 2).map(s => `
                                    <div class="secondary-step">
                                        <strong>${s.phase || s.day}:</strong> ${s.detail || s.action}
                                    </div>
                                `).join('')}
                            </div>
                        ` : ''}
                    </div>
                `;
            });
        }

        // Buttons - different for new vs returning users
        if (isReturningUser) {
            html += `
                <button class="btn-secondary" onclick="window.location.href='../../dashboard.html'" style="background: var(--primary); color: white; border-color: var(--primary-dark);">
                    ← Back to Dashboard
                </button>
                <button class="btn-secondary" onclick="App.restart()">
                    🔄 Start New Assessment
                </button>
            `;
        } else {
            html += `
                <button class="btn-secondary" onclick="App.beginSolution()" style="background: var(--primary); color: white; border-color: var(--primary-dark);">
                    Begin Solution
                </button>
                <button class="btn-secondary" onclick="App.restart()">
                    🔄 Start Over
                </button>
            `;
        }

        solutionContainer.innerHTML = html;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ── Begin Solution - Save to Dashboard ──
    function beginSolution() {
        const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
        const existingIndex = activeSolvers.findIndex(s => s.name === 'Excessive Vocalization');
        
        const solverData = {
            name: 'Excessive Vocalization',
            day: 1,
            totalDays: 14,
            progress: 7,
            href: 'solvers/excessive-vocalization/index.html?view=solution',
            startDate: new Date().toISOString(),
            solutionId: 'excessive_vocalization'
        };
        
        if (existingIndex >= 0) {
            activeSolvers[existingIndex] = solverData;
        } else {
            if (activeSolvers.length >= 3) {
                activeSolvers.shift();
            }
            activeSolvers.push(solverData);
        }
        
        localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
        
        // Save solution for retrieval
        const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
        let solutionIds;
        const lastAnswer = answerHistory[answerHistory.length - 1];
        if (lastAnswer && lastAnswer.solutionIds) {
            solutionIds = lastAnswer.solutionIds;
        } else {
            solutionIds = DECISION_TREE.generateSolutions(answerHistory);
        }
        
        solverSolutions['excessive_vocalization'] = {
            solutionIds: solutionIds,
            answers: answerHistory,
            completedAt: new Date().toISOString()
        };
        localStorage.setItem('catalyst_solver_solutions', JSON.stringify(solverSolutions));
        
        console.log('✅ Saved to dashboard:', solverData);
        window.location.href = '../../dashboard.html';
    }

    // ── Restart ──
    function restart() {
        answerHistory = [];
        questionPath = [];
        currentQuestion = null;

        questionContainer.classList.remove('hidden');
        document.querySelector('.progress-container').classList.remove('hidden');
        solutionContainer.classList.add('hidden');
        solutionContainer.innerHTML = '';

        init();
    }

    // Public API
    return { init, selectAnswer, beginSolution, restart };
})();

// Start the app
document.addEventListener('DOMContentLoaded', App.init);
