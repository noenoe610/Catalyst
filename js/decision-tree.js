// CATALYST SOLUTION SELECTION ALGORITHM
// Maps 12 assessment answers → 80-100 core solutions

class SolutionSelector {
    constructor(assessmentData) {
        this.answers = assessmentData;
        this.selectedSolution = null;
        this.solutionKey = null;
    }

    // MAIN SELECTION METHOD
    selectSolution() {
        // Step 1: Emergency Routing (Question 1)
        if (this.checkEmergency()) {
            return this.selectedSolution;
        }

        // Step 2: Medical Urgency Check (Senior + Sudden Onset)
        if (this.checkMedicalUrgency()) {
            return this.selectedSolution;
        }

        // Step 3: Hormonal/Reproductive Issues
        if (this.checkHormonalIssues()) {
            return this.selectedSolution;
        }

        // Step 4: Core Problem Pattern Analysis
        // Uses Questions 2, 5, 6, 8, 11 as primary drivers
        this.identifyCoreProblem();

        // Step 5: Apply demographic modifiers (Questions 3, 4, 9, 10)
        this.applyModifiers();

        // Step 6: Select archetype presentation (Question 7)
        this.selectArchetype();

        return this.selectedSolution;
    }

    // ==========================================
    // STEP 1: EMERGENCY ROUTING
    // ==========================================
    
    checkEmergency() {
        // Question 1: Emergency signs
        const emergency = this.answers.emergency;
        
        if (emergency && emergency !== 'none') {
            this.solutionKey = 'emergency_vet_referral';
            this.selectedSolution = {
                type: 'EMERGENCY',
                title: 'Immediate Veterinary Care Required',
                action: 'emergency_vet',
                urgency: 'CRITICAL',
                content: this.getEmergencyContent(emergency)
            };
            return true;
        }
        return false;
    }

    getEmergencyContent(symptom) {
        const emergencyMap = {
            'blood': 'Blood in urine/stool requires immediate evaluation',
            'straining': 'Straining/crying during elimination - possible blockage',
            'not_eliminating': 'No elimination for 24+ hours - CRITICAL EMERGENCY'
        };
        return emergencyMap[symptom];
    }

    // ==========================================
    // STEP 2: MEDICAL URGENCY CHECK
    // ==========================================
    
    checkMedicalUrgency() {
        const location = this.answers.location;
        const duration = this.answers.duration;
        const age = this.answers.age;
        const personality = this.answers.personality;

        // SENIOR + SUDDEN ONSET = HIGH MEDICAL PROBABILITY
        if (age === 'senior' && duration === 'just_started') {
            
            // Random places + senior + sudden = KIDNEY/DIABETES/HYPERTHYROID
            if (location === 'random_places') {
                this.solutionKey = 'senior_medical_urgency_random';
                this.selectedSolution = this.getSolution('random_places_1_just_started_senior_independent_no_changes');
                return true;
            }
            
            // Next to box + senior + sudden = ARTHRITIS/SURGERY/UTI
            if (location === 'next_to_box') {
                this.solutionKey = 'senior_medical_urgency_nextto';
                this.selectedSolution = this.getSolution('next_to_box_1_just_started_senior_independent_no_changes');
                return true;
            }
        }

        // MALE CAT + RANDOM + SUDDEN = BLOCKAGE RISK
        if (this.answers.sex === 'male' && 
            location === 'random_places' && 
            duration === 'just_started') {
            this.solutionKey = 'male_blockage_risk';
            this.selectedSolution = this.getSolution('random_places_1_just_started_adult_confident_no_changes_male');
            return true;
        }

        return false;
    }

    // ==========================================
    // STEP 3: HORMONAL/REPRODUCTIVE ISSUES
    // ==========================================
    
