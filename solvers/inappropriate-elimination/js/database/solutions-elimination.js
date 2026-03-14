// ============================================================
// CATALYST - Inappropriate Elimination (Spraying/Marking) Solver
// Solutions Database
// Sources: Pam Johnson-Bennett (Think Like a Cat, Cat vs. Cat),
//          Dr. Tony Buffington (Ohio State Indoor Cat Initiative),
//          AVCVB (Decoding Your Cat),
//          Dr. Marty Becker (Your Cat: The Owner's Manual)
// ============================================================

const ELIMINATION_SOLUTIONS = {

    // ─────────────────────────────────────────────
    // EMERGENCY / VET
    // ─────────────────────────────────────────────

    emergency_blockage: {
        id: 'emergency_blockage',
        type: 'emergency',
        urgency: 'EMERGENCY — GO NOW',
        icon: '🚨',
        title: 'Possible Urinary Blockage — Life-Threatening Emergency',
        summary: 'A cat straining to urinate with little or no output is a medical emergency. A blocked bladder can be fatal within 24-48 hours. Go to an emergency vet immediately.',
        layer1: 'This is not a behavioral issue. Go to the nearest emergency vet NOW. Do not wait until morning.',
        why: 'Urinary blockages — most common in male cats — prevent the bladder from emptying. Toxins accumulate rapidly in the bloodstream. Without treatment, this is fatal. Straining + no urine output = emergency. (Source: Dr. Marty Becker, Your Cat: The Owner\'s Manual)',
        steps: [
            { icon: '🚗', text: 'Go to an emergency vet clinic immediately — do not wait.' },
            { icon: '📋', text: 'Tell them: "My cat is straining to urinate with no urine output." This gets you prioritized.' },
            { icon: '⏱️', text: 'Blockages lasting 24+ hours can cause permanent kidney damage or death.' }
        ]
    },

    urgent_uti: {
        id: 'urgent_uti',
        type: 'vet_required',
        urgency: 'SEE VET SOON',
        icon: '🩺',
        title: 'Possible UTI, Crystals, or FLUTD — Vet Visit Required',
        summary: 'Blood in urine, crying while urinating, or frequent litter box visits with small amounts signal a urinary tract problem. This requires veterinary diagnosis and treatment.',
        layer1: 'Schedule a vet appointment within 24-48 hours. Collect a urine sample if possible — your vet will test for infection, crystals, and inflammation.',
        why: 'Feline Lower Urinary Tract Disease (FLUTD) is an umbrella term covering UTIs, crystals, stones, and sterile inflammation. All cause pain, urgency, and inappropriate elimination. Treatment depends on diagnosis — antibiotics for infection, diet change for crystals, pain management for inflammation. (Source: Dr. Tony Buffington, Ohio State Indoor Cat Initiative)',
        steps: [
            { icon: '🩺', text: 'Request urinalysis and possibly urine culture. Bring a fresh urine sample if you can safely collect one.' },
            { icon: '💊', text: 'If crystals/stones: prescription diet (c/d, s/o) dissolves some types. If infection: antibiotics.' },
            { icon: '💧', text: 'Increase water intake: fountain, wet food, ice cubes in water. Dilute urine prevents crystal formation.' },
            { icon: '📋', text: 'After treatment starts: monitor litter box use. If inappropriate elimination continues after medical issue is resolved, there may be a learned aversion to the box.' }
        ]
    },

    vet_required_first: {
        id: 'vet_required_first',
        type: 'vet_required',
        urgency: 'VET VISIT REQUIRED',
        icon: '🏥',
        title: 'Medical Causes Must Be Ruled Out Before Behavioral Treatment',
        summary: '60-70% of inappropriate elimination cases have an underlying medical component. Treating this as purely behavioral without a vet check delays real treatment and lets medical conditions worsen.',
        layer1: 'Book a vet appointment before trying any behavioral interventions. Request urinalysis at minimum.',
        why: 'Urinary tract infections, crystals, kidney disease, diabetes, arthritis, and cognitive dysfunction all cause inappropriate elimination. A cat in pain or discomfort will avoid the litter box even if the box itself is perfect. Behavioral training does not fix medical problems. (Source: AVCVB, Decoding Your Cat)',
        steps: [
            { icon: '📞', text: 'Call your vet and specifically request urinalysis. Many vets don\'t run this automatically.' },
            { icon: '🩺', text: 'For cats over 7: request full senior panel including kidney function (BUN, creatinine, SDMA).' },
            { icon: '🦴', text: 'For cats showing signs of stiffness or age: discuss arthritis evaluation. Painful cats avoid jumping into litter boxes.' },
            { icon: '✅', text: 'Once medical causes are ruled out OR treated: you can then address any remaining behavioral component.' }
        ]
    },

    // ─────────────────────────────────────────────
    // INTACT CAT — SPAY/NEUTER
    // ─────────────────────────────────────────────

    intact_cat_spraying: {
        id: 'intact_cat_spraying',
        type: 'medical_recommendation',
        urgency: 'SPAY/NEUTER RECOMMENDED',
        icon: '✂️',
        title: 'Intact Cat Spraying — Spay/Neuter Is the Primary Solution',
        summary: '90% of intact male cats spray. Intact females spray when in heat. This is reproductive behavior driven by hormones — it cannot be trained away. Spaying or neutering resolves it in the vast majority of cases.',
        layer1: 'Schedule spaying (female) or neutering (male) with your vet. This is not optional if you want the spraying to stop.',
        why: 'Spraying in intact cats is biological communication — marking territory to attract mates or signal reproductive status. No amount of behavioral intervention addresses the hormonal root cause. Neutering removes the testosterone that drives male spraying. Spaying eliminates heat cycles that trigger female spraying. (Source: Pam Johnson-Bennett, Think Like a Cat)',
        mainPlan: {
            title: 'Spay/Neuter Timeline',
            duration: 'Improvement within 2-4 weeks of surgery',
            steps: [
                { phase: 'Schedule the procedure', detail: 'Contact your vet. Males can be neutered as early as 8-12 weeks. Females can be spayed as early as 8-12 weeks but many vets prefer to wait until 4-6 months.' },
                { phase: 'Understand the timeline', detail: 'Testosterone levels drop gradually after neutering — it can take 2-4 weeks for the behavior to stop entirely. Don\'t expect instant results the day after surgery.' },
                { phase: 'Clean all sprayed areas thoroughly', detail: 'Use enzymatic cleaner (Nature\'s Miracle, Rocco & Roxie) on every sprayed surface while waiting for surgery. Residual scent triggers re-spraying.' },
                { phase: 'If spraying continues 6+ weeks post-surgery', detail: 'Rare but possible — the behavior may have become learned/habitual rather than purely hormonal. At that point, treat it as behavioral spraying (see territorial spraying solutions).' }
            ]
        },
        layer3: {
            title: 'Why Spraying Persists in Some Neutered Cats',
            content: 'In about 10% of cases, cats neutered after sexual maturity continue spraying even after hormone levels drop. This happens because the behavior — originally hormonal — became a learned response to environmental triggers (stress, other cats, territory defense). Early neutering (before 6 months) nearly eliminates this risk, which is why vets now recommend neutering before the first heat or mating behaviors develop.'
        },
        timeline: 'Spraying typically stops within 2-4 weeks of spaying/neutering. If it continues beyond 6 weeks, treat as behavioral.',
        successSign: 'No new spray marks appearing after the 4-week post-surgery window.'
    },

    // ─────────────────────────────────────────────
    // SPRAYING — OUTDOOR CAT TRIGGER
    // ─────────────────────────────────────────────

    outdoor_cat_spraying: {
        id: 'outdoor_cat_spraying',
        type: 'behavioral',
        icon: '🪟',
        title: 'Outdoor Cat-Triggered Territorial Spraying',
        summary: 'Your indoor cat can see, hear, or smell outdoor cats through windows or doors. This triggers a territorial response — spraying to mark boundaries and signal "this is my space."',
        layer1: 'Block visual access to outdoor cats. Use window film, close curtains, or rearrange furniture so your cat can\'t see outside where strays appear.',
        why: 'Cats are territorial. When an indoor cat sees an outdoor cat in what they perceive as their territory, it triggers defensive marking behavior. The indoor cat is saying "this is MY space" through scent marking. The trigger is the outdoor cat — not your indoor cat being "bad." (Source: Pam Johnson-Bennett, Cat vs. Cat)',
        mainPlan: {
            title: 'Outdoor Cat Trigger Elimination Protocol',
            duration: '2-4 weeks after triggers are removed',
            steps: [
                { phase: 'Identify where outdoor cats appear', detail: 'Watch for patterns. Are outdoor cats walking past specific windows? Sitting on your porch? Coming into your yard? Note the times and locations.' },
                { phase: 'Block visual access immediately', detail: 'Frosted window film, curtains, or temporarily cover the lower 3 feet of windows with cardboard. Your cat can\'t spray in response to what they can\'t see.' },
                { phase: 'Deter outdoor cats from your property', detail: 'Motion-activated sprinklers near windows. Remove food sources (secure trash, don\'t leave pet food outside). Ask neighbors to keep their cats indoors.' },
                { phase: 'Feliway MultiCat diffusers', detail: 'Place one near each commonly sprayed window. The synthetic pheromones reduce territorial anxiety even when the outdoor cat is still present but blocked from view.' }
            ]
        },
        tools: [
            { name: 'Frosted window film (Gila, Artscape)', purpose: 'Blocks view while allowing light — permanent solution' },
            { name: 'Motion-activated sprinkler (Orbit Yard Enforcer)', purpose: 'Deters outdoor cats from approaching windows and doors' },
            { name: 'Feliway MultiCat Diffuser', purpose: 'Reduces territorial stress — place near sprayed areas' }
        ],
        timeline: '2-4 weeks after outdoor cat access is blocked. If spraying continues, there may be residual anxiety or additional triggers.',
        successSign: 'No new spray marks in the 2 weeks after blocking outdoor cat visibility.'
    },

    // ─────────────────────────────────────────────
    // SPRAYING — MULTI-CAT TENSION
    // ─────────────────────────────────────────────

    multicat_spraying: {
        id: 'multicat_spraying',
        type: 'behavioral',
        icon: '🐈🐈‍⬛',
        title: 'Multi-Cat Household Spraying',
        summary: 'Inter-cat tension — competition for resources, territory disputes, or one cat bullying another — is the most common behavioral cause of spraying. More cats = more stress if resources aren\'t properly distributed.',
        layer1: 'Increase resources immediately: follow the n+1 rule for litter boxes, add feeding stations, and create vertical territory. Separate cats if conflict is severe.',
        why: 'In a home with multiple cats, spraying is often one cat\'s way of claiming space or responding to feeling threatened by another cat. Even cats who "get along" may compete for prime territory or resources, creating low-level chronic stress. (Source: Pam Johnson-Bennett, Cat vs. Cat)',
        mainPlan: {
            title: 'Multi-Cat Resource Optimization Plan',
            duration: '2-6 weeks',
            steps: [
                { phase: 'Litter box audit — n+1 rule', detail: 'Number of cats + 1 = minimum boxes. For 2 cats: 3 boxes. Place in separate locations — not all in one room. Cats see clustered boxes as one territory. Boxes in different rooms reduce territorial disputes.' },
                { phase: 'Feeding station separation', detail: 'Feed cats in different rooms or out of sight of each other. A cat watching another eat feels resource competition. Separate feeding eliminates this specific stressor entirely.' },
                { phase: 'Vertical territory expansion', detail: 'Cat trees, wall shelves, cleared windowsills. Vertical space allows multiple cats to feel "high status" simultaneously without direct conflict. Critical in small homes.' },
                { phase: 'Identify the sprayer if possible', detail: 'Set up a camera or use UV blacklight to find spray marks. If one cat is the primary sprayer, they may be the most stressed. Give that cat extra resources and safe spaces.' },
                { phase: 'Feliway MultiCat in all shared areas', detail: 'Living room, hallway, anywhere cats cross paths. This specific formula is proven to reduce inter-cat tension.' }
            ]
        },
        severeTension: 'If cats are actively fighting or one is hiding constantly: consider temporary separation and a full reintroduction protocol. Chronic spraying in multi-cat homes sometimes requires treating the cats as if they\'re meeting for the first time.',
        timeline: '2-4 weeks for mild tension. 6-12 weeks for severe multi-cat conflict.',
        successSign: 'No new spray marks and cats can be in the same room without tension.'
    },

    // ─────────────────────────────────────────────
    // SPRAYING — ANXIETY/CHANGE
    // ─────────────────────────────────────────────

    anxiety_spraying: {
        id: 'anxiety_spraying',
        type: 'behavioral',
        icon: '😰',
        title: 'Stress and Anxiety-Driven Spraying',
        summary: 'A major life change — new person, new pet, move, loss of a companion — has triggered anxiety that is expressing itself as spraying. Finding and managing the stressor is the primary solution.',
        layer1: 'Identify the trigger and either remove it or gradually desensitize the cat to it. Use Feliway Classic (not MultiCat) and create safe, predictable routines.',
        why: 'Spraying is not "revenge" or "spite" — it is a cat\'s way of creating security when their environment feels unstable. By depositing their own scent, they are trying to make the space feel safer. The behavior is rooted in anxiety, not malice. (Source: AVCVB, Decoding Your Cat)',
        mainPlan: {
            title: 'Anxiety Reduction Protocol',
            duration: '4-8 weeks',
            steps: [
                { phase: 'Identify the stressor', detail: 'What changed right before spraying started? New person moved in? Someone left? New furniture? Construction noise? New baby? Even positive changes (new partner, new house) are stressful to cats.' },
                { phase: 'Create positive associations with the stressor', detail: 'If the stressor is a new person: have that person give all treats and meals for 2 weeks. If it\'s a new pet: proper slow introduction protocol. If it\'s a new room/furniture: place treats and play sessions in that space.' },
                { phase: 'Feliway Classic diffuser', detail: 'Place in the cat\'s core territory — where they sleep and eat. This formula (not MultiCat) targets general anxiety rather than inter-cat tension.' },
                { phase: 'Restore routine and predictability', detail: 'Feed at exactly the same times daily. Keep litter boxes, food stations, and sleeping spots in consistent locations. Predictability reduces anxiety faster than almost anything.' },
                { phase: 'Safe space with vertical access', detail: 'Give the cat at least one high hiding spot that is entirely theirs — no one reaches into it. A cat tree in a low-traffic room works well.' }
            ]
        },
        tools: [
            { name: 'Feliway Classic Diffuser', purpose: 'For general anxiety (not inter-cat tension) — place in core living areas' },
            { name: 'Zylkene or Solliquin', purpose: 'Natural calming supplements — start 2 weeks before anticipated stressors like moving or guests' },
            { name: 'Prozac (fluoxetine)', purpose: 'For severe chronic anxiety — requires vet prescription and 4-6 weeks to take effect' }
        ],
        timeline: '4-8 weeks after stressor is managed. Medication takes 4-6 weeks to show effect.',
        successSign: 'Cat returns to normal behavior including play, grooming, and relaxed body language. Spraying stops.'
    },

    // ─────────────────────────────────────────────
    // URINATING — LITTER BOX AVERSION
    // ─────────────────────────────────────────────

    litterbox_aversion: {
        id: 'litterbox_aversion',
        type: 'behavioral',
        icon: '🚽',
        title: 'Litter Box Aversion',
        summary: 'Your cat is avoiding the litter box because something about it is unpleasant — too dirty, wrong location, wrong litter type, painful association, or the box itself is the problem.',
        layer1: 'Audit every aspect of the litter box setup: number, size, type, litter, location, and cleanliness. One or more of these is wrong for your cat.',
        why: 'Cats are fastidious. A box that smells wrong, feels wrong, or is associated with pain (from a previous UTI) will be avoided. Unlike dogs, cats will not "hold it" — they will find an alternative location. The alternative location is not random; it reveals what they prefer. (Source: Dr. Tony Buffington, Ohio State Indoor Cat Initiative)',
        mainPlan: {
            title: 'Complete Litter Box Audit & Optimization',
            duration: '1-4 weeks',
            steps: [
                { phase: 'Number: n+1 rule', detail: 'Number of cats + 1 = minimum boxes. One cat = 2 boxes minimum. Multi-level home = at least one box per floor. A cat who can\'t make it to the one box in time will eliminate elsewhere.' },
                { phase: 'Size: 1.5x cat length minimum', detail: 'Most commercial litter boxes are too small. Large storage bins (18-24 gallons) with entrance cut out work better than most sold-as-litter-boxes. Cat should be able to turn around comfortably.' },
                { phase: 'Type: uncovered strongly preferred', detail: 'Covered boxes trap odors and feel confining. Most cats prefer uncovered. If you must use a cover (odor control), remove the door flap — that\'s the part cats hate most.' },
                { phase: 'Litter: unscented, fine-grained clumping', detail: 'Most cats prefer litter that feels closest to sand. Avoid scented, avoid large pellets. Depth: 2-3 inches. Run a preference test: offer 3 boxes with different litters and see which gets used.' },
                { phase: 'Location: quiet, low-traffic, accessible', detail: 'Not near food/water. Not in basement if cat is elderly/arthritic. Not in high-traffic areas. Place a box WHERE the cat is currently eliminating — this is the location they prefer.' },
                { phase: 'Cleanliness: scoop 1-2x daily minimum', detail: 'This is non-negotiable. Cats have a far stronger sense of smell than humans. A box that seems "fine" to you may be unbearable to a cat. Scoop morning and night. Full litter change weekly.' }
            ]
        },
        preferenceTest: {
            title: 'Litter Preference Test',
            detail: 'Offer 3-4 identical boxes side by side with different litters: fine clumping, non-clumping, crystal, and pellet. See which the cat chooses over 3-5 days. Many "picky" cats have a simple texture preference that\'s being ignored.'
        },
        layer3: {
            title: 'Why Location Matters — Feline Bathroom Psychology',
            content: 'In the wild, cats eliminate away from their core territory (nest, food sources) to avoid attracting predators. This is why many cats refuse boxes placed near their food. They also prefer quiet, low-traffic areas where they won\'t be ambushed mid-elimination — a vulnerable position. A cat urinating on your bed or in a corner may simply be choosing what feels like a safer, more private location than the current box placement offers.'
        },
        timeline: '1-2 weeks if the issue is purely box setup. 4 weeks if there\'s learned aversion from past pain.',
        successSign: 'Consistent litter box use for 2 weeks straight with no accidents.'
    },

    // ─────────────────────────────────────────────
    // URINATING — BED/COUCH
    // ─────────────────────────────────────────────

    bed_urination: {
        id: 'bed_urination',
        type: 'behavioral',
        icon: '🛏️',
        title: 'Urinating on Bed or Furniture',
        summary: 'Bed urination is one of the most common owner complaints and one of the most frustrating. It is almost always either medical pain or severe anxiety — not "spite."',
        layer1: 'Vet visit first — always. Bed urination is strongly correlated with urinary pain. If medical causes are ruled out, this is anxiety-driven and requires stress management.',
        why: 'Cats urinate on beds for two main reasons: (1) Painful urination (UTI, crystals) causes them to associate the litter box with pain, so they seek soft surfaces elsewhere. (2) High anxiety causes them to surround themselves with their owner\'s scent to feel safe — your bed smells most strongly of you. (Source: Pam Johnson-Bennett, Think Like a Cat)',
        mainPlan: {
            title: 'Bed Urination Correction Protocol',
            duration: '2-6 weeks',
            steps: [
                { phase: 'Vet visit — non-negotiable', detail: 'Request urinalysis. Bed urination is one of the strongest predictors of urinary tract issues. If medical, treat that first — the behavioral component may resolve on its own.' },
                { phase: 'Make the bed completely inaccessible', detail: 'Close the bedroom door during the retraining period. If the cat can\'t access the bed, they can\'t urinate on it. This is management, not a solution, but it prevents reinforcement of the behavior while you address the root cause.' },
                { phase: 'If medical cause was found and treated', detail: 'The cat may have learned aversion to the litter box because it was associated with pain. Provide a brand new box in a new location with completely different litter. Break the negative association.' },
                { phase: 'If behavioral/anxiety-driven', detail: 'Feliway Classic diffuser in bedroom. Increase interactive playtime (reduces stress). Identify and manage stressors. Provide a soft-substrate litter option — some cats prefer this when anxious.' },
                { phase: 'Clean the bed thoroughly', detail: 'Enzymatic cleaner on mattress and bedding. Even trace scent will trigger re-urination. Waterproof mattress protector going forward.' }
            ]
        },
        doNots: [
            '🚫 Never punish — this is pain or fear, not defiance',
            '🚫 Never rub the cat\'s nose in it — this causes fear and worsens the problem',
            '🚫 Don\'t reopen bedroom access until 2 weeks of perfect litter box use elsewhere'
        ],
        timeline: '2-4 weeks if medical. 4-6 weeks if anxiety-driven.',
        successSign: 'Can reintroduce bedroom access without recurrence after 2 weeks of perfect box use.'
    },

    // ─────────────────────────────────────────────
    // DEFECATING OUTSIDE BOX
    // ─────────────────────────────────────────────

    defecation_outside_box: {
        id: 'defecation_outside_box',
        type: 'behavioral',
        icon: '💩',
        title: 'Defecating Outside the Litter Box',
        summary: 'Inappropriate defecation has different causes than urination. Medical issues (constipation, diarrhea, arthritis) and box cleanliness are the most common culprits.',
        layer1: 'Vet check for constipation or diarrhea. Increase box cleanliness — scoop immediately after every poop. Lower-sided box if the cat is older or arthritic.',
        why: 'Cats are more particular about feces cleanliness than urine. A box that\'s "fine" for urine may be unacceptable for defecation. Additionally, constipation causes painful defecation, leading cats to avoid the box. Diarrhea means they can\'t make it in time. (Source: Dr. Tony Buffington, Ohio State Indoor Cat Initiative)',
        mainPlan: {
            title: 'Defecation Issue Resolution Protocol',
            duration: '1-4 weeks',
            steps: [
                { phase: 'Medical check — stool sample', detail: 'Bring a fresh stool sample to your vet. Check for parasites, inflammation, and assess stool consistency. Constipation and diarrhea are both common and treatable.' },
                { phase: 'Increase box cleanliness drastically', detail: 'Scoop immediately after every bowel movement. Some cats want a completely clean box for defecation even if they tolerate some urine. This is the single most effective intervention.' },
                { phase: 'Provide a separate "poop box"', detail: 'Some cats prefer to urinate in one box and defecate in another. Offer at least 2 boxes in different locations and see if the cat self-segregates.' },
                { phase: 'Lower-sided box or box with ramp', detail: 'Arthritis in hips or back legs makes it difficult to climb into standard boxes. Senior cats and declawed cats especially benefit from easy-entry boxes.' },
                { phase: 'Softer litter for declawed cats', detail: 'Declawed cats often have chronic paw pain. Clay litter can be too harsh. Try Yesterday\'s News pellets or shredded paper.' }
            ]
        },
        timeline: '1-2 weeks if box cleanliness or accessibility. 4 weeks if medical issue is being treated.',
        successSign: 'Consistent box use for 2 weeks with no accidents.'
    },

    // ─────────────────────────────────────────────
    // ENZYMATIC CLEANING PROTOCOL
    // ─────────────────────────────────────────────

    enzymatic_cleaning: {
        id: 'enzymatic_cleaning',
        type: 'essential_protocol',
        icon: '🧼',
        title: 'Enzymatic Cleaning — The Non-Negotiable First Step',
        summary: 'Regular household cleaners do not break down the uric acid in cat urine. To a cat, the scent remains even after cleaning — triggering re-marking. Enzymatic cleaners are required, not optional.',
        layer1: 'Use Nature\'s Miracle, Rocco & Roxie, or Anti-Icky-Poo on every single accident spot. Soak the area thoroughly — don\'t just spray the surface.',
        why: 'Cat urine contains uric acid crystals that bond to surfaces. Soap, bleach, ammonia, and vinegar do not break these down — they may mask the scent to humans but cats can still smell it. Enzymatic cleaners contain bacteria that consume the uric acid, eliminating the scent at the molecular level. (Source: Pam Johnson-Bennett, Think Like a Cat)',
        mainPlan: {
            title: 'Proper Enzymatic Cleaning Protocol',
            duration: 'Immediate — do this before any other intervention',
            steps: [
                { phase: 'Find all spots with a UV blacklight', detail: 'Cat urine glows under UV light. Check walls, baseboards, furniture — not just the floor. You must clean every spot, not just the obvious ones.' },
                { phase: 'Blot, don\'t rub', detail: 'Remove as much urine as possible before applying cleaner. Press paper towels down, don\'t rub (which spreads it deeper into fibers).' },
                { phase: 'Saturate with enzymatic cleaner', detail: 'Spray heavily — the cleaner must reach as deep as the urine went. For carpet, soak through to the padding. For walls, spray from 6 inches above the mark down to the floor.' },
                { phase: 'Let it sit — do not wipe', detail: 'The enzymes need 10-15 minutes to work. Don\'t blot it up immediately. Let it air dry or cover with a damp towel to slow evaporation.' },
                { phase: 'Repeat if needed', detail: 'Old stains or heavy marking may require 2-3 applications. If the cat returns to the same spot after cleaning, you didn\'t fully eliminate the scent.' }
            ]
        },
        tools: [
            { name: 'Nature\'s Miracle or Rocco & Roxie', purpose: 'Enzymatic cleaner — breaks down uric acid completely' },
            { name: 'UV blacklight flashlight', purpose: 'Reveals all urine spots including old dried marks invisible to the eye' },
            { name: 'Waterproof mattress protector', purpose: 'For beds — prevents future accidents from soaking into the mattress' }
        ],
        doNots: [
            '🚫 Never use ammonia-based cleaners — ammonia smells like cat urine and attracts re-marking',
            '🚫 Never use bleach on cat urine — creates toxic fumes and doesn\'t eliminate scent',
            '🚫 Don\'t assume "clean to human nose" means clean to cat nose'
        ],
        timeline: 'Immediate and ongoing. Re-clean any spot the cat returns to.',
        successSign: 'Cat does not return to previously marked spots after enzymatic cleaning.'
    }
};

function getEliminationSolutions(ids) {
    return ids.map(id => ELIMINATION_SOLUTIONS[id]).filter(Boolean);
}
