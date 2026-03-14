// ==========================================
// CATALYST APP - INTEGRATED VERSION
// Combines: Decision Tree + Modifiers + Database
// ==========================================

class CatalystApp {
    constructor() {
        this.state = {
            currentScreen: 'landingScreen',
            userType: 'visitor',
            assessmentData: {},
            currentCatId: null, // NEW: Track which cat we're viewing
            userData: {
                email: null,
                password: null,
                paymentStatus: false,
                cats: [] // NEW: Array of cat profiles
            }
        };
        
        this.questions = this.initializeQuestions();
        this.currentQuestionIndex = 0;
        this.selectedImprovement = null;
        
        this.init();
    }

    init() {
        this.loadState();
        
        // Check connection
        if (navigator.onLine) {
            this.showSuccess('Connection restored!');
        } else {
            this.showError('Connection lost. Working in offline mode.');
        }

        this.renderQuestion();
        
        // ═══════════════════════════════════════════════════════════
        // CHECK FOR ACTIVE SOLVER - AUTO-SHOW SOLUTION IF EXISTS
        // ═══════════════════════════════════════════════════════════
        const urlParams = new URLSearchParams(window.location.search);
        const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
        const litterBoxSolver = activeSolvers.find(s => s.name === 'Litter Box Issues');
        
        // If coming from dashboard (has ?view=solution) OR has active solver, show solution
        if (urlParams.get('view') === 'solution' && litterBoxSolver) {
            // User has an active solver and wants to see their solution
            if (this.state.userData.selectedSolution) {
                // Update progress
                this.updateSolverProgress('Litter Box Issues');
                
                // Show solution screen
                setTimeout(() => {
                    this.showSolution();
                }, 100);
                return;
            }
        }
        
        // Otherwise, always start at landing screen (reset from saved state)
        this.state.currentScreen = 'landingScreen';
        
        // Update UI after page loads (normal flow)
        setTimeout(() => {
            this.updateUIForScreen(this.state.currentScreen);
        }, 100);
    }

    // ==========================================
    // ASSESSMENT QUESTIONS (Same as before)
    // ==========================================
    // ============================================
    // ADD THESE THREE METHODS HERE (RIGHT AFTER init)
    // ============================================
    
    showLoading(message = 'Processing...') {
        // Create loading overlay
        const loadingOverlay = document.createElement('div');
        loadingOverlay.id = 'loadingOverlay';
        loadingOverlay.innerHTML = `
            <div style="
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(192, 160, 229, 0.95);
                backdrop-filter: blur(10px);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                z-index: 10000;
           ">
                <div style="
                    width: 60px;
                    height: 60px;
                    border: 4px solid rgba(212, 186, 240, 0.3);
                    border-top: 4px solid #C0A0E5;
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin-bottom: 1rem;
                "></div>
                <div style="
                color: white;
                font-size: 1.2rem;
                font-weight: 600;
                ">${message}</div>
            </div>
        `; 
        document.body.appendChild(loadingOverlay);
    }

    hideLoading() {
        const overlay = document.getElementById('loadingOverlay');
        if (overlay) {
            overlay.style.opacity = '0';
            setTimeout(() => overlay.remove(), 300);
        }
    }
    
    showError(message) {
        const errorToast = document.createElement('div');
        errorToast.className = 'error-toast';
        errorToast.innerHTML = `
            <div style="
                background: linear-gradient(135deg, var(--emergency-red) 0%, #dc2626 100%);
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 12px;
                margin: 1rem;
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                box-shadow: 0 8px 32px rgba(239, 68, 68, 0.3);
                display: flex;
                align-items: center;
                gap: 0.75rem;
                max-width: 400px;
                animation: slideInRight 0.3s ease-out;
            ">
                <div style="font-size: 1.5rem;">⚠️</div>
                <div style="flex: 1;">${message}</div>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    background: rgba(255, 255, 255, 0.2);
                    border: none;
                    color: white;
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    cursor: pointer;
                    font-size: 1rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">×</button>
            </div>
        `;
        document.body.appendChild(errorToast);
        setTimeout(() => {
            if (errorToast.parentElement) {
                errorToast.style.opacity = '0';
                setTimeout(() => errorToast.remove(), 300);
            }
        }, 5000);
    }

    showSuccess(message) {
        const successToast = document.createElement('div');
        successToast.className = 'success-toast';
        successToast.innerHTML = `
            <div style="
                background: linear-gradient(135deg, var(--success-green) 0%, #059669 100%);
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 12px;
                margin: 1rem;
                position: fixed;
                top: 20px;
                right: 20px;
                z-index: 9999;
                box-shadow: 0 8px 32px rgba(16, 185, 129, 0.3);
                display: flex;
                align-items: center;
                gap: 0.75rem;
                max-width: 400px;
                animation: slideInRight 0.3s ease-out;
            ">
                <div style="font-size: 1.5rem;">✅</div>
                <div style="flex: 1;">${message}</div>
                <button onclick="this.parentElement.parentElement.remove()" style="
                    background: rgba(255, 255, 255, 0.2);
                    border: none;
                    color: white;
                    width: 24px;
                    height: 24px;
                    border-radius: 50%;
                    cursor: pointer;
                    font-size: 1rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">×</button>
            </div>
        `;
        document.body.appendChild(successToast);
        setTimeout(() => {
            if (successToast.parentElement) {
                successToast.style.opacity = '0';
                setTimeout(() => successToast.remove(), 300);
            }
        }, 3000);
    }
    
    enhanceMobileExperience() {
        // Prevent double-tap zoom on buttons
        document.addEventListener('touchstart', function(e) {
            if (e.target.matches('.btn, .answer-option, .nav-item')) {
                e.target.style.transform = 'scale(0.98)';
            }
        });
        
        document.addEventListener('touchend', function(e) {
            if (e.target.matches('.btn, .answer-option, .nav-item')) {
                setTimeout(() => {
                    e.target.style.transform = '';
                }, 100);
            }
        });
        
        // Add haptic feedback on mobile (if supported)
        if ('vibrate' in navigator) {
            document.addEventListener('click', function(e) {
                if (e.target.matches('.btn-primary, .answer-option')) {
                    navigator.vibrate(10);
                }
            });
        }
    }

    // ============================================
    // END OF MOBILE ENHANCEMENTS
    // ============================================
    // ============================================
    // END OF ERROR HANDLING METHODS
    // ============================================
    // ============================================
    // END OF NEW LOADING METHODS
    // ============================================

    // ... rest of your methods continue here ...
    