    checkHormonalIssues() {
        const spayed = this.answers.spayed;
        const location = this.answers.location;
        const duration = this.answers.duration;
        const age = this.answers.age;

        // INTACT MALE + RANDOM + MONTHS = MARKING BEHAVIOR
        if (spayed === 'no' && 
            this.answers.sex === 'male' &&
            location === 'random_places' && 
            duration === 'months_ongoing') {
            this.solutionKey = 'intact_male_marking';
            this.selectedSolution = this.getSolution('random_places_1_months_ongoing_adult_confident_no');
            return true;
        }

        // SOFT SURFACES + NOT SURE SPAYED + ADULT = PREGNANCY CHECK
        if (spayed === 'not_sure' && 
            location === 'soft_surfaces' &&
            age === 'adult') {
            this.solutionKey = 'possible_pregnancy';
            this.selectedSolution = this.getSolution('soft_surfaces_1_about_a_week_adult_social_not_sure');
            return true;
        }

        return false;
    }

    // ==========================================
    // STEP 4: CORE PROBLEM IDENTIFICATION
    // Primary drivers: Q2, Q5, Q6, Q8, Q11
    // ==========================================
    
    identifyCoreProblem() {
        const location = this.answers.location;        // Q2 - HIGH IMPACT
        const duration = this.answers.duration;        // Q4 - MEDIUM IMPACT
        const changes = this.answers.changes;          // Q5 - HIGH IMPACT
        const age = this.answers.age;                  // Q6 - HIGH IMPACT
        const litter_boxes = this.answers.litter_boxes; // Q8 - HIGH IMPACT
        const personality = this.answers.personality;   // Q10 - MEDIUM IMPACT
        const other_pets = this.answers.other_pets;    // Q11 - HIGH IMPACT
        const cats = this.answers.cats;                // Q3 - MEDIUM IMPACT

        // BUILD SOLUTION KEY FROM HIGH-IMPACT FACTORS
        this.solutionKey = this.buildSolutionKey();

        // PATTERN MATCHING LOGIC
        // Each pattern maps to specific core solutions

        // PATTERN 1: HOUSEHOLD CHANGE TRIGGERED
        if (changes !== 'no_changes') {
            this.handleHouseholdChange();
            return;
        }

        // PATTERN 2: MULTI-CAT DYNAMICS
        if (cats !== '1' || other_pets !== 'none') {
            this.handleMultiPetDynamics();
            return;
        }

        // PATTERN 3: BOX ACCESSIBILITY/SETUP ISSUES
        if (this.checkBoxSetupIssues()) {
            return;
        }

        // PATTERN 4: AGE-SPECIFIC PATTERNS
        if (this.handleAgeSpecific()) {
            return;
        }

        // PATTERN 5: LOCATION-BASED CORE PROBLEMS
        this.handleLocationPattern();
    }

    // ==========================================
    // PATTERN 1: HOUSEHOLD CHANGES
    // ==========================================
    
    handleHouseholdChange() {
        const changes = this.answers.changes;
        const location = this.answers.location;
        const age = this.answers.age;
        const personality = this.answers.personality;

        switch(changes) {
            case 'litter':
                // New litter type rejection
                if (location === 'next_to_box') {
                    this.selectedSolution = this.getSolution('next_to_box_1_about_a_week_adult_confident_litter');
                } else {
                    this.selectedSolution = this.getSolution('next_to_box_1_just_started_adult_confident_litter');
                }
                break;

            case 'moved':
                // Moving/relocation stress
                if (location === 'random_places') {
                    if (age === 'senior') {
                        // Senior + moved = disorientation
                        this.selectedSolution = this.getSolution('random_places_1_about_a_week_senior_anxious_moved');
                    } else if (personality === 'anxious') {
                        // Anxious + moved = stress
                        this.selectedSolution = this.getSolution('random_places_1_about_a_week_adult_anxious_moved');
                    } else {
                        // General moving stress
                        this.selectedSolution = this.getSolution('random_places_1_about_a_week_adult_confident_moved');
                    }
                }
                break;

            case 'new_member':
                // New pet or family member
                if (this.answers.other_pets === 'dogs') {
                    // Dog introduction stress
                    this.selectedSolution = this.getSolution('soft_surfaces_2_just_started_adult_social_new_member');
                } else if (this.answers.other_pets === 'other_cats') {
                    // Cat introduction stress
                    this.selectedSolution = this.getSolution('specific_room_2_just_started_adult_social_new_member');
                } else {
                    // Human baby stress
                    this.selectedSolution = this.getSolution('random_places_1_about_a_week_adult_anxious_new_member');
                }
                break;
        }
    }

