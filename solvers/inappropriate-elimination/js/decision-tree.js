// ============================================================
// CATALYST - Inappropriate Elimination Solver
// Decision Tree — Critical: Spraying vs Urinating split
// ============================================================

const DECISION_TREE = {
    questions: [
        // Q1: Emergency Screen
        {
            id: 'q1', icon: '🚨', phase: 'Safety Check', phaseIcon: '🛡️',
            title: 'Is your cat showing any of these urgent signs?',
            subtitle: 'These require immediate veterinary care', type: 'single',
            answers: [
                { id: 'q1_blockage', icon: '🚨', text: 'Straining to urinate with little or no urine output', flag: 'EMERGENCY', next: 'SOLUTION', solutionIds: ['emergency_blockage'] },
                { id: 'q1_blood', icon: '🩸', text: 'Blood in urine or crying in pain while urinating', flag: 'URGENT', next: 'SOLUTION', solutionIds: ['urgent_uti'] },
                { id: 'q1_frequent', icon: '⚠️', text: 'Frequent urination or excessive litter box visits', flag: 'VET_REQUIRED', next: 'SOLUTION', solutionIds: ['urgent_uti'] },
                { id: 'q1_none', icon: '✅', text: 'No urgent symptoms — just eliminating outside the litter box', next: 'q2' }
            ]
        },

        // Q2: Type (CRITICAL BRANCH)
        {
            id: 'q2', icon: '💧', phase: 'Understanding the Behavior', phaseIcon: '🔍',
            title: 'What is your cat doing?',
            subtitle: 'Spraying vs urinating are completely different problems with different solutions',
            type: 'single',
            note: 'Spraying = backing up to vertical surface, tail quivering, small amount. Urinating = squatting on floor/bed, normal/large amount.',
            answers: [
                { id: 'q2_spraying', icon: '💦', text: 'Spraying — backing up to walls/furniture, tail quivering, small amount', tag: 'spraying', next: 'q3_spray' },
                { id: 'q2_urinating', icon: '💧', text: 'Urinating — squatting on floor/bed/couch, normal amount', tag: 'urinating', next: 'q4_urine' },
                { id: 'q2_defecating', icon: '💩', text: 'Defecating outside the litter box', tag: 'defecating', next: 'q6' },
                { id: 'q2_both', icon: '🌀', text: 'Both spraying and urinating', tag: 'both', next: 'q5' },
                { id: 'q2_unsure', icon: '❓', text: 'Not sure what the difference is', next: 'q2' }
            ]
        },

        // Q3: Spray Location
        {
            id: 'q3_spray', icon: '📍', phase: 'Understanding the Pattern', phaseIcon: '🔍',
            title: 'WHERE is your cat spraying?',
            subtitle: 'Location reveals the trigger', type: 'single',
            answers: [
                { id: 'q3_windows', icon: '🪟', text: 'Near doors or windows', tag: 'outdoor_trigger', next: 'q5' },
                { id: 'q3_belongings', icon: '🛏️', text: 'On your belongings — bed, clothes, bags', tag: 'owner_anxiety', next: 'q5' },
                { id: 'q3_newfurn', icon: '🛋️', text: 'Near new furniture or objects', tag: 'new_object', next: 'q5' },
                { id: 'q3_conflict', icon: '⚔️', text: 'In specific room where conflict happened', tag: 'territory_dispute', next: 'q5' },
                { id: 'q3_multiple', icon: '🌀', text: 'Multiple locations throughout house', tag: 'widespread_spray', next: 'q5' }
            ]
        },

        // Q4: Urine Location
        {
            id: 'q4_urine', icon: '📍', phase: 'Understanding the Pattern', phaseIcon: '🔍',
            title: 'WHERE is your cat urinating?',
            subtitle: 'Location gives critical clues', type: 'single',
            answers: [
                { id: 'q4_nexttobox', icon: '🚽', text: 'Right next to the litter box', tag: 'box_aversion', next: 'q6' },
                { id: 'q4_bed', icon: '🛏️', text: 'On bed or owner belongings', tag: 'bed_urine', next: 'q6' },
                { id: 'q4_soft', icon: '🧺', text: 'Soft surfaces — rugs, towels, blankets', tag: 'soft_preference', next: 'q6' },
                { id: 'q4_smooth', icon: '🛁', text: 'Smooth surfaces — tile, bathtub, sink', tag: 'smooth_preference', next: 'q6' },
                { id: 'q4_random', icon: '❓', text: 'Random locations', tag: 'random_urine', next: 'q6' }
            ]
        },

        // Q5: Spay/Neuter
        {
            id: 'q5', icon: '✂️', phase: 'Medical Factors', phaseIcon: '🩺',
            title: 'Is your cat spayed or neutered?',
            subtitle: 'Intact cats spray for reproductive reasons — this can\'t be trained away',
            type: 'single',
            answers: [
                { id: 'q5_yes', icon: '✅', text: 'Yes — spayed or neutered', tag: 'fixed', next: 'q6' },
                { id: 'q5_male', icon: '🚨', text: 'No — intact male', tag: 'intact_male', next: 'SOLUTION', solutionIds: ['intact_cat_spraying','enzymatic_cleaning'] },
                { id: 'q5_female', icon: '🚨', text: 'No — intact female', tag: 'intact_female', next: 'SOLUTION', solutionIds: ['intact_cat_spraying','enzymatic_cleaning'] },
                { id: 'q5_recent', icon: '🔄', text: 'Recently neutered/spayed — within last 6 weeks', tag: 'recent_surgery', next: 'q6' }
            ]
        },

        // Q6: Medical History
        {
            id: 'q6', icon: '🏥', phase: 'Medical Factors', phaseIcon: '🩺',
            title: 'Has your cat been to the vet for this issue?',
            subtitle: 'Medical causes must be ruled out before behavioral treatment',
            type: 'single',
            note: '60-70% of inappropriate elimination has a medical component. Treating this as purely behavioral delays real treatment.',
            answers: [
                { id: 'q6_treated', icon: '💊', text: 'Yes — found UTI/crystals/FLUTD, currently on treatment', tag: 'medical_treated', next: 'q7' },
                { id: 'q6_clear', icon: '✅', text: 'Yes — vet found nothing wrong, cleared for behavioral treatment', tag: 'medical_clear', next: 'q7' },
                { id: 'q6_no', icon: '⚠️', text: 'No — hasn\'t been to vet yet', tag: 'no_vet', flag: 'VET_REQUIRED', next: 'SOLUTION', solutionIds: ['vet_required_first','enzymatic_cleaning'] },
                { id: 'q6_scheduled', icon: '📅', text: 'Vet visit scheduled but not completed yet', tag: 'vet_pending', next: 'SOLUTION', solutionIds: ['vet_required_first','enzymatic_cleaning'] }
            ]
        },

        // Q7: Multi-Cat
        {
            id: 'q7', icon: '🐈', phase: 'Household Dynamics', phaseIcon: '🏠',
            title: 'How many cats do you have?',
            subtitle: 'Multi-cat tension is the #1 behavioral cause of spraying',
            type: 'single',
            answers: [
                { id: 'q7_one', icon: '🐱', text: 'Just one cat', tag: 'single_cat', next: 'q8' },
                { id: 'q7_two_good', icon: '😸😸', text: 'Two cats — they get along well', tag: 'two_cats_peaceful', next: 'q8' },
                { id: 'q7_two_tension', icon: '😾😾', text: 'Two cats — some tension or competition', tag: 'two_cats_tension', next: 'q8' },
                { id: 'q7_multi_good', icon: '🐱🐱🐱', text: '3-4 cats — peaceful household', tag: 'multi_peaceful', next: 'q8' },
                { id: 'q7_multi_tension', icon: '⚔️', text: '3-4 cats — some bullying or resource guarding', tag: 'multi_tension', next: 'q8' },
                { id: 'q7_many', icon: '🏠', text: '5+ cats', tag: 'overcrowding', next: 'q8' }
            ]
        },

        // Q8: Outdoor Cats
        {
            id: 'q8', icon: '🪟', phase: 'Environmental Triggers', phaseIcon: '🌍',
            title: 'Can your cat see outdoor or stray cats?',
            subtitle: 'Outdoor cats are a major trigger for territorial spraying',
            type: 'single',
            answers: [
                { id: 'q8_yes_freq', icon: '👀', text: 'Yes — outdoor cats frequently visible from windows', tag: 'outdoor_cats_visible', next: 'q9' },
                { id: 'q8_yes_yard', icon: '🏡', text: 'Yes — neighbor\'s or stray cats come into our yard', tag: 'outdoor_in_yard', next: 'q9' },
                { id: 'q8_sometimes', icon: '🤔', text: 'Sometimes — occasional outdoor cat sightings', tag: 'occasional_outdoor', next: 'q9' },
                { id: 'q8_no', icon: '✅', text: 'No — no outdoor cats visible', tag: 'no_outdoor', next: 'q9' }
            ]
        },

        // Q9: Changes
        {
            id: 'q9', icon: '🔄', phase: 'Life Changes', phaseIcon: '📅',
            title: 'Any recent changes in your home?',
            subtitle: 'Stress triggers both spraying and urinating', type: 'single',
            answers: [
                { id: 'q9_none', icon: '✅', text: 'No changes', tag: 'no_change', next: 'q10' },
                { id: 'q9_pet', icon: '🐾', text: 'New pet added', tag: 'new_pet', next: 'q10' },
                { id: 'q9_person', icon: '👤', text: 'New person moved in or someone left', tag: 'person_change', next: 'q10' },
                { id: 'q9_move', icon: '🏠', text: 'Moved to new home', tag: 'moved', next: 'q10' },
                { id: 'q9_construction', icon: '🔨', text: 'Construction, remodeling, or major rearrangement', tag: 'construction', next: 'q10' }
            ]
        },

        // Q10: Duration
        {
            id: 'q10', icon: '📅', phase: 'Timeline', phaseIcon: '⏱️',
            title: 'How long has this been happening?',
            subtitle: 'Duration affects treatment approach', type: 'single',
            answers: [
                { id: 'q10_recent', icon: '🆕', text: 'Just started in last 1-2 weeks', tag: 'acute', next: 'GENERATE' },
                { id: 'q10_month', icon: '📆', text: 'Started 1-3 months ago', tag: 'subacute', next: 'GENERATE' },
                { id: 'q10_chronic', icon: '📊', text: 'Ongoing for 6+ months', tag: 'chronic', next: 'GENERATE' },
                { id: 'q10_always', icon: '♾️', text: 'Has always done this since adoption', tag: 'lifelong', next: 'GENERATE' }
            ]
        }
    ],

    generateSolutions(answers) {
        const tags = new Set(answers.map(a => a.tag).filter(Boolean));
        const ids = new Set();

        // Always include enzymatic cleaning
        ids.add('enzymatic_cleaning');

        // Spraying path
        if (tags.has('spraying') || tags.has('both')) {
            if (tags.has('outdoor_trigger') || tags.has('outdoor_cats_visible') || tags.has('outdoor_in_yard')) {
                ids.add('outdoor_cat_spraying');
            }
            if (tags.has('two_cats_tension') || tags.has('multi_tension') || tags.has('overcrowding')) {
                ids.add('multicat_spraying');
            }
            if (tags.has('new_pet') || tags.has('person_change') || tags.has('moved') || tags.has('construction')) {
                ids.add('anxiety_spraying');
            }
        }

        // Urinating path
        if (tags.has('urinating') || tags.has('both')) {
            if (tags.has('bed_urine')) {
                ids.add('bed_urination');
            }
            if (tags.has('box_aversion') || tags.has('soft_preference') || tags.has('smooth_preference')) {
                ids.add('litterbox_aversion');
            }
        }

        // Defecating
        if (tags.has('defecating')) {
            ids.add('defecation_outside_box');
        }

        // Fallbacks
        if (ids.size === 1) { // only enzymatic
            if (tags.has('spraying')) ids.add('multicat_spraying');
            else ids.add('litterbox_aversion');
        }

        const priority = [
            'enzymatic_cleaning',
            'outdoor_cat_spraying',
            'multicat_spraying',
            'bed_urination',
            'litterbox_aversion',
            'anxiety_spraying',
            'defecation_outside_box'
        ];

        return priority.filter(id => ids.has(id)).slice(0, 3);
    }
};