    initializeQuestions() {
        return [
            {
                id: 'emergency',
                icon: '🚨',
                title: 'Is your cat showing any of these urgent signs?',
                subtitle: 'These symptoms require immediate veterinary attention',
                answers: [
                    { value: 'blood', text: 'Blood in urine or stool', emergency: true },
                    { value: 'straining', text: 'Straining/crying while trying to eliminate', emergency: true },
                    { value: 'not_eliminating', text: 'Not eliminating at all for 24+ hours', emergency: true },
                    { value: 'none', text: 'None of the above' }
                ]
            },
            {
                id: 'location',
                icon: '📍',
                title: 'Where is the inappropriate elimination happening?',
                answers: [
                    { value: 'next_to_box', text: 'Right next to litter box' },
                    { value: 'specific_room', text: 'Specific room' },
                    { value: 'random_places', text: 'Random places throughout house' },
                    { value: 'soft_surfaces', text: 'Soft surfaces (beds, carpets, clothing)' }
                ]
            },
            {
                id: 'cats',
                icon: '🐱',
                title: 'How many cats do you have?',
                grid: true,
                answers: [
                    { value: '1', text: '1 cat' },
                    { value: '2', text: '2 cats' },
                    { value: '3+', text: '3+ cats' }
                ]
            },
            {
                id: 'duration',
                icon: '⏰',
                title: 'How long has this been happening?',
                answers: [
                    { value: 'just_started', text: 'Just started (1-3 days)' },
                    { value: 'about_a_week', text: 'About a week' },
                    { value: 'several_weeks', text: 'Several weeks' },
                    { value: 'months_ongoing', text: 'Months or longer' }
                ]
            },
            {
                id: 'changes',
                icon: '🔄',
                title: 'Any recent changes in your household?',
                answers: [
                    { value: 'litter', text: 'New litter/box type' },
                    { value: 'moved', text: 'Moved home or rearranged rooms' },
                    { value: 'new_member', text: 'New pet or family member' },
                    { value: 'no_changes', text: 'No major changes' }
                ]
            },
            {
                id: 'style',
                icon: '🧠',
                title: 'How do you prefer to solve problems?',
                answers: [
                    { value: 'just_tell_me', text: 'Just tell me what to do' },
                    { value: 'help_me_understand', text: 'Help me understand why first' },
                    { value: 'step_by_step', text: 'Give me step-by-step instructions' }
                ]
            },
            {
                id: 'age',
                icon: '🐈',
                title: 'Your cat\'s age',
                grid: true,
                answers: [
                    { value: 'kitten', text: 'Kitten<br>(under 1 year)' },
                    { value: 'adult', text: 'Adult<br>(1-7 years)' },
                    { value: 'senior', text: 'Senior<br>(7+ years)' }
                ]
            },
            {
                id: 'litter_boxes',
                icon: '📦',
                title: 'About your litter boxes',
                subtitle: 'How many litter boxes do you currently have?',
                grid: true,
                answers: [
                    { value: '1', text: '1 box' },
                    { value: '2', text: '2 boxes' },
                    { value: '3+', text: '3+ boxes' }
                ]
            },
            {
                id: 'box_type',
                icon: '📦',
                title: 'What type of litter boxes?',
                grid: true,
                answers: [
                    { value: 'all_open', text: 'All open' },
                    { value: 'all_covered', text: 'All covered' },
                    { value: 'mixed', text: 'Mixed types' }
                ]
            },
            {
                id: 'personality',
                icon: '😺',
                title: 'Your cat\'s personality',
                answers: [
                    { value: 'confident', text: 'Confident or outgoing' },
                    { value: 'anxious', text: 'Anxious or sensitive' },
                    { value: 'social', text: 'Social or attention-seeking' },
                    { value: 'independent', text: 'Independent or aloof' }
                ]
            },
            {
                id: 'spayed',
                icon: '⚕️',
                title: 'Is your cat spayed/neutered?',
                grid: true,
                answers: [
                    { value: 'yes', text: 'Yes' },
                    { value: 'no', text: 'No' },
                    { value: 'not_sure', text: 'Not sure' }
                ]
            },
            {
                id: 'other_pets',
                icon: '🐾',
                title: 'Any other pets in the household?',
                answers: [
                    { value: 'none', text: 'None' },
                    { value: 'dogs', text: 'Dogs' },
                    { value: 'other_cats', text: 'Other cats' },
                    { value: 'multiple', text: 'Multiple types' }
                ]
            }
        ];
    }

    // ==========================================
    // CORE INTEGRATION: SOLUTION SELECTION
    // ==========================================
    
    completeAssessment() {
    console.log('🎯 Assessment complete! Processing answers...');
    console.log('Answers:', this.state.assessmentData);
    
    // ADD THIS LINE
    this.showLoading('Analyzing your answers...');
    
    // ADD THIS setTimeout wrapper around your existing code
    setTimeout(() => {
        try {
            // Step 1: Use decision tree to select solution
            const selector = new SolutionSelector(this.state.assessmentData);
            const coreSolution = selector.selectSolution();
            
            console.log('✅ Core solution selected:', coreSolution);
            
            // Check if we got a valid solution
            if (!coreSolution || !coreSolution.title) {
                console.error('❌ No valid solution found! Using fallback.');
                this.state.userData.selectedSolution = CATALYST_SOLUTION_DATABASE['general_default_help_me_understand'];
                this.state.userData.archetype = 'Understanding Seeker';
                
                // ADD THIS LINE
                this.hideLoading();
                
                this.showScreen('assessmentCompleteScreen');
                return;
            }
            
            // Step 2: Apply modifiers
            const modifier = new SolutionModifier(coreSolution, this.state.assessmentData);
            const finalSolution = modifier.applyAllModifiers();
            
            console.log('✅ Modifiers applied:', finalSolution.modifications);
            
            // Step 3: Store solution
            this.state.userData.selectedSolution = finalSolution;
            this.state.userData.archetype = finalSolution.archetype || 'Understanding Seeker';
            
            console.log('✅ Final solution ready:', finalSolution.title);
            
            // ADD THIS LINE
            this.hideLoading();
            
            // Step 4: Show completion screen
            this.showScreen('assessmentCompleteScreen');
            
        } catch (error) {
            console.error('❌ Error during assessment completion:', error);
            
            // ADD THIS LINE
            this.hideLoading();
            
            // Fallback to default solution
            this.state.userData.selectedSolution = CATALYST_SOLUTION_DATABASE['general_default_help_me_understand'];
            this.state.userData.archetype = 'Understanding Seeker';
            this.showScreen('assessmentCompleteScreen');
        }
    }, 800); // Small delay for perceived processing
}
    // ==========================================
    // SOLUTION DISPLAY
    // ==========================================
    
    showSolution() {
        if (this.state.userType !== 'paid') {
            this.showScreen('assessmentCompleteScreen');
            return;
        }

        const solution = this.state.userData.selectedSolution;
        
        if (solution) {
            // Update UI with solution data
            document.getElementById('solutionTitle').textContent = solution.title;
            document.getElementById('solutionSubtitle').textContent = 
                `Tailored for ${solution.archetype}`;
            
            // Inject modifications into content
            const contentModifier = new SolutionContentModifier(solution);
            const enhancedContent = contentModifier.injectModifications();
            
            document.getElementById('solutionContent').innerHTML = enhancedContent;

            // FIX COLORS FOR PURPLE THEME
            const solutionContent = document.getElementById('solutionContent');
            // Fix all text colors
            solutionContent.querySelectorAll('p, div, span, li').forEach(el => {
                if (el.style.color && (el.style.color.includes('white') || el.style.color === '#FFFFFF')) {
                el.style.color = '#1F2937'; // gray-900
                }
            });
            // Fix strong/bold text
            solutionContent.querySelectorAll('strong, b').forEach(el => {
                el.style.color = '#1F2937'; // gray-900
            });
            // Fix any headings
            solutionContent.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(el => {
                el.style.color = '#1F2937'; // gray-900
            });

            // ═══════════════════════════════════════════════════════════
            // SAVE AS ACTIVE SOLVER FOR DASHBOARD
            // ═══════════════════════════════════════════════════════════
            const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
            
            // Check if this solver is already active
            const existingIndex = activeSolvers.findIndex(s => s.name === 'Litter Box Issues');
            
            const solverData = {
                name: 'Litter Box Issues',
                day: 1,
                totalDays: 14,
                progress: 7,
                href: 'index.html?view=solution',
                startDate: new Date().toISOString(),
                solutionId: solution.id || 'litter_box_default'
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
            console.log('✅ Saved active solver to dashboard:', solverData);
            
            // Update progress based on days since start
            this.updateSolverProgress('Litter Box Issues');
            
            // Save the state so solution persists
            this.saveState();
        }
        
        this.showScreen('solutionScreen');
    }

    // ==========================================
    // STATE MANAGEMENT
    // ==========================================
    
    loadState() {
        const saved = localStorage.getItem('catalyst_state');
        if (saved) {
            const savedState = JSON.parse(saved);
            this.state = { ...this.state, ...savedState };
        }
    }

    saveState() {
        localStorage.setItem('catalyst_state', JSON.stringify(this.state));
    }

    // ==========================================
    // NAVIGATION (Same as before)
    // ==========================================
    
    showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    document.getElementById(screenId).classList.add('active');
    this.state.currentScreen = screenId;
    
    this.updateUIForScreen(screenId);
    this.updateBottomNavVisibility(screenId); // ← ADD THIS LINE
    this.saveState();
}

