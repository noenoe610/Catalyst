// ============================================================
// CATALYST - Aggression / Biting Solver
// Decision Tree Logic
// ============================================================

const DECISION_TREE = {
    questions: [

        // ── Q1: Emergency / Safety Screening ──
        {
            id: 'q1',
            icon: '🚨',
            phase: 'Safety Check',
            phaseIcon: '🛡️',
            title: 'Is the aggression causing serious injuries?',
            subtitle: 'Safety comes first — let\'s rule out urgent situations',
            type: 'single',
            answers: [
                {
                    id: 'q1_serious',
                    icon: '🩸',
                    text: 'Yes — deep puncture wounds, bleeding requiring medical care',
                    flag: 'EMERGENCY',
                    next: 'SOLUTION',
                    solutionIds: ['emergency_serious_injury']
                },
                {
                    id: 'q1_breaking_skin',
                    icon: '⚠️',
                    text: 'Breaking skin — manageable wounds but happening regularly',
                    flag: 'URGENT',
                    tag: 'breaking_skin',
                    next: 'q2'
                },
                {
                    id: 'q1_no_injury',
                    icon: '✅',
                    text: 'No broken skin — aggressive behavior but no injuries',
                    next: 'q2'
                }
            ]
        },

        // ── Q2: Type of Aggression (GROUPED) ──
        {
            id: 'q2',
            icon: '🎯',
            phase: 'Understanding the Trigger',
            phaseIcon: '🔍',
            title: 'When does the aggression happen?',
            subtitle: 'This is the most important question — different triggers mean completely different solutions',
            type: 'single',
            groups: [
                {
                    label: 'DURING INTERACTION WITH YOU',
                    answers: [
                        {
                            id: 'q2_petting',
                            icon: '✋',
                            text: 'During or after petting — bites after being touched for a while',
                            tag: 'petting_induced',
                            next: 'q3'
                        },
                        {
                            id: 'q2_play',
                            icon: '🎾',
                            text: 'During play — attacks hands, feet, ankles, ambushes',
                            tag: 'play_aggression',
                            next: 'q3'
                        },
                        {
                            id: 'q2_handling',
                            icon: '✂️',
                            text: 'During handling, grooming, or medication',
                            tag: 'handling',
                            next: 'q3'
                        }
                    ]
                },
                {
                    label: 'AROUND RESOURCES OR OTHERS',
                    answers: [
                        {
                            id: 'q2_food',
                            icon: '🍽️',
                            text: 'When approached near food or eating',
                            tag: 'food_aggression',
                            next: 'q5'
                        },
                        {
                            id: 'q2_resting',
                            icon: '😴',
                            text: 'When approached while resting or sleeping',
                            tag: 'fear_based',
                            next: 'q3'
                        },
                        {
                            id: 'q2_other_cats',
                            icon: '🐱',
                            text: 'Primarily toward other cats in the home',
                            tag: 'inter_cat',
                            next: 'q4'
                        },
                        {
                            id: 'q2_strangers',
                            icon: '🚪',
                            text: 'Toward visitors or strangers — fine with family',
                            tag: 'strangers',
                            next: 'q5'
                        },
                        {
                            id: 'q2_random',
                            icon: '⚡',
                            text: 'Seemingly random or unprovoked — no obvious trigger',
                            tag: 'redirected_or_medical',
                            next: 'q3'
                        }
                    ]
                }
            ]
        },

        // ── Q3: Warning Signs ──
        {
            id: 'q3',
            icon: '⚠️',
            phase: 'Understanding the Trigger',
            phaseIcon: '🔍',
            title: 'Does your cat give warning signs before attacking?',
            subtitle: 'Reading body language is key to prevention',
            type: 'single',
            note: 'Warning signs: tail twitching, ears rotating back, skin rippling, pupils dilating, low growl',
            answers: [
                {
                    id: 'q3_yes_warnings',
                    icon: '📖',
                    text: 'Yes — I can see signs but sometimes miss them or they happen fast',
                    tag: 'has_warnings',
                    next: 'q5'
                },
                {
                    id: 'q3_sometimes',
                    icon: '🤷',
                    text: 'Sometimes — warnings are inconsistent or subtle',
                    tag: 'inconsistent_warnings',
                    next: 'q5'
                },
                {
                    id: 'q3_no_warnings',
                    icon: '😳',
                    text: 'No — attacks come completely out of nowhere',
                    tag: 'no_warnings',
                    next: 'q5'
                }
            ]
        },

        // ── Q4: Inter-Cat Specific ──
        {
            id: 'q4',
            icon: '🐈',
            phase: 'Understanding the Trigger',
            phaseIcon: '🔍',
            title: 'How are your cats interacting?',
            subtitle: 'Understanding the relationship helps identify the solution',
            type: 'single',
            answers: [
                {
                    id: 'q4_new_intro',
                    icon: '🆕',
                    text: 'New cat was recently introduced (under 3 months)',
                    tag: 'new_intro',
                    next: 'q5'
                },
                {
                    id: 'q4_lived_together',
                    icon: '📅',
                    text: 'Cats have lived together but conflict is ongoing',
                    tag: 'ongoing_conflict',
                    next: 'q5'
                },
                {
                    id: 'q4_sudden_change',
                    icon: '⚡',
                    text: 'Previously fine — conflict started suddenly',
                    tag: 'sudden_inter_cat',
                    next: 'q5'
                },
                {
                    id: 'q4_one_bully',
                    icon: '😾',
                    text: 'One cat consistently bullies the other',
                    tag: 'bully_dynamic',
                    next: 'q5'
                }
            ]
        },

        // ── Q5: Onset & Duration ──
        {
            id: 'q5',
            icon: '📅',
            phase: 'Your Cat\'s History',
            phaseIcon: '📋',
            title: 'When did this aggressive behavior start?',
            subtitle: 'Timing often reveals the cause',
            type: 'single',
            note: 'Sudden onset in a previously calm cat is always worth a vet visit first.',
            answers: [
                {
                    id: 'q5_always',
                    icon: '🐣',
                    text: 'Always been this way — since kittenhood or adoption',
                    tag: 'lifelong',
                    next: 'q6'
                },
                {
                    id: 'q5_sudden',
                    icon: '⚡',
                    text: 'Started suddenly in the last 2–4 weeks',
                    tag: 'sudden_onset',
                    flag: 'RECOMMEND_VET',
                    next: 'q6'
                },
                {
                    id: 'q5_gradual',
                    icon: '📈',
                    text: 'Gradually getting worse over months',
                    tag: 'gradual_increase',
                    next: 'q6'
                },
                {
                    id: 'q5_after_event',
                    icon: '🔄',
                    text: 'Started after a specific event (move, new pet, new person)',
                    tag: 'event_triggered',
                    next: 'q6'
                }
            ]
        },

        // ── Q6: Medical Check ──
        {
            id: 'q6',
            icon: '🏥',
            phase: 'Your Cat\'s History',
            phaseIcon: '📋',
            title: 'When did your cat last see a vet?',
            subtitle: 'Pain is one of the most common hidden causes of aggression',
            type: 'single',
            note: 'Dental disease affects 70%+ of cats over age 3 and is a leading cause of handling aggression.',
            answers: [
                {
                    id: 'q6_recent_clear',
                    icon: '✅',
                    text: 'Within 3 months — vet found no issues',
                    tag: 'medically_cleared',
                    next: 'q7'
                },
                {
                    id: 'q6_recent_issues',
                    icon: '💊',
                    text: 'Within 3 months — health issues found (arthritis, dental, other)',
                    tag: 'known_medical',
                    next: 'SOLUTION',
                    solutionIds: ['pain_related']
                },
                {
                    id: 'q6_overdue',
                    icon: '⚠️',
                    text: 'More than 6 months ago — overdue for checkup',
                    flag: 'RECOMMEND_VET',
                    tag: 'vet_overdue',
                    next: 'q7'
                },
                {
                    id: 'q6_never',
                    icon: '🚨',
                    text: 'Never or over a year ago',
                    flag: 'VET_REQUIRED',
                    tag: 'vet_never',
                    next: 'q7'
                }
            ]
        },

        // ── Q7: Early History ──
        {
            id: 'q7',
            icon: '🐾',
            phase: 'Your Cat\'s History',
            phaseIcon: '📋',
            title: 'What do you know about your cat\'s early life?',
            subtitle: 'Early experiences shape bite inhibition and social behavior',
            type: 'single',
            note: 'Bite inhibition — knowing how hard is too hard — is learned from littermates before 12 weeks. Cats who missed this window need extra patient retraining.',
            answers: [
                {
                    id: 'q7_normal',
                    icon: '😺',
                    text: 'Raised with littermates until 12+ weeks',
                    tag: 'good_socialization',
                    next: 'q8'
                },
                {
                    id: 'q7_early_weaned',
                    icon: '⚠️',
                    text: 'Separated from mother/siblings before 8 weeks',
                    tag: 'poor_bite_inhibition',
                    next: 'q8'
                },
                {
                    id: 'q7_bottle_fed',
                    icon: '🍼',
                    text: 'Bottle-fed or orphaned kitten',
                    tag: 'no_bite_inhibition',
                    next: 'q8'
                },
                {
                    id: 'q7_rough_play',
                    icon: '👋',
                    text: 'Was allowed to play rough with hands as a kitten',
                    tag: 'trained_rough',
                    next: 'q8'
                },
                {
                    id: 'q7_unknown',
                    icon: '❓',
                    text: 'Rescue or unknown background',
                    tag: 'unknown_history',
                    next: 'q8'
                }
            ]
        },

        // ── Q8: Enrichment ──
        {
            id: 'q8',
            icon: '🎾',
            phase: 'Daily Life',
            phaseIcon: '🏠',
            title: 'How much interactive play does your cat get daily?',
            subtitle: 'Under-stimulated cats redirect their hunting energy into aggression',
            type: 'single',
            answers: [
                {
                    id: 'q8_none',
                    icon: '😴',
                    text: 'Very little — 0 to 5 minutes of interactive play',
                    tag: 'severely_understimulated',
                    next: 'q9'
                },
                {
                    id: 'q8_some',
                    icon: '🎯',
                    text: 'Some — 5 to 15 minutes total',
                    tag: 'understimulated',
                    next: 'q9'
                },
                {
                    id: 'q8_good',
                    icon: '😊',
                    text: '15 to 30 minutes, split into sessions',
                    tag: 'adequate_play',
                    next: 'q9'
                },
                {
                    id: 'q8_excellent',
                    icon: '🏃',
                    text: '30+ minutes of active play daily',
                    tag: 'well_stimulated',
                    next: 'q9'
                },
                {
                    id: 'q8_refuses',
                    icon: '🤔',
                    text: 'Cat doesn\'t engage with toys',
                    tag: 'play_refusal',
                    next: 'q9'
                }
            ]
        },

        // ── Q9: Household ──
        {
            id: 'q9',
            icon: '🏠',
            phase: 'Daily Life',
            phaseIcon: '🏠',
            title: 'What\'s your household situation like?',
            subtitle: 'Stress from the environment is a major aggression driver',
            type: 'single',
            answers: [
                {
                    id: 'q9_quiet',
                    icon: '🕊️',
                    text: 'Single cat, quiet household',
                    tag: 'low_stress_environment',
                    next: 'GENERATE'
                },
                {
                    id: 'q9_multi_cat',
                    icon: '🐱',
                    text: 'Multi-cat household (2 to 4 cats)',
                    tag: 'multi_cat',
                    next: 'GENERATE'
                },
                {
                    id: 'q9_crowded',
                    icon: '😰',
                    text: 'Many cats (5+) — crowded living situation',
                    tag: 'overcrowded',
                    next: 'GENERATE'
                },
                {
                    id: 'q9_dogs',
                    icon: '🐕',
                    text: 'Cats and dogs together',
                    tag: 'cats_dogs',
                    next: 'GENERATE'
                },
                {
                    id: 'q9_kids',
                    icon: '👶',
                    text: 'Young children in the home (under 5)',
                    tag: 'young_children',
                    next: 'GENERATE'
                },
                {
                    id: 'q9_recent_change',
                    icon: '🔄',
                    text: 'Recent major change (new baby, roommate, moved)',
                    tag: 'recent_disruption',
                    next: 'GENERATE'
                }
            ]
        }
    ],

    // ─────────────────────────────────────────────
    // SOLUTION GENERATION LOGIC
    // ─────────────────────────────────────────────
    generateSolutions(answers) {
        const tags = new Set(answers.map(a => a.tag).filter(Boolean));
        const solutionIds = new Set();

        // Primary aggression type (from Q2 — most important)
        if (tags.has('petting_induced'))    solutionIds.add('petting_induced');
        if (tags.has('play_aggression'))    solutionIds.add('play_aggression');
        if (tags.has('handling'))           solutionIds.add('handling_aggression');
        if (tags.has('food_aggression'))    solutionIds.add('food_aggression');
        if (tags.has('fear_based'))         solutionIds.add('fear_based');
        if (tags.has('inter_cat'))          solutionIds.add('inter_cat_aggression');
        if (tags.has('strangers'))          solutionIds.add('stranger_aggression');

        // Redirected or medical (random attacks)
        if (tags.has('redirected_or_medical')) {
            if (tags.has('sudden_onset')) {
                solutionIds.add('medical_neurological');
            } else {
                solutionIds.add('redirected_aggression');
            }
        }

        // Sudden onset always surfaces medical check
        if (tags.has('sudden_onset') && solutionIds.size > 0) {
            // Add medical as secondary if not already primary
            if (!solutionIds.has('medical_neurological')) {
                solutionIds.add('medical_neurological');
            }
        }

        // Vet overdue + aggression = surface pain check
        if ((tags.has('vet_overdue') || tags.has('vet_never')) &&
            !solutionIds.has('pain_related')) {
            solutionIds.add('pain_related');
        }

        // Play enrichment always added as secondary for understimulated cats
        if ((tags.has('severely_understimulated') || tags.has('understimulated')) &&
            !solutionIds.has('play_aggression')) {
            solutionIds.add('play_aggression');
        }

        // Fallback
        if (solutionIds.size === 0) {
            solutionIds.add('fear_based');
            solutionIds.add('play_aggression');
        }

        // Priority order
        const priority = [
            'pain_related',
            'medical_neurological',
            'petting_induced',
            'play_aggression',
            'redirected_aggression',
            'food_aggression',
            'fear_based',
            'inter_cat_aggression',
            'stranger_aggression',
            'handling_aggression'
        ];

        const sorted = priority.filter(id => solutionIds.has(id));
        const rest = [...solutionIds].filter(id => !priority.includes(id));
        return [...sorted, ...rest].slice(0, 3);
    }
};
