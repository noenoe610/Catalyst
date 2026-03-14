// app.js - Furniture Scratching Solver Application Logic

// State Management
const solverState = {
    currentQuestionIndex: 0,
    answers: {},
    totalQuestions: 8
};

// Initialize Solver
document.addEventListener('DOMContentLoaded', function() {
    console.log('Scratching Solver Initialized');
    
    // Check if user is returning to view their solution
    const urlParams = new URLSearchParams(window.location.search);
    const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
    
    if (urlParams.get('view') === 'solution' && solverSolutions['furniture_scratching']) {
        // User has an existing solution - show it
        const savedData = solverSolutions['furniture_scratching'];
        solverState.answers = savedData.answers;
        
        // Update progress based on days since start
        const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
        const thisSolver = activeSolvers.find(s => s.name === 'Furniture Scratching');
        if (thisSolver) {
            const startDate = new Date(thisSolver.startDate);
            const today = new Date();
            const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
            thisSolver.day = Math.min(daysSinceStart, thisSolver.totalDays);
            thisSolver.progress = Math.round((thisSolver.day / thisSolver.totalDays) * 100);
            
            // Update in localStorage
            const solverIndex = activeSolvers.findIndex(s => s.name === 'Furniture Scratching');
            activeSolvers[solverIndex] = thisSolver;
            localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
        }
        
        // Display the solution
        document.getElementById('questionContainer').classList.add('hidden');
        displaySolutionContent(savedData.solution);
        document.getElementById('solutionContainer').classList.remove('hidden');
        
        // Update progress bar to 100%
        document.getElementById('progressFill').style.width = '100%';
        document.getElementById('progressText').textContent = 'Your Personalized Solution';
    } else {
        // New user - start assessment
        displayQuestion(0);
        updateProgress();
    }
});

// Display Question
function displayQuestion(questionIndex) {
    const question = scratchingQuestions[questionIndex];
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
    const question = scratchingQuestions[questionIndex];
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
        return; // Stop here, don't proceed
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
    const solution = scratchingSolutions[solutionId];

    if (!solution) {
        console.error('Solution not found for ID:', solutionId);
        return;
    }

    // Hide question container
    document.getElementById('questionContainer').classList.add('hidden');
    
    // Display solution
    displaySolutionContent(solution);
    
    // Show solution container
    document.getElementById('solutionContainer').classList.remove('hidden');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Display Solution Content
function displaySolutionContent(solution) {
    const container = document.getElementById('solutionContainer');
    
    // Check if user is viewing an existing solution
    const urlParams = new URLSearchParams(window.location.search);
    const isReturningUser = urlParams.get('view') === 'solution';
    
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

    // Show different buttons based on whether user is new or returning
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

// Start Check-Ins - Save to dashboard and redirect
function startCheckIns() {
    // Get current solution
    const solutionId = determineSolution(solverState.answers);
    const solution = scratchingSolutions[solutionId];
    
    // Save active solver to localStorage
    const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
    
    // Check if this solver is already active
    const existingIndex = activeSolvers.findIndex(s => s.name === 'Furniture Scratching');
    
    const solverData = {
        name: 'Furniture Scratching',
        day: 1,
        totalDays: 14,
        progress: 7,
        href: 'solvers/scratching/index.html?view=solution',
        startDate: new Date().toISOString(),
        solutionId: solutionId
    };
    
    if (existingIndex >= 0) {
        // Update existing solver
        activeSolvers[existingIndex] = solverData;
    } else {
        // Add new solver (max 3)
        if (activeSolvers.length >= 3) {
            // Remove oldest solver
            activeSolvers.shift();
        }
        activeSolvers.push(solverData);
    }
    
    localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
    
    // Save the solution itself for retrieval
    const solverSolutions = JSON.parse(localStorage.getItem('catalyst_solver_solutions') || '{}');
    solverSolutions['furniture_scratching'] = {
        solution: solution,
        answers: solverState.answers,
        completedAt: new Date().toISOString()
    };
    localStorage.setItem('catalyst_solver_solutions', JSON.stringify(solverSolutions));
    
    console.log('✅ Saved to dashboard:', solverData);
    
    // Redirect to dashboard
    window.location.href = '../../dashboard.html';
}
