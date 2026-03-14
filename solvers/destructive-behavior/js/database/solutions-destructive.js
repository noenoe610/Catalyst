// CATALYST - Destructive Behavior Solver - Solutions Database
const DESTRUCTIVE_SOLUTIONS = {
    pica_emergency: {
        id: 'pica_emergency', type: 'vet_required', urgency: 'VET VISIT REQUIRED', icon: '🚨',
        title: 'Pica — Eating Non-Food Items Requires Vet Evaluation',
        summary: 'Eating plastic, fabric, rubber bands, or other non-food items can indicate nutritional deficiencies, intestinal parasites, or compulsive disorders. It also poses serious blockage and toxicity risks.',
        layer1: 'Schedule a vet visit immediately. Request bloodwork and fecal exam. Remove all dangerous items from access until you identify the cause.',
        why: 'Pica has both medical and behavioral causes. Anemia, thiamine deficiency, diabetes, hyperthyroidism, and intestinal parasites all trigger pica. Early-weaned kittens and Oriental breeds are predisposed. Ingesting rubber bands or plastic can cause life-threatening intestinal blockages. (Source: AVCVB, Decoding Your Cat)',
        steps: [
            { icon: '🩺', text: 'Request: complete blood count (CBC), chemistry panel, thyroid (T4), fecal exam for parasites.' },
            { icon: '🔒', text: 'Immediately secure all plastic bags, rubber bands, hair ties, fabric items, and any other items the cat targets.' },
            { icon: '🌿', text: 'Provide safe alternatives: cat grass, silvervine sticks, raw chicken necks (supervised only).' },
            { icon: '💊', text: 'If compulsive: ask vet about Prozac or Clomipramine for fabric-sucking/pica.' }
        ],
        timeline: 'Medical causes: depends on diagnosis. Behavioral pica: 4-8 weeks with management + enrichment.'
    },
    cord_safety: {
        id: 'cord_safety', type: 'safety_urgent', urgency: 'SAFETY HAZARD', icon: '⚡',
        title: 'Electrical Cord Chewing — Immediate Safety Protocol',
        summary: 'Cord chewing can cause electrocution, burns, or death. This is an emergency requiring immediate intervention — not gradual behavioral training.',
        layer1: 'Unplug all cords when not in use. Cover accessible cords with hard plastic tubing today. For kittens, this often resolves after teething. For adults, check for dental pain.',
        mainPlan: {
            title: 'Cord Safety Protocol', duration: 'Immediate management required',
            steps: [
                { phase: 'Immediate: Physical protection', detail: 'Hard plastic cord protectors (CritterCord, split loom tubing). Bitter apple spray on all accessible cords. Unplug appliances when not in use.' },
                { phase: 'Hide and secure cords', detail: 'Run cords behind furniture, through walls, or in cord management boxes. The cat cannot chew what they cannot access.' },
                { phase: 'Provide chewing alternatives', detail: 'Silvervine sticks, dental chews, raw chicken wing tips (supervised). Redirect the chewing drive to safe outlets.' },
                { phase: 'Vet check if adult cat', detail: 'Adult cats chewing cords may have dental disease causing pain. Kittens usually grow out of it by 8-12 months.' }
            ]
        },
        tools: [
            { name: 'CritterCord or split loom tubing', purpose: 'Hard plastic protection prevents chewing through to live wire' },
            { name: 'Bitter Apple Spray', purpose: 'Makes cords taste terrible — reapply weekly' }
        ],
        timeline: 'Immediate management. Kittens: resolves by 12 months. Adults: depends on dental health.',
        successSign: 'No cord chewing for 2 weeks after protections are in place.'
    },
    counter_surfing: {
        id: 'counter_surfing', type: 'behavioral', icon: '💥',
        title: 'Knocking Things Off Surfaces',
        summary: 'Your cat knocks things off counters for attention, play, or boredom. The reaction you give — even yelling — is the reward. The solution is complete non-response plus redirection.',
        layer1: 'Completely ignore all knocking behavior. Secure valuables with museum putty. Increase interactive play to redirect the energy.',
        mainPlan: {
            title: 'Counter-Surfing Correction Protocol', duration: '2-4 weeks',
            steps: [
                { phase: 'Zero reaction — this is critical', detail: 'Do not look at the cat. Do not say "no." Do not pick up the item while the cat is watching. Any reaction — even negative — is a reward. Wait until the cat leaves, then clean up silently.' },
                { phase: 'Secure breakables immediately', detail: 'Museum putty for valuables. Move precious items off accessible surfaces entirely during retraining. You cannot train if you are stressed about breakage.' },
                { phase: 'Make surfaces unappealing', detail: 'Aluminum foil on counters (cats hate the texture). Double-sided tape on edges. SSSCAT motion-activated air spray for high-value areas.' },
                { phase: 'Redirect energy to vertical territory', detail: 'Cat trees near windows. Wall-mounted shelves. Give the cat appropriate high places to explore and patrol — vertical territory is critical for indoor cats.' },
                { phase: 'Increase play significantly', detail: '2x daily 15-minute wand toy sessions. A cat with appropriate outlets doesn\'t need to create chaos for entertainment.' }
            ]
        },
        timeline: '2-4 weeks with complete consistency. One reaction resets training.',
        successSign: 'Cat explores surfaces without knocking objects.'
    },
    plant_destruction: {
        id: 'plant_destruction', type: 'behavioral', icon: '🌿',
        title: 'Plant Chewing & Digging',
        summary: 'Cats chew plants to get greens, for texture stimulation, or out of boredom. Many common houseplants are toxic — immediate removal of toxic plants is critical.',
        layer1: 'Provide cat grass as a safe alternative. Remove toxic plants immediately (lilies, pothos, philodendron). Use citrus spray or physical barriers on remaining plants.',
        mainPlan: {
            title: 'Plant Protection Protocol', duration: '1-2 weeks',
            steps: [
                { phase: 'Identify and remove toxic plants', detail: 'Lilies (extremely toxic), pothos, philodendron, dieffenbachia, sago palm — all must go if you have a plant-chewer. Check ASPCA toxic plant list.' },
                { phase: 'Provide cat grass', detail: 'Grow barley, oat, or wheat grass indoors. Refresh weekly. Most cats stop targeting houseplants once they have their own greens.' },
                { phase: 'Citrus deterrent spray', detail: 'Mix lemon or orange essential oil with water. Spray on leaves. Cats hate citrus. Reapply after watering plants.' },
                { phase: 'Physical barriers', detail: 'Cover soil with large river rocks (prevents digging). Chicken wire around base of plant. Hang plants out of reach.' }
            ]
        },
        toxicPlants: 'TOXIC: Lilies, pothos, philodendron, dieffenbachia, sago palm, English ivy, aloe. SAFE: Spider plant, Boston fern, cat grass, catnip.',
        timeline: '1-2 weeks once cat grass is established.',
        successSign: 'Cat uses cat grass, ignores houseplants.'
    },
    wool_sucking: {
        id: 'wool_sucking', type: 'behavioral', icon: '🧶',
        title: 'Wool-Sucking & Fabric Chewing',
        summary: 'Wool-sucking is common in Oriental breeds and early-weaned kittens. It is often a self-soothing compulsive behavior. Mild cases can be managed; severe cases may require medication.',
        layer1: 'Provide a designated fleece blanket for sucking. Increase fiber in diet. Lock away targeted fabrics. For severe compulsive cases, discuss medication with your vet.',
        mainPlan: {
            title: 'Wool-Sucking Management Plan', duration: 'Ongoing — often lifelong management',
            steps: [
                { phase: 'Provide designated fabric', detail: 'Give the cat a fleece blanket or wool item that is "theirs" for sucking. Place it in their bed or favorite spot. This redirects rather than eliminates the behavior.' },
                { phase: 'Lock away vulnerable items', detail: 'Sweaters, socks, towels — anything the cat targets must be secured. Close closet doors. Use lidded hampers.' },
                { phase: 'Increase dietary fiber', detail: 'Ask your vet about high-fiber diets or adding canned pumpkin (plain, not pie filling) to meals. This helps some cats.' },
                { phase: 'Enrichment intensification', detail: 'Puzzle feeders, interactive play 2x daily, food-dispensing toys. Understimulated cats suck more.' },
                { phase: 'Medication for severe cases', detail: 'If the cat is ingesting fabric or causing harm: ask vet about Clomipramine or Prozac. These reduce compulsive behaviors in 60-70% of cases.' }
            ]
        },
        breedNote: 'Siamese, Burmese, Tonkinese, and Birman breeds are genetically predisposed. Early weaning (under 8 weeks) also increases risk.',
        timeline: 'Management is usually lifelong. Medication takes 4-6 weeks to show effect.',
        successSign: 'Cat uses designated fabric, does not ingest or destroy other items.'
    },
    boredom_destruction: {
        id: 'boredom_destruction', type: 'behavioral', icon: '🎾',
        title: 'Boredom-Driven General Destruction',
        summary: 'An understimulated cat will create their own entertainment — often in ways you don\'t like. The solution is not punishment but enrichment: making appropriate activities more rewarding than destruction.',
        layer1: 'Two 15-minute play sessions daily minimum. Puzzle feeders for at least one meal. Rotating toy system. Window perch with outdoor view.',
        mainPlan: {
            title: 'Complete Enrichment Overhaul', duration: '1-2 weeks to establish routine',
            steps: [
                { phase: 'Daily play schedule — non-negotiable', detail: 'Morning: 10-15 minutes before you leave. Evening: 15-20 minutes before dinner. Use wand toys that mimic prey movement. End each session with a "catch."' },
                { phase: 'Food puzzles replace bowls', detail: 'At least one meal daily via puzzle feeder (Kong Wobbler, Trixie Activity Board). Mental effort to get food = satisfaction.' },
                { phase: 'Rotating toy system', detail: 'Keep 4-5 toys out. Every 3 days, swap for different toys from storage. The "new" toys get explored like they are truly new.' },
                { phase: 'Environmental enrichment', detail: 'Window perch at a window with outdoor activity. Cat tree with multiple levels. Cardboard boxes to destroy (allowed destruction). Paper bags with handles removed.' },
                { phase: 'Vertical territory', detail: 'Wall-mounted shelves, tall cat trees, cleared bookshelf tops. Cats patrol territory vertically — give them appropriate high spaces.' }
            ]
        },
        timeline: '1-2 weeks. Destruction typically drops 60-80% within the first week of proper enrichment.',
        successSign: 'Cat self-entertains with provided enrichment rather than creating chaos.'
    },
    paper_shredding: {
        id: 'paper_shredding', type: 'behavioral', icon: '📄',
        title: 'Paper & Cardboard Shredding',
        summary: 'Shredding satisfies the hunting/tearing instinct. Rather than stopping it entirely, redirect it to acceptable outlets — designated cardboard and boxes the cat is allowed to destroy.',
        layer1: 'Secure toilet paper and important documents. Provide cardboard scratchers and paper bags as designated shredding outlets.',
        mainPlan: {
            title: 'Shredding Redirection Protocol', duration: '1-2 weeks',
            steps: [
                { phase: 'Provide approved shredding items', detail: 'Cardboard scratchers (replace when destroyed). Paper bags with handles removed. Old cardboard boxes. Let the cat tear these apart — it is satisfying and appropriate.' },
                { phase: 'Secure vulnerable paper', detail: 'Toilet paper: store in cabinet or use a toilet paper guard. Important documents: file cabinet or drawer. Napkins: put away after meals.' },
                { phase: 'Increase play with "shreddable" toys', detail: 'Crinkle balls, paper wads, feather toys that shed. Give the tearing drive an outlet during play.' }
            ]
        },
        timeline: '1-2 weeks with approved outlets provided.',
        successSign: 'Cat shreds provided cardboard/bags, leaves toilet paper and documents alone.'
    },
    cabinet_opening: {
        id: 'cabinet_opening', type: 'behavioral', icon: '🚪',
        title: 'Opening Cabinets & Drawers',
        summary: 'Smart, bored cats will open cabinets and drawers to explore, play, or find hidden food. This is problem-solving intelligence being applied to the wrong problem.',
        layer1: 'Install child-safety locks. Provide puzzle toys and training sessions to redirect the problem-solving drive to appropriate outlets.',
        mainPlan: {
            title: 'Cabinet Security + Mental Enrichment', duration: '1 week',
            steps: [
                { phase: 'Physical security — immediate', detail: 'Child-safety locks on cabinets. Magnetic locks for drawers. The cat cannot open what is properly secured.' },
                { phase: 'Provide appropriate puzzles', detail: 'Food puzzle toys (Trixie Activity Board, Nina Ottosson puzzles). Clicker training sessions teaching tricks. These give the cat\'s intelligence an outlet.' },
                { phase: 'Scheduled feeding games', detail: 'Hide small portions of kibble around the house for the cat to find. This is environmental enrichment that uses their problem-solving drive appropriately.' }
            ]
        },
        tools: [
            { name: 'Child-safety cabinet locks', purpose: 'Prevents opening — most cats cannot defeat these' },
            { name: 'Puzzle feeders (Trixie, Kong)', purpose: 'Redirects problem-solving drive to appropriate outlet' }
        ],
        timeline: 'Immediate once locks are installed.',
        successSign: 'Cat cannot access secured cabinets, engages with puzzle toys instead.'
    }
};

function getDestructiveSolutions(ids) {
    return ids.map(id => DESTRUCTIVE_SOLUTIONS[id]).filter(Boolean);
}
