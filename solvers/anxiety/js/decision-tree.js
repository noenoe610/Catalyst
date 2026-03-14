// decision-tree.js - Question Tree and Solution Determination Logic for Anxiety/Stress

// Question Tree (10 Questions)
const anxietyQuestions = [
    // Q1: Emergency Screening
    {
        id: 'q1_emergency',
        icon: '🚨',
        title: 'Is your cat showing any of these severe symptoms?',
        subtitle: 'Some stress symptoms require immediate veterinary care',
        options: [
            {
                text: 'Not eating for 24+ hours',
                value: 'not_eating',
                icon: '❌',
                emergency: true,
                emergencyMessage: 'Cats can develop hepatic lipidosis (fatty liver disease) if not eating for 48-72 hours. This is life-threatening. Please see your vet immediately to rule out medical causes and get appetite stimulants if needed.'
            },
            {
                text: 'Self-mutilation (pulling out fur to create wounds, excessive licking until bleeding)',
                value: 'self_harm',
                icon: '🩸',
                emergency: true,
                emergencyMessage: 'Self-harm behavior indicates severe distress or possible medical issues (skin allergies, parasites, pain). Please see your vet immediately to rule out medical causes before treating as behavioral.'
            },
            {
                text: 'Extreme aggression toward people or other pets (dangerous behavior)',
                value: 'dangerous_aggression',
                icon: '😾',
                emergency: true,
                emergencyMessage: 'Dangerous aggression can indicate pain, neurological issues, or severe fear. Please see your vet to rule out medical causes, and consider consulting a veterinary behaviorist for safety.'
            },
            {
                text: 'Showing stress behaviors but not severely dangerous',
                value: 'manageable',
                icon: '✅'
            }
        ]
    },

    // Q2: Primary Stress Behaviors
    {
        id: 'q2_behaviors',
        icon: '📋',
        title: 'What stress behaviors is your cat showing? (Select most prominent)',
        subtitle: 'Different behaviors indicate different types of anxiety',
        options: [
            {
                text: 'Over-grooming (licking excessively, creating bald patches)',
                value: 'overgrooming',
                icon: '😿'
            },
            {
                text: 'Hiding constantly (won\'t come out, avoids interaction)',
                value: 'hiding',
                icon: '📦'
            },
            {
                text: 'Decreased appetite (eating less or being picky)',
                value: 'appetite_loss',
                icon: '🍽️'
            },
            {
                text: 'Inappropriate elimination (urinating/defecating outside litter box)',
                value: 'elimination',
                icon: '🚽'
            },
            {
                text: 'Increased aggression or irritability',
                value: 'aggression',
                icon: '😾'
            },
            {
                text: 'Excessive vocalization (crying, yowling)',
                value: 'vocalization',
                icon: '🗣️'
            },
            {
                text: 'Compulsive behaviors (pacing, tail chasing, excessive scratching)',
                value: 'compulsive',
                icon: '🔄'
            },
            {
                text: 'Multiple behaviors listed above',
                value: 'multiple',
                icon: '😰'
            }
        ]
    },

    // Q3: Duration
    {
        id: 'q3_duration',
        icon: '⏰',
        title: 'How long has your cat been showing these stress behaviors?',
        subtitle: 'Duration helps determine treatment approach',
        options: [
            {
                text: 'Just started (within last week)',
                value: 'acute',
                icon: '🆕'
            },
            {
                text: '1-4 weeks',
                value: 'recent',
                icon: '📅'
            },
            {
                text: '1-3 months',
                value: 'ongoing',
                icon: '📆'
            },
            {
                text: '3-6 months',
                value: 'prolonged',
                icon: '⏳'
            },
            {
                text: '6+ months or years (chronic)',
                value: 'chronic',
                icon: '📊'
            }
        ]
    },

    // Q4: Identified Stressors
    {
        id: 'q4_stressors',
        icon: '🎯',
        title: 'What recent changes or stressors have occurred?',
        subtitle: 'Identifying triggers is key to treatment',
        options: [
            {
                text: 'New pet added to household',
                value: 'new_pet',
                icon: '🐕'
            },
            {
                text: 'Moved to new home or renovations',
                value: 'move',
                icon: '🏠'
            },
            {
                text: 'New baby or family member',
                value: 'new_person',
                icon: '👶'
            },
            {
                text: 'Change in schedule (owner gone more/less)',
                value: 'schedule_change',
                icon: '⏰'
            },
            {
                text: 'Loss of companion pet or person',
                value: 'loss',
                icon: '💔'
            },
            {
                text: 'Multi-cat conflict or tension',
                value: 'cat_conflict',
                icon: '🐈🐈‍⬛'
            },
            {
                text: 'Outdoor cats visible through windows',
                value: 'outdoor_cats',
                icon: '🪟'
            },
            {
                text: 'Loud noises or construction',
                value: 'noise',
                icon: '🔊'
            },
            {
                text: 'Medical issue or vet visit',
                value: 'medical',
                icon: '🏥'
            },
            {
                text: 'No obvious changes',
                value: 'unknown',
                icon: '❓'
            }
        ]
    },

    // Q5: Medical Rule-Out
    {
        id: 'q5_medical',
        icon: '🏥',
        title: 'Has your cat been examined by a vet recently?',
        subtitle: 'Medical issues must be ruled out before treating as behavioral',
        options: [
            {
                text: 'Yes, within last 3 months - vet found medical issue being treated',
                value: 'medical_found',
                icon: '💊'
            },
            {
                text: 'Yes, within last 3 months - vet found nothing medical',
                value: 'cleared',
                icon: '✅'
            },
            {
                text: 'No, hasn\'t been to vet for this issue yet',
                value: 'not_seen',
                icon: '⚠️'
            },
            {
                text: 'Yes, but more than 6 months ago',
                value: 'outdated',
                icon: '📅'
            }
        ]
    },

    // Q6: Multi-Cat Household
    {
        id: 'q6_multicat',
        icon: '🐈🐈‍⬛',
        title: 'Do you have multiple cats?',
        subtitle: 'Multi-cat dynamics significantly affect stress levels',
        options: [
            {
                text: 'Single cat household',
                value: 'single',
                icon: '🐱'
            },
            {
                text: '2 cats - they get along well',
                value: 'two_peaceful',
                icon: '😺😺'
            },
            {
                text: '2 cats - some tension but not fighting',
                value: 'two_tension',
                icon: '😿😾'
            },
            {
                text: '2 cats - actively fighting or one bullying the other',
                value: 'two_conflict',
                icon: '😾😾'
            },
            {
                text: '3+ cats - mostly peaceful',
                value: 'multi_peaceful',
                icon: '🐱🐱🐱'
            },
            {
                text: '3+ cats - tension or resource competition',
                value: 'multi_tension',
                icon: '😿😿😿'
            }
        ]
    },

    // Q7: Environmental Enrichment
    {
        id: 'q7_enrichment',
        icon: '🎾',
        title: 'How would you describe your cat\'s daily enrichment and activity?',
        subtitle: 'Boredom and understimulation worsen anxiety',
        options: [
            {
                text: 'Excellent - daily play, puzzle feeders, window access, vertical territory',
                value: 'excellent',
                icon: '⭐'
            },
            {
                text: 'Good - regular play and some enrichment',
                value: 'good',
                icon: '✅'
            },
            {
                text: 'Moderate - occasional play, basic setup',
                value: 'moderate',
                icon: '👍'
            },
            {
                text: 'Minimal - little play, few toys, not much stimulation',
                value: 'minimal',
                icon: '⚠️'
            },
            {
                text: 'None - cat has no toys, no play, alone most of the day',
                value: 'none',
                icon: '❌'
            }
        ]
    },

    // Q8: Cat's Age
    {
        id: 'q8_age',
        icon: '🐱',
        title: 'How old is your cat?',
        subtitle: 'Age affects anxiety causes and treatment',
        options: [
            {
                text: 'Kitten (under 6 months)',
                value: 'kitten',
                icon: '🐱'
            },
            {
                text: 'Young adult (6 months - 3 years)',
                value: 'young',
                icon: '😺'
            },
            {
                text: 'Adult (3-7 years)',
                value: 'adult',
                icon: '😸'
            },
            {
                text: 'Mature (7-10 years)',
                value: 'mature',
                icon: '😺'
            },
            {
                text: 'Senior (10+ years)',
                value: 'senior',
                icon: '😿'
            }
        ]
    },

    // Q9: Personality/Background
    {
        id: 'q9_personality',
        icon: '💭',
        title: 'How would you describe your cat\'s personality and background?',
        subtitle: 'Baseline temperament affects stress response',
        options: [
            {
                text: 'Always been anxious/fearful since adoption',
                value: 'always_anxious',
                icon: '😰'
            },
            {
                text: 'Used to be confident, recently became anxious',
                value: 'changed',
                icon: '🔄'
            },
            {
                text: 'Generally confident but stressed by specific things',
                value: 'situational',
                icon: '🎯'
            },
            {
                text: 'Rescue/shelter cat with unknown history',
                value: 'rescue',
                icon: '🏠'
            },
            {
                text: 'Feral or semi-feral background',
                value: 'feral',
                icon: '🌲'
            },
            {
                text: 'Bottle-fed or orphaned kitten (raised by humans)',
                value: 'bottle_fed',
                icon: '🍼'
            }
        ]
    },

    // Q10: Living Environment
    {
        id: 'q10_environment',
        icon: '🏠',
        title: 'Describe your living environment',
        subtitle: 'Environment impacts stress levels',
        options: [
            {
                text: 'Quiet household, predictable routine',
                value: 'quiet',
                icon: '🤫'
            },
            {
                text: 'Active household with children',
                value: 'kids',
                icon: '👶'
            },
            {
                text: 'Frequent visitors or social gatherings',
                value: 'social',
                icon: '👥'
            },
            {
                text: 'Noisy environment (traffic, construction, neighbors)',
                value: 'noisy',
                icon: '🔊'
            },
            {
                text: 'Small space (studio/1-bedroom apartment)',
                value: 'small',
                icon: '🏢'
            },
            {
                text: 'Large space with multiple rooms',
                value: 'large',
                icon: '🏡'
            },
            {
                text: 'Chaotic or unpredictable schedule',
                value: 'chaotic',
                icon: '🌀'
            }
        ]
    }
];

