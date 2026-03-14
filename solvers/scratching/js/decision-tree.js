// decision-tree.js - Question Tree and Solution Determination Logic

// Question Tree (8 Questions)
const scratchingQuestions = [
    // Q1: Medical/Obsessive Screening
    {
        id: 'q1_medical',
        icon: '🚨',
        title: 'Is your cat showing any of these concerning behaviors?',
        subtitle: 'Some scratching can indicate medical or obsessive issues',
        options: [
            {
                text: 'Scratching obsessively until bleeding or creating wounds',
                value: 'obsessive',
                icon: '❌',
                emergency: true,
                emergencyMessage: 'Scratching to the point of injury may indicate a skin condition, allergies, parasites, or compulsive disorder. Please see your vet to rule out medical causes before treating as behavioral.'
            },
            {
                text: 'Excessive scratching with hair loss or skin irritation',
                value: 'skin_issue',
                icon: '⚠️',
                emergency: true,
                emergencyMessage: 'Skin irritation and hair loss from scratching usually indicates allergies, fleas, or skin infection. Please see your vet to address the medical issue first.'
            },
            {
                text: 'Normal scratching but destroying furniture',
                value: 'behavioral',
                icon: '✅'
            }
        ]
    },

    // Q2: What Surfaces Being Scratched
    {
        id: 'q2_surfaces',
        icon: '🛋️',
        title: 'What surfaces is your cat scratching?',
        subtitle: 'Different surfaces indicate different preferences',
        options: [
            {
                text: 'Sofa/couch arms or sides',
                value: 'sofa',
                icon: '🛋️'
            },
            {
                text: 'Carpet (floors or stairs)',
                value: 'carpet',
                icon: '📐'
            },
            {
                text: 'Doors and door frames',
                value: 'doors',
                icon: '🚪'
            },
            {
                text: 'Curtains or drapes',
                value: 'curtains',
                icon: '🪟'
            },
            {
                text: 'Multiple surfaces (everything!)',
                value: 'multiple',
                icon: '😿'
            }
        ]
    },

    // Q3: Scratching Post Availability
    {
        id: 'q3_posts',
        icon: '🪵',
        title: 'Do you have scratching posts/pads for your cat?',
        subtitle: 'Availability and usage matter',
        options: [
            {
                text: 'No scratching posts at all',
                value: 'none',
                icon: '❌'
            },
            {
                text: 'Yes, but cat ignores them completely',
                value: 'ignores',
                icon: '😾'
            },
            {
                text: 'Yes, cat uses them sometimes but still scratches furniture',
                value: 'sometimes',
                icon: '⚠️'
            },
            {
                text: 'Yes, cat uses posts but they\'re worn out or unstable',
                value: 'worn_out',
                icon: '🔧'
            }
        ]
    },

    // Q4: Material Preference
    {
        id: 'q4_material',
        icon: '🧶',
        title: 'What material does your cat seem to prefer scratching?',
        subtitle: 'Material preference reveals what posts to provide',
        options: [
            {
                text: 'Fabric (sofa, curtains, carpet)',
                value: 'fabric',
                icon: '🛋️'
            },
            {
                text: 'Rough textures (carpet, sisal rope)',
                value: 'rough',
                icon: '🪢'
            },
            {
                text: 'Smooth vertical surfaces (doors, walls)',
                value: 'smooth_vertical',
                icon: '🚪'
            },
            {
                text: 'Cardboard (if given cardboard scratchers)',
                value: 'cardboard',
                icon: '📦'
            },
            {
                text: 'Not sure - haven\'t offered options',
                value: 'unknown',
                icon: '❓'
            }
        ]
    },

    // Q5: Location Pattern
    {
        id: 'q5_location',
        icon: '📍',
        title: 'Where is your cat scratching most often?',
        subtitle: 'Location reveals motivation',
        options: [
            {
                text: 'Near doors (entry/exit points)',
                value: 'doors',
                icon: '🚪'
            },
            {
                text: 'In main living areas where family gathers',
                value: 'social',
                icon: '👥'
            },
            {
                text: 'Right after waking up (stretching spots)',
                value: 'stretching',
                icon: '😴'
            },
            {
                text: 'Where they can see out windows',
                value: 'windows',
                icon: '🪟'
            },
            {
                text: 'Random spots throughout house',
                value: 'random',
                icon: '🎲'
            }
        ]
    },

    // Q6: Timing/Trigger
    {
        id: 'q6_timing',
        icon: '⏰',
        title: 'When does your cat scratch furniture most?',
        subtitle: 'Timing helps identify triggers',
        options: [
            {
                text: 'After waking from sleep/nap',
                value: 'after_sleep',
                icon: '😴'
            },
            {
                text: 'When I arrive home or when guests visit',
                value: 'excitement',
                icon: '🎉'
            },
            {
                text: 'When seeking attention or wanting to play',
                value: 'attention',
                icon: '🎾'
            },
            {
                text: 'All throughout the day (no specific pattern)',
                value: 'constant',
                icon: '🔄'
            },
            {
                text: 'When stressed or anxious',
                value: 'stress',
                icon: '😰'
            }
        ]
    },

    // Q7: Cat's Age
    {
        id: 'q7_age',
        icon: '🐱',
        title: 'How old is your cat?',
        subtitle: 'Age affects training approach',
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
                text: 'Adult (3-10 years)',
                value: 'adult',
                icon: '😸'
            },
            {
                text: 'Senior (10+ years) - new behavior',
                value: 'senior_new',
                icon: '😿'
            },
            {
                text: 'Senior (10+ years) - always done this',
                value: 'senior_chronic',
                icon: '😺'
            }
        ]
    },

    // Q8: Multi-Cat Household
    {
        id: 'q8_multicat',
        icon: '🐈🐈‍⬛',
        title: 'Do you have multiple cats?',
        subtitle: 'Competition affects scratching behavior',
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
                text: '2+ cats - some territorial tension',
                value: 'tension',
                icon: '😾😿'
            },
            {
                text: '3+ cats - multi-cat household',
                value: 'multicat',
                icon: '🐱🐱🐱'
            }
        ]
    }
];

