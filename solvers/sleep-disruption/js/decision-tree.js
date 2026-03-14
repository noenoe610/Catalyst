// ============================================================
// CATALYST - Sleep Disruption / Night Zoomies Solver
// Decision Tree
// ============================================================

const DECISION_TREE = {
    questions: [

        // ── Q1: Medical Screen ──
        {
            id: 'q1',
            icon: '🚨',
            phase: 'Safety Check',
            phaseIcon: '🛡️',
            title: 'Is your cat showing any concerning symptoms alongside the nighttime activity?',
            subtitle: 'Let\'s rule out medical causes first — they require a different approach entirely',
            type: 'single',
            answers: [
                {
                    id: 'q1_cognitive',
                    icon: '🧠',
                    text: 'Confusion or disorientation — seeming lost, walking into walls, not recognizing familiar spaces',
                    flag: 'VET_REQUIRED',
                    next: 'SOLUTION',
                    solutionIds: ['vet_cognitive']
                },
                {
                    id: 'q1_hyperthyroid',
                    icon: '⚡',
                    text: 'Restless pacing, can\'t settle, rapid breathing, weight loss despite eating well',
                    flag: 'VET_REQUIRED',
                    next: 'SOLUTION',
                    solutionIds: ['vet_hyperthyroid']
                },
                {
                    id: 'q1_normal',
                    icon: '✅',
                    text: 'No — just very active, noisy, or disruptive at night',
                    next: 'q2'
                }
            ]
        },

        // ── Q2: Type of Disruption (GROUPED) ──
        {
            id: 'q2',
            icon: '😴',
            phase: 'Understanding the Problem',
            phaseIcon: '🔍',
            title: 'What\'s keeping you awake?',
            subtitle: 'Different nighttime behaviors need different solutions',
            type: 'single',
            groups: [
                {
                    label: 'ACTIVITY & MOVEMENT',
                    answers: [
                        {
                            id: 'q2_zoomies',
                            icon: '💨',
                            text: 'Loud running and zooming around the house',
                            tag: 'zoomies',
                            next: 'q3'
                        },
                        {
                            id: 'q2_feet',
                            icon: '🦶',
                            text: 'Attacking my feet, ankles, or pouncing on me while I sleep',
                            tag: 'foot_attack',
                            next: 'q3'
                        },
                        {
                            id: 'q2_destructive',
                            icon: '💥',
                            text: 'Knocking things off surfaces or being destructive',
                            tag: 'destructive',
                            next: 'q3'
                        }
                    ]
                },
                {
                    label: 'NOISE & DEMANDS',
                    answers: [
                        {
                            id: 'q2_meowing',
                            icon: '📢',
                            text: 'Meowing, crying, or yowling at night',
                            tag: 'meowing',
                            next: 'q3'
                        },
                        {
                            id: 'q2_door',
                            icon: '🚪',
                            text: 'Scratching at my bedroom door demanding to come in',
                            tag: 'door_scratch',
                            next: 'q3'
                        },
                        {
                            id: 'q2_multiple',
                            icon: '🌀',
                            text: 'Several of the above — multiple types of disruption',
                            tag: 'zoomies',
                            next: 'q3'
                        }
                    ]
                }
            ]
        },

        // ── Q3: Timing ──
        {
            id: 'q3',
            icon: '⏰',
            phase: 'Understanding the Problem',
            phaseIcon: '🔍',
            title: 'When does the disruption happen?',
            subtitle: 'Cats are crepuscular — most active at dawn and dusk. Timing reveals a lot.',
            type: 'single',
            note: 'Pre-dawn activity (3-6 AM) is the most biologically normal — it\'s prime hunting time for a cat\'s internal clock.',
            answers: [
                {
                    id: 'q3_evening',
                    icon: '🌆',
                    text: '9 PM – Midnight — evening energy burst',
                    tag: 'evening_active',
                    next: 'q4'
                },
                {
                    id: 'q3_midnight',
                    icon: '🌙',
                    text: 'Midnight – 3 AM — middle of the night',
                    tag: 'midnight_active',
                    next: 'q4'
                },
                {
                    id: 'q3_predawn',
                    icon: '🌅',
                    text: '3 AM – 6 AM — pre-dawn, waking me too early',
                    tag: 'early_waker',
                    next: 'q4'
                },
                {
                    id: 'q3_allnight',
                    icon: '😩',
                    text: 'All night — no clear pattern',
                    tag: 'all_night',
                    next: 'q4'
                }
            ]
        },

        // ── Q4: Daytime Activity ──
        {
            id: 'q4',
            icon: '☀️',
            phase: 'Understanding the Problem',
            phaseIcon: '🔍',
            title: 'What does your cat do during the day?',
            subtitle: 'Daytime boredom almost always causes nighttime chaos',
            type: 'single',
            note: 'A cat sleeping 16+ hours a day has a full tank of unspent energy waiting to explode at night.',
            answers: [
                {
                    id: 'q4_sleepsall',
                    icon: '😴',
                    text: 'Sleeps most of the day — barely any activity',
                    tag: 'severely_bored',
                    next: 'q5'
                },
                {
                    id: 'q4_moderate',
                    icon: '🐾',
                    text: 'Moderately active but mostly alone',
                    tag: 'moderately_bored',
                    next: 'q5'
                },
                {
                    id: 'q4_other_cats',
                    icon: '🐱',
                    text: 'Has other cats to play with during the day',
                    tag: 'social_play',
                    next: 'q5'
                },
                {
                    id: 'q4_enriched',
                    icon: '🎯',
                    text: 'Gets puzzle feeders, window watching, rotating toys',
                    tag: 'well_enriched',
                    next: 'q5'
                },
                {
                    id: 'q4_unknown',
                    icon: '❓',
                    text: 'Not sure — I\'m at work during the day',
                    tag: 'unknown_daytime',
                    next: 'q5'
                }
            ]
        },

        // ── Q5: Pre-bed Play ──
        {
            id: 'q5',
            icon: '🎯',
            phase: 'Your Current Routine',
            phaseIcon: '📋',
            title: 'How much interactive play does your cat get before bedtime?',
            subtitle: 'A structured pre-bed play session is the single most impactful change you can make',
            type: 'single',
            answers: [
                {
                    id: 'q5_none',
                    icon: '😔',
                    text: 'None — no structured play routine at all',
                    tag: 'no_play',
                    next: 'q6'
                },
                {
                    id: 'q5_some',
                    icon: '🎾',
                    text: '5 to 10 minutes in the evening',
                    tag: 'insufficient_play',
                    next: 'q6'
                },
                {
                    id: 'q5_good',
                    icon: '✅',
                    text: '15 to 30 minutes, ending 1-2 hours before my bedtime',
                    tag: 'adequate_play',
                    next: 'q6'
                },
                {
                    id: 'q5_toolate',
                    icon: '⚠️',
                    text: 'Play right before bed — last thing before lights out',
                    tag: 'play_too_late',
                    next: 'q6'
                },
                {
                    id: 'q5_refuses',
                    icon: '🤷',
                    text: 'Cat doesn\'t seem interested in toys',
                    tag: 'play_refusal',
                    next: 'q6'
                }
            ]
        },

        // ── Q6: Feeding Schedule ──
        {
            id: 'q6',
            icon: '🍽️',
            phase: 'Your Current Routine',
            phaseIcon: '📋',
            title: 'When does your cat eat dinner or their last meal?',
            subtitle: 'Feeding triggers the natural hunt → eat → groom → sleep cycle',
            type: 'single',
            note: 'A meal right before your bedtime is one of the most powerful sleep triggers available.',
            answers: [
                {
                    id: 'q6_freefeeding',
                    icon: '🥣',
                    text: 'Free feeding — food is always available',
                    tag: 'free_feeding',
                    next: 'q7'
                },
                {
                    id: 'q6_morning',
                    icon: '🌅',
                    text: 'Morning only',
                    tag: 'morning_only',
                    next: 'q7'
                },
                {
                    id: 'q6_afternoon',
                    icon: '🌤️',
                    text: 'Morning and late afternoon (around 5-6 PM)',
                    tag: 'afternoon_last',
                    next: 'q7'
                },
                {
                    id: 'q6_bedtime',
                    icon: '🌙',
                    text: 'Morning and right before my bedtime (9-11 PM)',
                    tag: 'bedtime_meal',
                    next: 'q7'
                },
                {
                    id: 'q6_inconsistent',
                    icon: '🔀',
                    text: 'Inconsistent — no real schedule',
                    tag: 'inconsistent_feeding',
                    next: 'q7'
                }
            ]
        },

        // ── Q7: Age ──
        {
            id: 'q7',
            icon: '🐱',
            phase: 'Your Cat\'s Profile',
            phaseIcon: '🐱',
            title: 'How old is your cat?',
            subtitle: 'Age dramatically affects both energy levels and the right approach',
            type: 'single',
            answers: [
                {
                    id: 'q7_kitten',
                    icon: '🐣',
                    text: 'Kitten — under 1 year old',
                    tag: 'kitten',
                    next: 'q8'
                },
                {
                    id: 'q7_young',
                    icon: '⚡',
                    text: 'Young adult — 1 to 3 years old',
                    tag: 'young_adult',
                    next: 'q8'
                },
                {
                    id: 'q7_adult',
                    icon: '😺',
                    text: 'Adult — 3 to 7 years old',
                    tag: 'adult',
                    next: 'q8'
                },
                {
                    id: 'q7_mature',
                    icon: '😸',
                    text: 'Mature adult — 7 to 10 years old',
                    tag: 'mature',
                    next: 'q8'
                },
                {
                    id: 'q7_senior',
                    icon: '👴',
                    text: 'Senior — 10 years or older',
                    tag: 'senior',
                    flag: 'RECOMMEND_VET',
                    next: 'q8'
                }
            ]
        },

        // ── Q8: Bedroom Access ──
        {
            id: 'q8',
            icon: '🚪',
            phase: 'Your Cat\'s Profile',
            phaseIcon: '🐱',
            title: 'Does your cat sleep in your bedroom?',
            subtitle: 'Consistency is critical — mixed access confuses cats and makes training much harder',
            type: 'single',
            answers: [
                {
                    id: 'q8_sleepswith',
                    icon: '🛏️',
                    text: 'Yes — sleeps with me but wakes me up repeatedly',
                    tag: 'bedroom_access',
                    next: 'q9'
                },
                {
                    id: 'q8_lockedout',
                    icon: '🚪',
                    text: 'No — locked out and cries or scratches at the door',
                    tag: 'locked_out',
                    next: 'q9'
                },
                {
                    id: 'q8_separate',
                    icon: '✅',
                    text: 'No — has their own space and is mostly fine',
                    tag: 'separate_space',
                    next: 'q9'
                },
                {
                    id: 'q8_inconsistent',
                    icon: '🔀',
                    text: 'Sometimes yes, sometimes no — it varies',
                    tag: 'inconsistent_access',
                    next: 'q9'
                }
            ]
        },

        // ── Q9: Household ──
        {
            id: 'q9',
            icon: '🏠',
            phase: 'Your Cat\'s Profile',
            phaseIcon: '🐱',
            title: 'How many cats do you have?',
            subtitle: 'Multiple cats often play with each other at night — which needs a different approach',
            type: 'single',
            answers: [
                {
                    id: 'q9_one',
                    icon: '🐱',
                    text: 'Just one cat',
                    tag: 'single_cat',
                    next: 'GENERATE'
                },
                {
                    id: 'q9_two',
                    icon: '🐱🐱',
                    text: 'Two cats',
                    tag: 'multi_cat',
                    next: 'GENERATE'
                },
                {
                    id: 'q9_three',
                    icon: '🐱🐱🐱',
                    text: 'Three or more cats',
                    tag: 'multi_cat',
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

        // Kitten overrides almost everything
        if (tags.has('kitten')) {
            ids.add('kitten_energy');
            ids.add('core_sleep_protocol');
            return [...ids];
        }

        // Primary disruption type
        if (tags.has('foot_attack'))   ids.add('foot_attacker');
        if (tags.has('door_scratch') || tags.has('locked_out')) ids.add('door_scratcher');
        if (tags.has('destructive'))   ids.add('surface_knocker');
        if (tags.has('bedroom_access') || tags.has('inconsistent_access')) ids.add('bedroom_boundary');

        // Multi-cat
        if (tags.has('multi_cat'))     ids.add('multi_cat_night');

        // Early waker → schedule shift
        if (tags.has('early_waker'))   ids.add('schedule_shift');

        // Core protocol always included unless kitten/vet
        ids.add('core_sleep_protocol');

        // Schedule shift for early wakers or no-play households
        if (tags.has('early_waker') || tags.has('predawn')) ids.add('schedule_shift');

        // Priority order
        const priority = [
            'kitten_energy',
            'multi_cat_night',
            'foot_attacker',
            'door_scratcher',
            'bedroom_boundary',
            'surface_knocker',
            'schedule_shift',
            'core_sleep_protocol'
        ];

        const sorted = priority.filter(id => ids.has(id));
        const rest = [...ids].filter(id => !priority.includes(id));
        return [...sorted, ...rest].slice(0, 3);
    }
};
