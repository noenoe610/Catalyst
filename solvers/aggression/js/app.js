// ============================================================
// CATALYST - Aggression / Biting Solver
// Main App Logic — with Layered Reveal + Grouped Answers
// ============================================================

const App = (() => {
    let currentQuestion = null;
    let answerHistory = [];
    let questionPath = [];
    const totalQuestions = 9;

    const questionContainer = document.getElementById('questionContainer');
    const solutionContainer = document.getElementById('solutionContainer');
    const progressFill      = document.getElementById('progressFill');
    const progressText      = document.getElementById('progressText');
    const phaseLabel        = document.getElementById('phaseLabel');

    function init() {
        // Check if user is returning to view their solution
        const urlParams = new URLSearchParams(window.location.search);
        const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
        
        if (urlParams.get('view') === 'solution' && solverSolutions['aggression_biting']) {
            // User has an existing solution - show it
            const savedData = solverSolutions['aggression_biting'];
            answerHistory = savedData.answers;
            
            // Update progress based on days since start
            const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
            const thisSolver = activeSolvers.find(s => s.name === 'Aggression & Biting');
            if (thisSolver) {
                const startDate = new Date(thisSolver.startDate);
                const today = new Date();
                const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
                thisSolver.day = Math.min(daysSinceStart, thisSolver.totalDays);
                thisSolver.progress = Math.round((thisSolver.day / thisSolver.totalDays) * 100);
                
                // Update in localStorage
                const solverIndex = activeSolvers.findIndex(s => s.name === 'Aggression & Biting');
                activeSolvers[solverIndex] = thisSolver;
                localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
            }
            
            // Display the solution
            showSolutions(savedData.solutionIds, true);
            return;
        }
        
        // New user - start assessment
        showQuestion('q1');
    }

    function getQuestion(id) {
        return DECISION_TREE.questions.find(q => q.id === id);
    }

    function showQuestion(id) {
        const q = getQuestion(id);
        if (!q) return;
        currentQuestion = q;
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

    // ── Render question — supports both flat and grouped answers ──
    function renderQuestion(q) {
        const noteHtml = q.note
            ? `<div class="question-note">💡 ${q.note}</div>`
            : '';

        let answersHtml = '';

        if (q.groups) {
            // GROUPED answers (Q2 pattern)
            answersHtml = q.groups.map(group => `
                <div class="answer-group">
                    <div class="answer-group-label">${group.label}</div>
                    <div class="answer-options">
                        ${group.answers.map(a => renderAnswerBtn(a)).join('')}
                    </div>
                </div>
            `).join('');
        } else {
            // FLAT answers
            answersHtml = `
                <div class="answer-options">
                    ${q.answers.map(a => renderAnswerBtn(a)).join('')}
                </div>
            `;
        }

        questionContainer.innerHTML = `
            <div class="question-card">
                <div class="question-icon">${q.icon}</div>
                <h2 class="question-title">${q.title}</h2>
                <p class="question-subtitle">${q.subtitle}</p>
                ${noteHtml}
                ${answersHtml}
            </div>
        `;
    }

    function renderAnswerBtn(a) {
        const flagHtml = a.flag
            ? `<span class="answer-flag answer-flag--${a.flag.toLowerCase().replace('_','-')}">${getFlagLabel(a.flag)}</span>`
            : '';
        return `
            <button class="answer-option" onclick="App.selectAnswer('${a.id}')">
                <span class="answer-icon">${a.icon}</span>
                <span class="answer-text">${a.text}</span>
                ${flagHtml}
            </button>
        `;
    }

    function getFlagLabel(flag) {
        return {
            'EMERGENCY':       '🚨 Emergency',
            'URGENT':          '⚠️ Urgent',
            'VET_REQUIRED':    '🩺 Vet Required',
            'RECOMMEND_VET':   '💡 Vet Recommended',
        }[flag] || flag;
    }

    function selectAnswer(answerId) {
        // Find answer in flat or grouped structure
        let answer = null;
        const q = currentQuestion;

        if (q.groups) {
            for (const group of q.groups) {
                answer = group.answers.find(a => a.id === answerId);
                if (answer) break;
            }
        } else {
            answer = q.answers.find(a => a.id === answerId);
        }

        if (!answer) return;

        // Visual feedback
        const btn = document.querySelector(`button[onclick="App.selectAnswer('${answerId}')"]`);
        if (btn) {
            document.querySelectorAll('.answer-option').forEach(b => b.style.opacity = '0.5');
            btn.classList.add('selected');
            btn.style.opacity = '1';
        }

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

    // ── Solution Display — Layered Reveal ──
    function showSolutions(solutionIds, isReturningUser = false) {
        questionContainer.classList.add('hidden');
        document.querySelector('.progress-container').classList.add('hidden');
        if (phaseLabel) phaseLabel.classList.add('hidden');
        solutionContainer.classList.remove('hidden');

        const solutions = getAggressionSolutions(solutionIds);
        if (!solutions.length) {
            solutionContainer.innerHTML = `<div class="solution-card"><p>We couldn't generate a specific solution. Please consult your veterinarian.</p></div>`;
            return;
        }

        const primary = solutions[0];
        const additional = solutions.slice(1);

        let html = buildPrimaryCard(primary);
        if (additional.length) {
            html += `<div class="also-consider-title">Also consider</div>`;
            additional.forEach(s => { if (s) html += buildSecondaryCard(s); });
        }
        
        // Show different buttons based on whether user is new or returning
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

        // Attach layer toggles
        document.querySelectorAll('.layer-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                const target = document.getElementById(btn.dataset.target);
                const isHidden = target.classList.contains('layer-hidden');
                target.classList.toggle('layer-hidden');
                btn.textContent = isHidden ? '▲ Show less' : `▼ ${btn.dataset.label}`;
            });
        });
    }

    function buildPrimaryCard(sol) {
        let html = `
            <div class="solution-header-card">
                <div class="solution-header-icon">${sol.icon}</div>
                <h1 class="solution-main-title">${sol.title}</h1>
                ${sol.urgency ? `<div class="urgency-badge urgency-${sol.type}">${sol.urgency}</div>` : ''}
                <!-- LAYER 1: Always visible — the quick answer -->
                <div class="layer-1-box">
                    <div class="layer-1-label">Quick answer</div>
                    <p class="layer-1-text">${sol.layer1}</p>
                </div>
                <p class="solution-main-subtitle">${sol.summary}</p>
            </div>
        `;

        // Why this happens (Layer 2)
        if (sol.why) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">🧠 Why This Is Happening</h3>
                    <p>${sol.why}</p>
                </div>
            `;
        }

        // Main plan (Layer 2)
        if (sol.mainPlan) {
            const plan = sol.mainPlan;
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">📋 ${plan.title}</h3>
                    <div class="plan-duration">Duration: ${plan.duration}</div>
                    <div class="plan-steps">
                        ${plan.steps.map(step => `
                            <div class="plan-step">
                                <div class="step-label">${step.phase}</div>
                                <div class="step-action">${step.detail}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // Medical steps
        if (sol.steps) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">📋 What To Do Now</h3>
                    <div class="action-steps">
                        ${sol.steps.map(s => `
                            <div class="action-step">
                                <span class="action-step-icon">${s.icon}</span>
                                <span>${s.text}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // Do nots
        if (sol.doNots) {
            html += `
                <div class="solution-card solution-card--warning">
                    <h3 class="section-heading">🚫 What NOT To Do</h3>
                    <ul class="solution-list">
                        ${sol.doNots.map(d => `<li>${d}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Tools/products
        if (sol.tools) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">🛒 Helpful Tools</h3>
                    <div class="tools-list">
                        ${sol.tools.map(t => `
                            <div class="tool-item">
                                <div class="tool-name">${t.name}</div>
                                <div class="tool-purpose">${t.purpose}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        // Red flags
        if (sol.redFlags) {
            html += `
                <div class="solution-card solution-card--alert">
                    <h3 class="section-heading">🚩 Red Flags — Seek Help If:</h3>
                    <ul class="solution-list">
                        ${sol.redFlags.map(f => `<li>${f}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Common causes
        if (sol.commonPainCauses) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">🔍 Common Causes</h3>
                    <ul class="solution-list">
                        ${sol.commonPainCauses.map(c => `<li>${c}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Common triggers
        if (sol.commonTriggers) {
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">⚡ Common Triggers to Check</h3>
                    <ul class="solution-list">
                        ${sol.commonTriggers.map(t => `<li>${t}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        // Multi-cat note
        if (sol.multiCatNote) {
            html += `
                <div class="solution-card">
                    <p><strong>🐱 Multi-Cat Note:</strong> ${sol.multiCatNote}</p>
                </div>
            `;
        }

        // For rescue / early weaned note
        if (sol.forKittensWithPoorBiteInhibition) {
            const k = sol.forKittensWithPoorBiteInhibition;
            html += `
                <div class="solution-card">
                    <h3 class="section-heading">🍼 ${k.title}</h3>
                    <p>${k.content}</p>
                </div>
            `;
        }

        if (sol.forRescueCats) {
            html += `
                <div class="solution-card">
                    <p><strong>🏠 Rescue Cat Note:</strong> ${sol.forRescueCats}</p>
                </div>
            `;
        }

        // Vet note
        if (sol.vetNote) {
            html += `
                <div class="solution-card solution-card--vet">
                    <h3 class="section-heading">🩺 Vet Tip</h3>
                    <p>${sol.vetNote}</p>
                </div>
            `;
        }

        // LAYER 3: Deep dive — collapsed by default
        if (sol.layer3) {
            const layerId = `layer3-${sol.id}`;
            html += `
                <div class="solution-card">
                    <button class="layer-toggle" data-target="${layerId}" data-label="The science behind this">
                        ▼ The science behind this
                    </button>
                    <div id="${layerId}" class="layer-hidden">
                        <h3 class="section-heading" style="margin-top:16px">${sol.layer3.title}</h3>
                        <p>${sol.layer3.content}</p>
                    </div>
                </div>
            `;
        }

        // Timeline
        if (sol.timeline) {
            html += `
                <div class="solution-card solution-card--timeline">
                    <h3 class="section-heading">📅 Expected Timeline</h3>
                    <p>${sol.timeline}</p>
                    ${sol.successSign ? `<p class="success-sign">✅ ${sol.successSign}</p>` : ''}
                </div>
            `;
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
                <p style="font-size:14px;color:#4B5563;margin-top:10px">${sol.summary}</p>
                ${sol.mainPlan ? `
                    <div class="secondary-steps">
                        ${sol.mainPlan.steps.slice(0, 2).map(s => `
                            <div class="secondary-step">
                                <strong>${s.phase}:</strong> ${s.detail}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    }

    function beginSolution() {
        // Get the solution IDs from the last showSolutions call
        // We need to store them, so let's save answer history instead
        const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
        
        // Check if this solver is already active
        const existingIndex = activeSolvers.findIndex(s => s.name === 'Aggression & Biting');
        
        const solverData = {
            name: 'Aggression & Biting',
            day: 1,
            totalDays: 14,
            progress: 7,
            href: 'solvers/aggression/index.html?view=solution',
            startDate: new Date().toISOString(),
            solutionId: 'aggression_biting'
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
        
        // Save the solution itself for retrieval
        const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
        
        // We need to re-generate solutionIds from answer history
        let solutionIds;
        const lastAnswer = answerHistory[answerHistory.length - 1];
        if (lastAnswer && lastAnswer.solutionIds) {
            solutionIds = lastAnswer.solutionIds;
        } else {
            solutionIds = DECISION_TREE.generateSolutions(answerHistory);
        }
        
        solverSolutions['aggression_biting'] = {
            solutionIds: solutionIds,
            answers: answerHistory,
            completedAt: new Date().toISOString()
        };
        localStorage.setItem('catalyst_solver_solutions', JSON.stringify(solverSolutions));
        
        console.log('✅ Saved to dashboard:', solverData);
        
        // Redirect to dashboard
        window.location.href = '../../dashboard.html';
    }

    function restart() {
        answerHistory = [];
        questionPath  = [];
        currentQuestion = null;

        questionContainer.classList.remove('hidden');
        document.querySelector('.progress-container').classList.remove('hidden');
        if (phaseLabel) {
            phaseLabel.classList.remove('hidden');
        }
        solutionContainer.classList.add('hidden');
        solutionContainer.innerHTML = '';
        init();
    }

    return { init, selectAnswer, beginSolution, restart };
})();

document.addEventListener('DOMContentLoaded', App.init);
