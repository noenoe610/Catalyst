// ============================================================
// CATALYST - Multi-Cat Introduction Protocol Solver
// Solutions Database
// Sources: Pam Johnson-Bennett (Cat vs. Cat, Think Like a Cat),
//          Jackson Galaxy (Total Cat Mojo),
//          John Bradshaw (Cat Sense),
//          AVCVB (Decoding Your Cat)
// ============================================================

const MULTICAT_SOLUTIONS = {

    // ─────────────────────────────────────────────
    // PREVENTIVE — planning to get second cat
    // ─────────────────────────────────────────────

    preventive_planning: {
        id: 'preventive_planning',
        type: 'planning',
        icon: '🗺️',
        title: 'Pre-Adoption Planning Guide',
        summary: 'You\'re in the best possible position — planning ahead means you can set up everything correctly before the new cat arrives. Rushed decisions cause years of conflict.',
        layer1: 'Before bringing a second cat home: assess your current cat\'s personality, prepare a dedicated isolation room with all resources, and have 3+ litter boxes ready.',
        why: 'The single biggest predictor of multi-cat success is how well the introduction is managed in the first 4-8 weeks. Cats that meet face-to-face too early develop fear and aggression patterns that can persist for years — or permanently. A proper introduction takes patience but costs nothing except time. (Source: Pam Johnson-Bennett, Cat vs. Cat)',
        mainPlan: {
            title: 'Before the New Cat Arrives',
            duration: 'Preparation phase — 1-2 weeks before adoption',
            steps: [
                { phase: 'Assess your current cat\'s social history', detail: 'Has your cat ever lived successfully with other cats? A cat with positive cat-to-cat history will integrate faster. A cat who has always been alone may find another cat highly stressful — factor this into your timeline.' },
                { phase: 'Choose wisely — personality matching matters', detail: 'Two high-energy young cats = great. Senior cat + kitten = difficult. Two equally territorial adults = risky. If you have a fearful or territorial resident cat, ask the shelter to match you with a confident-but-not-dominant cat. Opposite sex pairs generally get along better than same-sex adult males.' },
                { phase: 'Prepare the isolation room now', detail: 'Designate a spare room (or bathroom minimum) with: litter box, food/water bowls, comfortable bed, some hiding spots (open carrier, cardboard box), and a few toys. This room is the new cat\'s entire world for the first 1-2 weeks.' },
                { phase: 'Resource audit your whole home', detail: 'Count: litter boxes (need at least 3 for 2 cats, in different locations), feeding stations (separate areas), water bowls, cat trees and high spaces. Add what\'s missing before day one.' }
            ]
        },
        compatibilityGuide: {
            title: 'Compatibility Quick Guide',
            combos: [
                { pair: 'Kitten + Kitten', rating: '⭐⭐⭐⭐⭐', note: 'Easiest — they grow up together' },
                { pair: 'Kitten + Social Adult', rating: '⭐⭐⭐⭐', note: 'Good — adult usually tolerates kitten energy' },
                { pair: 'Two Social Adults (opposite sex)', rating: '⭐⭐⭐⭐', note: 'Good — with proper introduction' },
                { pair: 'Two Social Adults (same sex)', rating: '⭐⭐⭐', note: 'Moderate — needs careful management' },
                { pair: 'Social Adult + Shy Cat', rating: '⭐⭐⭐', note: 'Moderate — ensure shy cat has refuges' },
                { pair: 'Senior + Kitten', rating: '⭐⭐', note: 'Difficult — kitten energy stresses seniors' },
                { pair: 'Two Territorial Adults', rating: '⭐', note: 'Very challenging — seek behaviorist guidance' },
            ]
        },
        layer3: {
            title: 'Why Cats Are Difficult to Introduce — The Science',
            content: 'Unlike dogs (pack animals with evolved social hierarchies), cats are solitary hunters by nature. In the wild, a cat\'s territory is their survival — sharing it is not instinctive. Domestic cats can learn to coexist and even form strong bonds, but this requires the introduction to feel safe rather than forced. When cats are introduced too fast, the resident cat experiences a genuine threat to their home territory, triggering cortisol (stress hormone) spikes that can last weeks. This creates a negative first impression that is very difficult to overwrite — hence why rushing costs far more time than going slowly.'
        },
        timeline: 'Standard introduction: 4-8 weeks. Fast (very social cats/kittens): 2-4 weeks. Challenging pairs: 2-3+ months.',
        successSign: 'Both cats can be in the same room with relaxed body language — even if not cuddling.'
    },

    // ─────────────────────────────────────────────
    // STANDARD PROTOCOL — full 5-phase
    // ─────────────────────────────────────────────

    standard_protocol: {
        id: 'standard_protocol',
        type: 'behavioral',
        icon: '📋',
        title: 'The 5-Phase Introduction Protocol',
        summary: 'This is the gold standard cat introduction method used by behaviorists worldwide. Each phase builds positive associations before moving to the next. Never skip a phase — the time you save will cost you later.',
        layer1: 'Scent first. Sight second. Supervised meeting third. Free access last. Never skip steps, never rush based on "they seem fine."',
        why: 'Cats communicate primarily through scent. Two cats that have exchanged scent without threat are already partially acquainted before they ever see each other. This makes first visual contact significantly less confrontational. The phased approach ensures every new experience is paired with positive associations — food, play, calm — rather than fear. (Source: Pam Johnson-Bennett, Cat vs. Cat; Jackson Galaxy, Total Cat Mojo)',
        mainPlan: {
            title: 'The Full 5-Phase Protocol',
            duration: 'Standard: 4-8 weeks total',
            steps: [
                { phase: 'Phase 1: Isolation & Scent Swap (Week 1-2)', detail: 'New cat stays in isolation room with full resources. Feed both cats near the closed door — they smell each other while eating (positive association). Daily: swap a piece of each cat\'s bedding into the other\'s space. Rub a soft cloth on one cat\'s cheeks; let the other investigate it. Success criteria: both cats eating normally, curiosity at door without stress signals.' },
                { phase: 'Phase 2: Visual Introduction (Week 2-3)', detail: 'Crack the door 1-2 inches with a door stopper, or install a baby gate. Feed on opposite sides of the barrier. Use treats and play when they can see each other — every visual of the other cat = something good happens. Success criteria: relaxed body language, eating normally while other is visible.' },
                { phase: 'Phase 3: Controlled Face-to-Face (Week 3-5)', detail: 'Short supervised sessions (5-10 min) in a neutral space — not the resident cat\'s core territory. Use wand toys to redirect attention to play. Watch body language constantly. If either cat shows high arousal (flat ears, puffed tail, hard stare) — separate immediately, no drama. Gradually extend session length as both stay relaxed.' },
                { phase: 'Phase 4: Supervised Free Access (Week 5-8)', detail: 'Cats can be together when you\'re actively watching. Separate when you leave the house or go to sleep. Continue monitoring for resource guarding (one cat blocking litter box or food bowls). Success criteria: no fights, both eating and using litter boxes normally.' },
                { phase: 'Phase 5: Full Integration (Week 8+)', detail: 'Cats can be left together unsupervised. Continue monitoring relationship over coming months. Set up the home permanently for multi-cat living: multiple resource stations on different levels, multiple high escape routes, separate feeding areas.' }
            ]
        },
        stressSignals: {
            title: '⚠️ Signs to Slow Down or Go Back a Phase',
            signals: [
                'Either cat refuses to eat near the door or barrier',
                'Persistent hissing/growling lasting more than a few minutes',
                'One cat hiding and refusing to come out',
                'Litter box avoidance in either cat',
                'Over-grooming, hair loss, or skin lesions from stress',
                'Ambushing behavior — one cat blocking the other\'s movement'
            ]
        },
        tools: [
            { name: 'Feliway MultiCat Diffuser', purpose: 'Proven pheromone formula specifically for multi-cat tension — place one in each main shared area' },
            { name: 'Baby gate (with small door)', purpose: 'Visual barrier for Phase 2 — allows scent exchange without physical contact' },
            { name: 'Zylkene (casein supplement)', purpose: 'Natural calming supplement for the more anxious cat — safe for long-term use' }
        ],
        layer3: {
            title: 'Why Each Phase Matters — The Neuroscience',
            content: 'Each phase works by a process called counter-conditioning — pairing something previously neutral or threatening (the smell or sight of another cat) with something strongly positive (food, play). Done consistently, the brain rewires the emotional response: "strange cat smell" goes from "threat signal" to "dinner is coming." Rushing between phases skips this rewiring process and forces confrontation before the positive associations are established — creating fear memories that are extremely resistant to change.'
        },
        timeline: '4-8 weeks for most cats. Kittens and social adults: sometimes 2-4 weeks.',
        successSign: 'Both cats can eat, sleep, and use the litter box without monitoring the other\'s location.'
    },

    // ─────────────────────────────────────────────
    // ACCELERATED — kittens / very social cats
    // ─────────────────────────────────────────────

    accelerated_protocol: {
        id: 'accelerated_protocol',
        type: 'behavioral',
        icon: '⚡',
        title: 'Accelerated Introduction (Kittens & Social Cats)',
        summary: 'Young kittens and highly social adult cats can often be introduced faster — sometimes in 2-4 weeks. The phases are the same but the timeline compresses because the social drive overrides territorial instinct.',
        layer1: 'Same 5 phases, faster timeline. Move to the next phase as soon as both cats show curiosity without stress — don\'t stick to a rigid week count.',
        why: 'Kittens under 4 months haven\'t fully developed territorial behavior — they approach other cats with play motivation rather than threat assessment. Highly social adult cats have learned through positive experience that other cats mean play and companionship. Both groups move through the introduction phases faster because fear is lower. (Source: John Bradshaw, Cat Sense)',
        mainPlan: {
            title: 'Compressed Introduction Timeline',
            duration: '2-4 weeks (behavior-gated, not time-gated)',
            steps: [
                { phase: 'Days 1-3: Scent only', detail: 'Isolation room, scent swapping, door feeding. With kittens, you may see excitement (pawing under door) rather than fear or aggression — this is a green light to progress faster.' },
                { phase: 'Days 4-7: Visual through barrier', detail: 'Baby gate or cracked door. With very social cats, if both approach the barrier with curiosity and no aggression, you can progress to short face-to-face within a few days.' },
                { phase: 'Week 2: Short supervised sessions', detail: 'If body language is positive — play solicitation, relaxed posture — you can extend sessions quickly. Two kittens of similar age may be able to play together within days of first visual contact.' },
                { phase: 'Week 3-4: Supervised free access', detail: 'Monitor for kitten pestering the adult cat excessively — adults need refuge from kitten energy. Ensure adult has high spaces and hiding spots the kitten can\'t yet reach.' }
            ]
        },
        note: 'Even with fast progressions, do not leave cats completely unsupervised until you have seen multiple calm, positive interactions. "Seemed fine" in day 3 doesn\'t mean "safe alone" in week 1.',
        timeline: '2-4 weeks for kittens and social cats. Sometimes days for two kittens under 4 months.',
        successSign: 'Cats seek each other out for play or grooming without prompting.'
    },

    // ─────────────────────────────────────────────
    // REPAIR — botched introduction
    // ─────────────────────────────────────────────

    repair_protocol: {
        id: 'repair_protocol',
        type: 'behavioral',
        icon: '🔧',
        title: 'Repair Protocol — Starting Over',
        summary: 'A poor introduction has created fear or aggression patterns. The only way forward is to go back to the beginning — complete separation — and rebuild positive associations from scratch. This is not failure; it\'s the correct response.',
        layer1: 'Completely separate the cats today. Treat this as Day 1 of a brand new introduction. Any time the cats can see each other and one shows fear or aggression, you are reinforcing the negative association.',
        why: 'When cats have a frightening first encounter, a strong fear memory is created. Every subsequent aggressive or fearful interaction reinforces it. The only way to overwrite a fear memory is to prevent its reinforcement entirely — hence complete separation — while building a new, competing positive association through the phased protocol. (Source: Pam Johnson-Bennett, Cat vs. Cat)',
        mainPlan: {
            title: 'The Reset and Rebuild Protocol',
            duration: '6-12 weeks from reset point',
            steps: [
                { phase: 'Immediate: Complete separation', detail: 'One cat in a dedicated room with door closed. If you don\'t have a spare room, use a large dog crate (4x4 ft minimum) with all resources. The cats should not be able to see each other at all. This is not punishment — it is safety and stress relief for both.' },
                { phase: 'Week 1-2: Medical check + resource audit', detail: 'Take both cats to the vet — pain or illness causes or worsens aggression. Audit resources: add litter boxes (n+1 rule), add feeding stations, add vertical space. Feliway MultiCat diffusers in all shared areas.' },
                { phase: 'Week 2-4: Scent protocol (slower than standard)', detail: 'Scent swapping with bedding and cloth rubs. Feed on opposite sides of closed door. Move feeding bowls 1 inch closer to the door every 2-3 days — only when both cats are eating without stress.' },
                { phase: 'Week 4-6: Very gradual visual', detail: 'Only when both cats are consistently relaxed near the closed door: begin visual introduction with a solid baby gate or door slightly cracked — but only during positive activities (feeding, high-value treats). Any aggression = cover the barrier and go back.' },
                { phase: 'Week 6-12: Controlled meetings', detail: 'Follow the standard Phase 3-5 protocol but at half the pace. Never rush based on good days — look for consistency across a full week before progressing.' }
            ]
        },
        redFlags: [
            'Any injury occurring during supervised sessions',
            'Prolonged, intense aggression after 8 weeks of proper protocol',
            'One cat unable to eat, groom, or use litter box due to stress',
            'No improvement in relaxation levels after 6 weeks'
        ],
        tools: [
            { name: 'Feliway MultiCat — multiple diffusers', purpose: 'One in the isolation room AND one in the main living area — both cats benefit' },
            { name: 'Zylkene for the more anxious cat', purpose: 'Start 2 weeks before any visual contact attempts' },
            { name: 'Tall opaque room divider', purpose: 'Allows air circulation and scent exchange without visual — useful in studios' }
        ],
        vetNote: 'For cats with a history of severe aggression, ask your vet about short-term gabapentin or fluoxetine during the re-introduction process. Medication doesn\'t fix behavior but reduces arousal enough to allow new learning.',
        layer3: {
            title: 'Why You Must Start Over — Memory Reconsolidation',
            content: 'Fear memories in cats (and mammals generally) are stored in the amygdala and are highly resistant to erasure. However, they can be suppressed by building a stronger competing positive memory — a process called counter-conditioning. This only works when the fear is not being continuously reinforced. Every time a cat sees another cat and experiences fear or aggression, the original fear memory is strengthened. Separation prevents reinforcement; the scent protocol begins building the competing positive association in parallel.'
        },
        timeline: '6-12 weeks from reset. Some pairs take 3-6 months. Progress is nonlinear — good weeks followed by setbacks are normal.',
        successSign: 'Both cats can eat near the closed door without stress. This single milestone predicts eventual success.'
    },

    // ─────────────────────────────────────────────
    // RELATIONSHIP RESCUE — deteriorating
    // ─────────────────────────────────────────────

    relationship_rescue: {
        id: 'relationship_rescue',
        type: 'behavioral',
        icon: '💔',
        title: 'Relationship Rescue — Stopping the Decline',
        summary: 'Cats who previously coexisted but are now in conflict usually have a triggering event or accumulated resource pressure. Finding and removing the trigger is often faster than a full re-introduction.',
        layer1: 'Identify what changed. Sudden relationship decline in cats who previously coexisted almost always has a cause: pain, resource competition, a stressful event, or redirected aggression.',
        why: 'Cats in established households develop stable relationships based on resource distribution and spatial habits. When this balance is disturbed — by illness, a new stressor, resource scarcity, or redirected aggression from an outside trigger — the equilibrium collapses. Restoring it requires finding the cause, not just managing the symptom. (Source: Pam Johnson-Bennett, Cat vs. Cat)',
        mainPlan: {
            title: 'Relationship Rescue Investigation & Repair',
            duration: '4-8 weeks once trigger is identified',
            steps: [
                { phase: 'Step 1: Identify the trigger (this is 80% of the solution)', detail: 'Think back to when the conflict started. Did anything change? Possible triggers: outdoor cat visible through window (redirected aggression), one cat returned from vet and smells different (non-recognition aggression), new pet/baby/person in home, furniture rearrangement removing escape routes, resource reduction (fewer boxes, different feeding location).' },
                { phase: 'Step 2: Vet checks for both cats', detail: 'Pain causes aggression — a cat in pain from dental disease, arthritis, or UTI will lash out at housemates. Both cats should be checked, especially if the aggression came on suddenly.' },
                { phase: 'Step 3: Resource expansion', detail: 'Add litter boxes, feeding stations, water sources, and vertical space. Even if you had enough before, adding more relieves competition pressure immediately.' },
                { phase: 'Step 4: Temporary management separation', detail: 'If conflict is severe: rotate cats through spaces (one out while other uses main area, then swap) to give both stress relief without a full re-introduction protocol. Often a week of this plus resource expansion resolves the issue.' },
                { phase: 'Step 5: Reintroduce scent if needed', detail: 'For cases where visual contact causes immediate aggression: go back to scent swapping with bedding as if meeting for the first time. Most established cats re-stabilize within 2-4 weeks using this approach.' }
            ]
        },
        commonTriggers: [
            'Non-recognition aggression after one cat returns from vet (smells different/medicated)',
            'Redirected aggression — outside cat visible through window',
            'New addition to household (baby, pet, person)',
            'Pain or illness in one cat changing their behavior',
            'Resource competition increasing (litter box blocked, new feeding competition)',
            'Loss of a third cat that acted as social buffer'
        ],
        layer3: {
            title: 'Non-Recognition Aggression — The Vet Visit Problem',
            content: 'One of the most common and overlooked causes of sudden inter-cat aggression: Cat A goes to the vet, returns smelling of clinic disinfectant and stress pheromones. Cat B, who knows Cat A by scent, no longer recognizes them — and treats them as an intruder. This can cause sudden, severe aggression between cats who have lived together for years. The fix is surprisingly simple: keep the returning cat separated for a few hours, rub a soft cloth on Cat B\'s cheeks and then on Cat A before reunion, allow scent mixing before visual contact.'
        },
        timeline: '1-4 weeks for trigger-identified cases. Up to 8 weeks for severe conflict.',
        successSign: 'Return to previous baseline — cats can be in the same room without tension.'
    },

    // ─────────────────────────────────────────────
    // PROFESSIONAL REFERRAL
    // ─────────────────────────────────────────────

    professional_referral: {
        id: 'professional_referral',
        type: 'referral',
        urgency: 'PROFESSIONAL HELP RECOMMENDED',
        icon: '👩‍⚕️',
        title: 'Certified Behaviorist Recommended',
        summary: 'This situation is beyond what home management alone can safely address. A certified cat behaviorist can assess the cats in your specific environment and create a tailored protocol.',
        layer1: 'Contact a Certified Cat Behavior Consultant (CCBC) via IAABC.org or an AVSAB-member veterinary behaviorist.',
        why: 'Prolonged intense aggression causing injury, or complete failure to progress after 3+ months of correct protocol, indicates either a medical component or a deeply established fear/aggression pattern that requires professional assessment. This is not a failure — it is the appropriate escalation for a complex situation.',
        steps: [
            { icon: '🔍', text: 'Find a Certified Cat Behavior Consultant: IAABC.org → Find a Professional → Cat Behavior Consultant' },
            { icon: '🐾', text: 'Or search AVSAB.org for a veterinary behaviorist in your area (they can also prescribe behavioral medication)' },
            { icon: '📋', text: 'Document everything before the appointment: video the interactions, note timing, duration, triggers, and what you\'ve already tried' },
            { icon: '🏠', text: 'In the meantime: keep cats completely separated. No unsupervised access. Safety first.' }
        ],
        continueTrying: 'While seeking professional help, continue the repair protocol — scent swapping, resource expansion, positive associations. Progress you make now gives the behaviorist a better baseline to work from.'
    },

    // ─────────────────────────────────────────────
    // RESOURCE EDUCATION
    // ─────────────────────────────────────────────

    resource_education: {
        id: 'resource_education',
        type: 'educational',
        icon: '📦',
        title: 'The Resource Setup for Multi-Cat Homes',
        summary: 'Getting the resource setup right is as important as the introduction itself. Insufficient resources cause competition — and competition causes conflict that can undo weeks of careful introduction work.',
        layer1: 'The n+1 rule: number of cats + 1 = minimum of each resource type. For 2 cats: 3 litter boxes, 2+ feeding stations, 2+ water sources, multiple high spaces.',
        why: 'In the wild, cats maintain exclusive home territories where all resources are theirs alone. In a home, multiple cats must share space — but the resources should be distributed so no cat feels they must compete or guard. When resources are scarce or clustered, the dominant cat controls access and the subordinate cat lives in chronic stress. (Source: Pam Johnson-Bennett, Cat vs. Cat)',
        mainPlan: {
            title: 'Multi-Cat Resource Checklist',
            duration: 'Set up before or during introduction',
            steps: [
                { phase: 'Litter boxes: n+1 minimum', detail: 'For 2 cats: 3 boxes. Place in 3 different locations — not side by side (cats see adjacent boxes as one territory). Avoid placing near food or in high-traffic areas. Clean twice daily during the introduction period.' },
                { phase: 'Feeding stations: separate locations', detail: 'Feed cats in different rooms or at least out of sight of each other. A cat who can see another cat while eating feels threatened — this is a major stress source that\'s easily fixed by physical separation during meals.' },
                { phase: 'Water: multiple sources', detail: '2-3 water bowls in different locations, or one fountain and one bowl. Cats prefer water away from their food (instinctively avoid water near prey kill sites).' },
                { phase: 'Vertical territory: critical in small spaces', detail: 'Cat trees, wall shelves, cleared windowsills, and top of bookshelves. Cats establish hierarchy vertically — multiple cats can feel "high up" simultaneously if there are enough levels. This is the single best investment for multi-cat harmony in small apartments.' }
            ]
        },
        timeline: 'Set up immediately. Benefits visible within days of resource expansion.',
        successSign: 'Neither cat is blocking the other from litter boxes, food, water, or resting spots.'
    }
};

// ─────────────────────────────────────────────
// SOLUTION MAP & GENERATOR
// ─────────────────────────────────────────────

function getMulticatSolutions(ids) {
    return ids.map(id => MULTICAT_SOLUTIONS[id]).filter(Boolean);
}