    // ==========================================
    // PATTERN 2: MULTI-PET DYNAMICS
    // ==========================================
    
    handleMultiPetDynamics() {
        const cats = this.answers.cats;
        const location = this.answers.location;
        const duration = this.answers.duration;
        const litter_boxes = this.answers.litter_boxes;
        const other_pets = this.answers.other_pets;

        // DOG IN HOUSEHOLD
        if (other_pets === 'dogs') {
            if (location === 'specific_room') {
                // Dog blocking litter box access
                this.selectedSolution = this.getSolution('specific_room_2_months_ongoing_adult_anxious_dogs');
                return;
            }
        }

        // 2 CATS
        if (cats === '2') {
            // Check if boxes are insufficient
            if (litter_boxes === '1') {
                // CRITICAL: Only 1 box for 2 cats
                this.selectedSolution = this.getSolution('random_places_2_several_weeks_adult_anxious_no_changes');
                return;
            }
            
            if (location === 'specific_room' && duration === 'months_ongoing') {
                // Territory disputes
                this.selectedSolution = this.getSolution('specific_room_2_months_ongoing_adult_social_no_changes');
                return;
            }
        }

        // 3+ CATS - Complex hierarchy
        if (cats === '3+') {
            if (location === 'specific_room') {
                // Resource guarding / blocking
                this.selectedSolution = this.getSolution('specific_room_3+_months_ongoing_adult_social_other_cats');
                return;
            }
        }
    }

    // ==========================================
    // PATTERN 3: BOX SETUP ISSUES
    // ==========================================
    
    checkBoxSetupIssues() {
        const location = this.answers.location;
        const box_type = this.answers.box_type;
        const personality = this.answers.personality;

        // COVERED BOXES + ANXIOUS CAT
        if (box_type === 'all_covered' && 
            personality === 'anxious' &&
            location === 'next_to_box') {
            this.selectedSolution = this.getSolution('next_to_box_1_several_weeks_adult_anxious_all_covered');
            return true;
        }

        // ELIMINATING NEXT TO BOX = BOX ISSUE
        if (location === 'next_to_box') {
            // Could be: too small, covered, wrong litter, cleanliness
            // Default to general box assessment
            this.selectedSolution = this.getSolution('next_to_box_1_several_weeks_adult_confident_no_changes');
            return true;
        }

        return false;
    }

    // ==========================================
    // PATTERN 4: AGE-SPECIFIC HANDLING
    // ==========================================
    
    handleAgeSpecific() {
        const age = this.answers.age;
        const location = this.answers.location;
        const duration = this.answers.duration;

        // KITTEN HOUSE TRAINING
        if (age === 'kitten' && location === 'random_places') {
            this.selectedSolution = this.getSolution('random_places_1_about_a_week_kitten_confident_help_me_understand');
            return true;
        }

        // SENIOR PROGRESSIVE ISSUES
        if (age === 'senior' && duration === 'months_ongoing') {
            if (location === 'random_places') {
                // Could be: CKD, diabetes, cognitive decline, hyperthyroid
                // Use personality as secondary indicator
                if (this.answers.personality === 'independent') {
                    this.selectedSolution = this.getSolution('random_places_1_months_ongoing_senior_independent_no_changes');
                } else {
                    this.selectedSolution = this.getSolution('random_places_1_months_ongoing_senior_anxious_no_changes');
                }
                return true;
            }
            
            if (location === 'next_to_box') {
                // Arthritis, mobility issues
                this.selectedSolution = this.getSolution('next_to_box_1_months_ongoing_senior_independent_no_changes');
                return true;
            }
        }

        return false;
    }