// Solution Determination Function
function determineSolution(answers) {
    console.log('Determining solution for answers:', answers);

    // Extract answer values
    const behavior = answers.q2_behaviors?.value;
    const duration = answers.q3_duration?.value;
    const stressor = answers.q4_stressors?.value;
    const medical = answers.q5_medical?.value;
    const multicat = answers.q6_multicat?.value;
    const enrichment = answers.q7_enrichment?.value;
    const age = answers.q8_age?.value;
    const personality = answers.q9_personality?.value;
    const environment = answers.q10_environment?.value;

    // CRITICAL: Medical rule-out
    if (medical === 'not_seen' || medical === 'outdated') {
        return 'vet_visit_required';
    }

    // Over-grooming specific
    if (behavior === 'overgrooming') {
        return 'overgrooming_protocol';
    }

    // Multi-cat conflict
    if (multicat.includes('conflict') || multicat.includes('tension') || stressor === 'cat_conflict') {
        return 'multicat_stress';
    }

    // New pet stressor
    if (stressor === 'new_pet') {
        return 'new_pet_adjustment';
    }

    // Move/relocation stress
    if (stressor === 'move') {
        return 'relocation_stress';
    }

    // Loss/grief
    if (stressor === 'loss') {
        return 'grief_support';
    }

    // Outdoor cat stress
    if (stressor === 'outdoor_cats') {
        return 'outdoor_cat_stress';
    }

    // Noise phobia
    if (stressor === 'noise' || environment === 'noisy') {
        return 'noise_anxiety';
    }

    // Schedule change / separation anxiety indicators
    if (stressor === 'schedule_change') {
        return 'schedule_change_adaptation';
    }

    // Chronic anxiety (6+ months)
    if (duration === 'chronic') {
        return 'chronic_anxiety_management';
    }

    // Severe understimulation
    if (enrichment === 'none' || enrichment === 'minimal') {
        return 'enrichment_deficit';
    }

    // Senior cat anxiety (may be cognitive dysfunction)
    if (age === 'senior' && personality === 'changed') {
        return 'senior_anxiety';
    }

    // Fearful/anxious personality (always been this way)
    if (personality === 'always_anxious' || personality === 'feral') {
        return 'fearful_cat_confidence';
    }

    // Hiding behavior
    if (behavior === 'hiding') {
        return 'hiding_protocol';
    }

    // Multiple behaviors (generalized anxiety)
    if (behavior === 'multiple') {
        return 'generalized_anxiety';
    }

    // Default: General stress reduction
    return 'general_stress_reduction';
}
