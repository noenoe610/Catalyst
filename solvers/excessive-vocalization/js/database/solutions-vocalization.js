// ============================================================
// CATALYST - Excessive Vocalization Solver (UPGRADED v2)
// Solutions Database
// Sources: Pam Johnson-Bennett (Think Like a Cat),
//          Jackson Galaxy (Total Cat Mojo),
//          John Bradshaw (Cat Sense),
//          AVCVB (Decoding Your Cat),
//          Dr. Marty Becker (Your Cat: The Owner's Manual)
// ============================================================

const VOCAL_SOLUTIONS = {

    // ─────────────────────────────────────────────
    // EMERGENCY / VET
    // ─────────────────────────────────────────────

    emergency_urinary: {
        id: 'emergency_urinary',
        type: 'emergency',
        urgency: 'EMERGENCY — GO NOW',
        icon: '🚨',
        title: 'Possible Urinary Blockage — This Is an Emergency',
        summary: 'A cat straining to urinate while crying is a life-threatening emergency. A blocked bladder can be fatal within 24-48 hours. This requires immediate veterinary care.',
        layer1: 'Go to an emergency vet immediately. Do not wait until morning. A urinary blockage is fatal without treatment.',
        why: 'Urinary blockages — most common in male cats — prevent the bladder from emptying. Toxins rapidly accumulate in the bloodstream. Crying in the litter box while straining is the key signal. (Source: Dr. Marty Becker, Your Cat: The Owner\'s Manual)',
        steps: [
            { icon: '🚗', text: 'Go to the nearest emergency vet clinic NOW — do not wait.' },
            { icon: '📋', text: 'Tell them: "My cat is straining to urinate and crying." This phrase moves you to the front of the queue.' },
            { icon: '🏥', text: 'If your regular vet is closed, use an emergency 24-hour animal hospital.' },
            { icon: '⏱️', text: 'Time is critical — blockages lasting 24+ hours can cause permanent kidney damage.' }
        ]
    },

    emergency_cognitive: {
        id: 'emergency_cognitive',
        type: 'vet_required',
        urgency: 'SEE VET SOON',
        icon: '🧠',
        title: 'Possible Cognitive Dysfunction or Medical Cause',
        summary: 'Disorientation, night howling, and staring at walls in an older cat are classic signs of Feline Cognitive Dysfunction Syndrome or an underlying medical condition like hyperthyroidism.',
        layer1: 'Book a vet appointment this week. Do not dismiss this as "just old age" — most causes are treatable.',
        why: 'Senior cats howling at night while appearing confused have a different problem than behaviorally vocal cats. FCDS, hyperthyroidism, hypertension, and kidney disease all cause neurological symptoms including nighttime vocalization. (Source: AVCVB, Decoding Your Cat)',
        steps: [
            { icon: '📋', text: 'Document: when it happens, what the cat does, any changes in eating, drinking, litter box use, or navigation.' },
            { icon: '🩺', text: 'Request a senior wellness panel: thyroid (T4), blood pressure, kidney function, urinalysis.' },
            { icon: '💡', text: 'Leave nightlights on — disoriented cats navigate better with low-level lighting.' },
            { icon: '🏠', text: 'Keep routines completely consistent — same feeding times, same sleeping spots, same layout.' }
        ]
    },

    emergency_pain: {
        id: 'emergency_pain',
        type: 'vet_required',
        urgency: 'SEE VET',
        icon: '🩺',
        title: 'Sudden Vocalization May Indicate Pain or Illness',
        summary: 'A cat that suddenly becomes vocal — especially with lethargy, hiding, or appetite loss — is communicating that something is wrong physically. Vocalization is often the only way cats signal pain.',
        layer1: 'Schedule a vet visit within 24-48 hours. Sudden onset in a previously quiet cat is always a medical flag.',
        why: 'Cats hide pain instinctively — by the time they vocalize distress, pain is usually significant. Dental disease, arthritis, internal pain, and urinary issues are all common causes. (Source: Pam Johnson-Bennett, Think Like a Cat)',
        steps: [
            { icon: '📋', text: 'Note exactly when it started, what changed, and any physical symptoms — limping, appetite or litter box changes, reduced grooming.' },
            { icon: '🩺', text: 'Book a full physical exam. Mention the sudden onset specifically — this guides the vet toward pain assessment.' },
            { icon: '🦷', text: 'Ask specifically about dental radiographs — dental disease is severely underdiagnosed and causes significant pain.' }
        ]
    },

    // ─────────────────────────────────────────────
    // BEHAVIORAL
    // ─────────────────────────────────────────────

    attention_seeking: {
        id: 'attention_seeking',
        type: 'behavioral',
        icon: '👋',
        title: 'Learned Attention-Seeking Behavior',
        summary: 'Your cat has learned that meowing produces results — food, attention, play. This is fixable. The solution is extinction: completely stop rewarding the behavior while actively rewarding silence.',
        layer1: 'From today: zero response to meowing. No eye contact, no talking, no getting up. Only interact when the cat has been silent for at least 5 seconds.',
        why: 'Every time meowing produced food, attention, or play — even occasionally — the behavior was reinforced. Inconsistent responses (sometimes responding, sometimes not) actually make the behavior MORE persistent. This is the same mechanism behind slot machines. (Source: Jackson Galaxy, Total Cat Mojo)',
        mainPlan: {
            title: 'Extinction Protocol for Learned Meowing',
            duration: '2-4 weeks. Gets worse before it gets better.',
            steps: [
                { phase: 'Zero response — no exceptions', detail: 'No response to any meowing. No "quiet!" No eye contact. No getting up. Turn your back or leave the room. Every response — including negative ones like yelling — resets the training completely.' },
                { phase: 'Expect the extinction burst (days 3-7)', detail: 'The meowing WILL get louder before it decreases. This is the extinction burst — it means training is working. The cat is testing whether the old behavior still works. It will peak then drop. Do not give in at the peak.' },
                { phase: 'Reward silence actively', detail: 'When the cat is quiet — even briefly — immediately go to them, give attention or a treat. Teach: silence = good things. Make this obvious and consistent.' },
                { phase: 'Consistent household rule', detail: 'Every person must follow the same rule. One family member responding "just this once" undoes days of training.' }
            ]
        },
        doNots: [
            '🚫 Never respond to meowing — even yelling counts as attention',
            '🚫 Never be inconsistent — sometimes responding is worse than always responding',
            '🚫 Never punish with spray bottle — adds fear without teaching correct behavior',
            '🚫 Don\'t forget to actively reward quiet — extinction without positive reinforcement is slower'
        ],
        layer3: {
            title: 'Variable Reinforcement — Why This Is So Hard to Fix',
            content: 'Variable reinforcement (rewarding behavior sometimes, not always) produces behavior that is dramatically more resistant to extinction than continuous reinforcement. This is why gambling is addictive, and why a cat whose meowing "sometimes" works will meow more persistently than one whose meowing always works. If you\'ve been inconsistent, you\'ve put the behavior on the most resistant schedule possible. The fix takes longer but it works.'
        },
        timeline: '2-4 weeks. Extinction burst peaks around days 3-7, then drops. Significant improvement by week 3.',
        successSign: 'Cat approaches you quietly and waits rather than vocalizing to demand.'
    },

    food_seeking: {
        id: 'food_seeking',
        type: 'behavioral',
        icon: '🍽️',
        title: 'Food-Seeking Vocalization',
        summary: 'Your cat has connected their voice to your behavior around food. The solution is removing yourself from the food equation and making meals predictable regardless of vocalization.',
        layer1: 'Switch to scheduled meals at fixed times. Get an automatic feeder for the morning meal. Ignore all food-begging completely.',
        why: 'Food-seeking meowing is learned — the cat meows, a human appears with food. Breaking it requires removing the human from the equation and making food arrival predictable regardless of whether the cat vocalizes. (Source: Pam Johnson-Bennett, Think Like a Cat)',
        mainPlan: {
            title: 'Food-Seeking Correction Plan',
            duration: '1-3 weeks',
            steps: [
                { phase: 'Switch to scheduled meals', detail: 'Two fixed meals daily. Predictability reduces food anxiety — a cat that knows exactly when food comes has less urgency to demand it.' },
                { phase: 'Auto-feeder for the wake-up meal', detail: 'If morning meowing wakes you: an automatic feeder set for a fixed time removes you as the trigger entirely. Cat waits for the machine, not you.' },
                { phase: 'Puzzle feeder for at least one meal', detail: 'Mental effort to get food creates greater satisfaction and reduces post-meal begging.' },
                { phase: 'Zero response to food-begging', detail: 'Turn away, leave the room. Only prepare food when cat is NOT actively vocalizing. If they start mid-preparation, pause until they stop.' }
            ]
        },
        tools: [
            { name: 'PetSafe or WOPET Automatic Feeder', purpose: 'Removes you from the morning food equation entirely' },
            { name: 'Kong Wobbler or LickiMat', purpose: 'Extends meal time and creates mental satisfaction' }
        ],
        timeline: '1-2 weeks. Auto-feeder improvement often visible within days.',
        successSign: 'Cat waits near the feeder at meal times rather than vocalizing at you.'
    },

    boredom_vocalization: {
        id: 'boredom_vocalization',
        type: 'behavioral',
        icon: '🎾',
        title: 'Boredom & Understimulation Vocalization',
        summary: 'A cat that meows persistently during the day is often simply bored. Their environment isn\'t stimulating enough for a predatory brain designed to hunt, problem-solve, and explore.',
        layer1: 'Add two 15-minute play sessions daily, one puzzle feeder meal, and a window perch. Significant reduction within one week.',
        why: 'Indoor cats have the same brain as wild ancestors — designed for hunting and problem-solving. Without outlets, this energy becomes frustration expressed as vocalization. Enrichment satisfies rather than just tires. (Source: Jackson Galaxy, Total Cat Mojo)',
        mainPlan: {
            title: 'Enrichment-Based Quiet Protocol',
            duration: '1-2 weeks',
            steps: [
                { phase: 'Daily interactive play (non-negotiable)', detail: '15-20 minutes of wand toy play, twice daily. Move like real prey. End every session with a catch so the hunt feels complete.' },
                { phase: 'Puzzle feeder for at least one meal', detail: 'Replace a bowl meal with a Kong Wobbler, snuffle mat, or LickiMat. Mental effort satisfies the problem-solving drive.' },
                { phase: 'Window enrichment', detail: 'Cat tree or shelf at a window with outdoor activity. A bird feeder just outside creates hours of stimulation daily.' },
                { phase: 'Rotating toy system', detail: 'Rotate 3-4 toys weekly rather than leaving all out permanently. The "returned" toy gets explored like it\'s new.' }
            ]
        },
        timeline: '1-2 weeks with consistent enrichment.',
        successSign: 'Cat finds independent activities rather than vocalizing for entertainment.'
    },

    separation_anxiety: {
        id: 'separation_anxiety',
        type: 'behavioral',
        icon: '😟',
        title: 'Separation Anxiety Vocalization',
        summary: 'Your cat meows when you\'re away or in another room. This is genuine anxiety — not manipulation. The fix is building independence and making departures feel safe and predictable.',
        layer1: 'Practice short departures with zero drama. Give an exclusive treat when you leave. Make arrivals and departures completely uneventful.',
        why: 'Some cats form intense attachments and experience real distress during separation. Systematic desensitization — pairing departure cues with positive experiences — gradually reduces the anxiety response. (Source: Pam Johnson-Bennett, Think Like a Cat)',
        mainPlan: {
            title: 'Separation Anxiety Reduction Protocol',
            duration: '3-6 weeks',
            steps: [
                { phase: 'Departure desensitization', detail: 'Practice fake departures: put on shoes, pick up keys, walk to door — then sit back down. Repeat 10-15 times daily until cat shows no response. Departure anxiety starts long before you actually leave.' },
                { phase: 'Calm departures and arrivals', detail: 'No long goodbyes. No excited greetings. Keep both completely neutral — this signals your absence is not a crisis.' },
                { phase: 'Departure enrichment', detail: 'Give a puzzle feeder or high-value treat ONLY when you leave. Cat begins to associate departure with something good.' },
                { phase: 'Build distance tolerance', detail: 'While home, practice being in different rooms. Build the cat\'s comfort with physical distance gradually.' }
            ]
        },
        tools: [
            { name: 'Feliway Classic Diffuser', purpose: 'Reduces baseline anxiety — makes home feel safer when alone' },
            { name: 'Zylkene', purpose: 'Natural calming supplement — safe for daily long-term use' }
        ],
        secondCatNote: 'If separation anxiety is severe and persistent: a properly introduced second cat often resolves it completely.',
        timeline: '3-6 weeks for meaningful improvement.',
        successSign: 'Cat settles within 10 minutes of departure rather than vocalizing continuously.'
    },

    nighttime_yowling: {
        id: 'nighttime_yowling',
        type: 'behavioral',
        icon: '🌙',
        title: 'Nighttime Yowling',
        summary: 'In younger cats this is usually energy and hunger. In seniors it often has a medical component. Rule out medical causes first for any cat over 10.',
        layer1: 'Pre-bed play + meal right after = cat that sleeps when you do. For cats over 10: see a vet before trying behavioral solutions.',
        why: 'Cats are crepuscular — most active at dawn and dusk. Without energy outlets before your bedtime, this spills into nighttime vocalization. In seniors, the same pattern may have a medical driver that must be addressed first. (Source: John Bradshaw, Cat Sense)',
        mainPlan: {
            title: 'Nighttime Quiet Protocol',
            duration: '1-2 weeks for behavioral causes',
            steps: [
                { phase: 'Pre-bed play session', detail: '20 minutes of wand toy play 1-2 hours before your bedtime. End with a catch.' },
                { phase: 'Feed immediately after play', detail: 'Largest meal right after the play session. Triggers the hunt-eat-groom-sleep cycle. Cat sleeps because they have hunted and eaten.' },
                { phase: 'Auto-feeder for dawn', detail: 'If yowling starts at 5 AM for breakfast: set an automatic feeder and delay it 15 minutes per week until you reach desired wake time.' },
                { phase: 'White noise machine', detail: 'Masks early morning sounds (birds, traffic) that trigger the cat\'s hunting instinct.' }
            ]
        },
        seniorNote: 'For cats 10+ with nighttime yowling: book a vet appointment before implementing behavioral solutions. Hyperthyroidism, hypertension, kidney disease, and CDS all cause nighttime vocalization and require medical treatment.',
        timeline: '3-7 days for behavioral causes.',
        successSign: 'Cat sleeps until 6-7 AM without vocalizing.'
    },

    breed_vocal: {
        id: 'breed_vocal',
        type: 'behavioral',
        icon: '🎭',
        title: 'Breed-Specific Chattiness — Management Not Cure',
        summary: 'Siamese, Burmese, Tonkinese, and Oriental breeds are genetically wired to be vocal. This is not a problem to solve — it\'s a breed characteristic. The goal is management, not elimination.',
        layer1: 'Accept the baseline — your cat will always talk. Teach a quiet cue, provide ample outlets, and don\'t reinforce excessive vocalization even for naturally chatty breeds.',
        why: 'Siamese cats were selectively bred over generations to be communicative with humans. Their vocalizations are more varied, frequent, and louder than most breeds. You can shape the behavior but you cannot silence it. (Source: John Bradshaw, Cat Sense)',
        mainPlan: {
            title: 'Vocal Breed Management Plan',
            duration: 'Ongoing — management not cure',
            steps: [
                { phase: 'Reset expectations', detail: 'A Siamese meowing 50 times a day may get to 20 with management — but not 0. Success is "manageable" not "silent."' },
                { phase: 'Teach a "quiet" cue', detail: 'Wait for a natural pause in meowing (even 2 seconds), immediately say "quiet" and give a high-value treat. Over weeks the cat learns the cue predicts a reward. You can then use it to interrupt vocalization.' },
                { phase: 'Maximum enrichment', detail: 'Vocal breeds have high intelligence and social needs — they meow MORE when understimulated. Two daily play sessions and puzzle feeders dramatically reduce unnecessary vocalization.' },
                { phase: 'Don\'t reinforce excessive demanding', detail: 'The baseline vocalization is unavoidable. The excessive demanding is still learned behavior that can be shaped with the extinction protocol.' }
            ]
        },
        layer3: {
            title: 'The Genetics of Feline Vocalization',
            content: 'Research suggests cats developed the meow specifically as a communication tool directed at humans — adult cats rarely meow at each other. Siamese and Oriental breeds were selected for communicativeness, amplifying the behavior. Their vocalizations are deliberately pitched in frequencies difficult for humans to ignore — similar to infant cries. This is an evolved strategy for getting human attention.'
        },
        timeline: 'Quiet cue: 4-8 weeks. Enrichment-based reduction: 1-2 weeks.',
        successSign: 'Vocalization feels manageable rather than overwhelming.'
    },

    stress_vocalization: {
        id: 'stress_vocalization',
        type: 'behavioral',
        icon: '😰',
        title: 'Stress-Related Vocalization',
        summary: 'A life change has triggered anxiety expressing itself as vocalization. Addressing the stressor is more effective than managing the meowing directly.',
        layer1: 'Identify the stressor, remove or buffer it, restore routine and predictability, and support the cat with safe spaces and pheromone support.',
        why: 'Cats are creatures of extreme habit. Disruptions to environment, social group, or routine cause significant anxiety. Vocalization is how cats express distress — communication, not manipulation. (Source: AVCVB, Decoding Your Cat)',
        mainPlan: {
            title: 'Stress Identification & Management Protocol',
            duration: '2-4 weeks after stressor is addressed',
            steps: [
                { phase: 'Identify the stressor', detail: 'Common triggers: new pet, new person, loss of companion, move, schedule change, outdoor cats visible through windows, construction noise, furniture rearrangement. Even positive changes (new baby, new partner) are stressful for cats.' },
                { phase: 'Remove or buffer the stressor', detail: 'Outdoor cats: window film. New pet: proper slow introduction. Schedule change: add enrichment to fill increased alone time. New person: establish positive associations with treats when they are present.' },
                { phase: 'Restore routine and predictability', detail: 'Feed at exactly the same times. Play at the same times. Keep sleeping spots, litter box locations, and food stations unchanged. Predictability reduces anxiety significantly.' },
                { phase: 'Safe space + vertical territory', detail: 'Ensure the cat has at least one high hiding spot that is entirely their own — no one reaches into it.' }
            ]
        },
        tools: [
            { name: 'Feliway Classic Diffuser', purpose: 'Proven to reduce anxiety-driven vocalization' },
            { name: 'Zylkene or Solliquin', purpose: 'Natural calming supplements — start 2 weeks before known stressors' }
        ],
        timeline: '2-4 weeks after stressor is identified and managed.',
        successSign: 'Vocalization returns to pre-stressor baseline.'
    },

    intact_cat: {
        id: 'intact_cat',
        type: 'medical_recommendation',
        urgency: 'SPAY/NEUTER RECOMMENDED',
        icon: '✂️',
        title: 'Intact Cat Vocalization — Spay/Neuter Recommended',
        summary: 'An unspayed female in heat or an intact male responding to a female in heat will vocalize intensely and persistently. This is reproductive biology, not a behavioral problem. Spaying/neutering resolves it completely.',
        layer1: 'Spaying or neutering is the medical recommendation. Until then, vocalization will continue — this cannot be trained away.',
        why: 'Female cats in heat vocalize to attract mates — a deeply biological drive, not learned behavior. No behavioral intervention addresses the hormonal cause. (Source: John Bradshaw, Cat Sense)',
        steps: [
            { icon: '🩺', text: 'Contact your vet to schedule spaying (female) or neutering (male).' },
            { icon: '📅', text: 'Females can be spayed during heat but vets often prefer to wait until the cycle ends — ask your vet.' },
            { icon: '🏠', text: 'In the meantime: keep windows closed to minimize scent of outdoor males. Keep intact cats separated from each other.' },
            { icon: '✅', text: 'After the procedure: heat-related vocalization stops completely. Spaying also prevents mammary cancer and uterine infections.' }
        ],
        timeline: 'Vocalization stops within 2-4 weeks of spaying/neutering.',
        successSign: 'No heat cycles, no reproductive calling.'
    },

    senior_medical: {
        id: 'senior_medical',
        type: 'vet_required',
        urgency: 'SEE VET',
        icon: '🩺',
        title: 'Senior Cat — Medical Causes Must Be Ruled Out First',
        summary: 'In cats over 10, excessive vocalization is more likely to have a medical cause than a behavioral one. Hyperthyroidism, kidney disease, hypertension, and cognitive dysfunction are all common and all treatable.',
        layer1: 'Book a senior wellness exam before trying any behavioral approach. Treating a medical problem with behavioral training delays real treatment.',
        why: 'Hyperthyroidism affects roughly 1 in 10 cats over 10 years old — restlessness, increased vocalization, and weight loss despite increased appetite are classic signs. It is one of the most common feline diseases and one of the most treatable. (Source: Dr. Marty Becker, Your Cat: The Owner\'s Manual)',
        steps: [
            { icon: '🩺', text: 'Request a full senior panel: T4 (thyroid), blood pressure, kidney function (BUN, creatinine, SDMA), complete blood count.' },
            { icon: '🦷', text: 'Ask specifically about dental assessment — dental pain in seniors is extremely common and causes vocalization.' },
            { icon: '💊', text: 'If hyperthyroid: methimazole medication, radioactive iodine, or prescription y/d diet. Most cats dramatically quieter within 2-4 weeks of treatment.' },
            { icon: '🔄', text: 'After medical causes are ruled out or treated: reassess. What remains is behavioral and can then be addressed.' }
        ],
        commonCauses: [
            'Hyperthyroidism — T4 blood test diagnoses it',
            'Hypertension — often accompanies hyperthyroidism',
            'Kidney disease — increased thirst and hunger causing demanding vocalization',
            'Cognitive Dysfunction Syndrome — disorientation and nighttime howling',
            'Hearing loss — cat compensates by vocalizing louder',
            'Dental disease or chronic pain — vocalization as pain signal'
        ],
        timeline: 'Hyperthyroid cats often dramatically quieter within 2-4 weeks of treatment.'
    }
};

function getVocalSolutions(ids) {
    return ids.map(id => VOCAL_SOLUTIONS[id]).filter(Boolean);
}