    // ==========================================
    // PATTERN 5: LOCATION-BASED CORE PROBLEMS
    // ==========================================
    
    handleLocationPattern() {
        const location = this.answers.location;
        const duration = this.answers.duration;
        const personality = this.answers.personality;
        const age = this.answers.age;

        switch(location) {
            case 'soft_surfaces':
                // Texture preference or stress seeking comfort
                if (personality === 'anxious') {
                    // Anxious + soft surfaces = stress/IBD
                    this.selectedSolution = this.getSolution('soft_surfaces_1_about_a_week_adult_anxious_help_me_understand');
                } else {
                    // Texture preference
                    this.selectedSolution = this.getSolution('soft_surfaces_1_about_a_week_adult_social_help_me_understand');
                }
                break;

            case 'specific_room':
                // Territory claiming or avoidance
                if (duration === 'months_ongoing') {
                    this.selectedSolution = this.getSolution('specific_room_1_months_ongoing_adult_social_no_changes');
                } else {
                    this.selectedSolution = this.getSolution('specific_room_1_about_a_week_adult_anxious_no_changes');
                }
                break;

            case 'random_places':
                // Medical urgency, stress, or behavioral
                if (duration === 'just_started') {
                    // Sudden onset = likely medical
                    this.selectedSolution = this.getSolution('random_places_1_just_started_adult_confident_no_changes');
                } else if (personality === 'anxious') {
                    // Chronic + anxious = stress/anxiety disorder
                    this.selectedSolution = this.getSolution('random_places_1_several_weeks_adult_anxious_no_changes');
                } else {
                    // General chronic issue
                    this.selectedSolution = this.getSolution('random_places_1_several_weeks_adult_confident_no_changes');
                }
                break;

            case 'next_to_box':
                // Already handled in box setup issues, but fallback
                this.selectedSolution = this.getSolution('next_to_box_1_about_a_week_adult_confident_no_changes');
                break;
        }
    }

    // ==========================================
    // STEP 5: APPLY DEMOGRAPHIC MODIFIERS
    // Questions 3, 4, 9, 10 make minor tweaks
    // ==========================================
    
    applyModifiers() {
        if (!this.selectedSolution) return;

        const modifiers = {
            cats: this.answers.cats,              // Q3 - affects box count
            duration: this.answers.duration,       // Q4 - affects urgency
            box_type: this.answers.box_type,       // Q9 - minor suggestions
            personality: this.answers.personality  // Q10 - affects approach tone
        };

        // Apply box count modifier
        if (modifiers.cats === '2' || modifiers.cats === '3+') {
            this.selectedSolution.boxCountModifier = parseInt(modifiers.cats === '3+' ? 4 : 3);
        }

        // Apply urgency modifier based on duration
        this.selectedSolution.urgencyLevel = this.getUrgencyFromDuration(modifiers.duration);

        // Apply box type suggestions
        if (modifiers.box_type === 'all_covered') {
            this.selectedSolution.boxTypeNote = 'Consider removing covers from boxes';
        }
    }

    getUrgencyFromDuration(duration) {
        const urgencyMap = {
            'just_started': 'HIGH',
            'about_a_week': 'MEDIUM',
            'several_weeks': 'MEDIUM',
            'months_ongoing': 'LOW' // Chronic, less urgent but needs comprehensive approach
        };
        return urgencyMap[duration] || 'MEDIUM';
    }

    // ==========================================
    // STEP 6: SELECT ARCHETYPE PRESENTATION
    // Question 7 - How user wants solution presented
    // ==========================================
    
