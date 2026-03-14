// ============================================================
// CATALYST - Sleep Disruption / Night Zoomies Solver
// Solutions Database
// Sources: Pam Johnson-Bennett (Think Like a Cat, Cat vs. Cat),
//          Jackson Galaxy (Total Cat Mojo),
//          John Bradshaw (Cat Sense),
//          AVCVB (Decoding Your Cat),
//          Dr. Marty Becker (Your Cat: The Owner's Manual)
// ============================================================

const SLEEP_SOLUTIONS = {

    // ─────────────────────────────────────────────
    // EMERGENCY / VET
    // ─────────────────────────────────────────────

    vet_cognitive: {
        id: 'vet_cognitive',
        type: 'vet_required',
        urgency: 'SEE VET',
        icon: '🧠',
        title: 'Possible Cognitive Dysfunction — Vet Visit Required',
        summary: 'Nighttime confusion, disorientation, or seeming lost in familiar spaces in an older cat is a hallmark sign of Feline Cognitive Dysfunction Syndrome (FCDS) — the cat equivalent of dementia.',
        layer1: 'Schedule a vet appointment this week. Cognitive dysfunction is manageable but not something behavioral training can fix alone.',
        why: 'FCDS affects up to 50% of cats over 15 years old and 28% of cats aged 11-14. Nighttime vocalization combined with disorientation (walking into walls, not recognizing familiar spaces, getting "stuck" in corners) is a classic presentation. It is caused by brain changes — not behavioral — and requires veterinary assessment. (Source: AVCVB, Decoding Your Cat)',
        steps: [
            { icon: '📋', text: 'Document exactly what you observe: when it happens, what the cat does, how long it lasts, and any other changes in eating, drinking, or litter box use.' },
            { icon: '🩺', text: 'Request a full senior wellness exam including thyroid panel, blood pressure, and urinalysis — these rule out other causes.' },
            { icon: '💊', text: 'Ask about Senilife, Activait, or prescription options. Environmental enrichment and keeping routines consistent also slow progression.' },
            { icon: '💡', text: 'Leave a nightlight on — disoriented cats navigate better with low-level lighting.' }
        ],
        layer3: {
            title: 'Why This Happens — The Science',
            content: 'FCDS involves the accumulation of beta-amyloid plaques in the brain, disruption of neurotransmitter systems, and oxidative damage — similar mechanisms to Alzheimer\'s in humans. The circadian rhythm disruption means the cat\'s internal clock becomes unreliable, causing them to be confused about time of day or night. Early diagnosis and environmental management significantly improve quality of life.'
        }
    },

    vet_hyperthyroid: {
        id: 'vet_hyperthyroid',
        type: 'vet_required',
        urgency: 'SEE VET',
        icon: '🩺',
        title: 'Possible Hyperthyroidism or Pain — Vet Visit Required',
        summary: 'Restless pacing, inability to settle, and nighttime hyperactivity in a middle-aged or older cat are common signs of hyperthyroidism or chronic pain. Both are very treatable once diagnosed.',
        layer1: 'Book a vet appointment. Hyperthyroidism affects 1 in 10 cats over age 10 and is one of the most common feline diseases — and one of the most treatable.',
        why: 'Hyperthyroidism causes the thyroid to overproduce hormones, accelerating every body system. Affected cats feel like they are constantly running on adrenaline — hence the restlessness, inability to settle, and nighttime activity. Chronic pain (arthritis, dental disease) similarly prevents comfortable rest. (Source: Dr. Marty Becker, Your Cat: The Owner\'s Manual)',
        steps: [
            { icon: '🩺', text: 'Request a thyroid panel (T4 test) at your vet — this is a simple blood test.' },
            { icon: '📋', text: 'Also ask about blood pressure measurement (hypertension accompanies hyperthyroidism and causes its own restlessness).' },
            { icon: '💊', text: 'If hyperthyroid: treatment options include daily medication (methimazole), radioactive iodine therapy (curative), or prescription diet (Hill\'s y/d).' },
            { icon: '✅', text: 'Most cats show dramatic behavioral improvement within 2-4 weeks of starting treatment.' }
        ]
    },

    // ─────────────────────────────────────────────
    // CORE PROTOCOL
    // ─────────────────────────────────────────────

    core_sleep_protocol: {
        id: 'core_sleep_protocol',
        type: 'behavioral',
        icon: '🌙',
        title: 'The Core Sleep Reset Protocol',
        summary: 'Your cat is crepuscular — biologically wired to be most active at dawn and dusk. The fix isn\'t stopping their natural rhythm, it\'s shifting it to align with yours using the hunt-eat-groom-sleep cycle.',
        layer1: 'One play session before your bedtime + one meal right after = cat that sleeps when you sleep. This is the single most effective change you can make tonight.',
        why: 'In the wild, cats hunt at dawn and dusk, eat their catch, groom, then sleep. Indoor cats have the same hardwired cycle but no outlet for the hunt phase — so the energy spills into nighttime zoomies and chaos. Giving them a structured "hunt" before your bedtime triggers the natural eat-groom-sleep sequence that follows. (Source: Jackson Galaxy, Total Cat Mojo; Pam Johnson-Bennett, Think Like a Cat)',
        mainPlan: {
            title: 'The Bedtime Wind-Down Routine',
            duration: '1-2 weeks to establish, results often visible within 3 days',
            steps: [
                { phase: 'Step 1: Daytime enrichment (prevents all-day napping)', detail: 'Puzzle feeders for at least one meal, window perch with bird/squirrel view, rotating toys. A cat that has some activity during the day has less pent-up energy at night.' },
                { phase: 'Step 2: Pre-bed play session (non-negotiable)', detail: '15-20 minutes of wand toy play, 1-2 hours before YOUR bedtime. Move toy like real prey — slow stalk, sudden bursts, hiding. End by letting the cat catch and hold the toy for 30 seconds. This completes the hunt.' },
                { phase: 'Step 3: Feed immediately after play', detail: 'Put down the largest meal of the day RIGHT after the play session ends. Cat eats, then grooms, then sleeps — just like after a real hunt. This is the most powerful sleep trigger available.' },
                { phase: 'Step 4: Ignore ALL nighttime demands', detail: 'This is the hardest part. Do not get up. Do not feed. Do not acknowledge. Any response — even yelling — teaches the cat that nighttime behavior gets results. Use earplugs if needed. It will get worse for 3-5 days (extinction burst) then improve dramatically.' }
            ]
        },
        doNots: [
            '🚫 Never feed in response to nighttime crying — you are training them to cry for food at 3 AM',
            '🚫 Never play with the cat in the middle of the night — even 5 minutes teaches nighttime play = attention',
            '🚫 Don\'t skip the post-play meal — the hunt without the eat doesn\'t complete the cycle',
            '🚫 Don\'t expect immediate results — the first 3-5 nights may be worse as the cat tests whether the old behavior still works'
        ],
        layer3: {
            title: 'The Science of Crepuscular Rhythm',
            content: 'Cats are not nocturnal — they are crepuscular, meaning naturally most active at dawn and dusk. This evolved from hunting small prey (mice, birds) that are most active at these times. Indoor cats retain this rhythm but without the outlet of actual hunting. The predatory sequence (stalk → rush → grab → bite → kill → eat) is hardwired and must be completed — without it, the accumulated arousal has nowhere to go. The bedtime play protocol works because it completes this sequence artificially, triggering the post-hunt neurochemical cascade (serotonin release, cortisol drop) that produces the natural sleep state.'
        },
        timeline: 'Significant improvement within 3-7 days. Full routine establishment: 2 weeks.',
        successSign: 'Cat falls asleep within 30 minutes of the post-play meal and stays settled until at least 5-6 AM.'
    },

    // ─────────────────────────────────────────────
    // SCHEDULE SHIFT (early wakers)
    // ─────────────────────────────────────────────

    schedule_shift: {
        id: 'schedule_shift',
        type: 'behavioral',
        icon: '⏰',
        title: 'Gradual Schedule Shift',
        summary: 'Your cat is waking at 4-5 AM because that\'s when their internal clock says "dawn hunt time." You can shift this gradually — about 15 minutes per week — without fighting their biology.',
        layer1: 'Set an automatic feeder for the time they currently wake up. Each week, delay it by 15 minutes. Within 6-8 weeks you can shift wake time by 1-2 hours.',
        why: 'Cats synchronize their internal clocks partly to feeding times. An auto-feeder that dispenses at a set time becomes the cat\'s new "alarm" — and unlike you, it doesn\'t respond to crying. Gradual delay (not sudden change) prevents the cat from simply finding another way to wake you. (Source: Pam Johnson-Bennett, Think Like a Cat)',
        mainPlan: {
            title: 'The 15-Minute Shift Method',
            duration: '6-8 weeks to shift by 1-2 hours',
            steps: [
                { phase: 'Week 1: Match current wake time', detail: 'Set auto-feeder to dispense at whatever time the cat currently wakes you (e.g. 5:00 AM). Cat learns the feeder — not you — controls breakfast. You stay in bed. This alone often reduces morning disturbance immediately.' },
                { phase: 'Weeks 2-3: Delay by 15 minutes', detail: 'Move feeder to 5:15 AM. Cat adjusts. They may test the old behavior for 2-3 days, then adapt.' },
                { phase: 'Continue weekly', detail: 'Delay 15 minutes each week: 5:30 → 5:45 → 6:00 → 6:15. The gradual shift is below the cat\'s threshold for noticing the change acutely.' },
                { phase: 'Target time', detail: 'Aim for whatever time you actually want to wake up. Once there, keep the feeder permanently at that time for consistency.' }
            ]
        },
        tools: [
            { name: 'Automatic pet feeder (PetSafe, WOPET)', purpose: 'Programmable to the minute, removes you from the food equation entirely' },
            { name: 'White noise machine', purpose: 'Masks pre-dawn sounds that trigger the cat\'s hunting instinct (birds, garbage trucks)' }
        ],
        timeline: '6-8 weeks for full shift. Morning disturbance often reduces from week 1.',
        successSign: 'Cat sleeps past your desired wake time without demanding attention.'
    },

    // ─────────────────────────────────────────────
    // FOOT ATTACKER
    // ─────────────────────────────────────────────

    foot_attacker: {
        id: 'foot_attacker',
        type: 'behavioral',
        icon: '🦶',
        title: 'Nighttime Foot & Ankle Attacking',
        summary: 'Moving feet under blankets are perfect prey. Your cat isn\'t being aggressive — they\'re hunting the most accessible moving target available at 3 AM. This is a play problem, not an aggression problem.',
        layer1: 'Close the bedroom door. Provide an alternative hunting target right outside. Run a 20-minute wand toy session before bed every single night.',
        why: 'Feet moving under blankets trigger the exact same predatory response as a mouse running through grass — sudden movement, unpredictable direction, something to stalk and pounce. If the cat has unspent hunting energy at bedtime, your feet are the easiest available target. (Source: Pam Johnson-Bennett, Think Like a Cat)',
        mainPlan: {
            title: 'Foot Attacker Correction Plan',
            duration: '1-2 weeks',
            steps: [
                { phase: 'Pre-bed hunting session', detail: '20 minutes of wand toy — really tire them out. End with catch. Feed immediately after. A cat that has hunted and eaten is not hunting feet.' },
                { phase: 'Close the bedroom door (at least temporarily)', detail: 'Remove access to the feet entirely while re-establishing the play routine. After 2 weeks of consistent pre-bed play, you can reintroduce bedroom access and test.' },
                { phase: 'Provide a tunnel or kicker toy outside bedroom', detail: 'Place a crinkle tunnel and a stuffed kicker toy just outside the bedroom door. Cat has a physical hunting outlet that isn\'t you.' },
                { phase: 'Never use feet as toys — ever', detail: 'Even once. Every time a human wiggles their feet at a cat "as a joke," they reinforce that feet = prey. Mixed signals make retraining take 3x longer.' }
            ]
        },
        timeline: '3-7 days with closed door + pre-bed play. Reintroduction to bedroom: test after 2 weeks.',
        successSign: 'Cat enters bedroom and settles without targeting feet.'
    },

    // ─────────────────────────────────────────────
    // DOOR SCRATCHER
    // ─────────────────────────────────────────────

    door_scratcher: {
        id: 'door_scratcher',
        type: 'behavioral',
        icon: '🚪',
        title: 'Nighttime Door Scratching & Crying',
        summary: 'Your cat has learned that scratching and crying at the door eventually gets results. The solution is extinction — complete non-response — combined with making the door less appealing and giving them a better alternative.',
        layer1: 'Total and complete non-response to door scratching. Every single time you open the door in response to scratching, you reset the training to zero.',
        why: 'Cats are highly effective trainers of humans. If scratching at a door has ever resulted in the door opening — even once, even after 45 minutes of scratching — the behavior is on a variable reinforcement schedule, which is the most resistant to extinction. The cat has learned: "if I persist long enough, it works." (Source: Marilyn Krieger, Naughty No More!)',
        mainPlan: {
            title: 'Door Scratching Extinction Protocol',
            duration: '1-3 weeks (extinction burst expected nights 2-5)',
            steps: [
                { phase: 'Set up before bedtime', detail: 'Place a tall scratching post RIGHT outside the bedroom door. Place a comfortable bed or cat tree nearby. Put an auto-feeder set for early morning in that space. Give the cat everything they need so there is no legitimate reason to need door access.' },
                { phase: 'SSSCAT motion deterrent (optional but effective)', detail: 'Place a SSSCAT (motion-activated compressed air canister) in front of the door. Cat approaches → puff of air → cat retreats. It works even when you\'re asleep because it\'s automatic.' },
                { phase: 'Complete non-response', detail: 'Earplugs in. Do not speak, do not yell, do not open the door. Not once. If you can hear scratching through earplugs, add white noise. The behavior WILL escalate for 3-7 nights (extinction burst) — this is normal and means it\'s working. Then it drops off.' },
                { phase: 'Reward silence proactively', detail: 'On mornings after a quiet night, open the door and immediately give a high-value treat. The cat learns: quiet = door opens + good things. Scratching = nothing.' }
            ]
        },
        tools: [
            { name: 'SSSCAT motion-activated deterrent', purpose: 'Automatic air puff when cat approaches door — works while you sleep' },
            { name: 'White noise machine', purpose: 'Masks scratching sounds so you can actually sleep through the extinction burst' },
            { name: 'PetSafe automatic feeder', purpose: 'Placed outside bedroom — gives cat something to anticipate other than the door' }
        ],
        doNots: [
            '🚫 Never open the door in response to scratching — even after 1 hour',
            '🚫 Never yell or engage — any response is reinforcing',
            '🚫 Don\'t start this on a night you have an important early morning'
        ],
        timeline: '3-7 nights of extinction burst, then rapid improvement. Full resolution: 2-3 weeks.',
        successSign: 'Cat settles in their outside-bedroom space without approaching the door.'
    },

    // ─────────────────────────────────────────────
    // KITTEN SPECIFIC
    // ─────────────────────────────────────────────

    kitten_energy: {
        id: 'kitten_energy',
        type: 'behavioral',
        icon: '🐣',
        title: 'Kitten Night Energy — Setting Realistic Expectations',
        summary: 'Kittens under 12 months are genuinely not able to sleep through the night reliably. Their nervous systems are in high gear. This is a phase — but there are ways to make it much more manageable.',
        layer1: 'Kittens need 3-4 play sessions daily, with the last one right before your bedtime. A second kitten is the single most effective solution for kitten night energy.',
        why: 'Kitten brains are in an explosive development phase — building neural pathways, practicing predatory skills, processing the entire world as new stimulation. Their energy is not misbehavior; it is biology. The goal is channeling it appropriately, not suppressing it. (Source: John Bradshaw, Cat Sense)',
        mainPlan: {
            title: 'Kitten Sleep Management Plan',
            duration: 'Ongoing until 12-18 months, progressively easier',
            steps: [
                { phase: '3-4 play sessions daily (not optional)', detail: 'Morning, midday (or puzzle feeder), evening, and one final session 30-60 minutes before your bedtime. Each 10-15 minutes. Wand toys, feather teasers, anything that gets them running.' },
                { phase: 'Confinement with enrichment overnight', detail: 'Set up a kitten-safe room or large pen with: litter box, water, food puzzle, toys, comfortable bed, and a piece of your worn clothing (scent comfort). This is not cruel — it is appropriate management for a developing animal.' },
                { phase: 'Consider a second kitten', detail: 'Two kittens of similar age tire each other out completely. They play together all night, sleep together, and their humans sleep undisturbed. This is genuinely the most effective solution for kitten night energy and produces better-socialized adult cats.' },
                { phase: 'Gradual bedroom introduction', detail: 'At 6-8 months, test supervised bedroom nights. At 12-18 months, most cats naturally settle into adult sleep patterns.' }
            ]
        },
        timeline: 'Night energy peaks at 4-8 months, significantly reduces by 12 months, adult patterns by 18 months.',
        successSign: 'Kitten settles in their space after the bedtime play session without sustained crying.'
    },

    // ─────────────────────────────────────────────
    // MULTI-CAT NIGHTTIME
    // ─────────────────────────────────────────────

    multi_cat_night: {
        id: 'multi_cat_night',
        type: 'behavioral',
        icon: '🐱🐱',
        title: 'Multi-Cat Nighttime Chaos',
        summary: 'Multiple cats playing and chasing each other at 3 AM is actually a sign of a healthy relationship — they\'re playing, not fighting. The solution is tiring them out before bed and giving them nocturnal outlets.',
        layer1: 'Play with all cats simultaneously before bed, feed them all together right after, then close the bedroom door. Let them play with each other — just not in your room.',
        why: 'Cats in multi-cat households often synchronize their active periods. When one starts playing, the others join. This social play is healthy and normal but incompatible with human sleep schedules. The goal is front-loading their social energy before your bedtime. (Source: Pam Johnson-Bennett, Cat vs. Cat)',
        mainPlan: {
            title: 'Multi-Cat Bedtime Management',
            duration: '1-2 weeks',
            steps: [
                { phase: 'Group play session before bed', detail: 'Use a wand toy that multiple cats can engage with simultaneously, or use two wands if you have a partner. 20-25 minutes. Genuinely tire them all out.' },
                { phase: 'Feed all cats simultaneously', detail: 'All cats eat at the same time right after play. This triggers the sleep cycle in all of them at once.' },
                { phase: 'Provide nocturnal enrichment', detail: 'A crinkle tunnel, paper bags (handles removed), and ping pong balls in the bathtub give cats something to do at 3 AM that doesn\'t involve waking you. Cats who have outlets use them.' },
                { phase: 'Close the bedroom door', detail: 'Let them socialize and play in the rest of the house. You sleep. They play. Everyone wins.' }
            ]
        },
        timeline: '3-5 days once routine is established.',
        successSign: 'You can hear them playing elsewhere in the house — but not in your room.'
    },

    // ─────────────────────────────────────────────
    // KNOCKER / DESTROYER
    // ─────────────────────────────────────────────

    surface_knocker: {
        id: 'surface_knocker',
        type: 'behavioral',
        icon: '💥',
        title: 'Nighttime Knocking & Destruction',
        summary: 'Cats knock things off surfaces partly out of curiosity and partly because — if you\'ve ever jumped up to rescue a falling object — it got an enormous reaction from you. They learned it works.',
        layer1: 'Cat-proof your surfaces before bed: move anything precious. Provide alternatives. And completely ignore any crashes you hear.',
        why: 'Pushing objects off surfaces and watching them fall engages the cat\'s exploratory and predatory systems — objects that move unpredictably are interesting. If you\'ve ever reacted to a crash (even getting up to check), you\'ve added a social reward on top of the physical one. (Source: Pam Johnson-Bennett, Think Like a Cat)',
        mainPlan: {
            title: 'Surface Knocking Management',
            duration: '1-2 weeks',
            steps: [
                { phase: 'Environmental management tonight', detail: 'Move breakables, valuables, and anything that makes satisfying crash sounds off accessible surfaces before bed. Bluetac or museum putty to secure items you can\'t move.' },
                { phase: 'Provide sanctioned "knocking" toys', detail: 'Ball tracks, ping pong balls in the bathtub, and foraging mats give the exploratory drive a legitimate outlet. Place these in rooms away from the bedroom.' },
                { phase: 'Increase pre-bed play significantly', detail: 'Surface knocking is often understimulation. A genuinely tired cat doesn\'t patrol surfaces looking for entertainment.' },
                { phase: 'Ignore all crashes completely', detail: 'Do not get up to check. Do not call out. Any reaction — including checking if something broke — is a reward.' }
            ]
        },
        timeline: '1-2 weeks once pre-bed routine and environmental management are in place.',
        successSign: 'Cat uses provided toys rather than patrolling surfaces at night.'
    },

    // ─────────────────────────────────────────────
    // BEDROOM BOUNDARY (already in bedroom)
    // ─────────────────────────────────────────────

    bedroom_boundary: {
        id: 'bedroom_boundary',
        type: 'behavioral',
        icon: '🛏️',
        title: 'Teaching Quiet Bedroom Behavior',
        summary: 'Your cat sleeps in your bedroom but disturbs you repeatedly. The goal is teaching that the bedroom is a calm space — not a play space or a demand station.',
        layer1: 'The bedroom must become the most boring place in the house after your bedtime. No play, no interaction, no food. Any response to nighttime demands resets training.',
        why: 'Cats learn context very quickly. If the bedroom has ever been a place where nighttime demands get results (food, play, petting), that association is strong. You need to systematically undo it by making every nighttime demand result in absolutely nothing. (Source: Jackson Galaxy, Total Cat Mojo)',
        mainPlan: {
            title: 'Bedroom Calm Protocol',
            duration: '1-3 weeks',
            steps: [
                { phase: 'Set up a cat bed in the bedroom', detail: 'Place a cat bed or blanket at the foot of your bed or on a nearby surface. Put a worn t-shirt on it. Give treats for any time the cat settles there voluntarily during the day.' },
                { phase: 'Pre-bed play + feed routine', detail: 'Complete the hunt-eat cycle before entering the bedroom. A cat with full energy tanks and a full stomach settles much faster.' },
                { phase: 'Complete non-response after lights out', detail: 'After you go to bed: no petting, no talking, no acknowledging. If the cat demands attention, turn away. If they persist, calmly place them off the bed — zero drama, zero eye contact.' },
                { phase: 'Consistency over everything', detail: 'The most common reason this fails: one partner responds while the other doesn\'t. Both humans must be completely consistent. One response per week is enough to keep the behavior alive.' }
            ]
        },
        doNots: [
            '🚫 Don\'t let the cat play on the bed at night even briefly',
            '🚫 Don\'t pet the cat in the night "just to get them to settle" — this is a jackpot reward',
            '🚫 Don\'t have inconsistency between household members'
        ],
        timeline: '1-3 weeks. Cats already in the bedroom routine are often faster to re-train than starting fresh.',
        successSign: 'Cat settles in their designated spot within 20 minutes of lights out.'
    }
};

// ─────────────────────────────────────────────
// SOLUTION MAP
// ─────────────────────────────────────────────
const SLEEP_SOLUTION_MAP = {
    'cognitive':        ['vet_cognitive'],
    'hyperthyroid':     ['vet_hyperthyroid'],
    'zoomies':          ['core_sleep_protocol', 'schedule_shift'],
    'foot_attack':      ['foot_attacker', 'core_sleep_protocol'],
    'door_scratch':     ['door_scratcher', 'core_sleep_protocol'],
    'destructive':      ['surface_knocker', 'core_sleep_protocol'],
    'meowing':          ['core_sleep_protocol', 'schedule_shift'],
    'kitten':           ['kitten_energy'],
    'multi_cat':        ['multi_cat_night', 'core_sleep_protocol'],
    'bedroom':          ['bedroom_boundary', 'core_sleep_protocol'],
    'early_waker':      ['schedule_shift', 'core_sleep_protocol'],
};

function getSleepSolutions(ids) {
    return ids.map(id => SLEEP_SOLUTIONS[id]).filter(Boolean);
}
