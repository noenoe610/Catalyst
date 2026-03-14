// ============================================================
// CATALYST - Excessive Vocalization Solver (UPGRADED v2)
// Decision Tree — 10 Questions
// ============================================================

const DECISION_TREE = {
    questions: [

        // ── Q1: Emergency Screen ──
        {
            id: 'q1',
            icon: '🚨',
            phase: 'Safety Check',
            phaseIcon: '🛡️',
            title: 'Is your cat\'s meowing accompanied by any of these symptoms?',
            subtitle: 'Let\'s rule out medical emergencies before anything else',
            type: 'single',
            answers: [
                {
                    id: 'q1_urinary',
                    icon: '🚽',
                    text: 'Straining to urinate or defecate, crying in the litter box',
                    flag: 'EMERGENCY',
                    next: 'SOLUTION',
                    solutionIds: ['emergency_urinary']
                },
                {
                    id: 'q1_cognitive',
                    icon: '🧠',
                    text: 'Disoriented, howling at night, staring at walls, seems confused',
                    flag: 'VET_REQUIRED',
                    next: 'SOLUTION',
                    solutionIds: ['emergency_cognitive']
                },
                {
                    id: 'q1_pain',
                    icon: '😿',
                    text: 'Started suddenly with lethargy, hiding, or loss of appetite',
                    flag: 'VET_REQUIRED',
                    next: 'SOLUTION',
                    solutionIds: ['emergency_pain']
                },
                {
                    id: 'q1_none',
                    icon: '✅',
                    text: 'No concerning symptoms — just excessive meowing',
                    next: 'q2'
                }
            ]
        },

        // ── Q2: Type of Vocalization ──
        {
            id: 'q2',
            icon: '🔊',
            phase: 'Understanding the Vocalization',
            phaseIcon: '🔍',
            title: 'What kind of sounds is your cat making?',
            subtitle: 'Different vocalizations mean very different things',
            type: 'single',
            note: 'Loud yowling in senior cats often signals hyperthyroidism or cognitive dysfunction rather than a behavioral issue.',
            answers: [
                {
                    id: 'q2_meows',
                    icon: '💬',
                    text: 'Normal meows but constant or excessive',
                    tag: 'constant_meow',
                    next: 'q3'
                },
                {
                    id: 'q2_yowling',
                    icon: '😾',
                    text: 'Loud yowling or howling — long, drawn-out cries',
                    tag: 'yowling',
                    next: 'q3'
                },
                {
                    id: 'q2_chirping',
                    icon: '🐦',
                    text: 'Chirping or trilling — friendly greeting sounds',
                    tag: 'chirping',
                    next: 'q3'
                },
                {
                    id: 'q2_crying',
                    icon: '😢',
                    text: 'Crying or plaintive wailing — sounds genuinely distressed',
                    tag: 'crying',
                    next: 'q3'
                },
                {
                    id: 'q2_multiple',
                    icon: '🌀',
                    text: 'Multiple types of sounds at different times',
                    tag: 'mixed_vocal',
                    next: 'q3'
                }
            ]
        },

        // ── Q3: Timing Pattern ──
        {
            id: 'q3',
            icon: '⏰',
            phase: 'Understanding the Vocalization',
            phaseIcon: '🔍',
            title: 'When does the meowing happen most?',
            subtitle: 'Timing is one of the strongest clues to the cause',
            type: 'single',
            groups: [
                {
                    label: 'TIME OF DAY',
                    answers: [
                        {
                            id: 'q3_allday',
                            icon: '☀️',
                            text: 'All day long, constantly',
                            tag: 'all_day',
                            next: 'q4'
                        },
                        {
                            id: 'q3_night',
                            icon: '🌙',
                            text: 'Primarily at night — especially 3 to 6 AM',
                            tag: 'nighttime',
                            next: 'q4'
                        }
                    ]
                },
                {
                    label: 'TRIGGERED BY SITUATION',
                    answers: [
                        {
                            id: 'q3_food',
                            icon: '🍽️',
                            text: 'When I\'m eating or in the kitchen — food-seeking',
                            tag: 'food_trigger',
                            next: 'q4'
                        },
                        {
                            id: 'q3_greeting',
                            icon: '🏠',
                            text: 'When I come home from work — greeting or attention',
                            tag: 'greeting',
                            next: 'q4'
                        },
                        {
                            id: 'q3_separation',
                            icon: '🚪',
                            text: 'When I\'m in a different room or away',
                            tag: 'separation',
                            next: 'q4'
                        },
                        {
                            id: 'q3_windows',
                            icon: '🪟',
                            text: 'Near doors or windows — wants outside access',
                            tag: 'outside_seeking',
                            next: 'q4'
                        }
                    ]
                }
            ]
        },

        // ── Q4: Response to Attention ──
        {
            id: 'q4',
            icon: '👋',
            phase: 'Understanding the Pattern',
            phaseIcon: '🔍',
            title: 'What happens when you respond to the meowing?',
            subtitle: 'How your cat reacts reveals whether this is learned behavior or something deeper',
            type: 'single',
            answers: [
                {
                    id: 'q4_stops',
                    icon: '✅',
                    text: 'Stops immediately when I give attention or food',
                    tag: 'learned_behavior',
                    next: 'q5'
                },
                {
                    id: 'q4_continues',
                    icon: '😩',
                    text: 'Continues even after getting what they want',
                    tag: 'anxiety_driven',
                    next: 'q5'
                },
                {
                    id: 'q4_escalates',
                    icon: '📈',
                    text: 'Meows more intensely when ignored',
                    tag: 'extinction_burst',
                    next: 'q5'
                },
                {
                    id: 'q4_confused',
                    icon: '❓',
                    text: 'Seems confused or doesn\'t respond to my interaction',
                    tag: 'cognitive_concern',
                    next: 'q5'
                }
            ]
        },

        // ── Q5: Age & Health ──
        {
            id: 'q5',
            icon: '🐱',
            phase: 'Your Cat\'s Profile',
            phaseIcon: '🐱',
            title: 'How old is your cat, and when did they last see a vet?',
            subtitle: 'Age is one of the most important factors — senior vocalization often has medical roots',
            type: 'single',
            answers: [
                {
                    id: 'q5_young',
                    icon: '🐣',
                    text: 'Kitten or young adult under 2 years — healthy',
                    tag: 'young',
                    next: 'q6'
                },
                {
                    id: 'q5_adult_checked',
                    icon: '😺',
                    text: 'Adult 2-10 years — healthy, recent vet check',
                    tag: 'adult_healthy',
                    next: 'q6'
                },
                {
                    id: 'q5_adult_unchecked',
                    icon: '⚠️',
                    text: 'Adult 2-10 years — no vet visit in over a year',
                    tag: 'adult_unchecked',
                    flag: 'RECOMMEND_VET',
                    next: 'q6'
                },
                {
                    id: 'q5_senior_checked',
                    icon: '😸',
                    text: 'Senior 10-15 years — recently checked for thyroid and kidney issues',
                    tag: 'senior_checked',
                    next: 'q6'
                },
                {
                    id: 'q5_senior_unchecked',
                    icon: '🚨',
                    text: 'Senior 10-15 years — NOT checked for hyperthyroid or kidney disease',
                    tag: 'senior_unchecked',
                    flag: 'VET_REQUIRED',
                    next: 'SOLUTION',
                    solutionIds: ['senior_medical']
                },
                {
                    id: 'q5_geriatric',
                    icon: '👴',
                    text: 'Geriatric — 15 years or older',
                    tag: 'geriatric',
                    flag: 'VET_REQUIRED',
                    next: 'SOLUTION',
                    solutionIds: ['senior_medical', 'emergency_cognitive']
                }
            ]
        },

        // ── Q6: Spay/Neuter Status ──
        {
            id: 'q6',
            icon: '✂️',
            phase: 'Your Cat\'s Profile',
            phaseIcon: '🐱',
            title: 'Is your cat spayed or neutered?',
            subtitle: 'Intact cats vocalize for reproductive reasons — this can\'t be trained away',
            type: 'single',
            answers: [
                {
                    id: 'q6_yes',
                    icon: '✅',
                    text: 'Yes — spayed or neutered',
                    tag: 'fixed',
                    next: 'q7'
                },
                {
                    id: 'q6_female_intact',
                    icon: '🚨',
                    text: 'No — intact female (could be in heat)',
                    tag: 'intact_female',
                    next: 'SOLUTION',
                    solutionIds: ['intact_cat']
                },
                {
                    id: 'q6_male_intact',
                    icon: '🚨',
                    text: 'No — intact male',
                    tag: 'intact_male',
                    next: 'SOLUTION',
                    solutionIds: ['intact_cat']
                }
            ]
        },

        // ── Q7: Life Changes ──
        {
            id: 'q7',
            icon: '🔄',
            phase: 'Your Cat\'s Profile',
            phaseIcon: '🐱',
            title: 'Have there been any recent changes in your home?',
            subtitle: 'Sudden vocalization after a change is almost always a stress response',
            type: 'single',
            answers: [
                {
                    id: 'q7_none',
                    icon: '✅',
                    text: 'No changes — completely same routine',
                    tag: 'no_change',
                    next: 'q8'
                },
                {
                    id: 'q7_new_pet',
                    icon: '🐾',
                    text: 'New pet added to the household',
                    tag: 'new_pet',
                    next: 'q8'
                },
                {
                    id: 'q7_loss',
                    icon: '💔',
                    text: 'Family member moved out or passed away',
                    tag: 'loss',
                    next: 'q8'
                },
                {
                    id: 'q7_move',
                    icon: '🏠',
                    text: 'Moved to a new home',
                    tag: 'moved',
                    next: 'q8'
                },
                {
                    id: 'q7_baby',
                    icon: '👶',
                    text: 'New baby or young child in the home',
                    tag: 'new_baby',
                    next: 'q8'
                },
                {
                    id: 'q7_schedule',
                    icon: '📅',
                    text: 'Schedule change — different working hours or routine',
                    tag: 'schedule_change',
                    next: 'q8'
                }
            ]
        },

        // ── Q8: Breed ──
        {
            id: 'q8',
            icon: '🎭',
            phase: 'Your Cat\'s Profile',
            phaseIcon: '🐱',
            title: 'What breed is your cat?',
            subtitle: 'Some breeds are simply much more vocal than others — this changes what success looks like',
            type: 'single',
            answers: [
                {
                    id: 'q8_siamese',
                    icon: '🗣️',
                    text: 'Siamese or Siamese mix — extremely vocal breed',
                    tag: 'siamese',
                    next: 'q9'
                },
                {
                    id: 'q8_oriental',
                    icon: '💬',
                    text: 'Oriental breed — Burmese, Tonkinese, or similar',
                    tag: 'oriental',
                    next: 'q9'
                },
                {
                    id: 'q8_chatty',
                    icon: '😺',
                    text: 'Maine Coon or other naturally chatty breed',
                    tag: 'chatty_breed',
                    next: 'q9'
                },
                {
                    id: 'q8_domestic',
                    icon: '🐱',
                    text: 'Domestic shorthair, mixed breed, or not sure',
                    tag: 'domestic',
                    next: 'q9'
                }
            ]
        },

        // ── Q9: Response History ──
        {
            id: 'q9',
            icon: '📊',
            phase: 'Your Habits',
            phaseIcon: '📋',
            title: 'How have you been responding to the meowing?',
            subtitle: 'Your response pattern shapes the behavior more than almost anything else',
            type: 'single',
            note: 'Inconsistent responses — sometimes answering, sometimes not — create the strongest and most resistant learned behavior of all.',
            answers: [
                {
                    id: 'q9_always',
                    icon: '😔',
                    text: 'I always respond — give food, attention, or play when asked',
                    tag: 'always_responds',
                    next: 'q10'
                },
                {
                    id: 'q9_inconsistent',
                    icon: '🎰',
                    text: 'Sometimes respond, sometimes ignore — it varies',
                    tag: 'inconsistent',
                    next: 'q10'
                },
                {
                    id: 'q9_ignoring',
                    icon: '🙉',
                    text: 'I ignore it completely but it\'s not improving',
                    tag: 'ignoring_not_working',
                    next: 'q10'
                },
                {
                    id: 'q9_redirect',
                    icon: '🎯',
                    text: 'I try to redirect with play or activity',
                    tag: 'redirecting',
                    next: 'q10'
                },
                {
                    id: 'q9_punish',
                    icon: '❌',
                    text: 'I punish — spray bottle, yelling, or similar',
                    tag: 'punishing',
                    next: 'q10'
                }
            ]
        },

        // ── Q10: Enrichment Level ──
        {
            id: 'q10',
            icon: '🎾',
            phase: 'Daily Life',
            phaseIcon: '🌟',
            title: 'How much mental and physical stimulation does your cat get daily?',
            subtitle: 'Understimulated cats meow for entertainment — enrichment is often the fastest fix',
            type: 'single',
            answers: [
                {
                    id: 'q10_low',
                    icon: '😴',
                    text: 'Very little — sleeps most of the day, minimal interaction',
                    tag: 'low_enrichment',
                    next: 'GENERATE'
                },
                {
                    id: 'q10_moderate',
                    icon: '🐾',
                    text: 'Moderate — some toys out, occasional window watching',
                    tag: 'moderate_enrichment',
                    next: 'GENERATE'
                },
                {
                    id: 'q10_high',
                    icon: '✅',
                    text: 'High — daily play sessions, puzzle feeders, enrichment routine',
                    tag: 'high_enrichment',
                    next: 'GENERATE'
                },
                {
                    id: 'q10_outdoor',
                    icon: '🌿',
                    text: 'Has outdoor access — catio, leash walks, or yard',
                    tag: 'outdoor_access',
                    next: 'GENERATE'
                }
            ]
        }
    ],

    // ─────────────────────────────────────────────
    // SOLUTION GENERATION
    // ─────────────────────────────────────────────
    generateSolutions(answers) {
        const tags = new Set(answers.map(a => a.tag).filter(Boolean));
        const ids = new Set();

        // Stress / life changes
        const stressTags = ['new_pet','loss','moved','new_baby','schedule_change'];
        const hasStress = stressTags.some(t => tags.has(t));
        if (hasStress) ids.add('stress_vocalization');

        // Food-seeking
        if (tags.has('food_trigger')) ids.add('food_seeking');

        // Separation anxiety
        if (tags.has('separation') || tags.has('anxiety_driven')) ids.add('separation_anxiety');

        // Nighttime
        if (tags.has('nighttime')) ids.add('nighttime_yowling');

        // Breed
        if (tags.has('siamese') || tags.has('oriental')) ids.add('breed_vocal');

        // Boredom
        if (tags.has('low_enrichment') || tags.has('moderate_enrichment')) ids.add('boredom_vocalization');

        // Learned behavior — always include if response history shows reinforcement
        if (tags.has('learned_behavior') || tags.has('always_responds') || tags.has('inconsistent')) {
            ids.add('attention_seeking');
        }

        // Senior medical
        if (tags.has('senior_unchecked') || tags.has('geriatric')) ids.add('senior_medical');

        // Punishing → replace with attention_seeking education
        if (tags.has('punishing')) ids.add('attention_seeking');

        // Default fallback
        if (ids.size === 0) ids.add('attention_seeking');

        // Priority order
        const priority = [
            'senior_medical',
            'stress_vocalization',
            'breed_vocal',
            'separation_anxiety',
            'food_seeking',
            'nighttime_yowling',
            'boredom_vocalization',
            'attention_seeking'
        ];

        const sorted = priority.filter(id => ids.has(id));
        const rest = [...ids].filter(id => !priority.includes(id));
        return [...sorted, ...rest].slice(0, 3);
    }
};