// Solution Determination Function
function determineSolution(answers) {
    console.log('Determining solution for answers:', answers);

    // Extract answer values for easier access
    const surface = answers.q2_surfaces?.value;
    const posts = answers.q3_posts?.value;
    const material = answers.q4_material?.value;
    const location = answers.q5_location?.value;
    const timing = answers.q6_timing?.value;
    const age = answers.q7_age?.value;
    const multicat = answers.q8_multicat?.value;

    // Decision Logic

    // If no posts at all
    if (posts === 'none') {
        return 'no_posts_basic';
    }

    // If kitten
    if (age === 'kitten') {
        return 'kitten_training';
    }

    // If senior with new behavior
    if (age === 'senior_new') {
        return 'senior_medical_check';
    }

    // If territorial/multi-cat tension
    if (multicat === 'tension' && location === 'doors') {
        return 'territorial_marking';
    }

    // If attention-seeking
    if (timing === 'attention') {
        return 'attention_seeking';
    }

    // If stress-related
    if (timing === 'stress') {
        return 'stress_reduction';
    }

    // If cat ignores posts - wrong type/location
    if (posts === 'ignores') {
        return 'wrong_post_type';
    }

    // If posts worn out
    if (posts === 'worn_out') {
        return 'replace_upgrade_posts';
    }

    // If carpet preference
    if (material === 'rough' || surface === 'carpet') {
        return 'carpet_preference';
    }

    // If cardboard preference
    if (material === 'cardboard') {
        return 'cardboard_preference';
    }

    // If door/vertical preference
    if (surface === 'doors' || material === 'smooth_vertical') {
        return 'vertical_preference';
    }

    // If stretching behavior
    if (timing === 'after_sleep' || location === 'stretching') {
        return 'stretching_behavior';
    }

    // Default: comprehensive solution
    return 'comprehensive_solution';
}
