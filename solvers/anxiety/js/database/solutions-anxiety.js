// solutions-anxiety.js - Solution Content Database for Anxiety/Stress

const anxietySolutions = {
    // Solution 1: Vet Visit Required
    'vet_visit_required': {
        title: 'Veterinary Examination Required First',
        subtitle: 'Medical causes must be ruled out before treating as behavioral',
        sections: [
            {
                icon: '🏥',
                title: 'Why Vet Visit is Essential',
                content: 'Stress behaviors (hiding, over-grooming, appetite loss, elimination issues) can all indicate underlying medical problems. Pain, thyroid issues, kidney disease, dental problems, and many other conditions cause symptoms that look like "stress." Without ruling out medical causes first, you could miss a treatable disease.'
            },
            {
                icon: '🔍',
                title: 'What Vet Should Check',
                list: [
                    '<strong>Physical exam:</strong> Check for pain, dental disease, skin issues',
                    '<strong>Blood work:</strong> Thyroid function (hyperthyroidism common in cats, causes anxiety-like symptoms), kidney/liver function, blood sugar',
                    '<strong>Urinalysis:</strong> If inappropriate elimination - rule out UTI, crystals, bladder infection',
                    '<strong>Fecal exam:</strong> Parasites can cause stress behaviors',
                    '<strong>Behavior history:</strong> Describe all symptoms in detail to vet'
                ]
            },
            {
                icon: '📋',
                title: 'After Vet Clearance',
                content: 'Once your vet has ruled out medical causes and confirmed the behaviors are stress-related, return to this solver and restart with that information. Your vet may also prescribe anti-anxiety medication if stress is severe, which can be used alongside behavioral interventions.'
            }
        ]
    },

    // Solution 2: Over-Grooming Protocol
    'overgrooming_protocol': {
        title: 'Over-Grooming (Psychogenic Alopecia) Solution',
        subtitle: 'Comprehensive protocol to stop excessive licking and restore fur',
        sections: [
            {
                icon: '🔍',
                title: 'Understanding Over-Grooming',
                content: 'Over-grooming (licking to create bald patches) is often anxiety-driven but can also be medical. Common causes: allergies, fleas, pain, skin infections, or stress. If vet has cleared medical causes, this is psychogenic alopecia - a compulsive behavior triggered by stress.'
            },
            {
                icon: '🎯',
                title: 'Identify and Remove Stressors',
                list: [
                    '<strong>Multi-cat conflict:</strong> Separate resources, add litter boxes (n+1 rule), vertical territory',
                    '<strong>Outdoor cats visible:</strong> Block windows with film, close blinds, move furniture away from windows',
                    '<strong>Routine changes:</strong> Re-establish predictable schedule (feed/play same times daily)',
                    '<strong>Boredom:</strong> Increase enrichment (see below)'
                ]
            },
            {
                icon: '🛑',
                title: 'Interrupt Grooming Cycle',
                list: [
                    '<strong>Redirect when you see grooming:</strong> Toss toy, initiate play, offer puzzle feeder',
                    '<strong>Do NOT punish:</strong> No spray bottles, no yelling (increases anxiety)',
                    '<strong>Provide alternative:</strong> Soft blanket to knead, brush cat gently (satisfies grooming urge)',
                    '<strong>E-collar (cone) if severe:</strong> Only if self-harming, allows skin to heal, breaks habit loop (2-4 weeks)'
                ]
            },
            {
                icon: '🎾',
                title: 'Increase Enrichment',
                list: [
                    '<strong>Daily play:</strong> 20-30 min wand toy play, tire cat out',
                    '<strong>Food puzzles:</strong> Every meal - Doc & Phoebe\'s feeders, treat balls',
                    '<strong>Window perches:</strong> Bird feeders outside = Cat TV',
                    '<strong>Vertical territory:</strong> Cat trees, shelves, high spaces',
                    '<strong>Rotate toys:</strong> Keep novelty high'
                ]
            },
            {
                icon: '💊',
                title: 'Calming Aids',
                list: [
                    '<strong>Feliway Classic diffuser:</strong> Plug in cat\'s main area, use 4-6 weeks minimum',
                    '<strong>Zylkene (alpha-casozepine):</strong> Natural supplement, 75-150mg daily for 4-8 weeks, very safe',
                    '<strong>Solliquin or Composure Pro:</strong> L-theanine based alternatives',
                    '<strong>Prescription medication if severe:</strong> Prozac (fluoxetine) most effective for over-grooming, takes 4-6 weeks to work, discuss with vet'
                ]
            },
            {
                icon: '⏱️',
                title: 'Timeline Expectations',
                content: '<strong>Week 1-2:</strong> Identify stressors, start calming aids, interrupt grooming. <strong>Week 3-4:</strong> Grooming should decrease if stressor removed. <strong>Week 6-8:</strong> Noticeable fur regrowth. <strong>Month 3:</strong> Significant improvement. Full recovery can take 3-6 months.'
            }
        ]
    },

    // Solution 3: Multi-Cat Stress
    'multicat_stress': {
        title: 'Multi-Cat Household Stress Management',
        subtitle: 'Reduce tension and create harmony between cats',
        sections: [
            {
                icon: '🎯',
                title: 'Resource Distribution (Critical)',
                list: [
                    '<strong>Litter boxes:</strong> Number of cats + 1 (3 cats = 4 boxes), different locations, scoop 2x daily',
                    '<strong>Food/water bowls:</strong> Multiple stations, cats can eat without seeing each other',
                    '<strong>Scratching posts:</strong> Number of cats + 1, spread throughout home',
                    '<strong>Vertical territory:</strong> Cat trees at different heights, shelves, escape routes',
                    '<strong>Hiding spots:</strong> Boxes, cat caves, under furniture - every cat needs safe space'
                ]
            },
            {
                icon: '🧘',
                title: 'Reduce Competition & Tension',
                list: [
                    '<strong>Feliway MultiCat diffuser:</strong> Specifically for multi-cat conflict, plug in main areas',
                    '<strong>Separate play sessions:</strong> Each cat gets individual attention daily (15 min)',
                    '<strong>Feed separately:</strong> Different rooms or times, prevents food aggression',
                    '<strong>Create territory zones:</strong> Each cat has "their" space (room, floor level, etc.)'
                ]
            },
            {
                icon: '🔄',
                title: 'If Cats Are Fighting',
                content: 'Severe aggression may require complete reintroduction using the Multi-Cat Introduction protocol. Separate cats in different rooms, restart slow introduction process (scent swapping, visual contact through barrier, supervised meetings). This can take 8-12 weeks but is necessary for safety.'
            },
            {
                icon: '⏰',
                title: 'Timeline',
                content: '<strong>Week 1-2:</strong> Add resources, start Feliway. <strong>Week 3-4:</strong> Tension should decrease. <strong>Month 2-3:</strong> Peaceful coexistence established. Some cats never become "friends" but can learn to tolerate each other.'
            }
        ]
    },

    // Solution 4: General Stress Reduction
    'general_stress_reduction': {
        title: 'Comprehensive Stress Reduction Protocol',
        subtitle: 'Multi-pronged approach to reduce anxiety',
        sections: [
            {
                icon: '🏠',
                title: 'Create Safe Spaces',
                list: [
                    '<strong>Safe room:</strong> Quiet room with litter, food, water, hiding spots where cat can retreat',
                    '<strong>High perches:</strong> Cats feel secure when elevated - cat trees, shelves, top of bookcases',
                    '<strong>Hiding spots:</strong> Cardboard boxes, cat caves, space under bed',
                    '<strong>Vertical escape routes:</strong> Cat can jump up/away from stressors'
                ]
            },
            {
                icon: '🎾',
                title: 'Daily Enrichment (Essential)',
                list: [
                    '<strong>Structured play:</strong> 15-30 min daily with wand toys (mimics hunting)',
                    '<strong>Puzzle feeders:</strong> Mental stimulation + slows eating',
                    '<strong>Window access:</strong> Bird feeders outside, cat perches',
                    '<strong>Scent enrichment:</strong> Catnip, silvervine, safe herbs (rotate weekly)',
                    '<strong>Novel toys:</strong> Rotate toys every few days for novelty'
                ]
            },
            {
                icon: '📅',
                title: 'Predictable Routine',
                list: [
                    '<strong>Feed at same times daily:</strong> Breakfast and dinner at consistent times',
                    '<strong>Play schedule:</strong> Same times each day if possible',
                    '<strong>Your schedule:</strong> Minimize changes, maintain consistency',
                    '<strong>Avoid surprises:</strong> Warn guests to be calm, no loud noises'
                ]
            },
            {
                icon: '💨',
                title: 'Calming Aids',
                list: [
                    '<strong>Feliway Classic:</strong> Synthetic pheromone, plug in main living area, use 4-6 weeks',
                    '<strong>Calming music:</strong> "Through a Cat\'s Ear" album, classical music',
                    '<strong>Supplements:</strong> Zylkene (75-150mg daily) or Solliquin, give 4-8 weeks trial',
                    '<strong>Prescription meds if severe:</strong> Prozac, gabapentin - discuss with vet'
                ]
            },
            {
                icon: '⏱️',
                title: 'Timeline',
                content: '<strong>Week 1-2:</strong> Implement changes, start calming aids. <strong>Week 3-4:</strong> Notice improvement in stress behaviors. <strong>Month 2:</strong> Significant reduction in anxiety. <strong>Month 3+:</strong> Stable, calm cat. Maintain enrichment and routine long-term.'
            }
        ]
    },

    // Solution 5: Enrichment Deficit
    'enrichment_deficit': {
        title: 'Enrichment Overhaul - Understimulation Fix',
        subtitle: 'Your cat needs MORE to do - here\'s the complete plan',
        sections: [
            {
                icon: '❗',
                title: 'Why This Matters',
                content: 'Cats are hunters. Without outlets for their natural behaviors (hunting, exploring, climbing, playing), they become stressed, anxious, and develop behavioral problems. Boredom isn\'t just "inconvenient" - it\'s a welfare issue that causes suffering. The solution: give them a rich, stimulating environment.'
            },
            {
                icon: '🎯',
                title: 'Daily Play (Non-Negotiable)',
                list: [
                    '<strong>30 minutes daily minimum:</strong> Split into 2-3 sessions (15 min morning, 15 min evening)',
                    '<strong>Wand toys:</strong> Da Bird, Cat Dancer, fishing pole style - simulate prey',
                    '<strong>Hunt sequence:</strong> Stalk (slow), chase (fast), pounce (catch), "kill" (let cat "win")',
                    '<strong>End with success:</strong> Cat catches toy, feels satisfied',
                    '<strong>Before meals:</strong> Hunt → eat mimics natural cycle'
                ]
            },
            {
                icon: '🍽️',
                title: 'Food Enrichment',
                list: [
                    '<strong>NEVER free-feed:</strong> Use puzzle feeders for ALL meals',
                    '<strong>Doc & Phoebe\'s Indoor Hunting Feeders:</strong> Hide around house, cat "hunts" meals',
                    '<strong>Treat balls/puzzles:</strong> SlimCat, Catit Food Tree, Kong Wobbler',
                    '<strong>DIY:</strong> Hide kibble in egg cartons, toilet paper rolls, cardboard boxes',
                    '<strong>Slow feeders:</strong> If puzzle too difficult, start with slow-feeder bowls'
                ]
            },
            {
                icon: '🪟',
                title: 'Environmental Enrichment',
                list: [
                    '<strong>Window perches:</strong> At EVERY window, install bird feeders outside = Cat TV',
                    '<strong>Cat trees:</strong> Multiple levels, sturdy, near windows',
                    '<strong>Wall-mounted shelves:</strong> Create "cat highways" high on walls',
                    '<strong>Cardboard boxes:</strong> Simple but effective - cats love boxes',
                    '<strong>Tunnels:</strong> Fabric tunnels for running through',
                    '<strong>Paper bags:</strong> Remove handles, let cat explore'
                ]
            },
            {
                icon: '🌿',
                title: 'Sensory Enrichment',
                list: [
                    '<strong>Catnip/silvervine:</strong> Offer weekly (not daily - loses effectiveness)',
                    '<strong>Cat grass:</strong> Grow indoors, safe to nibble',
                    '<strong>Scent rotation:</strong> Bring in (safe) outdoor scents - leaves, sticks',
                    '<strong>New textures:</strong> Crinkly paper, fleece, cardboard to scratch',
                    '<strong>Sounds:</strong> Bird videos, nature sounds'
                ]
            },
            {
                icon: '⏰',
                title: 'Implementation Plan',
                content: '<strong>Week 1:</strong> Buy wand toys, start daily play, add puzzle feeders. <strong>Week 2:</strong> Install window perches, add vertical territory. <strong>Week 3-4:</strong> Establish routine, add more enrichment items. <strong>Result:</strong> Happier, calmer, healthier cat within 4-6 weeks.'
            }
        ]
    },

    // Solution 6: Outdoor Cat Stress
    'outdoor_cat_stress': {
        title: 'Outdoor Cat Stress - Block Visual Access',
        subtitle: 'Stop the anxiety from cats outside your windows',
        sections: [
            {
                icon: '🪟',
                title: 'Why Outdoor Cats Cause Stress',
                content: 'Seeing unfamiliar cats outside triggers territorial instinct. Your cat feels their territory is "invaded" but can\'t defend it (glass barrier). This causes chronic stress: pacing at windows, marking (spraying), aggression redirected to housemates, over-grooming, hiding. Solution: block visual access.'
            },
            {
                icon: '🚫',
                title: 'Block Visual Access',
                list: [
                    '<strong>Window film:</strong> Frosted privacy film on lower half of windows (cat height)',
                    '<strong>Blinds/curtains:</strong> Keep closed during times outdoor cats visit',
                    '<strong>Cardboard:</strong> Temporary fix - tape cardboard to windows at cat eye level',
                    '<strong>Furniture rearrangement:</strong> Move cat trees/perches away from problem windows'
                ]
            },
            {
                icon: '🐾',
                title: 'Deter Outdoor Cats',
                list: [
                    '<strong>Motion-activated sprinkler:</strong> Outside windows, deters cats from hanging around',
                    '<strong>Remove attractants:</strong> Don\'t feed outdoor cats near your home, secure trash',
                    '<strong>Citrus spray:</strong> Outdoor cats dislike citrus, spray around windows',
                    '<strong>Talk to neighbors:</strong> Ask them to keep their cats indoors or contained'
                ]
            },
            {
                icon: '✨',
                title: 'Redirect to Positive Windows',
                content: 'Give cat access to windows WITHOUT outdoor cat activity. Install bird feeders at back/side windows away from stray cat traffic. Cat still gets window entertainment but without the stress trigger.'
            }
        ]
    },

    // Solution 7: Noise Anxiety
    'noise_anxiety': {
        title: 'Noise Phobia & Sound Sensitivity',
        subtitle: 'Help your cat cope with loud noises',
        sections: [
            {
                icon: '🔇',
                title: 'Sound Refuge',
                list: [
                    '<strong>Safe room:</strong> Interior room (bathroom, closet) away from noise sources',
                    '<strong>Sound masking:</strong> White noise machine, fan, classical music to mask external sounds',
                    '<strong>Insulation:</strong> Towels under doors, heavy curtains, blankets over crates',
                    '<strong>During storms/fireworks:</strong> Cat can retreat to this safe space'
                ]
            },
            {
                icon: '🎵',
                title: 'Desensitization (For Predictable Noises)',
                list: [
                    '<strong>Start LOW volume:</strong> Play recording of trigger sound (thunder, fireworks) at barely audible level',
                    '<strong>Pair with positive:</strong> Play sound + give treats + play session',
                    '<strong>Gradually increase:</strong> Over weeks/months, slowly increase volume',
                    '<strong>Never force:</strong> If cat shows stress, volume is too high'
                ]
            },
            {
                icon: '🧘',
                title: 'Calming Tools',
                list: [
                    '<strong>Thundershirt:</strong> Gentle pressure can calm some cats during noise events',
                    '<strong>Feliway diffuser:</strong> Use in safe room',
                    '<strong>Gabapentin:</strong> Vet can prescribe for predictable events (storms, fireworks), give 2-3 hours before',
                    '<strong>Stay calm:</strong> Your anxiety transfers to cat - act normal'
                ]
            }
        ]
    },

    // Solution 8: Senior Cat Anxiety
    'senior_anxiety': {
        title: 'Senior Cat Anxiety - Cognitive Decline Consideration',
        subtitle: 'Age-related changes require special approach',
        sections: [
            {
                icon: '🏥',
                title: 'Medical Evaluation Critical',
                content: 'Senior cats (10+) with new anxiety may have: Cognitive Dysfunction Syndrome (cat dementia), hyperthyroidism (increases anxiety), pain (arthritis, dental), kidney disease, high blood pressure. Vet workup essential: blood work (thyroid, kidney function), blood pressure check, physical exam for pain.'
            },
            {
                icon: '🧠',
                title: 'If Cognitive Dysfunction Suspected',
                list: [
                    '<strong>Anipryl (selegiline):</strong> Medication for CDS, improves symptoms in 60-70% of cats',
                    '<strong>Night lights:</strong> Helps with disorientation in dark',
                    '<strong>Routine consistency:</strong> Even more important - don\'t rearrange furniture',
                    '<strong>Litter box access:</strong> Multiple boxes, easy entry (low sides)',
                    '<strong>Environmental simplification:</strong> Reduce clutter, clear pathways'
                ]
            },
            {
                icon: '💊',
                title: 'Support for Senior Anxiety',
                list: [
                    '<strong>Pain management:</strong> If arthritis - pain medication, heated beds, ramps',
                    '<strong>Easy access:</strong> Litter boxes, food, water on every floor',
                    '<strong>Gentle enrichment:</strong> Puzzle feeders (easier difficulty), calm play',
                    '<strong>Patience:</strong> Senior cats need more time, more grace'
                ]
            }
        ]
    },

    // Solution 9: Hiding Protocol
    'hiding_protocol': {
        title: 'Excessive Hiding - Rebuilding Confidence',
        subtitle: 'Help your cat feel safe enough to come out',
        sections: [
            {
                icon: '🎯',
                title: 'Respect Hiding (Don\'t Force)',
                content: 'Hiding is a coping mechanism. Forcing cat out increases fear. Instead: make hiding safe, comfortable, then gradually make the "out" world more appealing than hiding.'
            },
            {
                icon: '📦',
                title: 'Improve Hiding Spots',
                list: [
                    '<strong>Provide "safe" hiding:</strong> Cardboard boxes with entrance hole, cat caves, covered beds',
                    '<strong>Location:</strong> Quiet area away from traffic, doors, windows',
                    '<strong>Multiple options:</strong> Hiding spots in multiple rooms - cat chooses',
                    '<strong>Don\'t block hiding:</strong> Cat needs to know escape is always available'
                ]
            },
            {
                icon: '🎾',
                title: 'Lure Out Gradually',
                list: [
                    '<strong>Feeding near (not in) hiding spot:</strong> Place food 2-3 feet from hiding entrance, gradually move farther over weeks',
                    '<strong>Play near hiding spot:</strong> Wand toy near entrance, let cat emerge to play if interested',
                    '<strong>Treats:</strong> Toss high-value treats progressively farther from hiding spot',
                    '<strong>No pressure:</strong> Never reach in, grab, or force out'
                ]
            },
            {
                icon: '⏰',
                title: 'Timeline',
                content: 'Can take weeks to months depending on severity. <strong>Week 1-2:</strong> Cat may still hide 90% of time. <strong>Week 3-4:</strong> Brief ventures out. <strong>Month 2-3:</strong> Spends more time out, still retreats when startled. <strong>Month 3-6:</strong> Confidence building, hiding only when truly scared.'
            }
        ]
    },

    // Solution 10: Chronic Anxiety Management
    'chronic_anxiety_management': {
        title: 'Chronic Anxiety (6+ Months) - Long-Term Management',
        subtitle: 'Comprehensive plan for persistent anxiety',
        sections: [
            {
                icon: '💊',
                title: 'Medication Likely Necessary',
                content: 'Chronic anxiety (6+ months) typically requires medication. Environmental changes alone are rarely sufficient for long-standing anxiety. Medication + behavior modification = best results. Discuss with vet: <strong>Prozac (fluoxetine)</strong> - first-line for chronic anxiety, takes 4-6 weeks, safe long-term. <strong>Gabapentin</strong> - for situational anxiety or alongside Prozac.'
            },
            {
                icon: '🏠',
                title: 'Environmental Optimization',
                list: [
                    'Safe spaces in every room',
                    'Extensive vertical territory',
                    'Feliway diffusers in main areas',
                    'Predictable daily routine',
                    'Minimize changes/surprises'
                ]
            },
            {
                icon: '🎯',
                title: 'Ongoing Enrichment',
                list: [
                    'Daily play sessions (30 min minimum)',
                    'Puzzle feeders at every meal',
                    'Weekly novel enrichment items',
                    'Window access with bird feeders',
                    'Rotate toys/activities'
                ]
            },
            {
                icon: '👨‍⚕️',
                title: 'Professional Support',
                content: 'Consider consulting veterinary behaviorist (DACVB) for complex cases. They can fine-tune medication, behavior modification, and provide ongoing support. Chronic anxiety is manageable but often requires professional guidance.'
            },
            {
                icon: '🎯',
                title: 'Realistic Expectations',
                content: 'Some cats will always be somewhat anxious - it\'s part of their personality. Goal is not "cure" but <strong>management</strong> - reducing anxiety to level where cat has good quality of life. With medication + environmental changes + enrichment, most cats show 60-80% improvement.'
            }
        ]
    }
};
