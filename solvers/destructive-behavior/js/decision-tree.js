// CATALYST - Destructive Behavior Solver - Decision Tree
const DECISION_TREE = {
    questions: [
        { id: 'q1', icon: '🚨', phase: 'Type of Destruction', phaseIcon: '🔍',
          title: 'What type of destructive behavior is happening?',
          subtitle: 'Some behaviors indicate medical issues or safety hazards',
          type: 'single',
          answers: [
            { id: 'q1_pica', icon: '🍴', text: 'Eating non-food items — plastic, fabric, rubber, plants', tag: 'pica', next: 'q8' },
            { id: 'q1_cords', icon: '⚡', text: 'Chewing electrical cords', tag: 'cords', flag: 'SAFETY', next: 'SOLUTION', solutionIds: ['cord_safety','boredom_destruction'] },
            { id: 'q1_fabric', icon: '🧶', text: 'Wool-sucking or fabric chewing', tag: 'fabric', next: 'q9' },
            { id: 'q1_knocking', icon: '💥', text: 'Knocking things off surfaces', tag: 'knocking', next: 'q2' },
            { id: 'q1_general', icon: '🌀', text: 'Multiple types of destruction', tag: 'general', next: 'q2' }
          ]
        },
        { id: 'q2', icon: '💥', phase: 'Specific Behaviors', phaseIcon: '🔍',
          title: 'What is your cat destroying? (Multi-select)',
          subtitle: 'Select all that apply', type: 'multi',
          answers: [
            { id: 'q2_knock', icon: '📦', text: 'Knocking objects off counters/shelves', tag: 'knock' },
            { id: 'q2_plants', icon: '🌿', text: 'Chewing on plants', tag: 'plants' },
            { id: 'q2_paper', icon: '📄', text: 'Shredding toilet paper/paper towels', tag: 'paper' },
            { id: 'q2_cabinets', icon: '🚪', text: 'Opening cabinets/drawers', tag: 'cabinets' }
          ],
          next: 'q3'
        },
        { id: 'q3', icon: '⏰', phase: 'Pattern Analysis', phaseIcon: '📊',
          title: 'When does the destructive behavior happen?',
          subtitle: 'Timing reveals the cause', type: 'single',
          answers: [
            { id: 'q3_away', icon: '🏢', text: 'When I\'m away at work', tag: 'boredom', next: 'q4' },
            { id: 'q3_home', icon: '👀', text: 'When I\'m home but not paying attention', tag: 'attention', next: 'q4' },
            { id: 'q3_night', icon: '🌙', text: 'Late evening or night', tag: 'energy', next: 'q4' },
            { id: 'q3_random', icon: '❓', text: 'No clear pattern', tag: 'random', next: 'q4' }
          ]
        },
        { id: 'q4', icon: '🐱', phase: 'Cat Profile', phaseIcon: '🐱',
          title: 'How old is your cat?',
          subtitle: 'Age affects destructive behavior', type: 'single',
          answers: [
            { id: 'q4_kitten', icon: '🐣', text: 'Kitten under 1 year', tag: 'kitten', next: 'q5' },
            { id: 'q4_young', icon: '⚡', text: 'Young adult 1-3 years', tag: 'young', next: 'q5' },
            { id: 'q4_adult', icon: '😺', text: 'Adult 3-7 years', tag: 'adult', next: 'q5' },
            { id: 'q4_senior', icon: '👴', text: 'Senior 7+ years', tag: 'senior', next: 'q5' }
          ]
        },
        { id: 'q5', icon: '🎾', phase: 'Daily Routine', phaseIcon: '📋',
          title: 'How much structured play does your cat get daily?',
          subtitle: 'Boredom is the #1 cause of destruction', type: 'single',
          answers: [
            { id: 'q5_none', icon: '😔', text: 'Little to none', tag: 'no_play', next: 'q7' },
            { id: 'q5_some', icon: '🎯', text: '5-15 minutes daily', tag: 'low_play', next: 'q7' },
            { id: 'q5_good', icon: '✅', text: '15-30 minutes daily', tag: 'adequate_play', next: 'q7' },
            { id: 'q5_excellent', icon: '⭐', text: '30+ minutes across multiple sessions', tag: 'high_play', next: 'q7' }
          ]
        },
        { id: 'q7', icon: '🏠', phase: 'Environment', phaseIcon: '🌍',
          title: 'What enrichment does your cat have? (Multi-select)',
          subtitle: 'More enrichment = less destruction', type: 'multi',
          answers: [
            { id: 'q7_window', icon: '🪟', text: 'Window perches with outside view', tag: 'has_window' },
            { id: 'q7_puzzles', icon: '🧩', text: 'Food puzzles/slow feeders', tag: 'has_puzzles' },
            { id: 'q7_vertical', icon: '🌲', text: 'Cat trees/vertical space', tag: 'has_vertical' },
            { id: 'q7_little', icon: '😔', text: 'Very little enrichment', tag: 'low_enrichment' }
          ],
          next: 'GENERATE'
        },
        { id: 'q8', icon: '🍴', phase: 'Pica Assessment', phaseIcon: '🚨',
          title: 'What is your cat eating?',
          subtitle: 'Pica can be dangerous', type: 'single',
          answers: [
            { id: 'q8_fabric', icon: '🧶', text: 'Fabric — wool, cotton, socks', tag: 'fabric_pica', next: 'q9' },
            { id: 'q8_plastic', icon: '🛍️', text: 'Plastic bags or packaging', tag: 'plastic_pica', next: 'SOLUTION', solutionIds: ['pica_emergency'] },
            { id: 'q8_rubber', icon: '⚠️', text: 'Rubber bands or hair ties', tag: 'rubber_pica', flag: 'URGENT', next: 'SOLUTION', solutionIds: ['pica_emergency'] },
            { id: 'q8_plants', icon: '🌿', text: 'Houseplants', tag: 'plant_eating', next: 'SOLUTION', solutionIds: ['plant_destruction'] }
          ]
        },
        { id: 'q9', icon: '🎭', phase: 'Breed Check', phaseIcon: '🐱',
          title: 'What breed is your cat?',
          subtitle: 'Some breeds prone to wool-sucking', type: 'single',
          answers: [
            { id: 'q9_oriental', icon: '🗣️', text: 'Siamese, Burmese, Tonkinese, or Oriental', tag: 'oriental', next: 'SOLUTION', solutionIds: ['wool_sucking','boredom_destruction'] },
            { id: 'q9_birman', icon: '😺', text: 'Birman', tag: 'birman', next: 'SOLUTION', solutionIds: ['wool_sucking','boredom_destruction'] },
            { id: 'q9_other', icon: '🐱', text: 'Domestic shorthair or mixed breed', tag: 'domestic', next: 'SOLUTION', solutionIds: ['wool_sucking','boredom_destruction'] }
          ]
        }
    ],
    generateSolutions(answers) {
        const tags = new Set(answers.map(a => a.tag).filter(Boolean));
        const ids = new Set();
        
        if (tags.has('knock')) ids.add('counter_surfing');
        if (tags.has('plants')) ids.add('plant_destruction');
        if (tags.has('paper')) ids.add('paper_shredding');
        if (tags.has('cabinets')) ids.add('cabinet_opening');
        
        if (tags.has('no_play') || tags.has('low_play') || tags.has('boredom')) {
            ids.add('boredom_destruction');
        }
        
        if (ids.size === 0) ids.add('boredom_destruction');
        
        const priority = ['pica_emergency','cord_safety','wool_sucking','counter_surfing','plant_destruction','paper_shredding','cabinet_opening','boredom_destruction'];
        return priority.filter(id => ids.has(id)).slice(0, 3);
    }
};