    updateUIForScreen(screenId) {
        const progressContainer = document.getElementById('progressContainer');
        const bottomNav = document.getElementById('bottomNav');
        const signInLink = document.getElementById('signInLink');
        const searchBtn = document.getElementById('searchBtn');

        // Safety check - make sure elements exist
        if (!signInLink || !searchBtn) {
            console.warn('Sign In link or Search button not found in DOM');
            return;
        }

        // Show/hide progress bar
        if (screenId === 'assessmentScreen') {
            progressContainer.style.display = 'block';
            this.updateProgress();
        } else {
            progressContainer.style.display = 'none';
        }
        
        // Show/hide bottom nav
        if (['solutionScreen', 'dashboardScreen'].includes(screenId) && this.state.userType === 'paid') {
            bottomNav.style.display = 'block';
            this.updateNavHighlight(screenId);
        } else {
            bottomNav.style.display = 'none';
        }
        
        // Update archetype badges
        if (this.state.userData.archetype) {
            document.querySelectorAll('#archetypeBadge, #solutionArchetype').forEach(el => {
                if (el) el.textContent = this.state.userData.archetype;
            });
        }

        // Always show search button - app now has 20 solvers, 28 carers, and 14 features
        console.log('🔍 updateUIForScreen called for:', screenId);
        console.log('🔍 userType:', this.state.userType);

        // Always hide Sign In link and always show Search button
        signInLink.style.display = 'none';
        searchBtn.style.display = 'flex';
        console.log('✅ Always showing Search button');
    }

    updateNavHighlight(screenId) {
        document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
        
        const navIndex = {
            'solutionScreen': 0,
            'dashboardScreen': 2
        };
        
        if (navIndex[screenId] !== undefined) {
            document.querySelectorAll('.nav-item')[navIndex[screenId]]?.classList.add('active');
        }
    }

    // ==========================================
    // SIDEBAR MENU METHODS
    // ==========================================
    
    toggleMenu() {
        const menu = document.getElementById('sidebarMenu');
        const overlay = document.getElementById('menuOverlay');
        menu.classList.toggle('open');
        overlay.classList.toggle('active');
        
        // Add haptic feedback if available
        if ('vibrate' in navigator) {
            navigator.vibrate(10);
        }
    }

    closeMenu() {
        const menu = document.getElementById('sidebarMenu');
        const overlay = document.getElementById('menuOverlay');
        menu.classList.remove('open');
        overlay.classList.remove('active');
    }

    selectSolver(solverType) {
        this.closeMenu();
        
        if (solverType === 'litter') {
            // Already on litter solver - go to landing or current screen
            this.showScreen('landingScreen');
        } else {
            // Other solvers not implemented yet
            this.showUpcoming(solverType);
        }
    }

    showUpcoming(solverType) {
        this.closeMenu();
        
        const solverNames = {
            'vomit': 'Vomiting/Hairballs',
            'sleep': 'Sleep Disruption',
            'aggression': 'Aggression/Biting',
            'scratching': 'Furniture Scratching'
        };
        
        const solverName = solverNames[solverType] || 'This solver';
        
        this.showSuccess(`${solverName} is coming soon! We're working hard on it. 🚀`);
    }

    // ==========================================
    // SEARCH FUNCTIONALITY
    // ==========================================
    
    showSearch() {
        // Redirect to the full search page (search.html)
        window.location.href = 'search.html';
        
        // Add haptic feedback
        if ('vibrate' in navigator) {
            navigator.vibrate(10);
        }
    }

    closeSearch() {
        const modal = document.getElementById('searchModal');
        modal.classList.remove('active');
    }

    showInitialSearchState() {
        const resultsHTML = `
            <div class="search-empty">
                <div class="search-empty-icon">🔍</div>
                <p>Search for cat problems like "vomiting", "scratching", or "sleep"</p>
            </div>
        `;
        document.getElementById('searchResults').innerHTML = resultsHTML;
    }

    searchSolvers(query) {
        // Database of all solvers (current + upcoming)
        const solvers = [
            { 
                id: 'litter',
                name: 'Litter Box Issues', 
                description: 'Not using litter box, accidents, avoidance',
                available: true, 
                icon: '🚽',
                keywords: ['litter', 'box', 'pee', 'poop', 'accident', 'urinate', 'defecate', 'toilet']
            },
            { 
                id: 'vomit',
                name: 'Vomiting/Hairballs', 
                description: 'Throwing up, hairball issues, regurgitation',
                available: false, 
                icon: '🤮',
                keywords: ['vomit', 'throw up', 'hairball', 'regurgitate', 'sick', 'puke']
            },
            { 
                id: 'sleep',
                name: 'Sleep Disruption', 
                description: 'Keeping you awake, nighttime activity, yowling',
                available: false, 
                icon: '😴',
                keywords: ['sleep', 'night', 'awake', 'yowling', 'meow', 'nocturnal', 'zoomies']
            },
            { 
                id: 'aggression',
                name: 'Aggression/Biting', 
                description: 'Attacking, biting, hissing, scratching people',
                available: false, 
                icon: '😾',
                keywords: ['aggressive', 'bite', 'attack', 'hiss', 'scratch', 'mean', 'angry']
            },
            { 
                id: 'scratching',
                name: 'Furniture Scratching', 
                description: 'Destroying furniture, carpets, walls',
                available: false, 
                icon: '🪑',
                keywords: ['scratch', 'furniture', 'couch', 'sofa', 'carpet', 'wall', 'destroy']
            }
        ];
        
        // If empty query, show initial state
        if (!query || query.trim() === '') {
            this.showInitialSearchState();
            return;
        }
        
        // Filter solvers based on query
        const searchTerm = query.toLowerCase().trim();
        const filtered = solvers.filter(s => {
            const nameMatch = s.name.toLowerCase().includes(searchTerm);
            const descMatch = s.description.toLowerCase().includes(searchTerm);
            const keywordMatch = s.keywords.some(k => k.includes(searchTerm));
            return nameMatch || descMatch || keywordMatch;
        });
        
        // Display results
        if (filtered.length === 0) {
            this.showNoResults(query);
        } else {
            this.showSearchResults(filtered);
        }
    }

    showSearchResults(results) {
        const resultsHTML = results.map(s => `
            <div class="search-result ${s.available ? '' : 'disabled'}" 
                 onclick="${s.available ? `app.selectSolverFromSearch('${s.id}')` : `app.showUpcoming('${s.id}')`}">
                <span class="result-icon">${s.icon}</span>
                <div class="result-info">
                    <div class="result-name">${s.name}</div>
                    <div class="result-description">${s.description}</div>
                </div>
                <span class="result-badge ${s.available ? 'available' : 'coming-soon'}">
                    ${s.available ? 'Available' : 'Coming Soon'}
                </span>
            </div>
        `).join('');
        
        document.getElementById('searchResults').innerHTML = resultsHTML;
    }

    showNoResults(query) {
        const noResultsHTML = `
            <div class="search-no-results">
                <div class="search-no-results-icon">🤔</div>
                <p><strong>No results for "${query}"</strong></p>
                <p style="font-size: 14px; margin-top: 8px;">Try searching for: litter, vomiting, sleep, aggression, or scratching</p>
            </div>
        `;
        document.getElementById('searchResults').innerHTML = noResultsHTML;
    }

    selectSolverFromSearch(solverId) {
        this.closeSearch();
        
        if (solverId === 'litter') {
            // Go to litter solver
            this.showScreen('landingScreen');
        } else {
            // Not implemented yet
            this.showUpcoming(solverId);
        }
    }

    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // ESC key closes menu
            if (e.key === 'Escape') {
                const sidebarMenu = document.getElementById('sidebarMenu');
                
                if (sidebarMenu && sidebarMenu.classList.contains('open')) {
                    this.closeMenu();
                }
            }
            
