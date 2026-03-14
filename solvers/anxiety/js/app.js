// app.js - Anxiety & Stress Behaviors Solver Application Logic

// State Management
const solverState = {
    currentQuestionIndex: 0,
    answers: {},
    totalQuestions: 10
};

// Initialize Solver
document.addEventListener('DOMContentLoaded', function() {
    console.log('Anxiety/Stress Solver Initialized');
    
    // Check if user is returning to view their solution
    const urlParams = new URLSearchParams(window.location.search);
    const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
    
    if (urlParams.get('view') === 'solution' && solverSolutions['anxiety_stress']) {
        const savedData = solverSolutions['anxiety_stress'];
        solverState.answers = savedData.answers;
        
        const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
        const thisSolver = activeSolvers.find(s => s.name === 'Anxiety & Stress Behaviors');
        if (thisSolver) {
            const startDate = new Date(thisSolver.startDate);
            const today = new Date();
            const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
            thisSolver.day = Math.min(daysSinceStart, thisSolver.totalDays);
            thisSolver.progress = Math.round((thisSolver.day / thisSolver.totalDays) * 100);
            
            const solverIndex = activeSolvers.findIndex(s => s.name === 'Anxiety & Stress Behaviors');
            activeSolvers[solverIndex] = thisSolver;
            localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
        }
        
        const solutionId = determineSolution(savedData.answers);
        const solution = anxietySolutions[solutionId];
        if (solution) {
            document.getElementById('questionContainer').classList.add('hidden');
            displaySolutionContent(solution, true);
            document.getElementById('solutionContainer').classList.remove('hidden');
        }
        return;
    }
    
    displayQuestion(0);
    updateProgress();
});

// Display Question
function displayQuestion(questionIndex) {
    const question = anxietyQuestions[questionIndex];
    if (!question) {
        console.error('Question not found:', questionIndex);
        return;
    }

    const container = document.getElementById('questionContainer');
    
    // Build question HTML
    let html = `
        <div class="question-card">
            <div class="question-icon">${question.icon}</div>
            <h2 class="question-title">${question.title}</h2>
            <p class="question-subtitle">${question.subtitle}</p>
            
            <div class="answer-options">
    `;

    // Add answer options
    question.options.forEach((option, index) => {
        html += `
            <button class="answer-option" onclick="selectAnswer(${questionIndex}, ${index})">
                <span class="answer-icon">${option.icon || '•'}</span>
                <span class="answer-text">${option.text}</span>
            </button>
        `;
    });

    html += `
            </div>
        </div>
    `;

    container.innerHTML = html;
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Select Answer
function selectAnswer(questionIndex, optionIndex) {
    const question = anxietyQuestions[questionIndex];
    const selectedOption = question.options[optionIndex];

    // Store answer
    solverState.answers[question.id] = {
        questionId: question.id,
        optionIndex: optionIndex,
        optionText: selectedOption.text,
        value: selectedOption.value
    };

    console.log('Answer selected:', solverState.answers[question.id]);

    // Check for emergency flags
    if (selectedOption.emergency) {
        displayEmergencyMessage(selectedOption.emergencyMessage);
        return;
    }

    // Move to next question or generate solution
    if (solverState.currentQuestionIndex < solverState.totalQuestions - 1) {
        solverState.currentQuestionIndex++;
        displayQuestion(solverState.currentQuestionIndex);
        updateProgress();
    } else {
        // All questions answered - generate solution
        generateSolution();
    }
}

// Update Progress Bar
function updateProgress() {
    const progress = ((solverState.currentQuestionIndex + 1) / solverState.totalQuestions) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = 
        `Question ${solverState.currentQuestionIndex + 1} of ${solverState.totalQuestions}`;
}

// Display Emergency Message
function displayEmergencyMessage(message) {
    const container = document.getElementById('questionContainer');
    
    const html = `
        <div class="question-card">
            <div class="question-icon">🚨</div>
            <h2 class="question-title">Medical Attention Needed</h2>
            <div class="emergency-flag">
                ${message}
            </div>
            <button class="btn-secondary" onclick="restartSolver()">
                Start Over
            </button>
        </div>
    `;
    
    container.innerHTML = html;
}

// Generate Solution
function generateSolution() {
    console.log('Generating solution with answers:', solverState.answers);

    // Determine solution based on answers
    const solutionId = determineSolution(solverState.answers);
    const solution = anxietySolutions[solutionId];

    if (!solution) {
        console.error('Solution not found for ID:', solutionId);
        return;
    }

    // Hide question container
    document.getElementById('questionContainer').classList.add('hidden');
    
    // Display solution
    displaySolutionContent(solution, false);
    
    // Show solution container
    document.getElementById('solutionContainer').classList.remove('hidden');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Display Solution Content
function displaySolutionContent(solution, isReturningUser = false) {
    const container = document.getElementById('solutionContainer');
    
    let html = `
        <div class="solution-card">
            <div class="solution-header">
                <div class="question-icon">✅</div>
                <h2 class="solution-title">${solution.title}</h2>
                <p class="solution-subtitle">${solution.subtitle}</p>
            </div>
    `;

    // Add solution sections
    solution.sections.forEach(section => {
        html += `
            <div class="solution-section">
                <h3>${section.icon} ${section.title}</h3>
        `;

        if (section.content) {
            html += `<p>${section.content}</p>`;
        }

        if (section.list) {
            html += '<ul>';
            section.list.forEach(item => {
                html += `<li>${item}</li>`;
            });
            html += '</ul>';
        }

        html += `</div>`;
    });

    if (isReturningUser) {
        html += `
            <button class="btn-primary" onclick="window.location.href='../../dashboard.html'">
                ← Back to Dashboard
            </button>
            <button class="btn-secondary" onclick="restartSolver()">
                Start New Assessment
            </button>
        `;
    } else {
        html += `
            <button class="btn-primary" onclick="startCheckIns()">
                Begin Solution
            </button>
            <button class="btn-secondary" onclick="restartSolver()">
                Start Over
            </button>
        `;
    }

    html += `
        </div>
    `;

    container.innerHTML = html;
}

// Restart Solver
function restartSolver() {
    solverState.currentQuestionIndex = 0;
    solverState.answers = {};
    
    document.getElementById('questionContainer').classList.remove('hidden');
    document.getElementById('solutionContainer').classList.add('hidden');
    
    displayQuestion(0);
    updateProgress();
}

// Start Check-Ins - Save to Dashboard
function startCheckIns() {
    const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
    const existingIndex = activeSolvers.findIndex(s => s.name === 'Anxiety & Stress Behaviors');
    
    const solverData = {
        name: 'Anxiety & Stress Behaviors',
        day: 1,
        totalDays: 14,
        progress: 7,
        href: 'solvers/anxiety/index.html?view=solution',
        startDate: new Date().toISOString(),
        solutionId: 'anxiety_stress'
    };
    
    if (existingIndex >= 0) {
        activeSolvers[existingIndex] = solverData;
    } else {
        if (activeSolvers.length >= 3) activeSolvers.shift();
        activeSolvers.push(solverData);
    }
    
    localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
    
    const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
    solverSolutions['anxiety_stress'] = {
        answers: solverState.answers,
        completedAt: new Date().toISOString()
    };
    localStorage.setItem('catalyst_solver_solutions', JSON.stringify(solverSolutions));
    
    console.log('✅ Saved to dashboard:', solverData);
    window.location.href = '../../dashboard.html';
}