    selectArchetype() {
        const style = this.answers.style; // Q7
        
        if (!this.selectedSolution) return;

        // Map archetype preference to solution variant
        const archetypeMap = {
            'just_tell_me': 'Crisis Handler',
            'help_me_understand': 'Understanding Seeker',
            'step_by_step': 'Step-by-Step Follower'
        };

        this.selectedSolution.archetype = archetypeMap[style] || 'Understanding Seeker';
        
        // Fetch archetype-specific content variant
        this.selectedSolution.content = this.getArchetypeContent(
            this.solutionKey, 
            this.selectedSolution.archetype
        );
    }

    // ==========================================
    // HELPER METHODS
    // ==========================================
    
    buildSolutionKey() {
        // Build unique key from high-impact factors
        const parts = [
            this.answers.location,
            this.answers.cats,
            this.answers.duration,
            this.answers.age,
            this.answers.personality,
            this.answers.changes || 'no_changes'
        ];
        return parts.join('_');
    }

    getSolution(solutionId) {
        console.log('🔍 Looking for solution key:', solutionId);
        console.log('📚 Total solutions available:', Object.keys(CATALYST_SOLUTION_DATABASE).length);
    
        // Try exact match
        if (CATALYST_SOLUTION_DATABASE[solutionId]) {
            console.log('✅ Found exact match!');
            return CATALYST_SOLUTION_DATABASE[solutionId];
        }
    
        // Try without archetype suffix
        const withoutArchetype = solutionId.replace(/_just_tell_me|_help_me_understand|_step_by_step$/, '');
        const archetypeSuffix = solutionId.match(/_just_tell_me|_help_me_understand|_step_by_step$/)?.[0] || '_help_me_understand';
    
        console.log('🔄 Trying without archetype:', withoutArchetype);
        console.log('🎭 Archetype suffix:', archetypeSuffix);
    
        // Show first 5 available keys for comparison
        console.log('📋 Sample keys available:', Object.keys(CATALYST_SOLUTION_DATABASE).slice(0, 5));
    
        // CRITICAL: Always return the default if nothing else worked
        console.log('⚠️ No match found, using default');
        const defaultSolution = CATALYST_SOLUTION_DATABASE['general_default_help_me_understand'];
    
        // Safety check - make sure default exists
        if (!defaultSolution) {
            console.error('❌ CRITICAL: Default solution not found in database!');
            // Return a hardcoded emergency fallback
            return {
                title: "General Litter Box Solution",
                archetype: "Understanding Seeker",
                urgency: "MEDIUM",
                content: `
                    <div class="section-title">🎯 Basic Solution</div>
                    <p><strong>Add more litter boxes and schedule a vet visit.</strong></p>
                    <div class="step-item">
                        <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                        <span>Add 1-2 more litter boxes</span>
                    </div>
                    <div class="step-item">
                        <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
                        <span>Schedule veterinary checkup</span>
                    </div>
                `
            };
        }
    
        return defaultSolution;
    }
    getArchetypeContent(solutionKey, archetype) {
        // Look up archetype-specific variant
        const variants = {
            'Crisis Handler': '_just_tell_me',
            'Understanding Seeker': '_help_me_understand',
            'Step-by-Step Follower': '_step_by_step'
        };
        
        const variantKey = solutionKey + (variants[archetype] || '');
        return CATALYST_SOLUTION_DATABASE[variantKey] || this.selectedSolution.content;
    }
}

// ==========================================
// USAGE EXAMPLE
// ==========================================

/*
const userAnswers = {
    emergency: 'none',
    location: 'soft_surfaces',
    cats: '1',
    duration: 'about_a_week',
    changes: 'no_changes',
    style: 'help_me_understand',
    age: 'adult',
    litter_boxes: '1',
    box_type: 'open',
    personality: 'social',
    spayed: 'yes',
    other_pets: 'none'
};

const selector = new SolutionSelector(userAnswers);
const solution = selector.selectSolution();

console.log(solution);
// Returns: Soft surface texture preference solution with Understanding Seeker presentation
*/