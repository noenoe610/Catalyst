// ============================================================
// CATALYST - Aggression / Biting Solver
// Solutions Database
// Sources: Pam Johnson-Bennett (Think Like a Cat, Cat vs. Cat),
//          Jackson Galaxy (Total Cat Mojo),
//          Marilyn Krieger (Naughty No More!),
//          AVCVB (Decoding Your Cat),
//          John Bradshaw (Cat Sense),
//          Dr. Marty Becker (Your Cat: The Owner's Manual)
// ============================================================

const AGGRESSION_SOLUTIONS = {

    // ─────────────────────────────────────────────
    // EMERGENCY / SAFETY
    // ─────────────────────────────────────────────

    emergency_serious_injury: {
        id: 'emergency_serious_injury',
        type: 'emergency',
        urgency: 'SEEK HELP NOW',
        icon: '🚨',
        title: 'Serious Injury Risk — Professional Help Required',
        summary: 'When aggression causes wounds requiring medical care, this is beyond home management. You need a certified behaviorist and your vet involved immediately.',
        layer1: 'Stop all interaction that triggers attacks. Keep cat separated. Contact your vet and a certified cat behaviorist today.',
        why: 'Severe aggression causing injury can have medical roots (pain, neurological issues) or deep behavioral causes (trauma, improper socialization). Neither is safe to manage alone. A professional assessment protects both you and your cat. (Source: AVCVB, Decoding Your Cat)',
        steps: [
            { icon: '🩺', text: 'See your doctor if you have bite wounds — cat bites get infected rapidly due to deep puncture bacteria.' },
            { icon: '📞', text: 'Contact your vet to rule out pain, neurological issues, or illness as the cause.' },
            { icon: '🔍', text: 'Find a Certified Cat Behavior Consultant (CCBC) via IAABC.org or AVSAB.org.' },
            { icon: '🚪', text: 'In the meantime: separate the cat from high-conflict situations. Use baby gates, separate rooms.' }
        ],
        redFlags: [
            'Deep puncture wounds (cat bites drive bacteria deep)',
            'Aggression with no warning signs at all',
            'Sudden onset in a previously gentle cat',
            'Aggression accompanied by neurological signs (circling, seizures, disorientation)'
        ]
    },

    // ─────────────────────────────────────────────
    // PETTING-INDUCED AGGRESSION
    // ─────────────────────────────────────────────

    petting_induced: {
        id: 'petting_induced',
        type: 'behavioral',
        icon: '✋',
        title: 'Petting-Induced Aggression',
        summary: 'Your cat tolerates petting up to a threshold — then bites. This isn\'t meanness. It\'s overstimulation. The fix is learning to read their signals and stopping before the threshold.',
        layer1: 'Count your strokes. Most cats have a "petting limit" of 3–10 strokes before they tip into overstimulation. Stop well before that limit.',
        why: 'Cat skin has an unusually high density of nerve endings. What feels pleasant at first becomes overwhelming — and then painful — as stimulation accumulates. The bite is their last resort after subtler signals were missed. (Source: John Bradshaw, Cat Sense; Pam Johnson-Bennett, Think Like a Cat)',
        mainPlan: {
            title: 'Consent-Based Petting Protocol',
            duration: '2–4 weeks to establish new habits',
            steps: [
                { phase: 'Learn the warning signs', detail: 'Skin rippling along the back, tail beginning to flick or thump, ears rotating back or flattening, pupils dilating, head turning toward your hand. Any one of these = stop immediately.' },
                { phase: 'The 3-stroke rule', detail: 'Start with just 3 strokes, then pause completely. Wait. Does cat push into your hand or move away? If they push in — continue 3 more. If neutral or pulling away — session over. Always end on their terms.' },
                { phase: 'Let them initiate', detail: 'Allow cat to come to you, rub against you, and walk away freely. Never restrain during petting. The moment they can\'t escape, anxiety escalates.' },
                { phase: 'Find the safe zones', detail: 'Most cats tolerate: base of chin, cheeks, base of ears, top of head. Most cats dislike: belly, base of tail, legs. Map YOUR cat\'s preferences specifically.' }
            ]
        },
        doNots: [
            '🚫 Never punish the bite — the warning system is working correctly; you missed the earlier signals',
            '🚫 Don\'t pet "just one more stroke" when signs appear',
            '🚫 Don\'t restrain cat during petting — this accelerates aggression',
            '🚫 Don\'t assume belly exposure = belly invitation (it rarely is)'
        ],
        layer3: {
            title: 'Why This Works — The Science',
            content: 'Petting-induced aggression is sometimes called "status-induced aggression" but is more accurately overstimulation. Cats communicate discomfort through escalating signals: first subtle (skin ripple, slight tail movement), then moderate (ears back, tense body), then final warning (growl, swat), then bite. Humans often miss or ignore the first two levels, leaving the cat with no choice but to escalate. Consistent respect for their signals rebuilds trust and actually increases the total petting time cats will accept over weeks.'
        },
        timeline: '2–4 weeks. As trust builds, most cats extend their petting tolerance significantly.',
        successSign: 'When your cat starts the interaction themselves and stays relaxed past their old threshold.'
    },

    // ─────────────────────────────────────────────
    // PLAY AGGRESSION
    // ─────────────────────────────────────────────

    play_aggression: {
        id: 'play_aggression',
        type: 'behavioral',
        icon: '🎯',
        title: 'Play Aggression',
        summary: 'Your cat isn\'t being aggressive — they\'re hunting. The problem is their target is you. This is almost always caused by using hands/feet as toys and not providing appropriate outlets for the hunting drive.',
        layer1: 'Stop using hands or feet as toys immediately. Every time you wiggle your fingers at a cat, you train them that humans = prey.',
        why: 'Cats have a hard-wired predatory sequence: stalk → rush → pounce → grab → bite → kill. Indoor cats with no outlet redirect this drive. Kittens separated from littermates before 12 weeks never learned bite inhibition — brothers and sisters are how cats learn "that hurt, stop." (Source: John Bradshaw, Cat Sense; Jackson Galaxy, Total Cat Mojo)',
        mainPlan: {
            title: 'Redirecting the Hunt',
            duration: '3–6 weeks',
            steps: [
                { phase: 'Hands are NEVER toys — immediate rule', detail: 'From today: if cat grabs your hand, go completely limp and still (movement triggers prey drive). Say "ouch" calmly, then withdraw slowly. Stand up, walk away. End the interaction entirely for 2 minutes.' },
                { phase: 'Daily wand toy sessions (non-negotiable)', detail: '15–20 minutes of wand toy play, twice daily. Move the toy like prey: slow and lurking, then sudden bursts, then hiding. Always end with a "kill" — let them grab and hold the toy. Then immediately offer a small meal or treat (hunt → catch → eat → groom → sleep).' },
                { phase: 'Redirect mid-ambush', detail: 'When you see the stalk/crouch beginning (before the pounce): toss a toy in the opposite direction. Never reach toward a stalking cat.' },
                { phase: 'Puzzle feeders for mental drain', detail: 'Use puzzle feeders for at least one meal daily. Mental effort to get food burns the same energy as physical play and reduces redirected aggression significantly.' }
            ]
        },
        forKittensWithPoorBiteInhibition: {
            title: 'If Your Cat Was Weaned Early or Bottle-Fed',
            content: 'These cats genuinely don\'t know how hard is "too hard." You have to teach them what littermates would have: immediately withdraw all attention the moment teeth touch skin (even gently). No exceptions. Over 4–8 weeks, they calibrate. It\'s slower but it works.'
        },
        doNots: [
            '🚫 Never use spray bottles — they create fear and worsen overall aggression',
            '🚫 Never scruff or physically restrain — triggers defensive aggression',
            '🚫 Never "rough play" with hands even as a joke — mixed signals ruin training',
            '🚫 Don\'t punish after the fact — cats don\'t connect punishment to past actions'
        ],
        timeline: '3–6 weeks of consistent play routine. Significant improvement usually visible within 2 weeks.',
        successSign: 'Cat ambushes the wand toy, not your ankles.'
    },

    // ─────────────────────────────────────────────
    // FOOD AGGRESSION
    // ─────────────────────────────────────────────

    food_aggression: {
        id: 'food_aggression',
        type: 'behavioral',
        icon: '🍽️',
        title: 'Food Aggression',
        summary: 'Your cat guards food because at some level, they believe it might run out. This is resource insecurity — and it\'s very fixable with feeding structure and spatial management.',
        layer1: 'Feed your cat in a separate, private location where no one approaches them while eating.',
        why: 'Food aggression comes from resource insecurity — a deep instinct that food is scarce and must be protected. This is intensified by: unpredictable feeding times, competition from other pets, feeding in high-traffic areas, or a history of food scarcity. (Source: Pam Johnson-Bennett, Cat vs. Cat)',
        mainPlan: {
            title: 'Resource Security Protocol',
            duration: '2–3 weeks',
            steps: [
                { phase: 'Private feeding zone', detail: 'Feed in a quiet, low-traffic location. In multi-cat homes, feed cats in completely separate rooms with the door closed. No cat should be able to see or smell another\'s bowl.' },
                { phase: 'Scheduled meals (not free-feeding)', detail: 'Two meals daily at consistent times. Predictability = security. Knowing food comes reliably reduces the urgency to guard it.' },
                { phase: 'No approach rule during eating', detail: 'No one — human or animal — approaches the cat while eating. Teach children and housemates: food bowl is a no-go zone.' },
                { phase: 'Counter-conditioning (advanced)', detail: 'Once aggression is reduced: while cat eats, drop an even tastier treat near their bowl from a distance — don\'t approach. Gradually decrease distance over days. Cat learns: people near food = good things happen.' }
            ]
        },
        multiCatNote: 'In multi-cat households: n+1 feeding stations (one more than number of cats), in separate locations. Never make cats eat side by side if food aggression is present.',
        timeline: '1–2 weeks for significant improvement with private feeding. Counter-conditioning takes 3–6 weeks.',
        successSign: 'Cat eats without guarding posture (hunched over bowl, ears back, eating rapidly).'
    },

    // ─────────────────────────────────────────────
    // FEAR-BASED / DEFENSIVE AGGRESSION
    // ─────────────────────────────────────────────

    fear_based: {
        id: 'fear_based',
        type: 'behavioral',
        icon: '😰',
        title: 'Fear-Based / Defensive Aggression',
        summary: 'Your cat attacks because they feel cornered, threatened, or unsafe. The aggression is defensive — "I\'ll get you before you get me." The solution is building safety, not correcting behavior.',
        layer1: 'Never approach a fearful cat. Let them come to you. Give them more escape routes and hiding options immediately.',
        why: 'A fearful cat that can\'t flee will fight. This is the "fight or flight" response — and when flight is blocked (cornered, restrained, no hiding spots), fight is the only option left. Fear-based aggression is always communicating: "I don\'t feel safe." (Source: Pam Johnson-Bennett, Think Like a Cat; AVCVB, Decoding Your Cat)',
        mainPlan: {
            title: 'Safety & Trust Building Protocol',
            duration: '4–8 weeks (patience required)',
            steps: [
                { phase: 'Add escape routes immediately', detail: 'Cat trees, high shelves, open boxes, under-bed access — anywhere the cat can observe from safety or flee to. A cat that CAN escape rarely needs to fight.' },
                { phase: 'Stop all forced interaction', detail: 'No picking up, no cornering, no reaching toward the cat. Completely suspend approach-based interaction for 1–2 weeks. Let the cat reset their anxiety baseline.' },
                { phase: 'Presence without pressure', detail: 'Sit on the floor in the cat\'s space. Read a book. Don\'t look at them directly (direct eye contact is threatening). Let them approach on their timeline. This can take days or weeks — that\'s normal.' },
                { phase: 'Positive association building', detail: 'Every time cat is within comfortable distance: drop (don\'t place) a high-value treat near them without looking. Cat learns: your proximity = good things. Gradually decrease distance over weeks.' }
            ]
        },
        tools: [
            { name: 'Feliway Classic Diffuser', purpose: 'Synthetic facial pheromones — proven to reduce fear and defensive behaviors' },
            { name: 'Zylkene (casein supplement)', purpose: 'Natural anxiety reducer; safe for daily long-term use' },
            { name: 'Thundershirt for Cats', purpose: 'Gentle pressure reduces anxiety for some cats' }
        ],
        forRescueCats: 'Rescue and trauma cats may need 3–6 months of this approach. Progress is often invisible until suddenly it\'s not — one day they\'ll approach you. Don\'t rush it.',
        doNots: [
            '🚫 Never flood (force exposure to what they fear — this causes lasting trauma)',
            '🚫 Never punish fearful behavior — punishment + fear = aggression escalation',
            '🚫 Never restrain a fearful cat to "show them it\'s okay"'
        ],
        timeline: '4–8 weeks minimum. Rescue/trauma cats: 3–6 months. Progress is nonlinear.',
        successSign: 'Cat approaches you voluntarily, even from a distance.'
    },

    // ─────────────────────────────────────────────
    // REDIRECTED AGGRESSION
    // ─────────────────────────────────────────────

    redirected_aggression: {
        id: 'redirected_aggression',
        type: 'behavioral',
        icon: '⚡',
        title: 'Redirected Aggression',
        summary: 'Your cat saw, heard, or smelled something that aroused them intensely (outdoor cat, strange animal, loud noise) — and attacked the nearest available target: you. They weren\'t targeting you. They were flooded.',
        layer1: 'If your cat looks "wild-eyed" or agitated — do not approach or touch them. Leave the room completely and wait 30–60 minutes for arousal to fully subside.',
        why: 'When a cat\'s predatory or territorial arousal spikes (seeing an intruder cat outside, hearing a fight, smelling a threat), their nervous system floods with adrenaline. They can\'t redirect this internally — so whoever is nearby gets the overflow. This is completely different from other aggression types: the cat is not targeting you personally. (Source: Pam Johnson-Bennett, Think Like a Cat)',
        mainPlan: {
            title: 'Redirected Aggression Management',
            duration: '2–4 weeks to identify and manage triggers',
            steps: [
                { phase: 'Identify the trigger (critical)', detail: 'What was happening in the 5 minutes before the attack? Outdoor cat at window? Neighbor\'s dog? Loud noise? Strange smell on your clothes? Finding the trigger is 80% of the solution.' },
                { phase: 'Block the trigger', detail: 'Window film (lets in light, blocks cat view), move furniture away from windows, use a white noise machine to mask sounds. If you can\'t block it — manage the cat\'s access to that area.' },
                { phase: '30-minute rule', detail: 'After any arousal event: give the cat 30–60 minutes completely alone before any interaction. Arousal states persist far longer than they appear to — touching an aroused cat resets the attack response.' },
                { phase: 'Gradual desensitization (long-term)', detail: 'If the trigger can\'t be blocked: work at distance below threshold. Counter-condition using high-value treats whenever the trigger is present at a distance where the cat notices but doesn\'t react.' }
            ]
        },
        commonTriggers: [
            'Outdoor/stray cats visible from windows',
            'Unfamiliar smells on owner\'s clothing (another animal)',
            'Loud sudden noises (construction, fireworks)',
            'Veterinary visits (lingering arousal hours after)',
            'Fights or intense play between household pets'
        ],
        timeline: 'Once trigger is identified and blocked: improvement within days. Desensitization: 4–12 weeks.',
        successSign: 'You can identify the trigger before it escalates. Incidents become predictable, then preventable.'
    },

    // ─────────────────────────────────────────────
    // INTER-CAT AGGRESSION
    // ─────────────────────────────────────────────

    inter_cat_aggression: {
        id: 'inter_cat_aggression',
        type: 'behavioral',
        icon: '🐱🐱',
        title: 'Inter-Cat Aggression',
        summary: 'Your cats are in conflict over territory, resources, or social status. This is one of the most complex aggression types — but very manageable with environmental restructuring.',
        layer1: 'Increase resources immediately: more litter boxes, more feeding stations, more vertical space. Most inter-cat aggression is resource competition.',
        why: 'Cats are not inherently social animals — they are solitary hunters who can learn to coexist but require sufficient resources and territory to do so. When resources are insufficient, conflict is inevitable. (Source: Pam Johnson-Bennett, Cat vs. Cat; John Bradshaw, Cat Sense)',
        mainPlan: {
            title: 'Inter-Cat Harmony Protocol',
            duration: '4–8 weeks',
            steps: [
                { phase: 'Resource audit (do this today)', detail: 'Count: litter boxes (need n+1), food bowls (separate locations), water bowls, sleeping spots, high perches. Add until every cat has options that aren\'t visible from each other\'s main spots.' },
                { phase: 'Vertical territory expansion', detail: 'Cats establish hierarchy vertically. Add cat trees, wall shelves, or cleared shelf space so multiple cats can be "high up" simultaneously without conflict.' },
                { phase: 'Scheduled separate play', detail: 'Play with each cat separately, daily. Equal one-on-one time reduces competition for your attention — a common aggression driver.' },
                { phase: 'Reintroduction if severe', detail: 'If cats are actively fighting: separate completely into different rooms. Reintroduce through scent swapping (swap bedding), then visual barrier (glass door or baby gate), then supervised together. This takes 2–4 weeks but is highly effective.' }
            ]
        },
        tools: [
            { name: 'Feliway MultiCat Diffuser', purpose: 'Specifically formulated for multi-cat tension — different formula from Classic' },
            { name: 'Zylkene for both cats', purpose: 'Reduces overall anxiety; give to both cats simultaneously' },
            { name: 'Baby gate with small door', purpose: 'Allows visual contact and scent exchange during reintroduction without physical contact' }
        ],
        timeline: '4–8 weeks for environmental approach. Reintroduction protocol: 2–6 weeks additional.',
        successSign: 'Cats can be in the same room without one fleeing or posturing.'
    },

    // ─────────────────────────────────────────────
    // STRANGER / VISITOR AGGRESSION
    // ─────────────────────────────────────────────

    stranger_aggression: {
        id: 'stranger_aggression',
        type: 'behavioral',
        icon: '🚪',
        title: 'Fear-Based Aggression Toward Strangers',
        summary: 'Your cat is fine with you but attacks or threatens visitors. This is almost always under-socialization — they simply weren\'t exposed to enough different people as a kitten. It\'s manageable.',
        layer1: 'Tell visitors the rule: completely ignore the cat. No eye contact, no reaching, no talking to them. Let the cat approach entirely on their own terms.',
        why: 'The socialization window in cats closes around 7–9 weeks. Cats not exposed to diverse humans during this window are often permanently wary of strangers — not aggressive by nature, but fearful, which escalates to defensive aggression. (Source: John Bradshaw, Cat Sense; AVCVB, Decoding Your Cat)',
        mainPlan: {
            title: 'Visitor Desensitization Protocol',
            duration: '4–8 weeks',
            steps: [
                { phase: 'Safe room option', detail: 'Before visitors arrive: set up a comfortable room with everything the cat needs. Let cat choose — door open but safe room available. Takes pressure off completely.' },
                { phase: 'Visitor rules (brief them before)', detail: '"Please ignore the cat entirely — no eye contact, no reaching, no baby talk. If they approach you, let them sniff your hand without moving."' },
                { phase: 'Treat-based positive association', detail: 'Give visitors high-value treats to toss near (not to) the cat — without looking at them. Cat learns: strangers = food appears.' },
                { phase: 'Gradual exposure over multiple visits', detail: 'Same visitors repeatedly is easier than constant new faces. Progress through: ignoring → dropping treats → extending hand to sniff → brief chin scratch (if cat initiates).' }
            ]
        },
        timeline: '4–8 weeks with cooperative visitors. Some cats will always prefer minimal stranger contact — that\'s okay.',
        successSign: 'Cat stays in the room during visitor presence without aggression, even if distant.'
    },

    // ─────────────────────────────────────────────
    // HANDLING / GROOMING AGGRESSION
    // ─────────────────────────────────────────────

    handling_aggression: {
        id: 'handling_aggression',
        type: 'behavioral',
        icon: '✂️',
        title: 'Handling & Grooming Aggression',
        summary: 'Your cat tolerates being picked up, groomed, or medicated — until they don\'t. This is a combination of sensory sensitivity and loss of control. Both are addressable.',
        layer1: 'Separate handling from negative experiences. Build positive associations with touch before you need to do something unpleasant.',
        why: 'Handling aggression often develops from early negative experiences with restraint, or from specific body parts being painful (dental disease, arthritis, ear infection). If aggression is new or sudden around a specific area — that area may hurt. (Source: Dr. Marty Becker, Your Cat: The Owner\'s Manual)',
        mainPlan: {
            title: 'Desensitization & Cooperative Care Protocol',
            duration: '4–8 weeks',
            steps: [
                { phase: 'Pain check first', detail: 'New or sudden sensitivity to touch in a specific area (paws, mouth, back) = vet visit before behavioral work. You cannot desensitize pain.' },
                { phase: 'Body part desensitization', detail: 'Daily brief touch of the sensitive area — just 1 second — immediately followed by a high-value treat. Build up duration 1 second at a time over days. Never push past tolerance threshold.' },
                { phase: 'Towel wrap training', detail: 'Teach cat to accept "burrito wrap" in a towel as a positive experience, separately from grooming. Wrap briefly → treat → unwrap → done. Only use for actual grooming once cat is comfortable.' },
                { phase: 'Cooperative care signals', detail: 'Teach a "start" signal (click, word) that tells cat what\'s coming. Consistent signals + consistent rewards = cat learns to predict and accept handling because it always ends with something good.' }
            ]
        },
        vetNote: 'For cats requiring frequent medication or treatment: ask your vet about compounding (medication in a transdermal gel applied to ear flap — no pill, no fight).',
        timeline: '4–8 weeks for significant improvement. Some handling sensitivity is lifelong — management is the goal.',
        successSign: 'Cat accepts brief nail trim or ear check without aggression.'
    },

    // ─────────────────────────────────────────────
    // PAIN-RELATED AGGRESSION
    // ─────────────────────────────────────────────

    pain_related: {
        id: 'pain_related',
        type: 'vet_required',
        urgency: 'SEE VET',
        icon: '🩺',
        title: 'Pain-Related Aggression — Vet Visit Required',
        summary: 'Your cat\'s aggression may be driven by pain. A cat in pain will bite when touched near the painful area, or lash out preemptively out of fear of being touched.',
        layer1: 'Schedule a vet appointment before doing any behavioral work. You cannot train away pain.',
        why: 'Dental disease affects over 70% of cats over 3 years old. Arthritis is severely under-diagnosed in cats. Both cause significant pain that manifests as aggression when touched. A behavioral approach applied to a pain-based problem will always fail and often makes it worse. (Source: Dr. Marty Becker, Your Cat: The Owner\'s Manual)',
        steps: [
            { icon: '🩺', text: 'Schedule a full physical exam. Mention the aggression and when/where it happens — this guides the vet to check specific areas.' },
            { icon: '📋', text: 'Ask specifically about: dental radiographs (not just visual check), arthritis assessment, and any areas your cat guards or reacts to.' },
            { icon: '💊', text: 'If pain is found and managed: give 2–4 weeks on pain medication before reassessing aggression. Many cases resolve completely with pain management.' },
            { icon: '🔄', text: 'If pain is ruled out: return to behavioral approaches knowing the baseline is clean.' }
        ],
        commonPainCauses: [
            'Dental disease (tooth root abscess, resorptive lesions)',
            'Arthritis / joint pain (especially hips, spine)',
            'Urinary tract infection or blockage',
            'Ear infection or otitis',
            'Skin conditions, wounds, or parasites'
        ],
        timeline: 'Depends on diagnosis. Pain-managed cats often show dramatic behavioral improvement within 2–4 weeks.'
    },

    // ─────────────────────────────────────────────
    // MEDICAL / NEUROLOGICAL AGGRESSION
    // ─────────────────────────────────────────────

    medical_neurological: {
        id: 'medical_neurological',
        type: 'vet_required',
        urgency: 'SEE VET SOON',
        icon: '🧠',
        title: 'Possible Medical or Neurological Cause',
        summary: 'Sudden-onset aggression in a previously gentle cat — especially with no obvious trigger — can indicate a medical issue requiring investigation.',
        layer1: 'Sudden aggression changes in adult cats always warrant a vet visit to rule out medical causes first.',
        why: 'Hyperthyroidism, hypertension, brain tumors, toxoplasmosis, FIV/FeLV, and cognitive dysfunction can all manifest as sudden personality changes including aggression. These are not behavioral problems — they require medical treatment. (Source: AVCVB, Decoding Your Cat)',
        steps: [
            { icon: '📋', text: 'Document exactly: when it started, what triggers it (or if there are none), whether it\'s getting worse, and any other behavioral or physical changes.' },
            { icon: '🩺', text: 'Request a senior wellness panel if cat is 8+, including thyroid levels and blood pressure.' },
            { icon: '🦠', text: 'Ask about FIV/FeLV testing if not recently done, and toxoplasmosis if cat has outdoor access.' }
        ],
        timeline: 'Depends entirely on diagnosis and treatment response.'
    }
};

// ─────────────────────────────────────────────
// SOLUTION MAPPING
// ─────────────────────────────────────────────

const AGGRESSION_SOLUTION_MAP = {
    'petting_induced':       ['petting_induced'],
    'play_aggression':       ['play_aggression'],
    'food_aggression':       ['food_aggression'],
    'fear_based':            ['fear_based'],
    'redirected':            ['redirected_aggression'],
    'inter_cat':             ['inter_cat_aggression'],
    'strangers':             ['stranger_aggression'],
    'handling':              ['handling_aggression'],
    'pain_suspected':        ['pain_related'],
    'sudden_onset':          ['medical_neurological', 'pain_related'],
    'emergency':             ['emergency_serious_injury'],
};

function getAggressionSolutions(ids) {
    return ids.map(id => AGGRESSION_SOLUTIONS[id]).filter(Boolean);
}