            // Ctrl/Cmd + K opens search (redirects to search.html)
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                this.showSearch();
            }
        });
    }

    // ==========================================
    // CAT PROFILE MANAGEMENT
    // ==========================================
    
    showProfile() {
        // Check if user has any cats
        if (!this.state.userData.cats || this.state.userData.cats.length === 0) {
            this.showError('Complete an assessment first to create a cat profile!');
            this.showScreen('landingScreen');
            return;
        }

        // Get current cat or first cat
        const cat = this.getCurrentCat();
        if (!cat) {
            this.showError('No cat profile found');
            return;
        }

        this.populateCatProfile(cat);
        this.updateBottomNavActive('catProfileScreen');
        document.getElementById('bottomNav').style.display = 'block';
        this.showScreen('catProfileScreen');
    }

    getCurrentCat() {
        if (!this.state.userData.cats || this.state.userData.cats.length === 0) {
            return null;
        }

        // If currentCatId is set, find that cat
        if (this.state.currentCatId) {
            const cat = this.state.userData.cats.find(c => c.catId === this.state.currentCatId);
            if (cat) return cat;
        }

        // Otherwise return the first cat
        return this.state.userData.cats[0];
    }

    populateCatProfile(cat) {
        // Set avatar
        document.getElementById('catAvatarImg').src = cat.avatar || this.getDefaultAvatar();
        
        // Set name
        document.getElementById('catProfileName').textContent = cat.name || 'Your Cat';
        document.getElementById('profileCatName').textContent = cat.name || 'Your Cat';
        
        // Set basic info
        const ageLabels = {
            'kitten': 'Kitten (under 1 year)',
            'adult': 'Adult (1-7 years)',
            'mature': 'Mature Adult (7-10 years)',
            'senior': 'Senior (10+ years)'
        };
        document.getElementById('profileAge').textContent = ageLabels[cat.age] || 'Not set';
        
        const personalityLabels = {
            'confident': 'Confident/Independent',
            'anxious': 'Anxious/Shy',
            'social': 'Social/Friendly'
        };
        document.getElementById('profilePersonality').textContent = personalityLabels[cat.personality] || 'Not set';
        
        document.getElementById('profileSpayed').textContent = cat.spayed === 'yes' ? 'Yes' : cat.spayed === 'no' ? 'No' : 'Unknown';
        
        const boxTypeLabels = {
            'open': 'Open boxes',
            'some_covered': 'Mix of open and covered',
            'all_covered': 'All covered'
        };
        document.getElementById('profileBoxType').textContent = boxTypeLabels[cat.litterBoxType] || 'Not set';
        
        const durationLabels = {
            'just_started': 'Just started (within last few days)',
            'about_a_week': 'About a week',
            'several_weeks': 'Several weeks',
            'months_ongoing': 'Months (ongoing issue)'
        };
        document.getElementById('profileProblemStart').textContent = durationLabels[cat.problemDuration] || 'Not set';
        
        const otherPetsLabels = {
            'none': 'No other pets',
            'dogs': 'Dogs',
            'other_cats': 'Other cats',
            'both': 'Dogs and cats'
        };
        document.getElementById('profileOtherPets').textContent = otherPetsLabels[cat.otherPets] || 'Not set';
        
        // Set living situation
        if (cat.livingSituation) {
            document.getElementById('livingSituation').value = cat.livingSituation;
        }
        
        // Set stress triggers checkboxes
        const checkboxes = document.querySelectorAll('.checkbox-label input[type="checkbox"]');
        checkboxes.forEach(cb => {
            cb.checked = cat.stressTriggers && cat.stressTriggers.includes(cb.value);
        });

        // Show/hide multiple cats section for paid users
        if (this.state.userType === 'paid' && this.state.userData.cats.length > 1) {
            this.showMultipleCatsSection();
        }
    }

    updateCatProfile() {
        const cat = this.getCurrentCat();
        if (!cat) return;

        cat.livingSituation = document.getElementById('livingSituation').value;
        this.saveState();
        this.showSuccess('Profile updated!');
    }

    updateStressTriggers() {
        const cat = this.getCurrentCat();
        if (!cat) return;

        const checkboxes = document.querySelectorAll('.checkbox-label input[type="checkbox"]:checked');
        cat.stressTriggers = Array.from(checkboxes).map(cb => cb.value);
        this.saveState();
    }

    getDefaultAvatar() {
        return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%23C0A0E5'/%3E%3Ctext x='50' y='65' font-size='50' text-anchor='middle' fill='white'%3E🐱%3C/text%3E%3C/svg%3E";
    }

    // ==========================================
    // AVATAR PICKER
    // ==========================================
    
    showAvatarPicker() {
        const modal = document.getElementById('avatarModal');
        modal.classList.add('active');
        
        // Generate avatar options
        const avatars = [
            '😺', '😸', '😹', '😻', '😼', '😽',
            '🙀', '😿', '😾', '🐱', '🐈', '🐈‍⬛',
            '🦁', '🐯', '🐅'
        ];
        
        const cat = this.getCurrentCat();
        const currentAvatar = cat?.avatar || this.getDefaultAvatar();
        
        const gridHTML = avatars.map((emoji, index) => {
            const avatarData = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%23C0A0E5'/%3E%3Ctext x='50' y='65' font-size='50' text-anchor='middle' fill='white'%3E${emoji}%3C/text%3E%3C/svg%3E`;
            const isSelected = currentAvatar === avatarData ? 'selected' : '';
            
            return `
                <div class="avatar-option ${isSelected}" onclick="app.selectAvatar('${emoji}', ${index}, event)">
                    ${emoji}
                </div>
            `;
        }).join('');
        
        document.getElementById('avatarGrid').innerHTML = gridHTML;
    }

    closeAvatarPicker() {
        document.getElementById('avatarModal').classList.remove('active');
    }

    selectAvatar(emoji, index, event) {  // ← ADD event parameter
    const cat = this.getCurrentCat();
    if (!cat) return;

    // Create SVG avatar
    const avatarData = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Ccircle cx='50' cy='50' r='45' fill='%23C0A0E5'/%3E%3Ctext x='50' y='65' font-size='50' text-anchor='middle' fill='white'%3E${emoji}%3C/text%3E%3C/svg%3E`;
    
    cat.avatar = avatarData;
    this.saveState();
    
    // Update UI
    document.getElementById('catAvatarImg').src = avatarData;
    
    // Update selected state in modal
    document.querySelectorAll('.avatar-option').forEach(opt => opt.classList.remove('selected'));
    event.target.classList.add('selected');  // ← Now event is defined
    
    this.showSuccess('Avatar updated!');
    setTimeout(() => this.closeAvatarPicker(), 500);
}

    createCatProfile(catName) {
        const catId = 'cat_' + Date.now();
        
        const newCat = {
            catId: catId,
            name: catName,
            age: this.state.assessmentData.age,
            personality: this.state.assessmentData.personality,
            spayed: this.state.assessmentData.spayed,
            litterBoxType: this.state.assessmentData.box_type,
            problemDuration: this.state.assessmentData.duration,
            otherPets: this.state.assessmentData.other_pets,
            problemStartDate: new Date().toISOString(),
            
            // Optional fields (filled later by user)
            livingSituation: '',
            stressTriggers: [],
            avatar: this.getDefaultAvatar(),
            
            // Assessment history
            assessments: [
                {
                    date: new Date().toISOString(),
                    data: this.state.assessmentData
                }
            ],
            
            // Solutions received
            solutions: [
                {
                    date: new Date().toISOString(),
                    solutionId: this.state.userData.selectedSolution
                }
            ],
            
            // Check-in tracking
            checkIns: [], // ← IMPORTANT: Initialize empty array
            backupSolutionShown: false // ← Track if we've shown backup alert
        };

        // Initialize cats array if needed
        if (!this.state.userData.cats) {
            this.state.userData.cats = [];
        }

        // Add cat
        this.state.userData.cats.push(newCat);
        
        // Set as current cat
        this.state.currentCatId = catId;
        
        this.saveState();
        
        console.log('✅ Cat profile created:', newCat);
    }

    // ==========================================
    // MULTIPLE CATS MANAGEMENT
    // ==========================================
    
    showMultipleCatsSection() {
        const section = document.getElementById('multipleCatsSection');
        section.style.display = 'block';
        
        const catsHTML = this.state.userData.cats.map(cat => {
            const isActive = cat.catId === this.state.currentCatId;
            return `
                <div class="cat-card ${isActive ? 'active' : ''}" onclick="app.switchToCat('${cat.catId}')">
                    <img src="${cat.avatar || this.getDefaultAvatar()}" class="cat-card-avatar" alt="${cat.name}">
                    <div class="cat-card-info">
                        <div class="cat-card-name">${cat.name || 'Unnamed Cat'}</div>
                        <div class="cat-card-details">
                            ${cat.age ? cat.age.charAt(0).toUpperCase() + cat.age.slice(1) : 'Age unknown'} • 
                            ${cat.checkIns ? cat.checkIns.length : 0} check-ins
                        </div>
                    </div>
                </div>
            `;
        }).join('');
        
        document.getElementById('catsList').innerHTML = catsHTML;
    }

    switchToCat(catId) {
        this.state.currentCatId = catId;
        this.saveState();
        
        const cat = this.getCurrentCat();
        this.populateCatProfile(cat);
        this.showMultipleCatsSection(); // Refresh the list
        
        this.showSuccess(`Switched to ${cat.name || 'this cat'}'s profile`);
    }

    addNewCat() {
        if (this.state.userType !== 'paid') {
            this.showError('Upgrade to paid version to track multiple cats!');
            return;
        }

        // Start new assessment
        this.showScreen('assessmentScreen');
        this.currentQuestionIndex = 0;
        this.state.assessmentData = {};
        this.renderQuestion();
    }

    // ==========================================
    // VET REPORT EXPORT
    // ==========================================
    
    exportVetReport() {
        const cat = this.getCurrentCat();
        if (!cat) {
            this.showError('No cat profile to export');
            return;
        }

        // For now, create a simple text summary
        // Later you can integrate a PDF library like jsPDF
        const report = this.generateVetReportText(cat);
        
        // Download as text file
        const blob = new Blob([report], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${cat.name || 'cat'}_vet_report.txt`;
        a.click();
        URL.revokeObjectURL(url);
        
        this.showSuccess('Vet report downloaded!');
    }

    generateVetReportText(cat) {
        const now = new Date().toLocaleDateString();
        
        return `
CAT BEHAVIORAL HEALTH REPORT
Generated by Catalyst App
Date: ${now}

===========================================
BASIC INFORMATION
===========================================
Name: ${cat.name || 'Not provided'}
Age: ${cat.age || 'Not provided'}
Spayed/Neutered: ${cat.spayed || 'Not provided'}
Personality Type: ${cat.personality || 'Not provided'}

===========================================
CURRENT ISSUE
===========================================
Primary Problem: Litter box avoidance/accidents
Duration: ${cat.problemDuration || 'Not specified'}
Location of accidents: ${this.state.assessmentData.location || 'Not specified'}
Living Situation: ${cat.livingSituation || 'Not specified'}
Other Pets: ${cat.otherPets || 'None'}

===========================================
ENVIRONMENTAL FACTORS
===========================================
Litter Box Setup: ${cat.litterBoxType || 'Not specified'}
Recent Changes: ${this.state.assessmentData.changes || 'None reported'}
Stress Triggers: ${cat.stressTriggers ? cat.stressTriggers.join(', ') : 'None identified'}

===========================================
PROGRESS TRACKING
===========================================
Total Check-ins: ${cat.checkIns ? cat.checkIns.length : 0}
${cat.checkIns && cat.checkIns.length > 0 ? `
Recent Progress:
${cat.checkIns.slice(-5).map(c => `  Day ${c.day}: ${c.improvement} ${c.notes ? '- ' + c.notes : ''}`).join('\n')}
` : 'No check-ins recorded yet'}

===========================================
RECOMMENDATIONS FOR VET
===========================================
1. Rule out medical causes (UTI, crystals, kidney disease)
2. Consider behavioral consultation if medical causes ruled out
3. Evaluate stress/anxiety levels
4. Discuss environmental enrichment options

This report was generated by the Catalyst cat behavior app.
For questions, visit: [Your website]
        `.trim();
    }
    
    // ==========================================
    // ASSESSMENT FLOW
    // ==========================================
    
    startAssessment() {
        this.currentQuestionIndex = 0;
        this.state.assessmentData = {};
        this.showScreen('assessmentScreen');
        this.updateProgress(); // ← ADD THIS LINE
        this.renderQuestion();
    }

    renderQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        if (!question) {
            this.completeAssessment();
            return;
        }

        document.getElementById('questionIcon').textContent = question.icon;
        document.getElementById('questionTitle').textContent = question.title;
        document.getElementById('questionSubtitle').textContent = question.subtitle || '';

        const answersContainer = document.getElementById('answersContainer');
        answersContainer.className = question.grid ? 'answers grid' : 'answers';
        
        answersContainer.innerHTML = question.answers.map(answer => `
            <button class="answer-option ${answer.emergency ? 'emergency' : ''}" 
                    onclick="app.selectAnswer('${answer.value}', event)">
                ${answer.text}
            </button>
        `).join('');
    }

    selectAnswer(value, event) {
        const question = this.questions[this.currentQuestionIndex];
        this.state.assessmentData[question.id] = value;
    
        const buttons = document.querySelectorAll('.answer-option');
        buttons.forEach(btn => btn.style.opacity = '0.5');
        event.target.style.opacity = '1';
        event.target.style.background = 'linear-gradient(135deg, #C0A0E5 0%, #D4BAF0 100%)';
        event.target.style.color = 'white';

        if (question.id === 'emergency' && value !== 'none') {
            setTimeout(() => this.showScreen('emergencyScreen'), 500);
            return;
        }

        setTimeout(() => {
            this.currentQuestionIndex++;
            this.updateProgress(); // ← ADD THIS LINE
            this.renderQuestion();
        }, 500);
    }

    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
        document.getElementById('progressText').textContent = 
            `Question ${this.currentQuestionIndex + 1} of ${this.questions.length}`;
    }

    goBack() {
        if (this.state.currentScreen === 'emergencyScreen') {
            this.showScreen('assessmentScreen');
        }
    }

    // ==========================================
    // PAYMENT FLOW (Same as before)
    // ==========================================
    
    showPayment() {
        this.showScreen('paymentScreen');
    }

    // ==========================================
    // PASSWORD VALIDATION
    // ==========================================

    togglePasswordVisibility() {
        const input = document.getElementById('password');
        const icon = document.getElementById('eyeIcon');

        if (input.type === 'password') {
            input.type = 'text';
            // Switch to eye-off icon
            icon.innerHTML = `
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path>
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
            `;
        } else {
            input.type = 'password';
            // Switch back to eye icon
            icon.innerHTML = `
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
            `;
        }
    }

    validatePasswordLive() {
        const password = document.getElementById('password').value;

        const rules = {
            ruleLengthCheck: password.length >= 8,
            ruleUpperCheck: /[A-Z]/.test(password),
            ruleLowerCheck: /[a-z]/.test(password),
            ruleNumberCheck: /[0-9]/.test(password),
            ruleSpecialCheck: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
        };

        // If password is empty, reset everything to neutral
        const isEmpty = password.length === 0;

        Object.keys(rules).forEach(ruleId => {
            const ruleEl = document.getElementById(ruleId);
            const iconEl = ruleEl.querySelector('.rule-icon');

            ruleEl.classList.remove('passed', 'failed', 'neutral');
            iconEl.textContent = '';

            if (isEmpty) {
                ruleEl.classList.add('neutral');
                iconEl.textContent = '○';
            } else if (rules[ruleId]) {
                ruleEl.classList.add('passed');
            } else {
                ruleEl.classList.add('failed');
            }
        });
    }

    validatePassword(password) {
        // Returns { valid: true/false, message: "..." }
        if (password.length < 8) {
            return { valid: false, message: 'Password must be at least 8 characters.' };
        }
        if (!/[A-Z]/.test(password)) {
            return { valid: false, message: 'Password must include an uppercase letter.' };
        }
        if (!/[a-z]/.test(password)) {
            return { valid: false, message: 'Password must include a lowercase letter.' };
        }
        if (!/[0-9]/.test(password)) {
            return { valid: false, message: 'Password must include a number.' };
        }
        if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
            return { valid: false, message: 'Password must include a special character (!@#$%^&*).' };
        }
        return { valid: true, message: '' };
    }

    // ==========================================
    // LOGIN & PASSWORD RESET
    // ==========================================

    showLogin() {
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
        this.showScreen('loginScreen');
    }

    toggleLoginPasswordVisibility() {
        const input = document.getElementById('loginPassword');
        const icon = document.getElementById('loginEyeIcon');

        if (input.type === 'password') {
            input.type = 'text';
            icon.innerHTML = `
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"></path>
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"></path>
                <line x1="1" y1="1" x2="23" y2="23"></line>
            `;
        } else {
            input.type = 'password';
            icon.innerHTML = `
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
            `;
        }
    }

    processLogin() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        if (!email || !password) {
            this.showError('Please enter both email and password.');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showError('Please enter a valid email address.');
            return;
        }

        this.showLoading('Signing in...');

        // Simulate API call
        setTimeout(() => {
            // Check if user exists in localStorage
            const storedEmail = this.state.userData.email;
            const storedPassword = this.state.userData.password;

            if (storedEmail === email && storedPassword === password) {
                // Login successful
                this.hideLoading();
                this.showSuccess('Welcome back!');
                
                setTimeout(() => {
                    // If user is paid, take them to My Solution
                    if (this.state.userType === 'paid') {
                        this.showMySolution();
                    } else {
                        // Otherwise, show landing
                        this.showScreen('landingScreen');
                    }
                }, 1000);
            } else {
                // Login failed
                this.hideLoading();
                this.showError('Invalid email or password. Please try again.');
            }
        }, 1500);
    }

    showForgotPassword() {
        document.getElementById('resetEmail').value = '';
        this.showScreen('forgotPasswordScreen');
    }

    sendPasswordReset() {
        const email = document.getElementById('resetEmail').value;

        if (!email) {
            this.showError('Please enter your email address.');
            return;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            this.showError('Please enter a valid email address.');
            return;
        }

        this.showLoading('Sending reset link...');

        // Simulate sending email
        setTimeout(() => {
            this.hideLoading();
            
            // Check if email exists in system
            const storedEmail = this.state.userData.email;
            
            if (storedEmail === email) {
                // Email exists - show confirmation (even if it doesn't exist, for security)
                document.getElementById('resetEmailDisplay').textContent = email;
                this.showScreen('resetSentScreen');
                
                // In a real app, you'd send an actual email here
                // For now, we'll just log the reset token
                const resetToken = this.generateResetToken();
                console.log('🔑 Password reset token (demo only):', resetToken);
                console.log('🔗 Reset link would be: https://catalyst.app/reset?token=' + resetToken);
                
                // Store reset token with expiry (30 minutes)
                this.state.resetToken = {
                    token: resetToken,
                    email: email,
                    expires: Date.now() + (30 * 60 * 1000) // 30 minutes
                };
                this.saveState();
            } else {
                // Email doesn't exist, but still show confirmation (security best practice)
                document.getElementById('resetEmailDisplay').textContent = email;
                this.showScreen('resetSentScreen');
            }
        }, 1500);
    }

    generateResetToken() {
        // Generate a random token for password reset
        return 'reset_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    }

    // Future method for when real email integration is added
    resetPasswordWithToken(token, newPassword) {
        if (!this.state.resetToken || this.state.resetToken.token !== token) {
            this.showError('Invalid or expired reset link.');
            return false;
        }

        if (Date.now() > this.state.resetToken.expires) {
            this.showError('Reset link has expired. Please request a new one.');
            return false;
        }

        // Validate new password
        const passwordCheck = this.validatePassword(newPassword);
        if (!passwordCheck.valid) {
            this.showError(passwordCheck.message);
            return false;
        }

        // Update password
        this.state.userData.password = newPassword;
        this.state.resetToken = null; // Clear token
        this.saveState();

        this.showSuccess('Password reset successful! You can now sign in.');
        return true;
    }

    processPayment() {
    console.log('🔵 processPayment called');

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const catName = document.getElementById('catName').value;

    console.log('🔵 Email:', email);
    console.log('🔵 Password length:', password.length);

    if (!email || !password) {
        console.log('🔴 Missing email or password');
        this.showError('Please fill in email and password fields.');
        return;
    }

    // Validate password strength
    const passwordCheck = this.validatePassword(password);
    console.log('🔵 Password check:', passwordCheck);

    if (!passwordCheck.valid) {
        console.log('🔴 Password validation failed:', passwordCheck.message);
        this.showError(passwordCheck.message);
        return;
    }
    
    console.log('🟢 All validations passed, processing...');
    // ADD EMAIL VALIDATION
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        this.showError('Please enter a valid email address.');
        return;
    }

    // ADD LOADING
    this.showLoading('Processing payment...');
    
    setTimeout(() => {
        this.state.userType = 'paid';
        this.state.userData.email = email;
        this.state.userData.password = password;
        this.state.userData.paymentStatus = true;

        // Create cat profile from assessment data
        this.createCatProfile(catName || 'Your Cat');

        // Store the full solution content in the cat profile
        const cat = this.getCurrentCat();
        if (cat && this.state.userData.selectedSolution) {
            cat.solutionContent = this.state.userData.selectedSolution;
            this.saveState();
        }
        
        this.saveState();
        
        // ADD THESE LINES
        this.hideLoading();
        this.showSuccess('Payment successful! Your personalized solution is now available.');

        console.log('💳 Payment complete, userType:', this.state.userType);
        console.log('💳 Selected solution:', this.state.userData.selectedSolution);

        setTimeout(() => {
            this.showSolution();
        }, 1000);
    }, 1500);
}

    showFreeSolution() {
        this.state.userType = 'free';
        this.showScreen('freeSolutionScreen');
    }
    
    // ==========================================
    // DASHBOARD & CHECK-INS (REAL FUNCTIONING)
    // ==========================================
    
    showDashboard() {
        if (this.state.userType !== 'paid') {
            this.showError('Upgrade to access the progress dashboard!');
            this.showScreen('assessmentCompleteScreen');
            return;
        }

        const cat = this.getCurrentCat();
        if (!cat) {
            this.showError('No cat profile found');
            this.showScreen('landingScreen');
            return;
        }

        this.updateDashboardData();
        this.updateBottomNavActive('dashboardScreen');
        document.getElementById('bottomNav').style.display = 'block';
        this.showScreen('dashboardScreen');
    }

    updateDashboardData() {
        const cat = this.getCurrentCat();
        if (!cat) return;

        // Calculate days active
        const startDate = new Date(cat.problemStartDate);
        const now = new Date();
        const daysActive = Math.floor((now - startDate) / (1000 * 60 * 60 * 24)) + 1;
        
        document.getElementById('daysActive').textContent = daysActive;
        document.getElementById('checkInsCount').textContent = cat.checkIns ? cat.checkIns.length : 0;
        
        // Calculate real trend
        const trend = this.calculateTrend(cat.checkIns || []);
        const trendEl = document.getElementById('trendStatus');
        trendEl.textContent = trend.label;
        trendEl.style.color = trend.color;
        
        // Build timeline
        this.buildTimeline(cat.checkIns || []);
        
        // Check if we should show backup solution alert
        this.checkBackupSolutionTrigger(cat);
    }

    calculateTrend(checkIns) {
        if (!checkIns || checkIns.length === 0) {
            return { label: 'Just Started', color: 'var(--gray-500)' };
        }

        // Look at last 3 check-ins
        const recent = checkIns.slice(-3);
        const yesCount = recent.filter(c => c.improvement === 'yes').length;
        const somewhatCount = recent.filter(c => c.improvement === 'somewhat').length;
        const noCount = recent.filter(c => c.improvement === 'no').length;

        if (yesCount >= 2) {
            return { label: 'Improving! 🎉', color: 'var(--success)' };
        } else if (somewhatCount >= 2) {
            return { label: 'Some Progress', color: '#F59E0B' };
        } else if (noCount >= 2) {
            return { label: 'Needs Attention', color: 'var(--error)' };
        } else {
            return { label: 'Monitoring', color: 'var(--gray-600)' };
        }
    }

    buildTimeline(checkIns) {
        const container = document.getElementById('timelineContainer');
        
        if (!checkIns || checkIns.length === 0) {
            container.innerHTML = `
                <div class="timeline-empty">
                    <p style="text-align: center; color: var(--gray-500); padding: var(--space-4);">
                        No check-ins yet. Complete your first daily check-in below!
                    </p>
                </div>
            `;
            return;
        }

        // Show most recent first
        const timelineHTML = checkIns.slice().reverse().map(checkIn => {
            const badge = checkIn.improvement === 'yes' ? 'success' : 
                         checkIn.improvement === 'somewhat' ? 'warning' : 'neutral';
            const label = checkIn.improvement === 'yes' ? '✅ Much better!' :
                         checkIn.improvement === 'somewhat' ? '📈 Some improvement' : '❌ No change';
            
            return `
                <div class="timeline-item">
                    <div class="timeline-date">Day ${checkIn.day}</div>
                    <div class="timeline-badge ${badge}">${label}</div>
                </div>
                ${checkIn.notes ? `<div class="timeline-notes">"${checkIn.notes}"</div>` : ''}
            `;
        }).join('');

        container.innerHTML = timelineHTML;
    }

    checkBackupSolutionTrigger(cat) {
        const checkIns = cat.checkIns || [];
        const alert = document.getElementById('backupSolutionAlert');
        
        // If Day 8+ and last 3 check-ins show no improvement
        if (checkIns.length >= 8) {
            const recentCheckIns = checkIns.slice(-3);
            const noImprovement = recentCheckIns.every(c => c.improvement === 'no' || c.improvement === 'somewhat');
            
            if (noImprovement && !cat.backupSolutionShown) {
                alert.style.display = 'block';
                cat.backupSolutionShown = true;
                this.saveState();
            }
        }
    }

    showCheckIn() {
        const cat = this.getCurrentCat();
        if (!cat) {
            this.showError('No cat profile found');
            return;
        }

        const checkIns = cat.checkIns || [];
        const lastCheckIn = checkIns[checkIns.length - 1];
        
        // Check if already checked in today
        if (lastCheckIn && this.isToday(lastCheckIn.date)) {
            // Show "already checked in" message
            document.getElementById('checkInForm').style.display = 'none';
            document.getElementById('alreadyCheckedIn').style.display = 'block';
            this.showScreen('checkinScreen');
            return;
        }

        // Show check-in form
        document.getElementById('checkInForm').style.display = 'block';
        document.getElementById('alreadyCheckedIn').style.display = 'none';
        
        const dayNumber = checkIns.length + 1;
        document.getElementById('checkInDayNumber').textContent = `Day ${dayNumber}`;
        
        // Reset form
        this.selectedImprovement = null;
        document.getElementById('submitCheckinBtn').disabled = true;
        document.getElementById('checkinNotes').value = '';
        
        // Reset answer options styling
        document.querySelectorAll('#checkinScreen .answer-option').forEach(btn => {
            btn.style.opacity = '1';
            btn.style.background = '';
            btn.style.color = '';
        });
        
        this.showScreen('checkinScreen');
    }

    isToday(dateString) {
        const today = new Date().toDateString();
        const checkDate = new Date(dateString).toDateString();
        return today === checkDate;
    }

    selectImprovement(rating, event) {
        this.selectedImprovement = rating;
        
        // Update button styling
        const buttons = document.querySelectorAll('#checkinScreen .answer-option');
        buttons.forEach(btn => {
            btn.style.opacity = '0.5';
            btn.style.background = '';
            btn.style.color = '';
        });
        
        event.target.style.opacity = '1';
        event.target.style.background = 'linear-gradient(135deg, #C0A0E5 0%, #D4BAF0 100%)';
        event.target.style.color = 'white';
        
        // Enable submit button
        document.getElementById('submitCheckinBtn').disabled = false;
    }

    submitCheckIn() {
    console.log('📝 submitCheckIn called');
    console.log('📝 selectedImprovement:', this.selectedImprovement);
    
    if (!this.selectedImprovement) {
        this.showError('Please select an improvement rating.');
        return;
    }

    const cat = this.getCurrentCat();
    console.log('📝 Current cat:', cat);
    
    if (!cat) {
        this.showError('No cat profile found');
        return;
    }

    // Initialize checkIns array if needed
    if (!cat.checkIns) {
        cat.checkIns = [];
        console.log('📝 Initialized empty checkIns array');
    }

    const notes = document.getElementById('checkinNotes').value.trim();
    
    const checkInData = {
        day: cat.checkIns.length + 1,
        date: new Date().toISOString(),
        improvement: this.selectedImprovement,
        notes: notes
    };

    console.log('📝 Check-in data:', checkInData);
    
    cat.checkIns.push(checkInData);
    console.log('📝 After push, checkIns:', cat.checkIns);
    
    this.saveState();
    console.log('📝 State saved');
    
    this.showSuccess('Check-in recorded! 🎉');
    
    setTimeout(() => {
        console.log('📝 Navigating to dashboard...');
        this.showDashboard();
    }, 1000);
}

    viewBackupSolution() {
        // Go to My Solution screen and switch to backup tab
        this.showMySolution();
        
        setTimeout(() => {
            this.switchSolutionTab('backup');
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 300);
    }

    // ==========================================
    // MY SOLUTION SCREEN
    // ==========================================
    
    showMySolution() {
        const cat = this.getCurrentCat();
        
        // Check if user is paid
        if (this.state.userType !== 'paid') {
            this.showError('Complete the assessment and upgrade to view your personalized solution!');
            this.showScreen('landingScreen');
            return;
        }

        // Check if cat has a solution
        if (!cat || !cat.solutions || cat.solutions.length === 0) {
            this.showError('No solution found. Complete an assessment first!');
            this.showScreen('landingScreen');
            return;
        }

        this.loadSolutionContent(cat);
        this.updateBottomNavActive('mySolutionScreen');
        document.getElementById('bottomNav').style.display = 'block';
        this.showScreen('mySolutionScreen');
    }

    loadSolutionContent(cat) {
        // Get the solution from the cat's profile
        const latestSolution = cat.solutions[cat.solutions.length - 1];
        
        // Get the full solution from database
        const solutionKey = latestSolution.solutionId;
        const solution = this.getFullSolution(solutionKey);

        if (!solution) {
            document.getElementById('primarySolutionText').innerHTML = `
                <p style="text-align: center; color: var(--error); padding: var(--space-8);">
                    ⚠️ Solution not found. Please contact support.
                </p>
            `;
            return;
        }

        // Set header info
        document.getElementById('mySolutionArchetype').textContent = solution.archetype || 'Understanding Seeker';
        document.getElementById('mySolutionTitle').textContent = solution.title || 'Your Personalized Solution';
        
        // Set primary solution content
        document.getElementById('primarySolutionText').innerHTML = solution.content || '<p>No content available</p>';

        // Check if backup solution should be shown
        const checkIns = cat.checkIns || [];
        if (checkIns.length >= 7 || cat.backupSolutionShown) {
            this.showBackupSolutionTab(solution.content);
        }
    }

    getFullSolution(solutionKey) {
        // First, try to get from userData (if it was stored there)
        const cat = this.getCurrentCat();
        if (cat && cat.solutionContent) {
            return cat.solutionContent;
        }

        // Otherwise, reconstruct from assessment data
        // This is a fallback - ideally you'd store the full solution when created
        if (typeof SolutionSelector !== 'undefined' && this.state.assessmentData) {
            const selector = new SolutionSelector(this.state.assessmentData);
            const solution = selector.selectSolution();
            
            // Apply modifiers
            if (typeof SolutionModifier !== 'undefined') {
                const modifier = new SolutionModifier(solution, this.state.assessmentData);
                const modifiedSolution = modifier.applyAllModifiers();
                
                // Inject modifications into content
                if (typeof SolutionContentModifier !== 'undefined') {
                    const contentModifier = new SolutionContentModifier(modifiedSolution);
                    modifiedSolution.content = contentModifier.injectModifications();
                }
                
                return modifiedSolution;
            }
            
            return solution;
        }

        return null;
    }

    showBackupSolutionTab(solutionContent) {
        // Show the backup tab
        document.getElementById('backupTab').style.display = 'flex';

        // Extract backup solution section from content
        const backupMatch = solutionContent.match(/<div class="section-title">🔄 Backup Solution<\/div>([\s\S]*?)(?=<div class="section-title">|$)/);
        
        if (backupMatch && backupMatch[1]) {
            document.getElementById('backupSolutionText').innerHTML = `
                <div class="section-title">🔄 Backup Solution</div>
                ${backupMatch[1]}
            `;
        } else {
            // If no backup section found in content, show generic message
            document.getElementById('backupSolutionText').innerHTML = `
                <p style="color: var(--gray-600);">
                    Continue with the primary solution steps. If issues persist after 2 weeks, 
                    consult with a veterinarian or veterinary behaviorist for personalized guidance.
                </p>
            `;
        }
    }

    switchSolutionTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.solution-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        
        if (tabName === 'primary') {
            document.getElementById('primaryTab').classList.add('active');
        } else {
            document.getElementById('backupTab').classList.add('active');
        }

        // Update tab content
        document.querySelectorAll('.solution-tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        if (tabName === 'primary') {
            document.getElementById('primarySolutionContent').classList.add('active');
        } else {
            document.getElementById('backupSolutionContent').classList.add('active');
        }
    }

    printSolution() {
        window.print();
        
        // Add print-specific styles temporarily
        const printStyles = `
            @media print {
                .top-bar, .bottom-nav, .solution-tabs, .solution-actions {
                    display: none !important;
                }
                .container {
                    padding-top: 0 !important;
                }
                .card {
                    box-shadow: none !important;
                    border: 1px solid #ddd !important;
                }
            }
        `;
        
        const styleSheet = document.createElement('style');
        styleSheet.textContent = printStyles;
        document.head.appendChild(styleSheet);
        
        // Remove after printing
        setTimeout(() => {
            document.head.removeChild(styleSheet);
        }, 1000);
    }

    emailSolution() {
        const cat = this.getCurrentCat();
        const email = this.state.userData.email;
        
        if (!email) {
            this.showError('No email address found. Please update your account settings.');
            return;
        }

        // For now, just copy solution to clipboard and show instructions
        const solutionText = document.getElementById('primarySolutionText').innerText;
        
        // Create mailto link
        const subject = encodeURIComponent(`${cat.name}'s Litter Box Solution - Catalyst`);
        const body = encodeURIComponent(`Here is your personalized solution for ${cat.name}:\n\n${solutionText}\n\n---\nGenerated by Catalyst App`);
        
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
        
        this.showSuccess('Opening email client...');
        
        // Alternative: Show message to use browser's share feature
        setTimeout(() => {
            if (navigator.share) {
                navigator.share({
                    title: `${cat.name}'s Solution`,
                    text: solutionText
                }).catch(() => {
                    // User cancelled, no problem
                });
            }
        }, 500);
    }

    updateBottomNavActive(screenName) {
        // Remove active class from all nav items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });

        // Add active class to current screen's nav item
        const navItems = document.querySelectorAll('.nav-item');
        if (screenName === 'mySolutionScreen' && navItems[0]) {
            navItems[0].classList.add('active');
        } else if (screenName === 'dashboardScreen' && navItems[1]) {
            navItems[1].classList.add('active');
        } else if (screenName === 'catProfileScreen' && navItems[2]) {
            navItems[2].classList.add('active');
        }
    }

    updateBottomNavVisibility(screenName) {
        const bottomNav = document.getElementById('bottomNav');
        
        // Screens where bottom nav should be VISIBLE
        const screensWithBottomNav = [
            'landingScreen',
            'mySolutionScreen',
            'solutionScreen',
            'dashboardScreen',
            'catProfileScreen',
            'checkinScreen'
        ];

        // Screens where bottom nav should be HIDDEN
        const screensWithoutBottomNav = [
            'assessmentScreen',
            'assessmentCompleteScreen',
            'paymentScreen',
            'freeSolutionScreen',
            'emergencyScreen'
        ];

        if (screensWithBottomNav.includes(screenName)) {
            bottomNav.style.display = 'block';
        } else if (screensWithoutBottomNav.includes(screenName)) {
            bottomNav.style.display = 'none';
        }
        // If screen not in either list, don't change visibility
    }

    // ==========================================
    // UTILITY METHODS
    // ==========================================
    
    updateSolverProgress(solverName) {
        const activeSolvers = JSON.parse(localStorage.getItem('catalyst_active_solvers') || '[]');
        const solverIndex = activeSolvers.findIndex(s => s.name === solverName);
        
        if (solverIndex >= 0) {
            const solver = activeSolvers[solverIndex];
            const startDate = new Date(solver.startDate);
            const today = new Date();
            const daysSinceStart = Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) + 1;
            
            // Update day and progress
            solver.day = Math.min(daysSinceStart, solver.totalDays);
            solver.progress = Math.round((solver.day / solver.totalDays) * 100);
            solver.lastCheckIn = today.toISOString();
            
            activeSolvers[solverIndex] = solver;
            localStorage.setItem('catalyst_active_solvers', JSON.stringify(activeSolvers));
            
            console.log(`✅ Updated solver progress: Day ${solver.day} of ${solver.totalDays}`);
        }
    }
    
    toggleTask(checkbox) {
        checkbox.classList.toggle('checked');
    }

    showProfile() {
    // Check if user has any cats
    if (!this.state.userData.cats || this.state.userData.cats.length === 0) {
        this.showError('Complete an assessment first to create a cat profile!');
        this.showScreen('landingScreen');
        return;
    }

    // Get current cat or first cat
    const cat = this.getCurrentCat();
    if (!cat) {
        this.showError('No cat profile found');
        return;
    }

    this.populateCatProfile(cat);
    this.showScreen('catProfileScreen');
    }

    findNearbyVets() {
        if (!navigator.geolocation) {
            // Geolocation not supported, open generic Google Maps search
            window.open('https://www.google.com/maps/search/emergency+veterinarian+near+me', '_blank');
            return;
        }

        this.showLoading('Finding vets near you...');

        navigator.geolocation.getCurrentPosition(
            (position) => {
                this.hideLoading();
                const { latitude, longitude } = position.coords;
                window.open(
                    `https://www.google.com/maps/search/emergency+veterinarian/@${latitude},${longitude},14z`,
                    '_blank'
                );
            },
            (error) => {
                this.hideLoading();
                // User denied or error — fall back to generic search
                window.open('https://www.google.com/maps/search/emergency+veterinarian+near+me', '_blank');
            }
        );
    }

    resetDemo() {
        localStorage.clear();
        this.state = {
            currentScreen: 'landingScreen',
            userType: 'visitor',
            assessmentData: {},
            currentCatId: null,
            resetToken: null,
            userData: {
                email: null,
                password: null,
                paymentStatus: false,
                cats: []
            }
        };
        this.currentQuestionIndex = 0;
        this.showScreen('landingScreen');
    }
}

// ==========================================
// INITIALIZE APP
// ==========================================

let app;
document.addEventListener('DOMContentLoaded', function() {
    app = new CatalystApp();
    console.log('Catalyst app initialized with integrated solution system');
});