// ============================================================
// CATALYST - Multi-Cat Introduction Protocol Solver
// Decision Tree — 5 major branching paths from Q1
// ============================================================

const DECISION_TREE = {
    questions: [

        // ── Q1: Situation (MASTER BRANCH) ──
        {
            id: 'q1',
            icon: '🏠',
            phase: 'Your Situation',
            phaseIcon: '📍',
            title: 'What\'s your current situation?',
            subtitle: 'This determines everything — different situations need completely different approaches',
            type: 'single',
            answers: [
                {
                    id: 'q1_planning',
                    icon: '💭',
                    text: 'Planning to get a second cat — haven\'t adopted yet',
                    tag: 'planning',
                    next: 'q2'
                },
                {
                    id: 'q1_preparing',
                    icon: '📦',
                    text: 'New cat arrives in 1-7 days — preparing right now',
                    tag: 'preparing',
                    next: 'q2'
                },
                {
                    id: 'q1_active',
                    icon: '🔄',
                    text: 'New cat is already home — introduction in progress',
                    tag: 'active',
                    next: 'q4'
                },
                {
                    id: 'q1_repair',
                    icon: '🔧',
                    text: 'Introduction went badly — cats are now in conflict',
                    tag: 'repair',
                    next: 'q6'
                },
                {
                    id: 'q1_rescue',
                    icon: '💔',
                    text: 'Cats lived together fine before — relationship is now deteriorating',
                    tag: 'rescue',
                    next: 'q8'
                }
            ]
        },

        // ── Q2: Resident Cat Personality (Planning/Preparing path) ──
        {
            id: 'q2',
            icon: '🐱',
            phase: 'Your Current Cat',
            phaseIcon: '🐱',
            title: 'How would you describe your current cat\'s personality around other cats?',
            subtitle: 'This predicts compatibility and how fast the introduction can go',
            type: 'single',
            note: 'Cats with positive past cat-to-cat history integrate much faster. Territorial cats need a slower, more careful approach.',
            answers: [
                {
                    id: 'q2_social',
                    icon: '😸',
                    text: 'Very social — loves other cats, has lived with cats successfully before',
                    tag: 'social_resident',
                    next: 'q3'
                },
                {
                    id: 'q2_friendly_naive',
                    icon: '😺',
                    text: 'Friendly but has never lived with another cat',
                    tag: 'naive_resident',
                    next: 'q3'
                },
                {
                    id: 'q2_tolerates',
                    icon: '😐',
                    text: 'Tolerates other cats but clearly prefers being alone',
                    tag: 'tolerant_resident',
                    next: 'q3'
                },
                {
                    id: 'q2_fearful',
                    icon: '😰',
                    text: 'Fearful or shy around other cats',
                    tag: 'fearful_resident',
                    next: 'q3'
                },
                {
                    id: 'q2_territorial',
                    icon: '😾',
                    text: 'Aggressive or territorial around other cats',
                    tag: 'territorial_resident',
                    next: 'q3'
                },
                {
                    id: 'q2_unknown',
                    icon: '❓',
                    text: 'Not sure — limited or no exposure to other cats',
                    tag: 'unknown_social',
                    next: 'q3'
                }
            ]
        },

        // ── Q3: Space & Resources (Planning/Preparing path) ──
        {
            id: 'q3',
            icon: '🏡',
            phase: 'Your Home Setup',
            phaseIcon: '🏠',
            title: 'What\'s your living space like, and do you have a dedicated room for the new cat?',
            subtitle: 'Physical separation at the start is not optional — it\'s the foundation of a successful introduction',
            type: 'single',
            groups: [
                {
                    label: 'SPACE SIZE',
                    answers: [
                        {
                            id: 'q3_studio',
                            icon: '🏢',
                            text: 'Studio or 1-bedroom apartment',
                            tag: 'small_space',
                            next: 'GENERATE'
                        },
                        {
                            id: 'q3_medium',
                            icon: '🏠',
                            text: '2-bedroom apartment or small house',
                            tag: 'medium_space',
                            next: 'GENERATE'
                        },
                        {
                            id: 'q3_large',
                            icon: '🏡',
                            text: '3+ bedroom house with multiple levels',
                            tag: 'large_space',
                            next: 'GENERATE'
                        }
                    ]
                },
                {
                    label: 'ISOLATION ROOM',
                    answers: [
                        {
                            id: 'q3_spare_room',
                            icon: '✅',
                            text: 'Have a spare bedroom or office with a door',
                            tag: 'has_room',
                            next: 'GENERATE'
                        },
                        {
                            id: 'q3_bathroom',
                            icon: '🚿',
                            text: 'Only a bathroom available',
                            tag: 'bathroom_only',
                            next: 'GENERATE'
                        },
                        {
                            id: 'q3_no_room',
                            icon: '⚠️',
                            text: 'No separate room — open floor plan',
                            tag: 'no_room',
                            flag: 'NEEDS_CREATIVE_SOLUTION',
                            next: 'GENERATE'
                        }
                    ]
                }
            ]
        },

        // ── Q4: Current Progress (Active path) ──
        {
            id: 'q4',
            icon: '👀',
            phase: 'Current Progress',
            phaseIcon: '🔄',
            title: 'Have the cats seen each other yet?',
            subtitle: 'This tells us exactly which phase you\'re in and whether to continue or backtrack',
            type: 'single',
            answers: [
                {
                    id: 'q4_isolated',
                    icon: '✅',
                    text: 'No — new cat still completely isolated, following protocol',
                    tag: 'on_track',
                    next: 'q5'
                },
                {
                    id: 'q4_door_ok',
                    icon: '😊',
                    text: 'Through door or gate — both seem relaxed or curious',
                    tag: 'visual_ok',
                    next: 'q5'
                },
                {
                    id: 'q4_door_hissing',
                    icon: '😾',
                    text: 'Through door or gate — hissing or growling happening',
                    tag: 'visual_hissing',
                    next: 'q5'
                },
                {
                    id: 'q4_faceto_ok',
                    icon: '🤞',
                    text: 'Brief face-to-face — went reasonably okay',
                    tag: 'faceto_ok',
                    next: 'q5'
                },
                {
                    id: 'q4_faceto_badly',
                    icon: '🚨',
                    text: 'Face-to-face — it went badly (fighting, terror)',
                    tag: 'faceto_bad',
                    flag: 'BACKTRACK',
                    next: 'SOLUTION',
                    solutionIds: ['repair_protocol', 'resource_education']
                },
                {
                    id: 'q4_fulltime',
                    icon: '😬',
                    text: 'Already living together full-time without proper introduction',
                    tag: 'skipped_intro',
                    next: 'q5'
                }
            ]
        },

        // ── Q5: Resource Check (Active path) ──
        {
            id: 'q5',
            icon: '📦',
            phase: 'Resource Check',
            phaseIcon: '📦',
            title: 'How many litter boxes do you currently have for both cats?',
            subtitle: 'Resource scarcity is the most common hidden cause of introduction failure',
            type: 'single',
            note: 'The n+1 rule: number of cats + 1 = minimum litter boxes. For 2 cats, that\'s 3 boxes in separate locations.',
            answers: [
                {
                    id: 'q5_one',
                    icon: '⚠️',
                    text: '1 litter box',
                    tag: 'insufficient_resources',
                    flag: 'ADD_MORE',
                    next: 'GENERATE'
                },
                {
                    id: 'q5_two',
                    icon: '⚠️',
                    text: '2 litter boxes',
                    tag: 'borderline_resources',
                    flag: 'ADD_MORE',
                    next: 'GENERATE'
                },
                {
                    id: 'q5_three_plus',
                    icon: '✅',
                    text: '3 or more litter boxes in different locations',
                    tag: 'good_resources',
                    next: 'GENERATE'
                }
            ]
        },

        // ── Q6: Repair — Severity (Repair path) ──
        {
            id: 'q6',
            icon: '⚠️',
            phase: 'Assessing the Conflict',
            phaseIcon: '🔧',
            title: 'How severe is the current conflict?',
            subtitle: 'This determines whether you need professional support or can manage with the repair protocol',
            type: 'single',
            answers: [
                {
                    id: 'q6_hissing',
                    icon: '😾',
                    text: 'Hissing and posturing but no physical contact',
                    tag: 'mild_conflict',
                    next: 'q7'
                },
                {
                    id: 'q6_swatting',
                    icon: '🐾',
                    text: 'Swatting and chasing — brief physical contact',
                    tag: 'moderate_conflict',
                    next: 'q7'
                },
                {
                    id: 'q6_fighting',
                    icon: '🚨',
                    text: 'Active fighting — injuries occurring',
                    tag: 'severe_conflict',
                    flag: 'URGENT',
                    next: 'q7'
                },
                {
                    id: 'q6_terrorizing',
                    icon: '🆘',
                    text: 'One cat terrorizing the other — victim can\'t eat, sleep, or use litter box',
                    tag: 'extreme_conflict',
                    flag: 'URGENT',
                    next: 'SOLUTION',
                    solutionIds: ['professional_referral', 'repair_protocol']
                }
            ]
        },

        // ── Q7: Repair — Duration ──
        {
            id: 'q7',
            icon: '📅',
            phase: 'Assessing the Conflict',
            phaseIcon: '🔧',
            title: 'How long has the conflict been going on?',
            subtitle: 'Duration affects how deeply the pattern is established',
            type: 'single',
            answers: [
                {
                    id: 'q7_days',
                    icon: '✅',
                    text: 'A few days — very recent',
                    tag: 'recent_conflict',
                    next: 'GENERATE'
                },
                {
                    id: 'q7_weeks',
                    icon: '😐',
                    text: '1-4 weeks',
                    tag: 'established_conflict',
                    next: 'GENERATE'
                },
                {
                    id: 'q7_months',
                    icon: '😔',
                    text: 'More than a month',
                    tag: 'chronic_conflict',
                    next: 'GENERATE'
                },
                {
                    id: 'q7_tried_protocol',
                    icon: '😞',
                    text: 'Months — have tried proper protocol with no improvement',
                    tag: 'protocol_failed',
                    next: 'SOLUTION',
                    solutionIds: ['professional_referral', 'repair_protocol']
                }
            ]
        },

        // ── Q8: Relationship Rescue — Trigger ──
        {
            id: 'q8',
            icon: '🔍',
            phase: 'Finding the Cause',
            phaseIcon: '🔍',
            title: 'When did the relationship start deteriorating?',
            subtitle: 'Sudden decline almost always has an identifiable trigger',
            type: 'single',
            note: 'Cats who coexisted before and then suddenly conflict almost always have a triggering event — finding it is 80% of the solution.',
            answers: [
                {
                    id: 'q8_vet_visit',
                    icon: '🏥',
                    text: 'After one cat returned from the vet',
                    tag: 'non_recognition',
                    next: 'GENERATE'
                },
                {
                    id: 'q8_new_addition',
                    icon: '👶',
                    text: 'After a new person, pet, or baby joined the household',
                    tag: 'new_addition_stress',
                    next: 'GENERATE'
                },
                {
                    id: 'q8_outside_cat',
                    icon: '🪟',
                    text: 'Started seeing an outdoor/stray cat through the window',
                    tag: 'redirected_aggression',
                    next: 'GENERATE'
                },
                {
                    id: 'q8_gradual',
                    icon: '📈',
                    text: 'Gradually over time — no obvious single event',
                    tag: 'gradual_decline',
                    next: 'GENERATE'
                },
                {
                    id: 'q8_unknown',
                    icon: '❓',
                    text: 'Completely out of nowhere — no idea what changed',
                    tag: 'unknown_trigger',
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

        // Path: Planning or Preparing
        if (tags.has('planning') || tags.has('preparing')) {
            if (tags.has('social_resident')) {
                ids.add('accelerated_protocol');
            } else {
                ids.add('standard_protocol');
            }
            ids.add('preventive_planning');
            ids.add('resource_education');
        }

        // Path: Active introduction
        if (tags.has('active')) {
            if (tags.has('skipped_intro') || tags.has('faceto_bad')) {
                ids.add('repair_protocol');
            } else if (tags.has('visual_ok') || tags.has('on_track') || tags.has('door_hissing') || tags.has('faceto_ok')) {
                if (tags.has('social_resident')) {
                    ids.add('accelerated_protocol');
                } else {
                    ids.add('standard_protocol');
                }
            }
            ids.add('resource_education');
        }

        // Path: Repair
        if (tags.has('repair')) {
            ids.add('repair_protocol');
            ids.add('resource_education');
            if (tags.has('protocol_failed') || tags.has('extreme_conflict')) {
                ids.add('professional_referral');
            }
        }

        // Path: Rescue (deteriorating)
        if (tags.has('rescue')) {
            ids.add('relationship_rescue');
            ids.add('resource_education');
        }

        // Resource issues always surface resource education
        if (tags.has('insufficient_resources') || tags.has('borderline_resources')) {
            ids.add('resource_education');
        }

        // Territorial resident = slow standard
        if (tags.has('territorial_resident') || tags.has('fearful_resident')) {
            ids.delete('accelerated_protocol');
            ids.add('standard_protocol');
        }

        // Fallback
        if (ids.size === 0) {
            ids.add('standard_protocol');
            ids.add('resource_education');
        }

        const priority = [
            'professional_referral',
            'preventive_planning',
            'repair_protocol',
            'relationship_rescue',
            'accelerated_protocol',
            'standard_protocol',
            'resource_education'
        ];

        const sorted = priority.filter(id => ids.has(id));
        const rest = [...ids].filter(id => !priority.includes(id));
        return [...sorted, ...rest].slice(0, 3);
    }
};
