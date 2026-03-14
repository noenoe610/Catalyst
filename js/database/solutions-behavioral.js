// solutions-behavioral.js
// BEHAVIORAL SOLUTIONS

const BEHAVIORAL_SOLUTIONS = {
    // BEHAVIORAL 19: MULTI-CAT INSUFFICIENT BOXES - All 3 archetypes

"random_places_2_about_a_week_adult_confident_help_me_understand": {
    title: "Insufficient Boxes - Multi-Cat Resource Competition",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🐱🐱 Multi-Cat Resource Assessment</div>
        <p><strong>Add 2 additional litter boxes immediately (minimum 3 boxes for 2 cats) and distribute them strategically to eliminate resource competition and territorial blocking.</strong></p>
        
        <div class="why-section">
            <h4>Why insufficient boxes cause elimination breakdown:</h4>
            <p>The veterinary behavioral golden rule is N+1 boxes (one per cat plus one extra). With 2 cats and only 1 box, you're creating resource scarcity that triggers territorial stress even in confident cats. "About a week" onset suggests recent escalation in inter-cat tension - one cat may be blocking box access, creating invisible "ownership" claims, or ambushing the other cat during vulnerable elimination moments. Confident cats respond to box shortage by establishing alternative elimination sites rather than engaging in direct conflict. This is resource management issue, not behavioral problem requiring extensive retraining.</p>
        </div>
        
        <div class="section-title">🔬 Multi-Cat Territory Dynamics</div>
        <p><strong>Resource Guarding:</strong> Even bonded cats develop resource territories. Litter boxes are high-value resources - vulnerable elimination requires feeling safe from ambush. One cat may "claim" the single box through subtle intimidation: sitting near box, staring at other cat approaching box, blocking hallway to box location. Victim cat avoids conflict by eliminating elsewhere.</p>
        <p><strong>Scent Overload:</strong> Cats have 200 million scent receptors (humans have 5 million). Sharing one box means encountering other cat's scent during every elimination - triggers territorial marking instincts and stress responses. Separate boxes allow each cat to maintain individual scent territories.</p>
        <p><strong>Traffic Patterns:</strong> Multiple boxes placed strategically prevent one cat from controlling all box access. Requires boxes on different floors, in different rooms, with multiple approach routes.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Both cats using boxes without conflict for 7 consecutive days
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate:</strong> Purchase 2 additional boxes today (Amazon same-day delivery if possible). Place boxes in 3 separate locations - different rooms or different floors. Never place multiple boxes side-by-side (cats perceive adjacent boxes as single large box, not separate resources). Clean all boxes 2x daily initially (reduces scent competition).</p>
        <p><strong>Optimal Box Placement:</strong> One box per floor minimum. Place boxes in low-traffic areas where cats won't be trapped. Ensure multiple escape routes from each box area. Separate from food/water by at least 10 feet. Avoid placing near cat doors, loud appliances, or areas where cats could be cornered.</p>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If territorial blocking continues:</strong> Add 4th box (exceeds minimum recommendation). Observe which cat uses which boxes - some cats will establish "preferred" boxes. Place boxes in each cat's preferred territory zones. If one cat is clearly dominant: ensure submissive cat has box access in their preferred hiding/rest areas where dominant cat doesn't patrol. Consider Feliway Multi-Cat diffusers to reduce inter-cat tension (not a substitute for adequate boxes, but helpful supplement).</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If conflicts escalate to aggression:</strong> Hissing, swatting, chasing near boxes indicates serious inter-cat conflict requiring professional behavioral intervention. May need temporary separation, reintroduction protocol, or consultation with veterinary behaviorist (DACVB). In severe cases, cats may need permanent separation or rehoming to ensure both cats' wellbeing. However, simple box addition resolves 85-90% of multi-cat elimination issues within 1 week.</p>
    `
},

"random_places_2_about_a_week_adult_confident_just_tell_me": {
    title: "Insufficient Boxes - Immediate Fix",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🐱🐱 MULTI-CAT BOX SHORTAGE</div>
        <p><strong>You have 2 cats and 1 box - this violates the N+1 rule. Buy 2 more boxes TODAY. This will resolve 90% of the problem within 3 days.</strong></p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Both cats using boxes without accidents for 1 week
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy 2 additional litter boxes TODAY (Amazon, pet store, anywhere - get them fast)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place boxes in 3 SEPARATE locations - different rooms or different floors</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Do NOT place boxes side-by-side - cats see adjacent boxes as one large box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Clean all 3 boxes twice daily for first week (reduces scent competition)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Observe which cat uses which box - they may self-segregate</span>
        </div>
        
        <div class="section-title">🔄 If This Doesn't Work</div>
        <p>Add 4th box. Some multi-cat households need N+2 boxes. Watch for one cat blocking access to boxes - if so, place additional box in submissive cat's preferred area.</p>
        
        <div class="section-title">⚠️ Call Behaviorist If</div>
        <p>Cats fight near boxes, one cat guards/blocks boxes, or accidents continue after 2 weeks with adequate boxes - indicates deeper inter-cat conflict beyond simple resource shortage.</p>
    `
},

"random_places_2_about_a_week_adult_confident_step_by_step": {
    title: "Insufficient Boxes - Week-by-Week Implementation",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Daily Implementation Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Morning):</strong> Order 2 additional litter boxes online for same-day or next-day delivery</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Afternoon):</strong> Choose 2 new box locations in different rooms/floors from current box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Set up new boxes when delivered. Fill with same litter type as original box.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2 (Evening):</strong> Show both cats where new boxes are located (place near boxes, let them investigate)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-5:</strong> Clean all 3 boxes twice daily. Observe which cats use which boxes.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 6-7:</strong> Document any remaining accidents. Note if one cat seems to avoid certain boxes.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Zero accidents for 5 consecutive days by end of Week 1
        </div>
        
        <div class="section-title">🔄 Backup Plan (Week 2 if needed)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> If accidents continue, identify which cat is having accidents</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 9:</strong> Order 4th box and place in problem cat's preferred territory</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 10-14:</strong> Watch for box-guarding behavior - one cat sitting near boxes, blocking hallways, staring at other cat</span>
        </div>
        
        <div class="section-title">⚠️ Escalation (Week 3)</div>
        <p>If inter-cat aggression observed (hissing, swatting near boxes) or accidents persist despite 4+ boxes: consult veterinary behaviorist. May need temporary separation and formal reintroduction protocol.</p>
    `
},

// BEHAVIORAL 20: TERRITORY DISPUTES - All 3 archetypes

"random_places_2_several_weeks_adult_anxious_help_me_understand": {
    title: "Inter-Cat Territory Conflict",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🐱⚔️🐱 Territory Conflict Assessment</div>
        <p><strong>Implement resource separation protocol with multiple boxes in each cat's preferred territory zones and consider temporary separation if aggression is escalating.</strong></p>
        
        <div class="why-section">
            <h4>Why territory disputes cause elimination breakdown:</h4>
            <p>Territory conflicts between cats create chronic stress affecting elimination through two mechanisms: (1) dominant cat controls resource access through intimidation, blocking, or aggression - victim cat eliminates in "safe" areas away from conflict zones, (2) chronic stress from ongoing conflict triggers stress-induced elimination problems independent of resource access. "Several weeks" timeline in anxious adult cats suggests escalating tension from relationship breakdown, not sudden conflict. This often follows life changes (moving, new schedule, illness in one cat making them vulnerable, or simply maturation of social dynamics). Requires addressing root cause (inter-cat relationship) while managing symptoms (appropriate elimination).</p>
        </div>
        
        <div class="section-title">🔬 Feline Social Hierarchy Dynamics</div>
        <p><strong>Resource Control Behaviors:</strong> Subtle intimidation often unnoticed by owners: staring, blocking pathways, sitting near resources, chasing away from areas, low growling when approaching boxes. Victim cat develops learned helplessness - stops attempting resource access, finds alternative elimination areas.</p>
        <p><strong>Stress Cascade:</strong> Chronic social stress elevates cortisol (stress hormone) continuously. Causes: immune suppression, increased disease susceptibility, stress cystitis (FIC - see separate solution), anxiety-driven behaviors including inappropriate elimination, obsessive grooming, hiding, decreased appetite.</p>
        <p><strong>Territory Overlap:</strong> Cats are semi-social - some tolerate close contact, others need separate territories. Forced proximity in multi-cat homes without adequate resources and space creates unavoidable conflict. Anxious cats especially vulnerable to social stress.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Behavioral intervention within 1 week, veterinary behavioral consult if no improvement within 2 weeks
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Resource Multiplication:</strong> Add boxes to N+2 (for 2 cats: 4 boxes minimum). Place boxes strategically in each cat's preferred territory - observe where each cat spends time, add boxes there. Create multiple feeding stations (separate by 10+ feet). Add vertical territory (cat trees, shelves) to reduce competition for horizontal space. Add hiding boxes/safe spaces so victim cat can escape without being trapped.</p>
        <p><strong>Environmental Enrichment:</strong> Feliway Multi-Cat diffusers in main rooms (reduces inter-cat tension through calming pheromones). Scheduled interactive play 2x daily with EACH cat separately (reduces pent-up energy fueling conflict). Food puzzle toys (redirects predatory energy toward objects instead of other cat).</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> No overt aggression, both cats using resources without conflict for 2 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If environmental changes insufficient:</strong> Consider anti-anxiety medication for aggressor cat (fluoxetine, gabapentin) OR victim cat (depending on who is more stressed). Requires veterinary prescription and behavioral assessment. Some cases need temporary separation with controlled reintroduction protocol: separate cats into different rooms/floors for 2-4 weeks, feed at opposite sides of closed door to rebuild positive associations, gradually increase visual contact through baby gates/screen doors, supervised interactions with treats/play, slowly increase time together. This is lengthy process requiring commitment.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If aggression escalates to fighting:</strong> Biting, fur flying, screaming, injuries indicate dangerous situation requiring immediate intervention. Separate cats completely. Consult veterinary behaviorist (DACVB) for formal aggression assessment and behavior modification plan. Some cat pairs are fundamentally incompatible - if reintroduction fails after professional intervention, permanent separation or rehoming one cat may be necessary for both cats' welfare. This is not failure - some cats simply cannot coexist peacefully. Quality of life for both cats is priority over keeping them together at all costs.</p>
    `
},

"random_places_2_several_weeks_adult_anxious_just_tell_me": {
    title: "Territory Disputes - Conflict Management",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🐱⚔️🐱 INTER-CAT CONFLICT PROTOCOL</div>
        <p><strong>Your cats are fighting over territory and resources - add boxes in separate zones TODAY and watch for aggression requiring separation.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Environmental changes within 24 hours, vet consult within 1 week if no improvement
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy 3-4 litter boxes TODAY and place in different territory zones</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Observe which cat spends time where - add boxes in EACH cat's preferred areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Create multiple feeding stations - separate food bowls by 10+ feet</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add vertical territory - cat trees, shelves to expand space</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Purchase Feliway Multi-Cat diffusers - plug in main conflict areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Play with each cat SEPARATELY 2x daily (10 min sessions) - reduces tension</span>
        </div>
        
        <div class="section-title">🔄 If Aggression Continues</div>
        <p>Separate cats into different rooms/floors for 1-2 weeks. Feed at opposite sides of closed door. Slowly reintroduce through baby gate with supervised interactions. This takes weeks of patient work.</p>
        
        <div class="section-title">⚠️ Separate Immediately If</div>
        <p>Fighting (fur flying, biting, screaming), injuries, or one cat refuses to leave hiding spot for hours. Some cats are incompatible - may need permanent separation or rehoming for both cats' wellbeing.</p>
    `
},

"random_places_2_several_weeks_adult_anxious_step_by_step": {
    title: "Territory Disputes - Relationship Repair Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Daily Implementation Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Observe cat interactions for 2 hours. Note: which cat is dominant? Where does each cat spend time? Any aggression near boxes/food?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (evening):</strong> Order 3-4 litter boxes, 2 Feliway Multi-Cat diffusers, additional food bowls</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Map out "territory zones" - where each cat prefers. Plan box placement in each zone.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Set up new boxes when delivered - at least one box in each cat's preferred area</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3 (evening):</strong> Plug in Feliway diffusers in main rooms. Create separate feeding stations.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-7:</strong> Play with each cat separately 2x daily. Offer treats during calm moments near each other (positive association building).</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Reduced aggression, both cats using resources peacefully by end of Week 1
        </div>
        
        <div class="section-title">🔄 Backup Plan (Week 2 if needed)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> If aggression continues, separate cats to different rooms/floors</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 9-14:</strong> Feed cats at opposite sides of closed door (builds positive association with other cat's presence)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 15-21:</strong> Install baby gate or screen door - allow visual contact during feeding time</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 22-28:</strong> Supervised interactions with treats/play. Separate if any aggression.</span>
        </div>
        
        <div class="section-title">⚠️ Escalation (Week 4+)</div>
        <p>If fighting continues after 4 weeks of separation and reintroduction attempts: Schedule veterinary behaviorist consultation. May need anti-anxiety medication or assessment of compatibility. Some cats cannot coexist - rehoming may be most humane solution.</p>
    `
},

// BEHAVIORAL 21: RESOURCE BLOCKING - All 3 archetypes

"next_to_box_1_several_weeks_adult_anxious_2_help_me_understand": {
    title: "Resource Blocking - Intimidation-Based Avoidance",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🚫 Resource Guarding Assessment</div>
        <p><strong>Add multiple escape-route boxes in victim cat's preferred areas immediately and observe for blocking behaviors requiring behavioral intervention.</strong></p>
        
        <div class="why-section">
            <h4>Why resource blocking causes box-adjacent elimination:</h4>
            <p>Elimination directly next to box indicates "I know this is the correct place, but I cannot safely access the actual box." Resource blocking is subtle intimidation where one cat controls access to litter boxes without overt aggression - staring, sitting near boxes, blocking hallways, following other cat, or simply being present in box area. Anxious cats are particularly vulnerable - they avoid confrontation by eliminating as close to proper area as possible without entering the "danger zone" controlled by blocking cat. "Several weeks" timeline suggests recently established blocking pattern, not longstanding territorial conflict.</p>
        </div>
        
        <div class="section-title">🔬 Resource Guarding Psychology</div>
        <p><strong>Passive Blocking:</strong> Guarding cat doesn't actively attack - just makes presence known near resources. Sits within 5-10 feet of box, stares at approaching cat, shifts position to maintain visual contact, may follow victim cat throughout house. Victim cat develops learned avoidance - stops attempting box access rather than risk confrontation.</p>
        <p><strong>Subtle Intimidation Signs:</strong> Owners often miss blocking because no obvious fighting occurs. Watch for: victim cat waiting for blocker to leave area before approaching box, victim cat checking around corners before moving toward box, victim cat eliminating only at night when blocker sleeps, one cat spending excessive time in box areas despite not using box themselves.</p>
        <p><strong>Anxiety Amplification:</strong> Anxious cats have heightened threat perception. Minor blocking behavior that confident cat would ignore causes significant stress in anxious individuals. Creates elimination avoidance through classical conditioning: box area = potential threat = avoid area entirely.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Victim cat using boxes confidently without checking for blocker for 1 week
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Strategic Box Placement:</strong> Add 3-4 boxes in separate rooms with multiple escape routes - victim cat needs to access boxes without being trapped in dead-end locations. Place boxes in victim cat's preferred safe zones (where they spend most time). Avoid placing boxes in areas where blocker cat patrols or lounges. Create "safe corridor" from victim cat's rest areas to boxes by adding vertical escape routes (shelves, cat trees) along pathways.</p>
        <p><strong>Environmental Modifications:</strong> Add Feliway Multi-Cat diffusers. Increase play sessions with blocker cat (redirects energy away from resource guarding). Feed blocker cat away from box areas. Add enrichment (puzzle feeders, window perches) to distract blocker from surveillance behaviors.</p>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If blocking continues:</strong> Temporarily confine blocker cat to separate room 4-6 times daily for 30-minute periods, allowing victim cat unrestricted box access. This breaks the blocking pattern and rebuilds victim cat's confidence. Gradually reduce confinement duration as victim establishes new box usage routine. Some cases require anti-anxiety medication for blocker cat (fluoxetine to reduce compulsive guarding) or victim cat (gabapentin to reduce fear response).</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If blocking escalates to overt aggression:</strong> Hissing, swatting, or chasing near boxes indicates situation has progressed beyond simple resource guarding to active territorial aggression. Requires formal behavior modification plan from veterinary behaviorist (DACVB). May need extended separation with controlled reintroduction protocol or permanent separation if cats' relationship has deteriorated beyond repair. Some multi-cat households require permanent room division where each cat has dedicated territory with own resources - this is acceptable management solution when cats cannot peacefully coexist in shared space.</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_2_just_tell_me": {
    title: "Resource Blocking - Immediate Access Solution",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🚫 BOX BLOCKING PROTOCOL</div>
        <p><strong>One cat is blocking the other from using boxes - add boxes in separate areas with escape routes TODAY to give blocked cat safe access.</strong></p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Blocked cat using boxes without hesitation for 5 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy 3 litter boxes TODAY - victim cat needs options blocker can't control</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Observe which cat is blocking (sits near boxes, follows other cat, stares)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place boxes in DIFFERENT rooms - not where blocker hangs out</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Ensure boxes have multiple escape routes - victim needs to escape if cornered</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add boxes in victim cat's safe zones (where they hide/rest)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Play with blocker cat 2x daily - redirects guarding energy</span>
        </div>
        
        <div class="section-title">🔄 If Blocking Continues</div>
        <p>Confine blocker cat to separate room for 30 minutes 4-6x daily. This gives victim unrestricted box access and breaks blocking pattern. May need to continue for 1-2 weeks.</p>
        
        <div class="section-title">⚠️ Call Behaviorist If</div>
        <p>Blocker chases or attacks victim cat near boxes, or victim stops eating/drinking/moving around house due to fear - these indicate escalating aggression requiring professional intervention.</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_2_step_by_step": {
    title: "Resource Blocking - Confidence Building Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Daily Implementation Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Observe cats for 2-3 hours. Identify which cat is blocking (sits near boxes, follows other cat, stares).</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (evening):</strong> Map out victim cat's preferred safe zones (where they rest, hide). Plan box placement there.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Order 3 litter boxes with next-day delivery</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Set up new boxes in victim cat's safe zones - avoid areas where blocker patrols</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3 (evening):</strong> Show victim cat new box locations. Place cat near boxes, let them investigate.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-7:</strong> Play with blocker cat 2x daily away from box areas. Monitor if victim uses new boxes.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Victim cat using boxes confidently by end of Week 1
        </div>
        
        <div class="section-title">🔄 Backup Plan (Week 2 if needed)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 8-14:</strong> If blocking continues, confine blocker cat to separate room 4x daily for 30 minutes each time</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 8-14:</strong> During confinement periods, encourage victim cat to use boxes (place near boxes, give treats after use)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 8-14:</strong> Add Feliway Multi-Cat diffusers in main areas</span>
        </div>
        
        <div class="section-title">⚠️ Escalation (Week 3+)</div>
        <p>If blocker escalates to chasing or attacking victim near boxes: separate cats completely and consult veterinary behaviorist. May need formal behavior modification plan or anti-anxiety medication for one or both cats.</p>
    `
},

// BEHAVIORAL 22: KITTEN TRAINING - All 3 archetypes

"random_places_1_just_started_kitten_confident_help_me_understand": {
    title: "Kitten House Training - Developmental Learning",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🐱 Kitten Training Assessment</div>
        <p><strong>Implement structured positive reinforcement training protocol with confinement strategy and multiple easily accessible boxes while kitten learns appropriate elimination locations.</strong></p>
        
        <div class="why-section">
            <h4>Why kittens have elimination accidents:</h4>
            <p>Kittens under 16 weeks have incomplete bladder/bowel control and limited spatial memory for box locations. "Just started" timeline in confident kitten suggests either: (1) recently separated from mother before learning was complete (kittens learn litter box use from mother at 3-4 weeks, but need practice until 12-16 weeks), (2) overwhelming environment with too much accessible space making boxes difficult to locate when urgency strikes, or (3) inadequate box setup for kitten anatomy (adult-sized boxes with high sides difficult for small kittens to access). This is developmental/training issue, not behavioral problem - requires patient teaching, not punishment.</p>
        </div>
        
        <div class="section-title">🔬 Kitten Developmental Timeline</div>
        <p><strong>3-4 Weeks:</strong> Begin learning elimination substrate preference from mother. Mother demonstrates litter box use, kittens imitate. This is critical learning period - kittens separated before 8 weeks may have incomplete training.</p>
        <p><strong>8-12 Weeks:</strong> Refining box skills. Developing bladder control (can hold urine 2-3 hours). Still learning spatial navigation to find boxes reliably. Accidents normal during this period, especially in large/unfamiliar spaces.</p>
        <p><strong>12-16 Weeks:</strong> Most kittens achieve reliable house training if provided appropriate boxes and teaching. Bladder control improves to 4-5 hours. Spatial memory solidifies.</p>
        <p><strong>16+ Weeks:</strong> Should have excellent litter box reliability. Accidents beyond this age often indicate medical issues (UTI, parasites) or environmental problems requiring investigation.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Zero accidents for 7 consecutive days
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Confinement Training:</strong> Confine kitten to small room (bathroom, bedroom) with box, food/water, bed, toys for 3-5 days. Small space makes box easy to find during urgency. Once kitten uses box reliably in small space for 2-3 days, gradually expand access - first to adjacent room, then slowly increase available space over 7-14 days. This teaches spatial memory: "when I need to eliminate, box is always in this direction."</p>
        <p><strong>Kitten-Appropriate Boxes:</strong> Use low-entry boxes (3" sides maximum) or cut down standard box sides. Kittens physically cannot climb into adult boxes easily. Add 2-3 boxes even for single kitten (increases likelihood of finding one during urgency). Place boxes near food/play areas during training (kittens don't roam far from these locations).</p>
        <p><strong>Positive Reinforcement:</strong> When kitten uses box successfully, immediately offer treat and praise (within 5 seconds - critical for association formation). NEVER punish accidents - creates fear and makes training harder.</p>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If accidents continue despite confinement:</strong> Rule out medical issues - take kitten to vet for fecal exam (parasites common in young kittens causing diarrhea and urgency) and urinalysis (kittens can develop UTIs). Try different litter types - some kittens dislike certain textures. Use fine-grain clay litter during training (closest to mother's teaching substrate). Add puppy pads around boxes as backup during learning period. Extend confinement period to 2 weeks if spatial learning is slow.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If reliable training not achieved by 20 weeks:</strong> Indicates either: (1) underlying medical issue requiring veterinary workup, (2) severe early-life stress/separation trauma requiring professional behavioral consultation, or (3) rare neurological issues affecting elimination control. Most kittens train successfully within 2-4 weeks of focused effort. Persistent accidents beyond 5 months require comprehensive veterinary evaluation to rule out congenital urinary/GI abnormalities, spinal issues, or other medical causes.</p>
    `
},

"random_places_1_just_started_kitten_confident_just_tell_me": {
    title: "Kitten Training - Quick Start Guide",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🐱 KITTEN TRAINING PROTOCOL</div>
        <p><strong>Your kitten doesn't know where to eliminate yet - confine to small room with box for 3-5 days to teach location, then gradually expand space.</strong></p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Perfect box use for 1 week before giving full house access
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy 2-3 low-entry kitten boxes (under 3" sides) TODAY</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Set up kitten in small room (bathroom) with boxes, food, water, bed, toys</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place kitten in box after meals, naps, play (when kittens usually need to go)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Give treat IMMEDIATELY when kitten uses box (within 5 seconds)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Keep confined for 3-5 days until using box perfectly</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Gradually expand space over 1-2 weeks - add one room at a time</span>
        </div>
        
        <div class="section-title">🔄 If Accidents Continue</div>
        <p>Take kitten to vet - check for parasites (very common, cause diarrhea/urgency) and UTI. Extend confinement to 2 weeks. Try different litter texture.</p>
        
        <div class="section-title">⚠️ Never Do This</div>
        <p>NEVER punish or yell at kitten for accidents - creates fear and makes training impossible. Kittens learn through positive association, not punishment.</p>
    `
},

"random_places_1_just_started_kitten_confident_step_by_step": {
    title: "Kitten Training - Week-by-Week Guide",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Daily Implementation Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Morning):</strong> Buy 2-3 low-entry kitten boxes and kitten-friendly fine-grain litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Afternoon):</strong> Set up kitten room - bathroom or small bedroom with boxes, food, water, bed, toys</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 1-2:</strong> Place kitten in box after every meal, nap, and play session. Give treat immediately when they use box.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-5:</strong> Continue confinement. Kitten should be using box consistently now. Clean accidents with enzyme cleaner, no punishment.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 6:</strong> If no accidents for 48 hours, expand access to adjacent room. Keep boxes in original location.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 7-10:</strong> Monitor new room. If successful, add another room. Expand slowly.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 11-14:</strong> By end of Week 2, kitten should have access to most of house with perfect box use.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Full house access with zero accidents for 7 days
        </div>
        
        <div class="section-title">🔄 Backup Plan (If Accidents Resume)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Return to smaller space immediately - kitten expanded too fast</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Schedule vet visit - check for parasites and UTI</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add more boxes throughout house - kitten may need more options during play/exploration</span>
        </div>
        
        <div class="section-title">⚠️ Veterinary Check</div>
        <p>If training not successful by 20 weeks old: Schedule comprehensive vet exam. Persistent accidents may indicate medical issues requiring treatment, not additional training.</p>
    `
},

// BEHAVIORAL 23: PREGNANCY/NURSING - All 3 archetypes

"soft_surfaces_1_just_started_adult_confident_not_spayed_help_me_understand": {
    title: "Pregnancy Nesting - Hormonal Elimination Changes",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🤰 Pregnancy Nesting Assessment</div>
        <p><strong>Schedule immediate veterinary pregnancy confirmation and spay consultation, then create designated nesting area with appropriate elimination surfaces while managing hormonally-driven behavioral changes.</strong></p>
        
        <div class="why-section">
            <h4>Why pregnancy causes soft surface elimination:</h4>
            <p>Pregnant and nursing cats experience dramatic hormonal shifts (progesterone, prolactin, oxytocin) triggering intense nesting instincts. Soft surface seeking indicates nesting behavior - preparing comfortable, safe "den" areas for upcoming birth or protecting existing kittens. This is not litter rejection but biological imperative to create safe nursery environment. "Just started" in unspayed confident adult suggests early pregnancy (3-5 weeks gestation) or immediate post-birth period when nesting hormones peak. Pregnant cats often eliminate in nesting areas to establish territorial scent markers protecting their den. This is temporary hormonally-driven behavior that resolves after weaning, but requires management during pregnancy/nursing period.</p>
        </div>
        
        <div class="section-title">🔬 Pregnancy Hormonal Cascade</div>
        <p><strong>Early Pregnancy (Weeks 1-3):</strong> Progesterone rises, triggers initial nesting instincts, food-seeking behavior, possible morning sickness (vomiting). May begin soft surface exploration. Physical signs minimal - slightly pink nipples around Week 3.</p>
        <p><strong>Mid Pregnancy (Weeks 4-6):</strong> Visible abdominal enlargement, pronounced nipple development, intense nesting behavior. Seeks soft, enclosed, elevated areas. May reject litter boxes if perceived as unsuitable for nest. Prolactin begins rising in preparation for milk production.</p>
        <p><strong>Late Pregnancy (Weeks 7-9):</strong> Extreme nesting, restlessness, possible aggression protecting chosen nest site. Labor occurs around Day 63-65. Cats often eliminate in nest area immediately before/after birth.</p>
        <p><strong>Nursing Period (Weeks 0-8 post-birth):</strong> Oxytocin and prolactin elevated, intense maternal behavior. Mother rarely leaves nest first 2 weeks. May eliminate near nest to avoid leaving kittens. Normal litter box behavior usually resumes around 6-8 weeks as kittens wean.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Vet confirmation within 48 hours, spay consultation for post-weaning
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Medical Management:</strong> Veterinary pregnancy confirmation via palpation (after Day 20) or ultrasound (after Day 16). Discuss options: (1) Continue pregnancy with spay scheduled 4-6 weeks post-weaning, (2) Early spay abortion if pregnancy unwanted and detected before Week 4 (ethically controversial, discuss with vet). Pregnant cats need high-quality kitten food starting Week 4, increased calories (1.5-2x normal), free access to food and water.</p>
        <p><strong>Environmental Management:</strong> Create designated nesting area - large box/crate with soft blankets in quiet, low-traffic location. Place low-entry litter box INSIDE or immediately adjacent to nesting area (mother won't leave nest first 2 weeks post-birth). Add 2-3 additional boxes near nesting area for easy access. Accept that mother may eliminate in nest area - this is biologically normal. Use washable puppy pads in nest.</p>
        <p><strong>Post-Birth:</strong> Keep mother and kittens confined to small room with multiple nearby boxes. Mother's litter box behavior typically normalizes around Week 4-6 post-birth as kittens become mobile and she spends less time in nest.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal box use resumes 6-8 weeks post-weaning
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If elimination issues persist post-weaning:</strong> Schedule immediate spay surgery. Unspayed cats enter heat cycles every 2-3 weeks during breeding season, creating ongoing hormonal fluctuations affecting behavior. Spaying resolves hormonal behavioral issues within 2-4 weeks as hormone levels normalize. Some cats develop permanent soft surface preferences during pregnancy requiring gradual litter retraining after spay (see texture aversion solutions).</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If pregnancy complications occur:</strong> Prolonged labor (>2 hours between kittens), green/black discharge before first kitten born, extreme lethargy, refusal to eat for 24+ hours, fever (>103.5°F) - these indicate emergency requiring immediate veterinary intervention. Dystocia (difficult birth), retained placenta, mastitis (infected mammary glands), eclampsia (calcium deficiency seizures) are life-threatening complications. Post-weaning: ALWAYS spay to prevent repeat pregnancies. Unspayed cats can become pregnant again 2 weeks after giving birth, even while nursing. Each pregnancy increases mammary cancer risk (50% of mammary tumors in cats are malignant). Spaying before first heat cycle reduces mammary cancer risk by 91%; after first heat by 86%. Spaying is critical preventive healthcare.</p>
    `
},

"soft_surfaces_1_just_started_adult_confident_not_spayed_just_tell_me": {
    title: "Pregnancy Nesting - Immediate Management",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🤰 PREGNANCY PROTOCOL</div>
        <p><strong>Your unspayed cat is likely pregnant - call vet TODAY for confirmation, create nesting area with nearby boxes, and plan spay for post-weaning.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Vet appointment within 48 hours for pregnancy confirmation
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Call vet - request pregnancy check (palpation or ultrasound)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Check for pregnancy signs: enlarged pink nipples, abdominal swelling, nesting behavior</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Create nesting area - large box with soft blankets in quiet room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place low-entry litter box INSIDE or next to nesting area</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 2-3 more boxes near nesting area for easy access</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Switch to kitten food NOW - pregnant cats need extra calories</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Schedule spay surgery for 4-6 weeks after kittens wean</span>
        </div>
        
        <div class="section-title">🔄 During Nursing Period</div>
        <p>Accept that mother may eliminate near nest - biologically normal. Use washable puppy pads. Normal box behavior returns 6-8 weeks post-birth as kittens wean.</p>
        
        <div class="section-title">⚠️ Emergency Signs</div>
        <p>Call emergency vet if: labor >2 hours between kittens, green discharge before first kitten, won't eat for 24+ hours post-birth, fever, seizures - these are life-threatening complications requiring immediate intervention.</p>
    `
},

"soft_surfaces_1_just_started_adult_confident_not_spayed_step_by_step": {
    title: "Pregnancy Management - Complete Timeline",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Daily Implementation Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Call veterinarian and schedule pregnancy confirmation appointment</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (evening):</strong> Check for pregnancy signs - enlarged nipples (compare to photos online), abdominal swelling, increased appetite</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Vet appointment - pregnancy confirmation via ultrasound or palpation. Discuss options and timeline.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Purchase kitten food, large nesting box, soft blankets, 2 additional low-entry litter boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Set up nesting area in quiet room with box, blankets. Add litter box immediately adjacent to nest.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 5-63:</strong> Monitor pregnancy progression. Switch to free-feeding kitten food. Add puppy pads to nesting area.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Healthy delivery, mother and kittens thriving, normal box use resumes 6-8 weeks post-birth
        </div>
        
        <div class="section-title">📋 Post-Birth Timeline</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 63-65:</strong> Birth occurs. Monitor labor - should progress steadily. Call vet if complications.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weeks 1-2:</strong> Mother rarely leaves nest. Box may be ignored - place puppy pads in nest. This is normal.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weeks 3-4:</strong> Kittens mobile. Mother spends more time away from nest. Box usage improves.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weeks 5-8:</strong> Kittens weaning. Mother's behavior normalizing. Box use should be back to normal.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 10-12:</strong> Kittens fully weaned. Schedule mother's spay surgery within 2 weeks.</span>
        </div>
        
        <div class="section-title">⚠️ Critical Post-Weaning Action</div>
        <p><strong>MUST spay after weaning:</strong> Mother can become pregnant again 2 weeks post-birth, even while nursing. Each pregnancy increases cancer risk and behavioral issues. Schedule spay surgery 4-6 weeks after kittens wean. Non-negotiable for mother's health.</p>
    `
},

// BEHAVIORAL 24: STRESS-INDUCED CYSTITIS - All 3 archetypes

"random_places_1_about_a_week_adult_anxious_help_me_understand": {
    title: "Feline Idiopathic Cystitis - Stress-Pain Cycle",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">💧 FIC Assessment Protocol</div>
        <p><strong>Schedule urgent veterinary urinalysis within 24-48 hours to rule out bacterial UTI, then implement multimodal environmental enrichment protocol (MEMO) while managing pain and stress triggers causing neurogenic bladder inflammation.</strong></p>
        
        <div class="why-section">
            <h4>Why stress causes bladder inflammation and elimination issues:</h4>
            <p>Feline Idiopathic Cystitis (FIC) is sterile bladder inflammation triggered by stress through the brain-bladder axis. Anxious adult cats with "about a week" onset of random elimination likely experienced recent stressor (schedule change, new pet, moving furniture, owner travel, weather changes) that triggered FIC flare. Unlike bacterial UTI, FIC has no bacteria - instead, stress activates sympathetic nervous system releasing substance P and other neurotransmitters that directly inflame bladder lining. Creates painful, urgent, frequent urination with random elimination occurring wherever cat is when urgency strikes. FIC is most common cause of lower urinary tract disease in cats under 10 years old, affecting 50-60% of cats with urinary symptoms.</p>
        </div>
        
        <div class="section-title">🔬 FIC Pathophysiology - Brain-Bladder Connection</div>
        <p><strong>Stress Activation:</strong> Perceived threat → hypothalamus activates HPA axis and sympathetic nervous system → releases cortisol (stress hormone) and catecholamines (adrenaline) → bladder nerves release substance P and inflammatory mediators → bladder lining becomes inflamed, painful, hypersensitive.</p>
        <p><strong>Defective GAG Layer:</strong> Healthy bladder has protective glycosaminoglycan (GAG) layer preventing urine from contacting bladder wall. FIC cats have deficient GAG layer - urine components (especially in concentrated urine) directly irritate bladder nerves, creating pain signal amplification.</p>
        <p><strong>Neurogenic Inflammation:</strong> Unlike infection causing inflammation, FIC inflammation is neurogenic - originated from nervous system, not bacteria. Antibiotics ineffective. Treatment targets stress reduction and pain management.</p>
        <p><strong>Clinical Signs:</strong> Painful urination (crying in box), frequent attempts with small amounts, urgency (can't reach box in time), possible hematuria (blood in urine), over-grooming genitals, straining. Male cats risk urethral obstruction (life-threatening emergency).</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Male cats straining without producing urine = blocked urethra = EMERGENCY requiring immediate vet visit (can die within 24-48 hours)
        </div>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Vet urinalysis within 48 hours, MEMO implementation immediately
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Medical Management:</strong> Veterinary urinalysis to confirm FIC diagnosis (sterile urine with blood/inflammatory cells, no bacteria). Pain management critical: buprenorphine or robenacoxib (NSAID if kidney function normal). Some vets prescribe anti-anxiety medication (fluoxetine, gabapentin) for chronic cases. Increase water intake: wet food only, water fountains, multiple water stations, add water to food.</p>
        <p><strong>MEMO Protocol (Multimodal Environmental Modification):</strong> Evidence-based FIC treatment targeting stress reduction:</p>
        <p>1. <strong>Resources:</strong> Add litter boxes (N+1 rule), increase to 2x daily cleaning, use unscented clumping litter, large open boxes</p>
        <p>2. <strong>Play:</strong> Interactive play 2x daily (15 minutes each) - critical for stress relief</p>
        <p>3. <strong>Routine:</strong> Establish consistent feeding/play schedule - unpredictability increases stress</p>
        <p>4. <strong>Safe Spaces:</strong> Add vertical territory (cat trees, shelves), hiding boxes, window perches</p>
        <p>5. <strong>Conflict Reduction:</strong> If multi-cat household, separate resources, add Feliway diffusers</p>
        <p>6. <strong>Hydration:</strong> Wet food only during flares, water fountains, ice cubes in water as enrichment</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Resolution of straining/blood within 5-7 days, normal elimination within 2 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If FIC becomes chronic (recurrent flares):</strong> Long-term management required. Continue MEMO protocol permanently. Consider long-term anti-anxiety medication (fluoxetine 0.5-1.5mg/kg daily). Some cats benefit from prescription urinary diet (Royal Canin Urinary SO, Hill's c/d Multicare) - increases water intake, reduces urine concentration. Polysulfated glycosaminoglycan (Adequan) injections may help restore GAG layer (limited evidence, expensive). Identify and eliminate specific stressors when possible (e.g., if triggered by outdoor cats, block window access; if triggered by schedule changes, maintain rigid routine).</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If urethral obstruction occurs (male cats):</strong> Cannot urinate, straining constantly, crying, lethargic, vomiting, hard distended bladder = blocked urethra with urine backing up to kidneys. Death within 24-48 hours without intervention. Emergency treatment: urinary catheter placement under anesthesia, hospitalization 24-72 hours, IV fluids to flush kidneys, pain management. Cost: $1,500-3,000. Recurrence common (30-50%). Severe recurrent cases may require perineal urethrostomy surgery (permanent widening of urethra opening - $2,000-4,000). Prevention is everything: aggressive stress management, permanent wet food, abundant water access, MEMO protocol for life.</p>
    `
},

"random_places_1_about_a_week_adult_anxious_just_tell_me": {
    title: "Stress Cystitis - Emergency & Prevention",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">💧 FIC EMERGENCY PROTOCOL</div>
        <p><strong>Your anxious cat likely has stress-induced bladder inflammation (FIC) - call vet within 24 hours for urinalysis and pain medication, start stress reduction protocol TODAY.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>MALE CATS ONLY:</strong> If straining without producing urine - GO TO EMERGENCY VET NOW. Blocked urethra kills within 24-48 hours.
        </div>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Vet appointment within 24-48 hours
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Call vet - describe painful urination, frequency, any blood seen. Request urinalysis and pain medication.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Switch to 100% wet food TODAY - increases water intake, critical for FIC</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 2-3 more litter boxes in quiet locations - reduces stress</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy water fountain - encourages drinking</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Play with cat 2x daily (15 min each) - critical stress relief</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Identify recent stressors - new schedule? Moved furniture? Outside cats visible? Fix what you can.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add Feliway diffuser in main room</span>
        </div>
        
        <div class="section-title">🔄 After Vet Visit</div>
        <p>Give pain medication as prescribed (usually 3-5 days). Symptoms should improve within 5-7 days. Continue MEMO protocol permanently - FIC often recurs if stress management stops.</p>
        
        <div class="section-title">⚠️ Emergency Signs</div>
        <p><strong>Male cats:</strong> Straining with NO urine, crying, distended hard belly, lethargy = BLOCKED URETHRA = ER NOW. Female cats: Persistent blood, inability to urinate, extreme lethargy = ER visit. Don't wait.</p>
    `
},

"random_places_1_about_a_week_adult_anxious_step_by_step": {
    title: "FIC Management - Complete MEMO Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Daily Implementation Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Morning):</strong> Call vet and schedule urinalysis appointment within 24-48 hours</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Afternoon):</strong> Switch to 100% wet food. Remove all dry food. Add water to wet food (1:1 ratio).</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Evening):</strong> Order: 2-3 litter boxes, water fountain, Feliway diffuser, interactive toys</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Vet appointment - urinalysis confirms FIC. Get pain medication prescription (buprenorphine or robenacoxib).</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Start pain medication. Set up new litter boxes when delivered - place in quiet, low-traffic areas.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Set up water fountain. Add 2-3 additional water bowls throughout house.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 5-7:</strong> Implement play schedule - 2x daily (morning and evening) for 15 minutes each. Use feather wands, laser pointers.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> No straining, no blood, normal elimination by Day 7-10
        </div>
        
        <div class="section-title">📋 Ongoing MEMO Protocol (Week 2+)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Maintain 100% wet food with added water. Dry food can trigger FIC recurrence.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Play sessions 2x daily - non-negotiable for stress management</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Clean all litter boxes 2x daily - reduces stress from dirty boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weekly:</strong> Identify and reduce stressors - maintain consistent routine, block views of outdoor cats, minimize household changes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Monthly:</strong> Replace Feliway diffuser refills</span>
        </div>
        
        <div class="section-title">⚠️ Escalation (If FIC Recurs)</div>
        <p><strong>Recurrent FIC (2+ episodes within 6 months):</strong> Request long-term anti-anxiety medication (fluoxetine). Consider prescription urinary diet. Schedule follow-up urinalysis to ensure no bacteria. Some cats need lifelong medication and strict MEMO protocol to prevent flares.</p>
        
        <p><strong>Male cats with recurrent obstruction:</strong> May need perineal urethrostomy surgery (permanent urethra widening). Discuss with vet if obstruction occurs 2+ times.</p>
    `
},

// BEHAVIORAL 25: GENERAL ANXIETY - All 3 archetypes

"random_places_1_several_weeks_adult_anxious_moved_help_me_understand": {
    title: "Anxiety-Driven Elimination - Environmental Stressors",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">😰 Anxiety Assessment Protocol</div>
        <p><strong>Implement comprehensive anxiety reduction protocol with environmental stability, pheromone therapy, and possible anti-anxiety medication while gradually rebuilding confidence and security after major life change.</strong></p>
        
        <div class="why-section">
            <h4>Why environmental changes trigger elimination breakdown:</h4>
            <p>Anxious adult cats rely heavily on environmental familiarity for emotional security. Major changes (moving homes, new family member, furniture rearrangement, schedule changes, construction noise) disrupt their mental map of "safe" vs "unsafe" spaces. "Several weeks" timeline after moving indicates chronic stress response, not acute adjustment. Random elimination reflects: (1) inability to locate litter boxes in new environment due to anxiety-impaired spatial learning, (2) loss of established scent markers creating territorial insecurity, (3) hypervigilance preventing relaxed elimination in vulnerable position. Anxious cats need 4-8 weeks to fully adjust to major environmental changes with appropriate support - without intervention, chronic stress can become permanent behavioral disorder requiring medication.</p>
        </div>
        
        <div class="section-title">🔬 Feline Anxiety Neurobiology</div>
        <p><strong>Chronic Stress Response:</strong> Persistent perceived threats → continuous cortisol elevation → hippocampus damage (spatial memory center) → impaired learning and memory → difficulty adapting to new environments. Creates self-perpetuating anxiety cycle.</p>
        <p><strong>Amygdala Hyperactivation:</strong> Anxiety causes amygdala (fear center) to remain in constant alert state. Normal stimuli perceived as threats. Litter box use requires vulnerable position - anxious cats perceive this as dangerous, avoid boxes in "exposed" locations.</p>
        <p><strong>Behavioral Signs of Anxiety:</strong> Hiding >16 hours daily, decreased appetite, over-grooming (especially belly/inner thighs causing hair loss), dilated pupils, crouching body posture, ears back, excessive vocalization, aggression, elimination outside box, urine spraying (vertical surfaces), trembling.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Environmental modifications within 24 hours, veterinary anxiety consultation if no improvement within 2-3 weeks
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Environmental Stability Protocol:</strong></p>
        <p>1. <strong>Resource Predictability:</strong> Place 4-6 litter boxes in easily accessible, low-traffic locations. Never move box locations once established - consistency is critical for anxious cats. Use unscented litter (strong smells increase stress). Increase cleaning to 2-3x daily (dirty boxes trigger avoidance in anxious cats).</p>
        <p>2. <strong>Safe Spaces:</strong> Create multiple hiding spots (cardboard boxes, cat caves, under beds). Anxious cats need retreat options in every room. Add vertical territory (cat trees, wall shelves) - elevated positions reduce anxiety by providing visual control of environment.</p>
        <p>3. <strong>Routine Establishment:</strong> Feed at exact same times daily. Play sessions at consistent times (2x daily, 15 minutes). Predictability reduces cortisol levels in anxious individuals.</p>
        <p>4. <strong>Pheromone Therapy:</strong> Feliway Classic diffusers in every main room (NOT Feliway Multi-Cat - that's for inter-cat conflict). Creates synthetic "safe zone" pheromone signals. Takes 7-14 days to reach effectiveness. Studies show 80% improvement in stress-related behaviors.</p>
        <p>5. <strong>Gradual Desensitization:</strong> If moving triggered anxiety, confine cat to single room for 1-2 weeks with all resources. Once confident in small space, gradually expand access one room at a time over 4-6 weeks. Slower = better for anxious cats.</p>
        <p>6. <strong>Enrichment:</strong> Interactive play 2x daily reduces cortisol, builds confidence. Food puzzles provide mental stimulation. Window perches with bird feeders outside provide safe environmental enrichment.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Confident movement throughout home, using boxes consistently, relaxed body language within 4-6 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If behavioral interventions insufficient after 3-4 weeks:</strong> Schedule veterinary consultation for anti-anxiety medication. Medication options:</p>
        <p><strong>Fluoxetine (Prozac):</strong> First-line for chronic generalized anxiety. Dose: 0.5-1.5mg/kg daily. Takes 4-6 weeks to reach full effectiveness. Side effects: possible initial increased anxiety (first 1-2 weeks), decreased appetite, GI upset. Requires long-term commitment - minimum 6-12 months, many cats need lifelong treatment. Cost: $15-30/month.</p>
        <p><strong>Gabapentin:</strong> Good for situational anxiety and fearful cats. Dose: 50-100mg 1-2 hours before stressful events OR 5-10mg/kg 2-3x daily for chronic use. Causes sedation, ataxia (wobbliness). Useful for vet visits, travel, temporary stressors. Cost: $10-20/month.</p>
        <p><strong>Buspirone:</strong> Alternative to fluoxetine. Less sedating. Dose: 2.5-7.5mg twice daily. Takes 3-4 weeks for effectiveness. Cost: $20-40/month.</p>
        <p><strong>Important:</strong> Medication alone insufficient - MUST combine with environmental modification for success. Medication reduces anxiety enough for cat to learn new coping behaviors, but environment must support those behaviors.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If severe anxiety persists despite medication and environmental changes:</strong> Consult veterinary behaviorist (DACVB) for comprehensive behavior modification plan. May need:</p>
        <p>- Combination medication therapy (e.g., fluoxetine + gabapentin)</p>
        <p>- Systematic desensitization training protocol</p>
        <p>- Counter-conditioning exercises</p>
        <p>- Assessment for underlying medical conditions amplifying anxiety (hyperthyroidism, chronic pain, neurological issues)</p>
        <p>- Quality of life evaluation if anxiety severely impairs daily functioning</p>
        <p>Some cats have severe anxiety disorders requiring lifelong management. This is chronic condition like diabetes - manageable with proper treatment but not "curable." Realistic goal is reduced symptoms and improved quality of life, not complete anxiety elimination. Owner commitment to long-term management is essential.</p>
    `
},

"random_places_1_several_weeks_adult_anxious_moved_just_tell_me": {
    title: "Anxiety Management - Quick Stability Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">😰 ANXIETY CRISIS PROTOCOL</div>
        <p><strong>Your cat is stressed from environmental changes - implement stability protocol TODAY and schedule vet consultation for medication if no improvement in 2 weeks.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Environmental changes within 24 hours, vet consult within 2-3 weeks if needed
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy 4-6 litter boxes TODAY and place in quiet, easily accessible locations</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Never move boxes once placed - consistency is critical for anxious cats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Purchase 3-4 Feliway Classic diffusers - plug into main rooms</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Create hiding spots in every room - cardboard boxes, cat caves, under furniture</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add vertical territory - cat trees or wall shelves (elevated = safe)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Establish feeding/play routine - SAME TIMES every single day</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Play with cat 2x daily (15 min) - reduces stress hormones</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If just moved: confine to single room for 1-2 weeks, then expand gradually</span>
        </div>
        
        <div class="section-title">🔄 If No Improvement After 2-3 Weeks</div>
        <p>Call vet to discuss anti-anxiety medication (fluoxetine or gabapentin). Medication + environmental changes work better than either alone. Expect 4-6 week adjustment period with medication.</p>
        
        <div class="section-title">⚠️ Call Vet Sooner If</div>
        <p>Cat stops eating for 24+ hours, hides constantly without coming out, over-grooming causing bald patches, aggression toward people/pets, or elimination issues worsen - these indicate severe anxiety requiring immediate intervention.</p>
    `
},

"random_places_1_several_weeks_adult_anxious_moved_step_by_step": {
    title: "Anxiety Management - 6-Week Recovery Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Daily Implementation Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Morning):</strong> Identify all anxiety triggers - new home? New schedule? Construction? Outside cats? List everything that changed.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Afternoon):</strong> Order: 4-6 litter boxes, 3 Feliway Classic diffusers, cat trees/shelves, hiding boxes, interactive toys</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Set up boxes when delivered - place in quiet corners, different rooms, never in high-traffic areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Plug in Feliway diffusers. Create hiding spots in every room cat has access to.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Establish daily routine - feed at 8am/6pm, play at 9am/7pm (adjust to your schedule, but stay consistent)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 5-7:</strong> Begin 15-minute play sessions 2x daily. Use feather wands - no hands/feet play.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Visible anxiety reduction and improved box use within 4-6 weeks
        </div>
        
        <div class="section-title">📋 Week 2-3: Monitoring Phase</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Maintain rigid routine. Any schedule changes increase anxiety.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Document progress - hours spent hiding, appetite, box usage, body language</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 2:</strong> If just moved: begin expanding cat's access from single room to adjacent room. Go slowly.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3:</strong> Assess improvement. If minimal progress, schedule vet appointment to discuss medication.</span>
        </div>
        
        <div class="section-title">📋 Week 4-6: Medication Phase (If Needed)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 4:</strong> Vet appointment - discuss fluoxetine (Prozac) or buspirone. Start medication as prescribed.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weeks 4-6:</strong> Continue all environmental modifications PLUS medication. Medication alone won't work.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weeks 4-6:</strong> Expect 4-6 weeks for fluoxetine to reach full effect. First 1-2 weeks may show increased anxiety (normal side effect).</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 6:</strong> Reassess with vet. Discuss medication adjustment if needed.</span>
        </div>
        
        <div class="section-title">⚠️ Long-Term Management</div>
        <p><strong>Ongoing (Months 2-12+):</strong> Many anxious cats require 6-12 months of medication minimum. Some need lifelong treatment. Continue environmental consistency permanently. Anxiety is chronic condition requiring sustained management, not quick fix. Plan for long-term commitment to your cat's mental health.</p>
        
        <p><strong>If severe anxiety persists after 3 months:</strong> Request veterinary behaviorist (DACVB) referral for comprehensive behavior modification plan and advanced medication strategies.</p>
    `
},

// BEHAVIORAL 50: POST-VET VISIT ANXIETY - All 3 archetypes

"random_places_1_just_started_adult_anxious_vet_stress_help_me_understand": {
    title: "Post-Vet Visit Stress - Temporary Anxiety Response",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🏥 Post-Veterinary Visit Assessment</div>
        <p><strong>Implement immediate stress reduction protocol with Feliway diffusers, additional boxes, and safe room setup while understanding this is temporary anxiety response resolving within 5-7 days.</strong></p>
        
        <div class="why-section">
            <h4>Why vet visits trigger elimination issues:</h4>
            <p>Veterinary visits create acute but intense stress for anxious cats through multiple overwhelming stimuli: (1) forced transport in carrier (perceived captivity), (2) unfamiliar environment with threatening odors (dogs, other cats, medical chemicals), (3) restraint by strangers, (4) painful procedures (injections, temperature taking, blood draws), (5) disruption of territorial security. "Just started" timing directly correlating with recent vet visit confirms causal relationship. Post-vet anxiety manifests as: territorial insecurity requiring re-establishment of scent markers, hypervigilance preventing relaxed elimination, stress-induced urgency from cortisol elevation. This is normal, expected response in anxious individuals - not behavioral disorder requiring extensive intervention.</p>
        </div>
        
        <div class="section-title">🔬 Acute Stress Physiology</div>
        <p><strong>Cortisol Spike:</strong> Vet visits trigger acute stress response - cortisol levels spike 300-500% above baseline, remain elevated 24-72 hours. Creates physiological effects: increased heart rate, hypervigilance, appetite suppression, elimination urgency, territorial anxiety.</p>
        <p><strong>Olfactory Contamination:</strong> Cats return from vet smelling like clinic (other animals, antiseptics, fear pheromones from other cats). Other household cats may not recognize returning cat's scent, causing temporary social stress even in bonded pairs. Cat may not recognize own territorial scent markers, creating insecurity.</p>
        <p><strong>Learned Fear:</strong> Single negative vet experience can create lasting carrier/travel anxiety. Anxious cats have enhanced fear memory formation - one traumatic event = months of anticipatory anxiety before future visits.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Normal resolution within 5-7 days without intervention, 2-3 days with support
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Stress Reduction:</strong></p>
        <p>1. <strong>Pheromone Support:</strong> Plug in Feliway Classic diffusers in 2-3 main rooms immediately. Synthetic calming pheromones reduce stress response within 24 hours. (Note: Takes 24 hours to reach air concentration, so have minimal immediate effect but important for sustained recovery.)</p>
        <p>2. <strong>Resource Expansion:</strong> Add 2 boxes in very quiet, low-traffic locations. Anxious cats avoid regular boxes if they feel exposed during post-stress hypervigilance. Extra boxes = more options = reduced anxiety.</p>
        <p>3. <strong>Safe Room:</strong> Create safe retreat space with all resources (box, food, water, bed, hiding box). Allow cat to self-isolate for 24-48 hours if desired. Never force interaction during recovery period.</p>
        <p>4. <strong>Routine Consistency:</strong> Maintain exact normal feeding/play schedule. Predictability reduces cortisol. Any additional changes compound stress.</p>
        <p>5. <strong>Scent Re-familiarization:</strong> If multi-cat household, rub towel on other cats and place near returning cat (and vice versa) to re-blend scent profiles. Prevents social stress from olfactory "stranger" effect.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal elimination and relaxed behavior within 5-7 days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If anxiety severe or prolonged:</strong> Request gabapentin prescription from veterinarian for future vet visits. Gabapentin 100mg given 2 hours before car travel reduces anxiety by 60-80%. Allows more positive vet experiences, breaks cycle of fear conditioning. For current episode: if stress persists beyond 7 days, short-term gabapentin course (3-5 days) helps reset anxiety response.</p>
        <p><strong>Prevention for future visits:</strong> Carrier desensitization training (leave carrier out as furniture, feed treats inside, create positive associations over weeks before next visit). Request Fear Free certified veterinarian - uses low-stress handling techniques, calming pheromones in exam rooms, allows cat to move freely rather than restraint. Some vets offer house call services for severely anxious cats.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If post-vet stress triggers lasting anxiety disorder:</strong> Occasionally acute stress event unmasks underlying generalized anxiety that was subclinical. If elimination issues persist beyond 2 weeks post-visit, or if cat develops additional anxiety behaviors (hiding 24/7, appetite loss, over-grooming), may need comprehensive anxiety management protocol including environmental modification, possible long-term anti-anxiety medication, behavioral consultation. However, this is uncommon - vast majority of post-vet stress resolves spontaneously within 1 week.</p>
    `
},

"random_places_1_just_started_adult_anxious_vet_stress_just_tell_me": {
    title: "Post-Vet Stress - Quick Recovery Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🏥 VET VISIT STRESS PROTOCOL</div>
        <p><strong>Your cat is stressed from recent vet visit - this is normal and temporary. Add Feliway, extra boxes, and safe space TODAY. Should resolve within 5-7 days.</strong></p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Normal behavior returns within 5-7 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy and plug in 2 Feliway Classic diffusers in main rooms TODAY</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 2 litter boxes in quiet, low-traffic locations</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Create safe room with all resources - let cat hide if desired</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Maintain exact normal routine - feeding/play at usual times</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Give extra treats and gentle attention (but don't force interaction)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If multi-cat home: rub towel on each cat to re-blend scents</span>
        </div>
        
        <div class="section-title">🔄 If Still Stressed After 1 Week</div>
        <p>Call vet to request gabapentin prescription - helps reset anxiety. For future vet visits, give gabapentin 2 hours before travel to prevent this stress response.</p>
        
        <div class="section-title">⚠️ This Is Normal</div>
        <p>Post-vet stress happens to most anxious cats. It's temporary and resolves on its own within a week. Your cat isn't "broken" - they just need time to decompress from overwhelming experience.</p>
    `
},

"random_places_1_just_started_adult_anxious_vet_stress_step_by_step": {
    title: "Post-Vet Recovery - Daily Support Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Daily Implementation Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Today):</strong> Purchase 2 Feliway Classic diffusers, 2 litter boxes, cat treats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Evening):</strong> Plug in Feliway diffusers in living room and bedroom. Set up new boxes in quiet corners.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Create safe room (spare bedroom or office) with box, food, water, bed, hiding spot. Leave door open - cat chooses whether to use.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 2-3:</strong> Allow cat to hide if desired. Don't force interaction. Offer treats gently 2-3x daily.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-5:</strong> Most cats emerging from hiding by now. Continue normal routine. Monitor litter box usage.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 6-7:</strong> Stress should be significantly reduced. Cat resuming normal behavior and elimination patterns.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Relaxed body language, using boxes normally, eating well by Day 7
        </div>
        
        <div class="section-title">🔄 If Stress Persists (Week 2)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> If still anxious, call vet and request gabapentin prescription (50-100mg)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 8-12:</strong> Give gabapentin as prescribed (typically 2-3x daily for 3-5 days)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 14:</strong> Re-assess. If still not improving, schedule behavioral consultation.</span>
        </div>
        
        <div class="section-title">⚠️ Prevention for Next Vet Visit</div>
        <p><strong>Starting 1 month before next vet visit:</strong> Leave carrier out as furniture. Feed meals inside carrier. Spray Feliway inside carrier daily. On visit day: give gabapentin 2 hours before leaving home. This reduces anxiety by 60-80% and prevents stress-induced elimination issues after visits.</p>
    `
},

// BEHAVIORAL 51: ATTENTION-SEEKING - All 3 archetypes

"soft_surfaces_1_several_weeks_adult_social_attention_help_me_understand": {
    title: "Attention-Seeking Elimination - Social Deficit",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🎭 Attention-Seeking Behavior Assessment</div>
        <p><strong>Schedule veterinary examination to rule out medical causes first, then implement enrichment protocol with increased structured interaction while removing reinforcement for inappropriate elimination.</strong></p>
        
        <div class="why-section">
            <h4>Why social cats may eliminate for attention:</h4>
            <p>True attention-seeking elimination is RARE - only 2-5% of inappropriate elimination cases are purely behavioral without medical component. However, highly social adult cats with "several weeks" soft surface pattern MAY use elimination to gain owner attention if: (1) owner works long hours leaving cat alone 10+ hours daily, (2) new baby/pet shifted attention away from cat, (3) owner only interacts with cat during elimination cleanup (negative attention still reinforcing). Critical distinction: inappropriate elimination gets immediate, consistent owner response (rushing over, talking to cat, cleaning) while appropriate box use gets ignored. Cat learns: "To make human interact with me, I must eliminate on bed/couch." This is operant conditioning, not malice or spite. MUST rule out medical causes first - 95% of "attention-seeking" cases actually have underlying cystitis, arthritis, cognitive decline.</p>
        </div>
        
        <div class="section-title">🔬 Operant Conditioning in Feline Behavior</div>
        <p><strong>Positive Reinforcement:</strong> Behavior followed by reward increases frequency. If elimination brings owner attention (even yelling/chasing), that attention acts as reward for social cats starved for interaction.</p>
        <p><strong>Extinction Burst:</strong> When removing reinforcement for previously rewarded behavior, behavior temporarily INCREASES before decreasing. Owner must persist through extinction burst - giving attention during this phase restarts conditioning cycle.</p>
        <p><strong>Differential Reinforcement:</strong> Effective strategy: ignore inappropriate behavior completely while heavily rewarding desired behavior (box use). Creates clear behavioral contrast.</p>
        <p><strong>Social Deprivation in Cats:</strong> Domestic cats are semi-social, forming strong bonds with owners. Social breeds (Siamese, Burmese, Ragdoll) especially prone to loneliness. Insufficient interaction causes: depression, anxiety, attention-seeking behaviors, destructive behavior, excessive vocalization, inappropriate elimination.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Veterinary medical clearance first (Week 1), behavioral protocol Weeks 2-4
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Step 1 - Medical Rule-Out (Critical):</strong> Comprehensive veterinary examination including urinalysis, bloodwork (kidney/thyroid), orthopedic evaluation. 95% of cases have medical component. Cannot treat as behavioral without medical clearance.</p>
        <p><strong>Step 2 - Enrichment Protocol:</strong></p>
        <p>1. <strong>Scheduled Interaction:</strong> 15-minute play sessions 2x daily (morning and evening) at EXACT same times. Use interactive toys (feather wands, laser pointer, throw toys). Scheduling creates predictability - reduces desperation-driven attention-seeking.</p>
        <p>2. <strong>Environmental Enrichment:</strong> Food puzzles (requires "hunting" for meals), window perches with bird feeders outside, cat TV (videos for cats), rotating toy selection weekly to maintain novelty, vertical territory (cat trees, wall shelves).</p>
        <p>3. <strong>Attention for Box Use:</strong> Catch cat using box appropriately - immediately give treat, praise, petting. Make box use MORE rewarding than inappropriate elimination.</p>
        <p><strong>Step 3 - Remove Reinforcement:</strong></p>
        <p>1. <strong>Zero Interaction During Cleanup:</strong> Do not look at cat, speak to cat, chase cat, or acknowledge cat in ANY way during elimination cleanup. Complete silence. This is hardest part but critical.</p>
        <p>2. <strong>Delay Cleanup:</strong> If safe to do so, wait 30+ minutes before cleaning (when cat in different room). Breaks temporal association between elimination and attention.</p>
        <p>3. <strong>Enzymatic Cleaner:</strong> Nature's Miracle, Simple Solution to completely remove scent. Residual odor encourages repeat elimination.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> 50% reduction in inappropriate elimination within 2 weeks, 90% reduction by 4 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If enrichment protocol insufficient:</strong> Consider second cat as companion (only if resources adequate and proper introduction followed). Social cats thrive with feline companionship - reduces loneliness-driven behaviors. Alternative: Cat sitter for mid-day visit if owner gone 10+ hours daily. Interactive cameras (Petcube, Furbo) allow remote interaction but cannot replace physical play.</p>
        <p><strong>If extinction burst overwhelming:</strong> Temporarily confine cat to small room with box, food, water, toys during owner absence. Prevents inappropriate elimination opportunities while maintaining enrichment protocol during home hours. Gradually expand access as behavior improves.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If behavior persists despite medical clearance and enrichment:</strong> May indicate severe separation anxiety or obsessive-compulsive disorder requiring professional intervention. Consult veterinary behaviorist (DACVB) for: comprehensive behavior modification plan, possible anti-anxiety medication (fluoxetine for OCD, clomipramine for separation anxiety), structured training protocols. Some cases require owner lifestyle changes - if owner genuinely cannot provide adequate interaction time (extreme work hours, frequent travel), may need to honestly assess whether cat's needs can be met in current household or if rehoming to more available owner is most humane option. Social cats need 30+ minutes daily interaction minimum - this is non-negotiable welfare requirement.</p>
    `
},

"soft_surfaces_1_several_weeks_adult_social_attention_just_tell_me": {
    title: "Attention-Seeking - Enrichment Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🎭 ATTENTION-SEEKING PROTOCOL</div>
        <p><strong>Get vet clearance FIRST (95% of cases have medical cause), then increase play/interaction while completely ignoring elimination accidents.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Must rule out medical causes before treating as behavioral
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Week 1: Schedule vet for full exam, urinalysis, bloodwork - rule out medical causes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Starting Week 2 (if vet clears): Play with cat 15 min 2x daily - EVERY day, same times</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add food puzzles, window perches, cat TV for enrichment</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Give treat + praise every time you see cat use box appropriately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>When cat eliminates inappropriately: ZERO reaction. No talking, no looking, no chasing.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Wait 30 min, then clean with enzymatic cleaner when cat in different room</span>
        </div>
        
        <div class="section-title">🔄 If This Doesn't Work</div>
        <p>Consider second cat as companion (social cats need feline friends), or hire cat sitter for mid-day visits if gone 10+ hours daily.</p>
        
        <div class="section-title">⚠️ This Is Rare</div>
        <p>True attention-seeking elimination is <5% of cases. If behavior continues after enrichment protocol, likely has underlying medical/anxiety component requiring professional behaviorist consultation.</p>
    `
},

"soft_surfaces_1_several_weeks_adult_social_attention_step_by_step": {
    title: "Attention-Seeking - 4-Week Behavior Modification",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Medical Clearance</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Schedule comprehensive vet exam for this week</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2-3:</strong> Veterinary visit - full physical, urinalysis, bloodwork (kidney/thyroid)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4-7:</strong> Await test results. Do NOT start behavioral protocol until medical clearance confirmed.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> 50% reduction in accidents by Week 3, 90% by Week 4
        </div>
        
        <div class="section-title">📋 Week 2: Enrichment Implementation</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> Medical clearance received. Purchase: interactive toys, food puzzles, cat treats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 9:</strong> Start scheduled play - 15 min at 8am, 15 min at 7pm (adjust to your schedule but BE CONSISTENT)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 10:</strong> Introduce food puzzles. Hide treats around house. Add window perch if possible.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 11-14:</strong> ZERO interaction during cleanup. Silent treatment. Wait 30+ min after accident to clean.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 11-14:</strong> Reward every observed box use with treat + praise immediately</span>
        </div>
        
        <div class="section-title">📋 Week 3: Consistency Phase</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Maintain exact play schedule - 2x daily, same times, 15 min each</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Continue zero-reaction cleanup protocol. This is hardest week - extinction burst may occur (behavior gets worse before better)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Document accidents - should see 30-50% reduction by end of week</span>
        </div>
        
        <div class="section-title">📋 Week 4: Assessment Phase</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Maintain all protocols. Accidents should be 80-90% reduced by end of week.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End of Week 4:</strong> Evaluate success. If <50% improvement, schedule veterinary behaviorist consultation.</span>
        </div>
        
        <div class="section-title">⚠️ Long-Term Commitment</div>
        <p><strong>Enrichment is permanent:</strong> Scheduled play, food puzzles, and environmental enrichment must continue for cat's entire life. Social cats need 30+ minutes daily interaction minimum. This isn't temporary fix - it's meeting cat's fundamental psychological needs that were previously unmet.</p>
    `
},

// BEHAVIORAL 19: MULTI-CAT INSUFFICIENT BOXES - Additional variant from Part 1

"random_places_2_several_weeks_adult_anxious_insufficient_help_me_understand": {
    title: "Multi-Cat Insufficient Boxes - Chronic Resource Competition",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🐱🐱 Chronic Resource Scarcity Assessment</div>
        <p><strong>Add minimum 2 additional boxes immediately (4 total for 2 cats) in completely separate locations and implement twice-daily cleaning protocol to address weeks of accumulated territorial stress.</strong></p>
        
        <div class="why-section">
            <h4>Why prolonged box shortage creates lasting behavioral problems:</h4>
            <p>"Several weeks" duration in anxious cats indicates chronic resource stress has created established behavioral patterns requiring more intensive intervention than acute cases. Unlike confident cats who adapt temporarily, anxious cats experiencing weeks of insufficient boxes develop: (1) Learned avoidance - repeated negative experiences (waiting for box, being blocked by other cat, using dirty box) create conditioned avoidance even after boxes added, (2) Territorial anxiety - weeks of competition elevate baseline stress, cats remain hypervigilant even when resources adequate, (3) Relationship damage - prolonged resource conflict damages cat-to-cat relationships, requires relationship repair alongside resource addition. Random elimination in multiple locations indicates both cats eliminating inappropriately (not just subordinate), suggesting resource shortage so severe neither cat has reliable access. Anxious personalities amplify stress response - confident cats tolerate temporary shortage, anxious cats develop lasting anxiety from prolonged deprivation.</p>
        </div>
        
        <div class="section-title">🔬 Chronic Stress Effects on Multi-Cat Households</div>
        <p><strong>Cortisol Sensitization:</strong> Weeks of elevated cortisol (stress hormone) create physiological changes: increased cortisol receptor sensitivity, lower stress threshold, exaggerated responses to minor triggers. Even after resources added, cats remain in heightened stress state requiring 2-4 weeks to normalize.</p>
        <p><strong>Behavioral Patterns Entrenchment:</strong> Elimination outside box for weeks creates habit formation. Location becomes associated with elimination through classical conditioning - carpet texture, room scent, spatial cues all trigger elimination urge even after boxes available. Requires active counter-conditioning, not just environmental fix.</p>
        <p><strong>Social Bond Deterioration:</strong> Prolonged resource competition damages relationships. Cats who previously coexisted peacefully develop mutual avoidance, territorial disputes, aggressive interactions. Resource addition alone insufficient - relationship repair protocols needed.</p>
        <p><strong>Learned Helplessness:</strong> Chronic unavailability of clean, accessible boxes creates learned helplessness - cats learn "I cannot reliably access appropriate elimination resources, so I must find alternatives." This cognitive pattern persists even when situation improves, requiring deliberate retraining.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Immediate resource addition, 2-4 weeks for behavioral pattern correction
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Intensive Multi-Cat Resource Protocol:</strong></p>
        <p>1. <strong>Exceed Minimum Requirements:</strong> Standard rule (N+1) insufficient for chronic cases. For 2 cats: add 4 boxes minimum (N+2 rule). Provides buffer ensuring always-available clean option even with imperfect cleaning schedule. Place in 4 completely separate locations - different rooms, different floors, maximizes accessibility.</p>
        <p>2. <strong>Hyper-Vigilant Cleaning:</strong> Clean ALL boxes 3x daily for first 2 weeks (morning, midday, evening). Chronic shortage often involves accumulated waste making all boxes unacceptable. Frequent cleaning demonstrates to cats: "Clean boxes always available now - safe to use." After 2 weeks, reduce to standard 2x daily once behavioral patterns broken.</p>
        <p>3. <strong>Feliway Multi-Cat Diffusers:</strong> Install in 2-3 main areas. Reduces inter-cat tension accumulated during weeks of resource competition. Not solution alone but critical support for relationship repair. Replace monthly refills for 3-6 months until household stabilized.</p>
        <p>4. <strong>Individual Attention:</strong> Spend 10 minutes daily with EACH cat separately. Resource competition creates social stress - individual attention rebuilds security. Play sessions, grooming, treats during separate time reinforces: "You have dedicated resources, no competition needed."</p>
        <p>5. <strong>Enzymatic Cleaning:</strong> All previous accident locations need thorough enzymatic cleaner treatment (Nature's Miracle, Simple Solution). Weeks of elimination created scent markers attracting repeat elimination. Remove scent cues to break location habits.</p>
        <p>6. <strong>Territorial Zoning:</strong> Observe which cat uses which boxes over 1 week. Some cats will claim specific boxes. Support natural zoning - place extra boxes in each cat's preferred territories. Don't force sharing if cats prefer separate boxes.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Both cats using boxes consistently without conflicts for 2 consecutive weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If behavioral patterns persist after 3-4 weeks adequate resources:</strong></p>
        <p>1. <strong>Temporary Separation:</strong> Separate cats to different areas (different floors or opposite ends of house) for 48-72 hours with dedicated resources each. Breaks stress cycle, allows both cats to establish confident box use without competition pressure. Gradually reintroduce with supervised monitoring.</p>
        <p>2. <strong>Attract Litter Addition:</strong> Add Dr. Elsey's Cat Attract herb blend to boxes. Some chronically stressed cats need extra motivation to overcome learned box avoidance. Herbal attractant creates positive association with boxes.</p>
        <p>3. <strong>Box Location Experimentation:</strong> If cats still avoiding certain boxes despite adequate number: locations may be suboptimal. Try moving boxes to lower-traffic areas, adding privacy screens, ensuring each cat has boxes in their preferred "safe zones."</p>
        <p>4. <strong>Medical Evaluation:</strong> Prolonged stress can trigger medical issues (cystitis, stress colitis). Schedule veterinary examination for both cats - rule out stress-induced medical conditions requiring treatment alongside environmental management.</p>
        <p>5. <strong>Professional Behaviorist:</strong> If issues persist despite proper resources 6+ weeks: indicates severe relationship damage or underlying behavioral pathology. Veterinary behaviorist consultation for advanced behavior modification protocols, possible medication for anxiety management.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If cats develop overt aggression:</strong> Resource competition escalating to fighting (not just hissing but actual physical altercations) indicates relationship breakdown beyond simple resource shortage. Requires: immediate complete separation, structured reintroduction protocol over 4-6 weeks, possible permanent territorial separation if reintroduction fails. Some cat pairs never recover from prolonged resource conflict - permanent separate living areas or rehoming one cat may be necessary for both cats' welfare. Prevention through adequate initial resources infinitely easier than repairing damaged multi-cat relationships. For new multi-cat households: always start with N+2 boxes (not just N+1) - buffer prevents conflicts before they start.</p>
    `
},

"random_places_2_several_weeks_adult_anxious_insufficient_just_tell_me": {
    title: "Chronic Box Shortage - Intensive Recovery",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🐱🐱 CHRONIC SHORTAGE PROTOCOL</div>
        <p><strong>Weeks of insufficient boxes created entrenched stress patterns - add 4 boxes TODAY and clean 3x daily for 2 weeks to reset behavior.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Boxes today, 2-4 weeks for pattern correction
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy 4 litter boxes TODAY (exceeds minimum N+1 for chronic cases)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place boxes in 4 completely separate locations - different rooms/floors</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Clean ALL boxes 3x daily for 2 weeks (morning, midday, evening) - non-negotiable</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy Feliway Multi-Cat diffusers - plug in 2 main areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Clean all previous accident areas with enzymatic cleaner (Nature's Miracle)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Spend 10 min daily with EACH cat separately - rebuilds security</span>
        </div>
        
        <div class="section-title">🔄 If Not Improving After 2 Weeks</div>
        <p>Separate cats for 48-72 hours with dedicated resources, then gradual reintroduction. May need professional behaviorist if relationship severely damaged.</p>
        
        <div class="section-title">⚠️ This Takes Time</div>
        <p>Weeks of stress don't resolve instantly. Expect 2-4 weeks for behavioral patterns to break even with proper resources. Be patient, maintain protocols consistently.</p>
    `
},

// BEHAVIORAL 20: TERRITORY DISPUTES (Additional variant)

"specific_room_2_months_ongoing_adult_social_territory_help_me_understand": {
    title: "Chronic Territory Conflict - Long-Term Management",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🐱⚔️🐱 Chronic Territorial Conflict Assessment</div>
        <p><strong>Implement comprehensive spatial reorganization with permanent territorial zones, multiple resource stations, vertical territory expansion, and possible anti-anxiety medication consultation for months-long established conflict.</strong></p>
        
        <div class="why-section">
            <h4>Why months-long conflicts require intensive intervention:</h4>
            <p>"Months ongoing" specific-room elimination in social cats indicates deeply entrenched territorial dispute with established behavioral patterns. Unlike acute conflicts (days/weeks) resolved through simple resource addition, chronic conflicts create: (1) Rigid territorial boundaries - cats have mentally divided house into "my territory" and "their territory" with specific room claimed through elimination marking, (2) Learned aggression patterns - months of conflict condition automatic aggressive responses to other cat's presence, (3) Chronic stress state - both cats exist in constant hypervigilance, elevated cortisol, immune suppression, behavioral rigidity, (4) Owner habituation - months of conflict normalized by owners who no longer recognize severity. Social cats especially affected - naturally desire companionship but chronic conflict prevents healthy bonding. Specific room pattern shows clear territorial claiming - one cat (often subordinate) establishes "safe room" through scent marking/elimination where dominant cat doesn't patrol. Requires comprehensive territorial restructuring, not simple fixes.</p>
        </div>
        
        <div class="section-title">🔬 Chronic Inter-Cat Conflict Pathophysiology</div>
        <p><strong>Territorial Entrenchment:</strong> Months of conflict create hardwired territorial maps. Each cat knows: "This is my space (safe), that is their space (avoid), neutral zones (high stress)." Changing these mental maps requires weeks of systematic intervention, not quick fixes.</p>
        <p><strong>Stress-Related Health Impacts:</strong> Chronic elevation of cortisol for months causes: immune suppression (increased URI, UTI susceptibility), cardiovascular stress, GI problems (stress colitis common), behavioral disorders (obsessive grooming, aggression), elimination issues (FIC in anxious subordinate cats). Medical evaluation essential - months of stress often triggers stress-induced diseases requiring treatment alongside behavioral intervention.</p>
        <p><strong>Social Bond Damage:</strong> Cats who initially got along but developed conflict over months may never fully return to harmonious relationship. Best-case outcome often "peaceful coexistence" rather than "friendship" - cats tolerate each other, don't fight, but never cuddle/groom/play together. Owner expectations must be realistic.</p>
        <p><strong>Escalation Risk:</strong> Chronic conflicts prone to sudden escalation. Minor trigger (loud noise, new stressor, illness in one cat) can cause explosive aggression after months of tension. Creates unpredictable dangerous situations requiring immediate separation capability.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Months-long conflicts may require permanent management, not "cure"
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Comprehensive Territorial Restructuring:</strong></p>
        <p>1. <strong>Permanent Zoning System:</strong> Accept territorial divisions and formalize them. Cat A gets: specific rooms, dedicated boxes (2+), feeding station, sleeping areas. Cat B gets: separate rooms, dedicated boxes (2+), feeding station, sleeping areas. Neutral zones: main living areas with multiple resources accessible to both without forced proximity. This isn't failure - it's sustainable management matching cats' established preferences.</p>
        <p>2. <strong>Vertical Territory Expansion:</strong> Install extensive vertical options: cat trees (ceiling height), wall-mounted shelves creating elevated pathways, window perches, tall scratching posts. Vertical space effectively doubles available territory - reduces competition for horizontal floor space. Dominant cats often prefer high perches (status signaling), allowing subordinate cats ground level access without conflict.</p>
        <p>3. <strong>Resource Multiplication Beyond Minimum:</strong> For chronic conflict: N+3 or N+4 boxes (2 cats = 5-6 boxes). Multiple feeding stations (4+ locations separated by 10+ feet). Multiple water stations (6+ bowls throughout house). Over-provisioning removes any possible resource competition triggers. Excessive? Yes. Necessary? For chronic cases, absolutely.</p>
        <p>4. <strong>Scheduled Separation:</strong> Daily separation periods where each cat gets exclusive house access while other confined to "their" territory. Example: Cat A full house 8am-12pm, Cat B confined. Cat B full house 1pm-5pm, Cat A confined. Evening: both have access with supervision. Allows stress recovery periods, prevents constant confrontation.</p>
        <p>5. <strong>Environmental Enrichment Intensification:</strong> Bored cats fight more. Provide: food puzzles (hunt for meals), interactive toys, bird TV (feeders outside windows), rotation of toys weekly, cat grass, cardboard boxes for destruction, paper bags. Mental stimulation redirects energy away from conflict.</p>
        <p>6. <strong>Medical Intervention Consultation:</strong> Schedule veterinary examination for both cats. Bloodwork, urinalysis, rule out pain/illness exacerbating conflict. Discuss anti-anxiety medication: Fluoxetine for chronic anxiety in subordinate cat, Gabapentin for situational stress management, possible short-term use in both cats during intensive behavior modification period.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Peaceful coexistence without aggression for 4+ weeks (may not achieve "friendship")
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If comprehensive restructuring insufficient:</strong></p>
        <p>1. <strong>Complete Physical Separation:</strong> Baby gates at hallways creating permanent separate living zones. Cat A lives main floor, Cat B lives upstairs (or similar division). Each zone fully equipped with all resources. Interaction only during supervised sessions. Some multi-cat households require permanent separation for welfare of both cats. This is acceptable, ethical management - not failure.</p>
        <p>2. <strong>Medication Trial:</strong> If not yet tried: 8-12 week trial of anti-anxiety medication in one or both cats. Fluoxetine (most common - 0.5-1.5mg/kg daily) requires 4-6 weeks to reach effectiveness. May reduce territorial anxiety enough to break conflict cycle. Not solution alone but can enable behavioral interventions to work.</p>
        <p>3. <strong>Professional Behaviorist Intensive Program:</strong> Veterinary behaviorist (DACVB) for comprehensive assessment, custom behavior modification plan, medication protocols, structured reintroduction if separation implemented. Cost: $300-800 for consultation + follow-ups. Worth investment for chronic severe cases.</p>
        <p>4. <strong>Rehoming Assessment:</strong> Honest evaluation: Are both cats' quality of life acceptable? If either cat: hiding constantly, not eating normally, showing signs of chronic stress (over-grooming, GI issues, recurring infections), aggressive outbursts increasing in frequency/severity = current situation unsustainable. Options: permanent room separation with dedicated territories, rehoming one cat to suitable single-cat home. Sometimes most humane choice is acknowledging incompatibility. Not all cats can coexist peacefully - forcing coexistence when relationship irreparably damaged creates suffering for both cats.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If conflict escalates to dangerous fighting:</strong> Injuries, fur flying, screaming, one cat terrified of other = dangerous situation. Immediate complete separation required. Cannot allow continued fighting - causes physical injuries, psychological trauma, potential owner injury intervening. At this severity: professional intervention mandatory. May need: extended separation (weeks to months), structured graduated reintroduction under behaviorist guidance, permanent separation, or rehoming. Some conflicts cannot be resolved - cats fundamentally incompatible requiring permanent solutions. Owner's desire for multi-cat household cannot override cats' welfare needs. Making difficult decision to rehome = responsible, compassionate ownership recognizing when situation cannot be sustained.</p>
    `
},

// BEHAVIORAL 21: COMPLEX HIERARCHY 3+ CATS - All 3 archetypes

"specific_room_3+_months_ongoing_adult_social_complex_help_me_understand": {
    title: "Complex Multi-Cat Hierarchy - 3+ Cat Management",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🐱🐱🐱 Complex Hierarchy Assessment</div>
        <p><strong>Implement exponentially scaled resource distribution (minimum 6 boxes for 3 cats, ideally 8+) with strategic spatial zoning across multiple floors/rooms and careful monitoring of coalition formation and scapegoating patterns.</strong></p>
        
        <div class="why-section">
            <h4>Why 3+ cat households create exponentially complex dynamics:</h4>
            <p>Multi-cat households beyond 2 cats don't scale linearly - they scale exponentially in complexity. Social dynamics: 2 cats = 1 relationship to manage. 3 cats = 3 relationships (A-B, B-C, A-C). 4 cats = 6 relationships. 5 cats = 10 relationships. Each relationship can be: friendly, neutral, antagonistic, or fluctuating. "Months ongoing" specific-room elimination in 3+ cat social household indicates: (1) Coalition formation - 2 cats ally against third (scapegoating), creating subordinate who claims single "safe room" through elimination, (2) Resource monopolization - dominant cats control prime resources, forcing subordinates to alternative locations, (3) Shifting alliances - relationships fluctuate creating unpredictable stress, (4) Spatial complexity - 3+ cats require extensive territory subdivision impossible in typical homes. Specific room pattern shows clear territorial claiming by excluded cat. Social cats especially affected - desire companionship but complex hierarchy creates exclusion, bullying, chronic stress. Requires comprehensive management protocols matching breeding colony management, not typical household pet care.</p>
        </div>
        
        <div class="section-title">🔬 Multi-Cat Social Structure Dynamics</div>
        <p><strong>Despotic vs. Egalitarian Hierarchies:</strong> Some 3+ cat groups form despotic hierarchy (clear dominant cat controlling resources, subordinates in clear rank order). Others form egalitarian systems (resources shared relatively equally, flexible social structure). Despotic hierarchies create more conflict - require intervention ensuring subordinates have protected resource access. Egalitarian groups more stable but rare in confined household environments.</p>
        <p><strong>Coalition Formation:</strong> Common pattern: 2 cats bond, exclude third. Creates "in-group" (allies who groom, play, sleep together) and "out-group" (scapegoat who is hissed at, chased, excluded from resources). Out-group cat eliminates in isolation room where safe from persecution. This isn't random - it's organized social exclusion requiring targeted intervention protecting victim.</p>
        <p><strong>Resource Holding Potential (RHP):</strong> Cats assess each other's fighting ability (size, health, confidence) determining social rank. Sick, elderly, or anxious cats become subordinate. Changes in RHP (one cat becomes ill, another matures) destabilize hierarchy causing conflict spikes. Monitoring health status critical - illness in one cat can trigger household-wide hierarchy shifts.</p>
        <p><strong>Spatial Distribution:</strong> 3+ cats naturally seek spatial separation. Ideal: 1,500-2,000 sq ft with multiple levels, numerous rooms allowing each cat claim territory. Reality: most households 800-1,200 sq ft single/two levels. Insufficient space = forced proximity = chronic conflict. Cannot overcome architectural constraints through training alone.</p>
        <p><strong>Home Range Overlap:</strong> Wild cats have home ranges overlapping at periphery with time-sharing (use same areas at different times). Confined households prevent time-sharing - forced simultaneous occupancy. Creates stress levels wild cats never experience. Scheduled separation protocols mimic natural time-sharing.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> 3+ cats may exceed household carrying capacity requiring population reduction
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Colony-Level Resource Management:</strong></p>
        <p>1. <strong>Exponential Resource Scaling:</strong>
        - 3 cats: 6-8 boxes minimum (N+3 rule for complex households)
        - 4 cats: 8-10 boxes minimum
        - 5+ cats: 2-3 boxes per cat minimum
        Place boxes throughout entire house - every room should have box access. No shared boxes in high-traffic areas - all boxes in quiet zones reducing competition.</p>
        <p>2. <strong>Spatial Zoning System:</strong>
        - Map house into zones: Zone A (living room + kitchen), Zone B (bedrooms), Zone C (basement/office), Zone D (upstairs if applicable)
        - Each zone gets: 2+ litter boxes, feeding station, water stations, sleeping areas, vertical territory
        - Observe which cats prefer which zones over 1 week
        - Support natural zoning - add extra resources in each cat's preferred zone
        - Goal: each cat has "home base" zone where they spend 60%+ of time with reliable resource access</p>
        <p>3. <strong>Coalition Management:</strong>
        - Identify social structure: who grooms whom, who sleeps together, who hisses at whom
        - If scapegoating detected (2 cats allied excluding 1): create protected territory for victim cat
        - Victim gets: dedicated room with door (can close for guaranteed safety), 2 boxes in room, feeding station, comfortable bed, toys
        - Scheduled alone time: 2-3 hours daily where victim has full house access while bullies confined
        - Monitor for aggression - separate immediately if bullying escalates to fighting</p>
        <p>4. <strong>Vertical Territory Maximization:</strong>
        - Install 3-5 tall cat trees (6-7 feet height)
        - Wall-mounted shelf systems creating elevated pathways around room perimeters
        - Window perches at multiple heights (some cats prefer high, others mid-level)
        - Goal: 50-100 square feet of vertical territory per cat
        - Reduces ground-level competition - cats spatially separate vertically</p>
        <p>5. <strong>Feeding Protocol:</strong>
        - Never feed 3+ cats in same area - creates resource competition stress
        - Minimum 3 separate feeding stations 10+ feet apart
        - Ideally: feed each cat in different rooms simultaneously
        - Supervise meal times - prevent food stealing/bullying
        - Scheduled feeding (vs. free feeding) allows monitoring each cat's intake</p>
        <p>6. <strong>Environmental Enrichment:</strong>
        - Each cat needs 15 minutes daily individual attention (total: 45+ min for 3 cats)
        - Rotate toys weekly - prevents boredom-driven conflict
        - Food puzzles reduce conflict by occupying cats independently
        - Outdoor enclosure (catio) if possible - adds significant territory</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> All cats using boxes appropriately, no overt aggression for 4+ weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If comprehensive management insufficient:</strong></p>
        <p>1. <strong>Permanent Physical Separation:</strong> Install baby gates creating separate living zones. Example: 3 cats = Cat A (main floor), Cat B (upstairs), Cat C (basement). Each zone fully resourced. Supervised neutral-zone access only. Essentially separate households cohabiting same building. Requires: multi-level home, committed owners, acceptance this is permanent arrangement.</p>
        <p>2. <strong>Population Reduction:</strong> Honest assessment: Does household have capacity for current number of cats? Signs of overcrowding: chronic fighting, cats hiding constantly, recurring stress-related illnesses (URI, cystitis, GI problems), owner overwhelmed by care demands. If overcrowded: rehoming one cat may improve welfare of remaining cats. Not failure - ethical recognition of carrying capacity limits. Better quality life for 2 cats than miserable existence for 3.</p>
        <p>3. <strong>Medication Protocol:</strong> For severe cases: anti-anxiety medication for most stressed cat(s). Fluoxetine long-term for chronic anxiety, gabapentin for situational stress. Consult veterinary behaviorist for multi-cat medication strategies. Cost: $30-60/month per cat. Sometimes necessary for sustainable management.</p>
        <p>4. <strong>Architectural Modification:</strong> If financially feasible: create separate living spaces. Examples: finish basement creating second full living area, install cat doors allowing outdoor access (enclosed catio), build separate screened porch area. Increases territory dramatically. Major investment ($2,000-10,000+) but permanent solution for committed owners.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>Warning signs household exceeds capacity:</strong>
        - Fighting weekly or more frequently
        - One or more cats losing weight, hiding 18+ hours daily
        - Recurring medical issues (monthly vet visits for stress-related problems)
        - Owner unable to maintain protocols (cleaning 8+ boxes, separate feeding, individual attention)
        - Quality of life declining for any cat
        
        When these occur: Population reduction is ethical choice. Options: Rehome one cat to appropriate single-cat or smaller multi-cat home, return adopted cat to rescue with full disclosure for better placement, humanely euthanize only if terminal illness/severe behavior making cat unadoptable (rare). Most owners resist rehoming ("I could never give up a cat") but keeping incompatible number creates suffering for all. Sometimes loving cats means recognizing when we cannot meet their needs and finding homes that can.</p>
        <p><strong>Carrying Capacity Guidelines:</strong>
        - 800-1,000 sq ft home: 2 cats maximum
        - 1,000-1,500 sq ft home: 3 cats maximum  
        - 1,500-2,000 sq ft home: 4 cats maximum
        - 2,000+ sq ft home: 5-6 cats maximum
        These are maximums for typical households - assumes: multiple levels, numerous rooms, committed owner, no severe personality conflicts. Many households cannot sustain even these numbers if space poorly configured or cats incompatible.</p>
    `
},

"specific_room_3+_months_ongoing_adult_social_complex_just_tell_me": {
    title: "3+ Cat Complexity - Emergency Management",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🐱🐱🐱 COMPLEX HIERARCHY PROTOCOL</div>
        <p><strong>3+ cats create exponentially complex social dynamics - implement colony-level resource management TODAY and assess if household exceeds capacity.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> You may have too many cats for your space
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Count cats: 3 cats = need 6-8 boxes minimum. 4 cats = 8-10 boxes. Buy TODAY.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Distribute boxes throughout ENTIRE house - every room needs box access</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Observe for scapegoating: Are 2 cats allied excluding 1? If yes, create safe room for victim.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Create 3+ separate feeding stations - NEVER feed all cats in same area</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add massive vertical territory - buy 3-5 tall cat trees immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Install Feliway Multi-Cat diffusers in every main room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Honest assessment: Is your home big enough? <1,500 sq ft with 3+ cats = likely overcrowded</span>
        </div>
        
        <div class="section-title">🔄 If This Doesn't Work</div>
        <p>Consider population reduction. Rehoming one cat may improve welfare of all. Not failure - ethical recognition of capacity limits. Better quality life for 2 cats than chronic stress for 3.</p>
        
        <div class="section-title">⚠️ Carrying Capacity</div>
        <p><strong>General rule:</strong> 1 cat per 500 sq ft of living space. 1,000 sq ft home = 2 cats max. 1,500 sq ft = 3 cats max. Exceeding capacity creates unsolvable problems. Be realistic about limits.</p>
    `
},

"specific_room_3+_months_ongoing_adult_social_complex_step_by_step": {
    title: "3+ Cat Management - Comprehensive Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Resource Assessment and Addition</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Count current boxes. Calculate needed: 3 cats = 6-8 boxes, 4 cats = 8-10 boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Measure home square footage. Assess carrying capacity (500 sq ft per cat minimum)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Purchase needed boxes plus cat trees (3-5 tall trees minimum)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Install boxes throughout entire house - every room gets at least one box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Set up cat trees in different rooms creating vertical territory network</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 5-7:</strong> Observe social dynamics: Who grooms whom? Who hisses at whom? Who avoids whom?</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> All cats using resources without overt aggression
        </div>
        
        <div class="section-title">📋 Week 2: Social Structure Management</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> Identify social structure from Week 1 observations. Look for coalitions and scapegoating.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 9:</strong> If scapegoating detected: create dedicated safe room for victim cat with door that closes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 10:</strong> Set up 3 separate feeding stations minimum - feed each cat in different location simultaneously</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 11-14:</strong> Implement scheduled separation - victim gets 2-3 hours daily alone time with full house access</span>
        </div>
        
        <div class="section-title">📋 Week 3-4: Ongoing Management</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Clean all boxes 2x daily (morning/evening) - non-negotiable with 3+ cats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Supervise all feeding times - prevent stealing/bullying</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Spend 15 min with EACH cat individually (45+ min total for 3 cats)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 4:</strong> Reassess. If conflicts continuing: consult veterinary behaviorist or consider population reduction</span>
        </div>
        
        <div class="section-title">⚠️ Honest Assessment Required</div>
        <p><strong>If after 4 weeks:</strong> Still having frequent conflicts, cats hiding constantly, recurring medical issues, owner overwhelmed by care demands = household likely exceeds capacity. Rehoming one cat may be most ethical choice for all cats' welfare. This is responsible, compassionate decision-making, not failure.</p>
    `
},

// BEHAVIORAL 22: RESOURCE BLOCKING DETAILED - Already completed earlier but adding final variant

"next_to_box_2_months_ongoing_adult_anxious_blocking_help_me_understand": {
    title: "Chronic Resource Blocking - Passive Aggression Management",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🚫 Chronic Blocking Behavior Assessment</div>
        <p><strong>Implement anti-blocking box placement strategy with multiple escape-route boxes in victim's territory, temporary blocker confinement schedule, and possible medication consultation for compulsive guarding behavior.</strong></p>
        
        <div class="why-section">
            <h4>Why chronic blocking requires intensive intervention:</h4>
            <p>"Months ongoing" blocking with anxious victim indicates deeply entrenched power dynamic. Chronic blocking creates: (1) Learned helplessness in victim - stops attempting box access after months of being blocked/intimidated, (2) Compulsive guarding in blocker - behavior becomes self-reinforcing through successful resource control, (3) Generalized fear in victim - entire house feels unsafe, not just box areas, (4) Relationship damage beyond simple resource competition. Anxious cats especially vulnerable - heightened threat perception makes even subtle blocking (staring, proximity) feel like major threat. "Months ongoing" means victim has been suffering prolonged psychological stress requiring therapeutic intervention, not simple environmental fixes. Next-to-box pattern shows victim knows correct location but cannot safely access due to blocker's presence/intimidation. This is psychological warfare requiring protection of victim and behavior modification of blocker.</p>
        </div>
        
        <div class="section-title">🔬 Compulsive Resource Guarding Psychology</div>
        <p><strong>Operant Conditioning in Blocker:</strong> Each successful blocking event rewards blocker - maintains dominant status, controls resources, gets territory compliance from victim. Creates self-reinforcing behavior loop. Blocker learns: guarding boxes = maintain power = continue guarding. Breaking this requires removing rewards (victim's fear response, successful access denial).</p>
        <p><strong>Learned Helplessness in Victim:</strong> Months of unsuccessful box access attempts create cognitive pattern: "I cannot access boxes safely, avoidance is only option." Victim stops trying even when blocker not present - fear generalized to entire area. Requires systematic confidence rebuilding through guaranteed safe access periods.</p>
        <p><strong>Territory Control Escalation:</strong> Blocking often starts with boxes, escalates to food, water, sleeping areas. Blocker claims increasing territory. Without intervention, victim may be completely excluded from house resources, hiding 20+ hours daily in single safe room. This is severe welfare issue requiring immediate protective intervention.</p>
        <p><strong>Anxiety vs. Dominance:</strong> Paradoxically, blocking behavior often driven by blocker's anxiety, not confidence. Insecure cats control resources to reduce their own anxiety about resource availability. Secure cats share freely. Medication reducing blocker's anxiety often more effective than punishing blocking behavior.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Immediate protection implementation, 4-8 weeks for behavior modification
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Victim Protection and Blocker Modification:</strong></p>
        <p>1. <strong>Anti-Blocking Box Placement:</strong>
        - Add 3+ boxes in locations blocker cannot monitor simultaneously
        - Place boxes in separate rooms, different floors, around corners where blocker cannot see all boxes from single vantage point
        - Victim's safe room gets 2 boxes - guaranteed access when door closed
        - Boxes near windows/cat trees where blocker typically perches - when blocker occupied at perch, victim uses nearby box</p>
        <p>2. <strong>Scheduled Blocker Confinement:</strong>
        - Confine blocker to separate room 3-4 times daily for 30-45 minutes
        - During confinement: victim has unrestricted house/box access
        - Schedule confinement after victim's meal times (cats typically eliminate 10-30 min post-meal)
        - Continue 2-4 weeks until victim confidently using boxes during free-access periods</p>
        <p>3. <strong>Victim Confidence Building:</strong>
        - Hand-feed victim special treats near boxes during blocker confinement
        - Play with victim in previously-blocked areas
        - Reward victim with treats immediately after successful box use
        - Goal: rebuild positive associations with box areas, reduce fear response</p>
        <p>4. <strong>Blocker Behavior Modification:</strong>
        - Redirect blocker's attention when guarding observed: call blocker to different room, engage in play, offer treats away from boxes
        - Never punish blocking directly (yelling, spray bottles) - increases blocker's anxiety driving more blocking
        - Provide blocker extensive enrichment: food puzzles, interactive toys, increased play sessions (30+ min daily)
        - Goal: redirect blocker's controlling energy toward objects/activities instead of victim</p>
        <p>5. <strong>Resource Expansion Beyond Boxes:</strong>
        - Multiple feeding stations separated by rooms
        - 6+ water bowls throughout house
        - Multiple sleeping options (beds, cat trees, perches)
        - Over-provision eliminates any resource scarcity blocker feels driven to control</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Victim using boxes freely without checking for blocker for 2+ weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If behavioral interventions insufficient:</strong></p>
        <p>1. <strong>Anti-Anxiety Medication for Blocker:</strong> Fluoxetine (Prozac) 0.5-1.5mg/kg daily reduces anxiety-driven guarding behavior. Takes 4-6 weeks for full effect. May need 6-12 months treatment minimum. Consult veterinarian - blocking often anxiety symptom requiring medical management.</p>
        <p>2. <strong>Permanent Territorial Separation:</strong> Install baby gates creating separate living zones. Victim gets dedicated territory blocker cannot access. Scheduled supervised interaction only in neutral spaces. Some blocking relationships never resolve - permanent separation protects victim's welfare.</p>
        <p>3. <strong>Rehoming Consideration:</strong> If blocker's behavior severely impacts victim's quality of life despite intervention: rehoming blocker to single-cat home may be most ethical choice. Blocker often thrives without multi-cat stress. Victim recovers dramatically once free from intimidation. Not failure - recognition some cats incompatible in multi-cat households.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If blocking escalates to physical aggression:</strong> Chasing, attacking, injuring victim = dangerous situation. Immediate permanent separation required. Victim's safety paramount. If blocker shows escalating aggression despite intervention: indicates severe anxiety disorder or pathological dominance requiring professional behavioral consultation and possible permanent separation/rehoming. Cannot allow victim to live in fear - chronic severe stress causes health problems (cystitis, immune suppression, behavioral disorders). Protecting victim is ethical imperative even if means difficult decisions about household composition.</p>
    `
},

// BEHAVIORAL 23: PREGNANCY - Post-Birth Variant

"soft_surfaces_1_about_a_week_adult_confident_postpartum_help_me_understand": {
    title: "Post-Partum Nesting - Maternal Behavior Management",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🐱👶 Post-Partum Behavior Assessment</div>
        <p><strong>Create nursing nest area with litter box inside or immediately adjacent to nest, accept temporary elimination near kittens as normal maternal behavior, and schedule spay surgery 4-6 weeks post-weaning.</strong></p>
        
        <div class="why-section">
            <h4>Why nursing mothers eliminate near nests:</h4>
            <p>"About a week" timing suggests recent birth. New mothers (first 2-3 weeks post-partum) rarely leave kittens - maternal instinct keeps mother within 2-3 feet of nest. Soft surface seeking indicates: (1) Nest creation instinct - seeking soft, comfortable areas for vulnerable kittens, (2) Proximity requirement - cannot leave kittens long enough to travel to distant litter box, (3) Post-birth physical recovery - birth trauma, nursing exhaustion limit mobility. Confident cats maintain these instincts despite house training. This is biological imperative overriding learned behaviors - not behavioral problem. Mother cats in wild eliminate within nest territory to avoid leaving kittens vulnerable to predators. Domestic cats retain this hardwired pattern. Resolution: Accept temporary nest-area elimination as normal, provide box IN nest area, behavior normalizes as kittens wean (6-8 weeks).</p>
        </div>
        
        <div class="section-title">🔬 Maternal Behavior Hormones</div>
        <p><strong>Prolactin and Oxytocin:</strong> Post-birth hormone surge creates intense maternal drive. Prolactin stimulates milk production and maternal behaviors (nursing, grooming kittens, nest defense). Oxytocin released during nursing creates bonding, reduces anxiety about leaving kittens. Both hormones peak first 2-3 weeks, gradually decline as kittens mature.</p>
        <p><strong>Nest-Site Fidelity:</strong> Mothers psychologically imprint on birth location. Refuse to relocate kittens unless nest feels unsafe (too much traffic, predator threat, extreme temperature). Moving kittens creates maternal stress - better to accommodate mother's chosen location than force relocation.</p>
        <p><strong>Maternal Aggression:</strong> Post-partum mothers show heightened territorial aggression protecting kittens. May hiss at familiar people/pets who approach nest. Normal protective behavior declining as kittens reach 4-6 weeks. Respect mother's space - forced interaction increases stress causing elimination issues, potential kitten neglect.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Nest-area elimination normal 0-3 weeks post-birth, normalizes weeks 6-8
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Nest-Area Accommodation:</strong>
        1. Place litter box INSIDE nest area or immediately adjacent (within 3 feet)
        2. Use low-sided box (2" maximum) - mother needs easy access while weak from birth
        3. Add puppy pads throughout nest area - backup for when mother cannot reach box
        4. Provide food and water within 5 feet of nest - mother won't leave kittens to eat
        5. Accept some nest-area elimination as normal maternal behavior - prioritize kitten health over perfect house training temporarily</p>
        <p><strong>Post-Weaning Plan:</strong> As kittens begin eating solid food (weeks 4-5) and become mobile (weeks 3-4), mother spends less time in nest. Gradually move box away from nest area (6 inches per day) back to normal location. By week 8 (full weaning), mother resumes normal litter box habits. Schedule spay surgery weeks 10-12 post-birth - prevents future pregnancies, resolves hormone-driven behaviors permanently.</p>
        
        <div class="section-title">⚠️ Critical Post-Weaning Action</div>
        <p><strong>MUST SPAY:</strong> Unspayed mothers enter heat 2-4 weeks post-weaning, can become pregnant while still nursing. Each pregnancy increases mammary cancer risk dramatically. Spaying within 2 months post-weaning prevents repeat pregnancies and associated health/behavioral issues. Non-negotiable for mother's long-term health.</p>
    `
},

// BEHAVIORAL 25: GENERALIZED ANXIETY DISORDER - Severe Cases

"random_places_1_months_ongoing_adult_anxious_severe_help_me_understand": {
    title: "Severe Generalized Anxiety - Quality of Life Assessment",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">😰 Severe Anxiety Disorder Assessment</div>
        <p><strong>Implement maximum environmental modification (safe room, Feliway, rigid routine, enrichment), schedule veterinary behavioral consultation for medication evaluation, and conduct honest quality of life assessment if cat not responding to interventions.</strong></p>
        
        <div class="why-section">
            <h4>Why some cats have treatment-resistant anxiety:</h4>
            <p>"Months ongoing" random elimination in anxious cat despite interventions indicates severe generalized anxiety disorder. Some cats have anxiety so profound that: (1) Genetic predisposition - bred from anxious parents, neurologically predisposed to heightened fear responses, (2) Early life trauma - separated from mother too young (<7 weeks), abuse/neglect, inadequate socialization during critical period (2-7 weeks), (3) Neurochemical imbalance - serotonin, dopamine, GABA abnormalities requiring pharmaceutical intervention, (4) Chronic stress sensitization - years of anxiety have created permanent neurological changes making cat hyper-reactive to all stimuli. These cats perceive threats everywhere - normal household sounds, movements, changes feel life-threatening. Random elimination occurs because entire environment feels unsafe - no location feels secure enough for relaxed elimination. This is psychiatric disorder requiring medical treatment, not behavioral training alone.</p>
        </div>
        
        <div class="section-title">🔬 Severe Anxiety Disorder Neurobiology</div>
        <p><strong>Amygdala Hyperactivity:</strong> Brain imaging studies show anxiety disorder cats have overactive amygdala (fear center). Constant alarm state - interpreting neutral stimuli as threats. Cannot be "trained out" - requires medication reducing amygdala reactivity.</p>
        <p><strong>HPA Axis Dysregulation:</strong> Chronic anxiety disrupts hypothalamic-pituitary-adrenal axis. Cortisol remains elevated chronically causing: immune suppression, GI problems, cardiovascular stress, behavioral rigidity, cognitive impairment. Creates self-perpetuating anxiety cycle - stress causes physical problems, physical problems increase stress.</p>
        <p><strong>Serotonin Deficiency:</strong> Many anxiety disorder cats have low serotonin (calming neurotransmitter). SSRIs (fluoxetine, paroxetine) increase serotonin availability, reduce anxiety symptoms. For severe cases, medication is not "last resort" - it's essential treatment component enabling environmental interventions to work.</p>
        <p><strong>Treatment-Resistant Cases:</strong> 10-15% of anxiety disorder cats show minimal response to standard treatments (environmental modification + medication). May have: multiple co-occurring conditions, severe neurological abnormalities, trauma so profound that recovery impossible. These cases require realistic quality of life assessment - is cat experiencing more suffering than enjoyment?</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Severe anxiety is medical condition requiring pharmaceutical intervention
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Maximum Medical and Environmental Intervention:</strong></p>
        <p>1. <strong>Veterinary Behavioral Consultation:</strong> Board-certified veterinary behaviorist (DACVB) evaluation essential. Comprehensive assessment, medication protocols, structured behavior modification plans. Cost: $300-800 initial consult. Worth investment for severe cases - expertise exceeds general practice veterinarians.</p>
        <p>2. <strong>Pharmaceutical Intervention:</strong>
        - <strong>First-line:</strong> Fluoxetine (Prozac) 0.5-1.5mg/kg daily. Takes 4-6 weeks full effect. Continue minimum 6-12 months, many need lifelong. Side effects: initial increased anxiety (weeks 1-2), decreased appetite (transient), GI upset (rare).
        - <strong>Alternatives:</strong> Paroxetine (Paxil), sertraline (Zoloft) if fluoxetine ineffective.
        - <strong>Adjunct:</strong> Gabapentin 5-10mg/kg 2-3x daily for breakthrough anxiety, situational stressors.
        - <strong>Severe cases:</strong> Combination therapy - SSRI + gabapentin + environmental modification.</p>
        <p>3. <strong>Maximum Environmental Modification:</strong>
        - Permanent safe room: cat's dedicated sanctuary with all resources, always available
        - Absolute routine rigidity: feed exact times daily, play exact times, no schedule variations
        - Minimize household changes: no rearranging furniture, no new pets, no renovations if avoidable
        - White noise machines: mask unpredictable sounds
        - Feliway diffusers: every room
        - 6+ boxes: easily accessible everywhere
        - Vertical territory: extensive climbing options creating escape routes</p>
        <p>4. <strong>Nutrition Support:</strong> Prescription calming diets (Royal Canin Calm, Hill's c/d Stress) contain calming ingredients (tryptophan, alpha-casozepine, hydrolyzed protein). Not solution alone but helpful adjunct. Some anxious cats show 20-30% improvement with diet change.</p>
        <p>5. <strong>Realistic Expectations:</strong> Goal is improvement, not cure. Success = cat spending more time not hiding, eating normally, showing occasional relaxed behaviors. May never be "normal" cat - that's okay. Quality of life improvement is victory.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> 50% reduction in anxiety behaviors within 8-12 weeks of medication + environment
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If standard treatment insufficient:</strong></p>
        <p>1. <strong>Medication Adjustment:</strong> Increase SSRI dose (if side effects tolerable), switch to different SSRI, add benzodiazepine (diazepam, alprazolam - use cautiously, addiction risk), trial of buspirone (alternative anti-anxiety mechanism). Medication optimization takes 3-6 months finding right combination/doses.</p>
        <p>2. <strong>Extreme Environmental Restriction:</strong> If cat only calm in one room: accept this as permanent arrangement. Confine to safe room full-time with all resources. Better confined but calm than full-house but terrified. Some severely anxious cats cannot handle large environments - smaller space feels more secure.</p>
        <p>3. <strong>Alternative Medicine Trials:</strong> Some owners try: CBD oil (limited research, inconsistent quality, anecdotal benefits), pheromone collars, anxiety wraps (Thundershirt), calming supplements (L-theanine, L-tryptophan). No strong scientific evidence but occasional individual response. Try if owner desires but maintain realistic expectations.</p>
        
        <div class="section-title">⚠️ Quality of Life Assessment</div>
        <p><strong>When interventions fail, honest evaluation required:</strong>
        Use HHHHHMM scale (Hurt, Hunger, Hydration, Hygiene, Happiness, Mobility, More good days than bad).
        
        **Signs cat's quality of life unacceptable:**
        - Hiding 22+ hours daily, only emerging to eliminate/eat quickly before hiding again
        - Refusing food for 24+ hours regularly from stress
        - Self-harm behaviors (over-grooming to baldness, compulsive behaviors)
        - Elimination issues despite maximum intervention
        - No enjoyment observed - no play, no relaxation, no affection, no curiosity
        - More bad days than good days
        - Chronic stress-related illness (monthly vet visits, recurring cystitis/URI/GI problems)
        - Owner quality of life severely impacted (cannot have guests, maintain normal household)
        
        **When these occur:** Humane euthanasia discussion warranted. Severe anxiety disorder can create suffering comparable to terminal illness. If cat derives no pleasure from life, exists in constant fear, shows no response to aggressive treatment, medical euthanasia is compassionate choice. This is not failure - it's recognition that some neurological conditions create unbearable suffering that cannot be adequately relieved. Loving cat means preventing suffering, even when that means making heartbreaking decision to let go.
        
        **However:** Many severely anxious cats DO respond to treatment, achieve acceptable quality of life with medication + environment. Don't give up prematurely. Minimum 6 months aggressive intervention before considering euthanasia for anxiety alone. But if 6-12 months maximum treatment shows no improvement and cat clearly suffering - humane euthanasia is ethical option, not abandonment.</p>
    `
},

// BEHAVIORAL 26: NEW KITTEN TO ADULT CAT INTRODUCTION - All 3 archetypes

"random_places_1_just_started_kitten_confident_new_kitten_help_me_understand": {
    title: "Kitten Introduction Stress - Adult Cat Territorial Response",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🐱👶 Kitten Introduction Assessment</div>
        <p><strong>Implement gradual introduction protocol with complete initial separation, scent swapping, visual barriers, and supervised interactions while managing adult cat's territorial anxiety through environmental enrichment and reassurance.</strong></p>
        
        <div class="why-section">
            <h4>Why new kittens trigger elimination issues in resident cats:</h4>
            <p>Adult cats experiencing "just started" elimination after kitten arrival are responding to territorial invasion. Unlike gradual multi-cat household development, sudden kitten introduction creates: (1) Territorial insecurity - entire house suddenly smells like intruder, resident cat's scent markers overwhelmed, (2) Resource competition perception - even if resources adequate, presence of new cat creates anxiety about future access, (3) Routine disruption - owner attention shifts to demanding kitten, resident feels neglected, (4) Play aggression spillover - kitten's rough play interpreted as aggression by adult. Random elimination indicates generalized territorial anxiety, not specific location aversion. Confident adult cats typically adjust within 2-4 weeks with proper introduction protocol but immediate intervention prevents permanent behavioral problems.</p>
        </div>
        
        <div class="section-title">🔬 Feline Introduction Stress Response</div>
        <p><strong>Territorial Violation:</strong> Cats are territorial creatures who carefully maintain scent territories through facial rubbing, scratching, elimination. New cat = foreign scent everywhere = territory no longer "theirs" = profound insecurity. Takes 2-4 weeks for cats to blend scents creating shared territory.</p>
        <p><strong>Social Stress in Adult Cats:</strong> Many adult cats prefer solitary living after kittenhood. Sudden forced cohabitation creates chronic social stress - like introverted person forced to have roommate move in overnight without consent. Not all cats are social - owner must recognize and accommodate antisocial personalities.</p>
        <p><strong>Kitten Energy Mismatch:</strong> Kittens play 4-6 hours daily with intense energy. Adult cats (especially 5+ years) play 30-60 minutes daily maximum. Kitten constantly pestering adult for play creates harassment stress. Adult eliminates inappropriately as stress response.</p>
        <p><strong>Resource Competition Anxiety:</strong> Even with adequate resources, presence of competitor creates anticipatory anxiety. Resident cat thinks: "What if kitten uses my preferred box? Takes my favorite sleeping spot? Gets my owner's attention?" This anxiety alone triggers elimination problems before actual competition occurs.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Complete separation Week 1, gradual introduction Weeks 2-4, supervised coexistence Weeks 5-6
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Structured Introduction Protocol (Modified for Current Situation):</strong></p>
        <p>1. <strong>Immediate Separation:</strong> Separate cats completely - kitten in own room (bathroom, spare bedroom) with all resources (box, food, water, toys, bed). Adult cat has rest of house. No visual contact, no physical contact. Separation duration: minimum 1 week, up to 2 weeks if adult showing extreme stress.</p>
        <p>2. <strong>Scent Swapping (Days 1-7):</strong>
        - Rub towel on kitten's cheeks, place near adult cat's food bowl
        - Rub towel on adult's cheeks, place in kitten's room
        - Swap bedding between cats every 2-3 days
        - Goal: cats become familiar with each other's scent in non-threatening context
        - Feed both cats on opposite sides of closed door - builds positive association (other cat's presence = food reward)</p>
        <p>3. <strong>Visual Introduction (Days 8-14):</strong>
        - Install baby gate or prop door open 3-4 inches allowing visual contact
        - Feed meals on opposite sides of barrier
        - If hissing/aggression: increase distance, slow process
        - If calm: gradually move food bowls closer to barrier over days
        - Play with each cat near barrier (separate sessions) - builds positive space association</p>
        <p>4. <strong>Supervised Room Swapping (Days 15-21):</strong>
        - Confine kitten, allow adult to explore kitten's room (investigating scent)
        - Confine adult, allow kitten to explore house
        - Do 2-3 times daily, 20-30 minutes each
        - Allows scent blending without direct conflict</p>
        <p>5. <strong>Supervised Interaction (Days 22-35):</strong>
        - Brief interactions (5-10 minutes) with door fully open
        - Have treats ready - reward calm behavior immediately
        - Stay present - intervene if play becomes aggressive
        - Gradually increase session length as tolerance improves
        - Separate if any aggression (hissing okay, attacking not okay)</p>
        <p>6. <strong>Resource Management:</strong>
        - Add 2-3 additional litter boxes (minimum 3 total for 2 cats)
        - Separate feeding stations (10+ feet apart)
        - Multiple water stations
        - Separate sleeping areas (cat trees, beds in different rooms)
        - Goal: eliminate any resource competition</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Peaceful coexistence without inappropriate elimination within 6-8 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If standard introduction protocol insufficient:</strong></p>
        <p>1. <strong>Extended Separation:</strong> Some adult cats need 4-6 weeks separation before visual introduction. If adult showing extreme stress (hiding 20+ hours daily, not eating, aggressive): extend separation phase. Slow = successful.</p>
        <p>2. <strong>Feliway Multi-Cat Diffusers:</strong> Install in main rooms. Reduces inter-cat tension through synthetic calming pheromones. Not solution alone but helpful support during introduction.</p>
        <p>3. <strong>Kitten Exercise Protocol:</strong> Tire kitten out before adult interaction - play 2-3 times daily (15 min sessions) until kitten exhausted. Exhausted kitten = less pestering adult = lower stress. Some owners need to play with kitten 60+ minutes daily to manage energy.</p>
        <p>4. <strong>Adult Cat Reassurance:</strong> Increase one-on-one time with adult - separate play sessions, grooming, treats. Adult needs to feel valued, not replaced. 20-30 minutes daily dedicated adult-cat time helps tremendously.</p>
        <p>5. <strong>Medication for Severe Cases:</strong> If adult cat develops severe anxiety (not eating, hiding constantly, excessive elimination): short-term gabapentin (3-5 days) helps reset anxiety response. Long-term fluoxetine if anxiety persists beyond introduction period.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If introduction fails after 8-12 weeks:</strong> Some adult cats cannot tolerate new cats. Signs of failed introduction: ongoing aggression (attacking, injuring kitten), adult's quality of life severely declined (constant hiding, weight loss, stress-related illness), kitten in danger. Options: (1) Return kitten to breeder/rescue for rehoming - not failure, recognition of incompatibility, (2) Permanent separation creating two separate households in same home (requires space and commitment), (3) Rehome adult cat if they're young and adoptable while keeping kitten (controversial but sometimes necessary). Reality: not all cats are social. Forcing incompatible cats together creates suffering for both. Sometimes kindest choice is admitting mistake and finding kitten a more suitable home where resident cat welcomes companions.</p>
    `
},

"random_places_1_just_started_kitten_confident_new_kitten_just_tell_me": {
    title: "Kitten Introduction - Crisis Management",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🐱👶 NEW KITTEN PROTOCOL</div>
        <p><strong>Separate cats IMMEDIATELY - adult needs time to adjust. Follow structured 4-6 week introduction protocol or adult's stress will create permanent behavioral problems.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Separation Week 1, gradual introduction Weeks 2-4, full integration Weeks 5-6
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>TODAY: Separate cats completely - kitten in own room with all resources</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Days 1-7: Scent swap with towels, feed on opposite sides of closed door</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Days 8-14: Install baby gate allowing visual contact, feed near barrier</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Days 15-21: Room swapping - let each cat explore other's space separately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Days 22+: Supervised interactions starting 5-10 min, gradually increase</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 2-3 more litter boxes NOW (need minimum 3 boxes total)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Play with kitten 60+ min daily - exhausted kitten = less adult harassment</span>
        </div>
        
        <div class="section-title">🔄 If Things Get Worse</div>
        <p>If adult stops eating, hides 24/7, or attacks kitten: extend separation for 2-4 more weeks. Some introductions take 2-3 months. Rushing = permanent behavioral problems.</p>
        
        <div class="section-title">⚠️ Not All Cats Accept New Cats</div>
        <p>If after 12 weeks adult still stressed/aggressive: may need to return kitten or create permanent separation. Some adult cats cannot tolerate new cats - that's okay, not all cats are social.</p>
    `
},

"random_places_1_just_started_kitten_confident_new_kitten_step_by_step": {
    title: "Kitten Introduction - 6-Week Integration Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Complete Separation</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Separate kitten to own room immediately with litter box, food, water, toys, bed</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Add 2 additional litter boxes for adult cat in different locations</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Scent swap daily - rub towel on each cat, place near other cat's food bowl</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Feed both cats on opposite sides of closed door at same time</span>
        </div>
        
        <div class="section-title">📋 Week 2: Visual Introduction</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> Install baby gate in doorway allowing visual contact</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 9-14:</strong> Feed meals on opposite sides of baby gate, gradually move bowls closer</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 9-14:</strong> Play with each cat separately near barrier (builds positive association with space)</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Both cats calm near barrier, eating normally
        </div>
        
        <div class="section-title">📋 Week 3: Room Swapping</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 15-21:</strong> Confine kitten, let adult explore kitten's room 2-3x daily (20-30 min each)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 15-21:</strong> Confine adult, let kitten explore house 2-3x daily (20-30 min each)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 15-21:</strong> Swap bedding between cats every other day</span>
        </div>
        
        <div class="section-title">📋 Week 4-5: Supervised Interaction</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 22-28:</strong> Open door fully, allow 5-10 min interaction with supervision. Have treats ready.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 29-35:</strong> Increase sessions to 15-20 minutes, 3-4x daily</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 29-35:</strong> Reward calm behavior immediately with treats. Separate if aggression occurs.</span>
        </div>
        
        <div class="section-title">📋 Week 6: Full Integration</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 36-42:</strong> Allow unsupervised time together while home, separate when leaving house</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 36-42:</strong> Monitor for any inappropriate elimination or aggression</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End Week 6:</strong> If peaceful coexistence achieved, integration complete!</span>
        </div>
        
        <div class="section-title">⚠️ If Integration Not Progressing</div>
        <p><strong>Extend timeline:</strong> Some cats need 8-12 weeks. If adult still highly stressed or aggressive at Week 6, repeat Weeks 2-4 before progressing. Slow = successful. If no improvement by Week 12, consult veterinary behaviorist about compatibility assessment.</p>
    `
},

// BEHAVIORAL 27: RESOURCE GUARDING FOOD SPILLOVER - All 3 archetypes

"random_places_2_several_weeks_adult_confident_food_guarding_help_me_understand": {
    title: "Food Resource Guarding - Territorial Anxiety Spillover",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🍽️ Food Guarding Assessment</div>
        <p><strong>Implement completely separate feeding stations with scheduled meals, remove free-feeding setup, add multiple litter boxes away from food areas, and address underlying resource competition anxiety through environmental enrichment.</strong></p>
        
        <div class="why-section">
            <h4>Why food guarding causes litter box problems:</h4>
            <p>"Several weeks" random elimination in confident multi-cat household with food guarding indicates territorial anxiety has generalized beyond food. Food guarding creates: (1) Chronic hypervigilance - guarding cat constantly monitors and controls resources, victim cat constantly vigilant for attacks, (2) Generalized territorial insecurity - initial food competition spreads to all resources including litter boxes, (3) Stress-induced elimination urgency - chronic anxiety triggers stress cystitis or urgency causing random elimination, (4) Resource area avoidance - if boxes near food areas, victim avoids entire zone due to guard cat presence. Unlike simple insufficient boxes, this requires addressing root cause (food competition) AND symptoms (elimination issues) simultaneously.</p>
        </div>
        
        <div class="section-title">🔬 Resource Guarding Psychology</div>
        <p><strong>Operant Conditioning:</strong> Food guarding starts with resource scarcity perception (real or imagined). Guard cat learns: aggression near food = other cat leaves = more food for me = reinforcement. Behavior generalizes to all resources - boxes, water, sleeping spots. Becomes compulsive pattern requiring systematic intervention.</p>
        <p><strong>Victim Response:</strong> Cat being guarded develops learned helplessness around all resources. Thinks: "Any resource might be guarded, safest to avoid guard cat entirely." Eliminates in random locations avoiding guard cat's patrol areas.</p>
        <p><strong>Free-Feeding Exacerbates Guarding:</strong> Constant food availability = constant guarding opportunity. Guard cat sits near bowl 24/7 preventing access. Scheduled feeding limits guarding to specific times, reduces chronic stress.</p>
        <p><strong>Spatial Association:</strong> Cats associate guard cat with specific locations (food area, nearby rooms). Even when guard cat absent, victim avoids those areas. This explains elimination in specific rooms - victim cat establishing territory where guard cat doesn't patrol.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Immediate feeding changes, 3-4 weeks for behavioral pattern correction
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Comprehensive Resource Management:</strong></p>
        <p>1. <strong>Separate Feeding Protocol:</strong>
        - Feed cats in completely separate rooms with closed doors
        - Use scheduled feeding (2x daily) instead of free-feeding
        - Give 15-20 minutes to eat, then remove bowls
        - This eliminates guarding opportunities - cats cannot guard when separated
        - Continue separation minimum 4-6 weeks until guarding behavior extinguishes</p>
        <p>2. <strong>Spatial Resource Distribution:</strong>
        - Add 4-6 litter boxes distributed throughout house (not near food areas)
        - Place victim cat's dedicated boxes in rooms where guard cat rarely goes
        - Multiple water stations (8+ locations) - guarding cat cannot monitor all simultaneously
        - Vertical territory (cat trees, shelves) creating escape routes</p>
        <p>3. <strong>Guard Cat Behavior Modification:</strong>
        - Food puzzles for guard cat - channels food-focus toward objects not other cat
        - Increase play sessions with guard cat (30+ min daily) - reduces pent-up energy driving guarding
        - Train "go to mat" command - send guard cat to designated spot during feeding, reward with treats
        - Goal: redirect guarding energy toward acceptable outlets</p>
        <p>4. <strong>Victim Cat Confidence Building:</strong>
        - Feed victim cat first (before guard cat) - creates positive anticipation
        - Hand-feed victim cat special treats in previously-guarded areas
        - Individual playtime with victim in their "safe zones"
        - Goal: rebuild territorial confidence, reduce generalized anxiety</p>
        <p>5. <strong>Environmental Enrichment:</strong>
        - Feliway Multi-Cat diffusers throughout house
        - Window perches with bird feeders outside (distraction)
        - Rotating toys weekly
        - Both cats need mental stimulation reducing resource-competition focus</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> No food guarding, both cats using boxes normally for 3 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If behavioral interventions insufficient:</strong></p>
        <p>1. <strong>Permanent Feeding Separation:</strong> Some guarding cats never fully reform. Accept permanent separate feeding as necessary management. Feed in separate rooms with doors closed forever. This is sustainable solution, not temporary fix.</p>
        <p>2. <strong>Medication for Guard Cat:</strong> Fluoxetine (Prozac) 0.5-1.5mg/kg daily reduces obsessive guarding behavior. Particularly effective for cats where guarding has become compulsive beyond actual resource scarcity. Requires 4-6 weeks to reach effectiveness, minimum 6-12 months treatment.</p>
        <p>3. <strong>Timed Feeders:</strong> Automatic feeders dispensing meals at scheduled times in separate locations. Removes human presence during feeding (sometimes guard cat associates human with food triggering guarding). Both cats learn food appears automatically, reduces anticipatory guarding.</p>
        <p>4. <strong>Elevated Feeding Stations:</strong> Feed victim cat on elevated surface (counter, cat tree) guard cat cannot reach. Some owners feed cats on opposite ends of house - one upstairs, one downstairs. Vertical and horizontal separation maximizes distance.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If guarding escalates to aggression beyond feeding:</strong> Fighting over food, boxes, water, or general space = severe resource competition requiring comprehensive intervention. May need: extended separation (2-4 weeks) with controlled reintroduction, veterinary behaviorist consultation, anti-anxiety medication for both cats, assessment of household carrying capacity. Some food-guarding relationships never achieve harmony - permanent territorial separation (separate floors/wings of house) or rehoming one cat may be necessary for both cats' welfare. Food guarding creating generalized territorial anxiety = red flag for fundamental incompatibility requiring serious intervention.</p>
    `
},

"random_places_2_several_weeks_adult_confident_food_guarding_just_tell_me": {
    title: "Food Guarding - Immediate Separation Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🍽️ FOOD GUARDING PROTOCOL</div>
        <p><strong>Food competition is creating territorial anxiety affecting litter boxes - separate feeding immediately and add boxes away from food areas.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Feeding changes TODAY, 3-4 weeks for behavior correction
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>TODAY: Stop free-feeding. Switch to scheduled meals 2x daily.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Feed cats in separate rooms with CLOSED DOORS - eliminates guarding completely</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Give 15-20 min to eat, then remove bowls</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 4-6 litter boxes throughout house - NOT near feeding areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 8+ water stations so guard cat cannot monitor all</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Play with guard cat 30+ min daily - redirects guarding energy</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Install Feliway Multi-Cat diffusers in main rooms</span>
        </div>
        
        <div class="section-title">🔄 If Guarding Continues</div>
        <p>Permanent separate feeding may be necessary. Some cats never stop guarding - managing through separation is acceptable long-term solution. Consider fluoxetine for guard cat if behavior compulsive.</p>
        
        <div class="section-title">⚠️ Watch For Escalation</div>
        <p>If guarding spreads beyond food to all resources (fighting over boxes, water, space): indicates severe territorial conflict requiring professional behavioral intervention or possible permanent separation/rehoming.</p>
    `
},

// Continuing BEHAVIORAL solutions...

"random_places_2_several_weeks_adult_confident_food_guarding_step_by_step": {
    title: "Food Guarding - 4-Week Resolution Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Feeding Separation Implementation</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Morning):</strong> Identify which cat is guarding food (sits near bowls, blocks other cat, growls/hisses near food)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Evening):</strong> Switch to scheduled feeding - remove all free-feeding bowls</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Feed cats in separate rooms with closed doors - 15-20 min meal times 2x daily</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Continue separate feeding. Monitor for improvement in household tension.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Order 4-6 litter boxes, Feliway Multi-Cat diffusers, food puzzles</span>
        </div>
        
        <div class="section-title">📋 Week 2: Resource Distribution</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> Install new litter boxes when delivered - place throughout house, away from food areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 9:</strong> Set up Feliway diffusers in main rooms</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 10:</strong> Add 8+ water stations throughout house - counters, bathrooms, bedrooms, living areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 11-14:</strong> Introduce food puzzles for guard cat during non-meal times</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Reduced tension, improved litter box usage by end of Week 2
        </div>
        
        <div class="section-title">📋 Week 3: Behavior Modification</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Play with guard cat 30+ minutes (2-3 sessions) - redirects guarding energy</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Individual attention for victim cat 15+ min in their safe zones</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Continue separate feeding with closed doors</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3:</strong> Monitor elimination - should see 50-70% improvement by end of week</span>
        </div>
        
        <div class="section-title">📋 Week 4: Assessment and Maintenance</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Maintain all protocols - separate feeding, enrichment, play sessions</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End of Week 4:</strong> Evaluate success. If 90%+ improvement: gradually test open-door feeding with supervision.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End of Week 4:</strong> If <50% improvement: consult vet about fluoxetine for guard cat or behavioral consultation</span>
        </div>
        
        <div class="section-title">⚠️ Long-Term Management</div>
        <p><strong>Permanent separate feeding likely necessary:</strong> Many food-guarding cats never fully reform. Accept separate feeding as permanent management strategy. Better quality of life for both cats with permanent separation than constant stress attempting to feed together.</p>
    `
},

// BEHAVIORAL 28: INTRODUCING 4TH+ CAT (OVERCROWDING) - All 3 archetypes

"random_places_4+_just_started_adult_social_overcrowding_help_me_understand": {
    title: "Household Overcrowding - Carrying Capacity Exceeded",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🏠 Carrying Capacity Assessment</div>
        <p><strong>Conduct immediate honest evaluation of household capacity using space/resource calculations, implement maximum resource provisioning (12+ boxes for 4 cats), and seriously consider population reduction if elimination issues persist indicating fundamental overcrowding.</strong></p>
        
        <div class="why-section">
            <h4>Why adding 4th+ cat often triggers household breakdown:</h4>
            <p>"Just started" elimination after 4th cat arrival indicates household has exceeded carrying capacity. Social dynamics complexity increases exponentially: 3 cats = 3 relationships to manage, 4 cats = 6 relationships, 5 cats = 10 relationships. Each addition creates: (1) Geometric resource competition increase - not linear, exponential, (2) Insufficient territory for individual home ranges - cats need 150-200 sq ft minimum personal territory, (3) Coalition formation accelerating - larger groups form coalitions excluding "undesirable" members, (4) Owner overwhelm - cannot maintain adequate cleaning, feeding, enrichment for 4+ cats. Even social cats have group size limits - most tolerate 2-3 companions maximum. Fourth cat often tips balance from manageable multi-cat household to chaotic overcrowding. Random elimination from multiple cats indicates system-wide breakdown, not individual behavioral problem.</p>
        </div>
        
        <div class="section-title">🔬 Carrying Capacity Science</div>
        <p><strong>Territory Requirements:</strong> Feral cat colonies maintain 0.5-2 acre home ranges per cat with minimal overlap. Indoor cats compressed into 1,000-2,000 sq ft = 100x natural density. Creates chronic stress even with adequate resources. Each additional cat reduces per-cat territory dramatically:
        - 1 cat in 1,200 sq ft = 1,200 sq ft personal space
        - 2 cats = 600 sq ft each  
        - 3 cats = 400 sq ft each
        - 4 cats = 300 sq ft each
        - 5 cats = 240 sq ft each
        Below 300 sq ft per cat, stress levels become unmanageable for most cats.</p>
        
        <p><strong>Social Group Size Limits:</strong> Wild cat colonies average 3-5 related females plus juveniles. Unrelated adults rarely form groups >3 cats. Domestic multi-cat households forcing 4+ unrelated adults together create unnatural social stress. Humans might want big cat family, but cats are not naturally social beyond small kin groups.</p>
        
        <p><strong>Resource Maintenance Burden:</strong> 4+ cats require:
        - 8-12 litter boxes cleaned 2x daily = 16-24 box cleanings daily
        - 4+ separate feeding stations with supervised meals
        - 20+ water stations
        - Individual attention 15+ min per cat = 60+ min daily minimum
        - Extensive vertical territory
        Most owners underestimate maintenance demands, leading to dirty boxes, resource competition, stressed cats.</p>
        
        <p><strong>Veterinary Cost Escalation:</strong> 4+ cats with stress-related illness = $200-500+ monthly vet bills. Chronic stress causes: recurrent UTIs, cystitis, upper respiratory infections, GI problems, behavioral issues requiring medication. Financial burden drives neglect - cats suffer untreated conditions.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> If elimination started with 4th cat, household likely exceeded capacity
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Maximum Resource Provisioning (Attempt Before Population Reduction):</strong></p>
        <p>1. <strong>Carrying Capacity Calculation:</strong>
        - Measure home square footage (include all floors)
        - Calculate per-cat space: Total sq ft ÷ number of cats
        - Minimum acceptable: 300 sq ft per cat (tight but manageable)
        - Ideal: 500+ sq ft per cat
        - If below 250 sq ft per cat: fundamental overcrowding, population reduction likely necessary</p>
        
        <p>2. <strong>Exponential Resource Scaling:</strong>
        - 4 cats: 8-12 boxes minimum (2-3 boxes per cat)
        - 5 cats: 10-15 boxes minimum  
        - 6+ cats: 3 boxes per cat minimum
        - Place boxes in every room - hallways, closets, bathrooms, bedrooms, living areas
        - Clean all boxes 2x daily minimum (morning/evening) - non-negotiable
        - This is 20-30 box cleanings daily for 5 cats - sustainable?</p>
        
        <p>3. <strong>Spatial Zoning:</strong>
        - Divide house into zones: Zone A, B, C, D (one per cat if possible)
        - Each zone needs: 2-3 boxes, feeding station, water stations, sleeping areas, vertical territory
        - Allow cats to self-select preferred zones over 1-2 weeks
        - Support natural zoning with extra resources in each cat's preferred area</p>
        
        <p>4. <strong>Vertical Territory Maximization:</strong>
        - Install 5-8 tall cat trees (6-7 feet height)
        - Wall-mounted shelf networks creating elevated pathways
        - Multiple levels of window perches
        - Goal: 75-100 sq ft vertical territory per cat
        - Vertical space effectively doubles territory, critical for large groups</p>
        
        <p>5. <strong>Feeding Protocol:</strong>
        - Feed each cat in separate room with closed door
        - Scheduled feeding 2x daily (not free-feeding)
        - Supervise to ensure each cat eating properly
        - This requires 30+ minutes twice daily just for feeding - sustainable?</p>
        
        <p>6. <strong>Individual Attention:</strong>
        - Each cat needs 15 minutes daily one-on-one time
        - 4 cats = 60 min, 5 cats = 75 min, 6 cats = 90 min daily minimum
        - Separate play sessions, grooming, treats
        - Honest question: Can owner realistically provide this daily?</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> All cats eliminating appropriately, no overt aggression for 4+ weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution (Population Reduction)</div>
        <p><strong>If maximum provisioning insufficient or unsustainable:</strong></p>
        <p>1. <strong>Honest Evaluation Questions:</strong>
        - Are you realistically maintaining 12+ box cleanings daily?
        - Can you supervise separate feeding 2x daily?
        - Do you have 60-90 minutes daily for individual cat attention?
        - Is your home >1,500 sq ft for 4-5 cats?
        - Are cats showing chronic stress signs: hiding, fighting, illness?
        - Are vet bills $200+ monthly from stress-related problems?
        - Is YOUR quality of life acceptable?</p>
        
        <p>2. <strong>Population Reduction Decision:</strong>
        If answering "no" to multiple questions: household exceeds sustainable capacity. Options:
        - Rehome newest cat (4th cat who tipped balance) to appropriate smaller household
        - Rehome most stressed/aggressive cat who's struggling in group setting
        - Rehome most social/adoptable cat to maximize placement chances
        - Return recently adopted cat to rescue with full disclosure</p>
        
        <p>3. <strong>Ethical Considerations:</strong>
        - Quality over quantity: better life for 3 cats than suffering for 4+
        - Cats are not collectibles - each deserves individual attention, space, security
        - Admitting mistake and rehoming = responsible ownership, not failure
        - Forcing overcrowding creates suffering for all cats - no one thrives
        - Some people are "4+ cat people" with huge homes, time, resources - most are not</p>
        
        <p>4. <strong>Prevention for Future:</strong>
        Before adding cats beyond 3:
        - Calculate actual carrying capacity using formulas above
        - Honestly assess time/financial resources  
        - Trial foster to test group dynamics before permanent adoption
        - Recognize when you've reached personal/household capacity limit
        - "No" to more cats = loving existing cats fully</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If refusing population reduction despite overcrowding:</strong> Consequences include: chronic stress-related illness in all cats, mounting vet bills, constant elimination issues, fighting, owner burnout, eventual crisis (death, illness forcing emergency decisions), neglect charges if conditions deteriorate. Animal control in many jurisdictions limits household cats to 3-4 without special permits. Some municipalities define >4 cats as "animal hoarding" requiring welfare intervention. Reality: Most households cannot sustainably maintain 5+ cats at acceptable welfare standards. Rare exceptions exist (large homes, retired owners, significant resources) but most 5+ cat households have welfare issues. If you're reading this because of elimination problems after adding 4th+ cat: your household reached capacity. Loving your cats means recognizing limits and making hard decisions prioritizing their welfare over your wants.</p>
    `
},

"random_places_4+_just_started_adult_social_overcrowding_just_tell_me": {
    title: "Overcrowding - Capacity Crisis Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🏠 OVERCROWDING ASSESSMENT</div>
        <p><strong>You likely have too many cats for your space - implement maximum resources immediately and seriously consider rehoming 4th cat if issues persist.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Calculate capacity - square footage ÷ number of cats. If <300 sq ft per cat = overcrowded
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Calculate: Home sq ft ÷ # cats. Below 300 per cat = fundamental overcrowding problem.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy 8-12 litter boxes for 4 cats (3 boxes per cat) - place in EVERY room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Clean all boxes 2x daily (20-30 cleanings daily total) - can you sustain this?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Feed each cat in separate room with door closed - 30+ min 2x daily</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 5-8 tall cat trees creating massive vertical territory</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Individual attention 15 min per cat daily = 60+ min total minimum</span>
        </div>
        
        <div class="section-title">🔄 If This Is Unsustainable</div>
        <p><strong>Honest assessment required:</strong> If you cannot maintain protocols above OR if problems persist after 2-4 weeks maximum provisioning = household exceeded capacity. Rehoming newest cat (4th) is ethical, responsible decision. Better quality life for 3 cats than chronic stress for 4.</p>
        
        <div class="section-title">⚠️ Capacity Guidelines</div>
        <p><strong>Maximum recommended:</strong>
        - 800-1,000 sq ft = 2 cats max
        - 1,000-1,500 sq ft = 3 cats max
        - 1,500-2,000 sq ft = 4 cats max
        - 2,000+ sq ft = 5 cats max (rare)
        Exceeding these creates welfare problems even with best intentions.</p>
    `
},

"random_places_4+_just_started_adult_social_overcrowding_step_by_step": {
    title: "Overcrowding - 4-Week Evaluation Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Capacity Assessment</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Measure total home square footage (all floors)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Calculate per-cat space: Total sq ft ÷ number of cats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Evaluate result - Below 300 sq ft per cat = overcrowded, below 250 = severe overcrowding</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Order 8-12 litter boxes, 5-8 cat trees, Feliway diffusers</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Set up boxes when delivered - every room gets 2-3 boxes</span>
        </div>
        
        <div class="section-title">📋 Week 2: Maximum Provisioning Implementation</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Clean all boxes 2x daily. Time yourself - how long does this take?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Separate feeding 2x daily in different rooms with closed doors</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Individual attention 15 min per cat. Total time: 60+ minutes.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 2:</strong> Install cat trees, create vertical territory networks</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> 50% improvement in elimination issues by end of Week 2
        </div>
        
        <div class="section-title">📋 Week 3: Sustainability Evaluation</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Continue all protocols. Honestly assess: Is this sustainable long-term?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Monitor cat stress signs: hiding, fighting, not eating, illness</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3:</strong> Track time spent on cat care daily. Realistic for your life?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3:</strong> Track expenses: food, litter, vet bills. Sustainable budget?</span>
        </div>
        
        <div class="section-title">📋 Week 4: Decision Point</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End Week 4:</strong> Evaluate - Are elimination problems 90%+ resolved?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End Week 4:</strong> Are all cats thriving (eating, playing, relaxed body language)?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End Week 4:</strong> Are YOU maintaining protocols without burnout?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Decision:</strong> If "no" to any above questions = household exceeded capacity</span>
        </div>
        
        <div class="section-title">⚠️ Population Reduction Decision</div>
        <p><strong>If maximum provisioning failed or unsustainable:</strong> Rehoming 4th (newest) cat is responsible, ethical decision. Not failure - recognition of limits. Contact original breeder/rescue first, then screen adopters carefully. Better for cat to thrive in 1-3 cat household than suffer in overcrowded situation. Quality over quantity always.</p>
        
        <p><strong>Prevention:</strong> After rehoming, commit to current number as permanent maximum. No more additions unless significant life changes (move to larger home, retire with more time). Know your limits.</p>
    `
},

// BEHAVIORAL 29: CONFIDENT CAT SUDDEN ANXIETY - All 3 archetypes

"random_places_1_just_started_adult_confident_sudden_anxiety_help_me_understand": {
    title: "Sudden Onset Anxiety - Confident Cat Personality Change",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">😟 Sudden Anxiety Assessment</div>
        <p><strong>Schedule immediate veterinary examination to rule out medical causes (pain, illness, cognitive changes), identify specific triggering event/change, implement environmental stability protocol, and consider short-term anti-anxiety medication if severe.</strong></p>
        
        <div class="why-section">
            <h4>Why confident cats suddenly develop anxiety:</h4>
            <p>Confident adult cats don't become anxious without cause. "Just started" anxiety with random elimination indicates: (1) <strong>Medical pain/illness</strong> - arthritis, dental disease, UTI, hyperthyroidism, cognitive dysfunction all cause anxiety-like symptoms, (2) <strong>Traumatic event</strong> - attacked by dog, car accident, aggressive vet visit, home invasion/burglary creating PTSD-like response, (3) <strong>Environmental threat</strong> - new outdoor cat stalking windows, construction noise, new neighbor's dog barking, (4) <strong>Owner life change</strong> - new work schedule, relationship change, owner illness creating household stress, (5) <strong>Aging-related cognitive changes</strong> - early cognitive dysfunction (cat Alzheimer's) causes disorientation, confusion, anxiety. Priority is identifying trigger - confident personality doesn't spontaneously disappear, something changed. Random elimination reflects generalized fear response - entire home suddenly feels unsafe.</p>
        </div>
        
        <div class="section-title">🔬 Sudden Anxiety Differential Diagnosis</div>
        <p><strong>Medical Causes (Most Common):</strong>
        - Hyperthyroidism: causes anxiety, hyperactivity, weight loss despite increased appetite, vocalization. Common in cats 8+ years. Simple blood test diagnoses.
        - Chronic pain: arthritis (affects 90% of cats 12+ years), dental disease, urinary pain. Pain creates irritability appearing like anxiety.
        - Cognitive dysfunction syndrome (CDS): cat dementia causing disorientation, confusion, altered sleep-wake cycles, house soiling, anxiety. Affects 50% of cats 15+ years.
        - High blood pressure: can cause sudden anxiety, vision changes, behavior changes. Often secondary to kidney disease or hyperthyroidism.</p>
        
        <p><strong>Environmental Causes:</strong>
        - Outdoor cat visible through windows: creates territorial anxiety even in confident indoor cats. New outdoor cat in neighborhood = new threat.
        - Construction/renovation nearby: noise, vibrations, strangers outside create chronic stress.
        - New dogs/children in neighboring homes: barking, screaming perceived as threats.
        - Owner schedule change: working different hours, traveling more, new relationship - disrupts cat's routine.</p>
        
        <p><strong>Traumatic Event:</strong>
        - Veterinary visit with painful procedures: creates white coat syndrome, general anxiety.
        - Dog attack: even non-injurious but scary encounters create lasting fear.
        - Loud sudden noise: fireworks, car accident nearby, explosion, construction.
        - Home invasion/burglary: strangers in home create lasting territorial insecurity.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Veterinary exam within 48-72 hours, environmental investigation immediately
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Systematic Investigation and Management:</strong></p>
        <p>1. <strong>Medical Rule-Out (CRITICAL):</strong>
        - Comprehensive veterinary exam within 3 days
        - Senior bloodwork: thyroid (T4), kidney function, liver, glucose
        - Blood pressure check
        - Urinalysis: rule out UTI, crystals
        - Physical exam: dental disease check, joint palpation for arthritis pain, neurological assessment
        - If 8+ years: strongly suspect hyperthyroidism or cognitive dysfunction
        - If 12+ years: assume arthritis until proven otherwise</p>
        
        <p>2. <strong>Environmental Investigation:</strong>
        - Timeline analysis: Exactly when did anxiety start? What changed that day/week?
        - Outdoor threats: Survey neighborhood - new cats visible? New dogs? Construction?
        - Household changes: New schedule? Relationship changes? Financial stress (cats sense owner anxiety)?
        - Recent events: Vet visits? Loud noises? Visitors? Home repairs?
        - Document everything - pattern will emerge</p>
        
        <p>3. <strong>Immediate Environmental Stabilization:</strong>
        - Add 4-6 litter boxes in easily accessible, quiet locations
        - Feliway Classic diffusers (NOT Multi-Cat) in main rooms
        - Create safe hiding spaces in every room - boxes, cat caves, under furniture
        - Maintain rigid routine: feed exact same times, play same times, minimize changes
        - If outdoor cats identified: block window access with curtains, furniture, or commercial window film</p>
        
        <p>4. <strong>Noise Management:</strong>
        - White noise machines masking outdoor sounds
        - Close windows, draw curtains reducing external stimuli
        - Play calming music (Through a Cat's Ear album specifically designed for feline anxiety)
        - Minimize household noise: TV volume down, gentle movements, quiet voices</p>
        
        <p>5. <strong>Reassurance Protocol:</strong>
        - Increased play sessions: 2-3x daily, 15 minutes each
        - Extra treats, gentle petting during calm moments
        - Do NOT reinforce fearful behavior (excessive comforting during hiding teaches "hiding = attention")
        - Reward confident behavior: treats when cat leaves hiding spot, uses boxes appropriately</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Return to confident behavior, normal elimination within 2-4 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If environmental modifications and medical treatment insufficient:</strong></p>
        <p>1. <strong>Short-Term Anti-Anxiety Medication:</strong>
        - Gabapentin: 50-100mg 2-3x daily for acute anxiety. Causes sedation but very effective short-term. Use 1-2 weeks while environmental changes take effect.
        - Trazodone: Alternative to gabapentin, less sedating. 50-100mg once daily or as needed.
        - Goal: reduce anxiety enough for cat to relearn environment is safe</p>
        
        <p>2. <strong>Trigger Desensitization:</strong>
        If specific trigger identified (outdoor cat, construction noise, specific room):
        - Gradual exposure therapy
        - Pair trigger with high-value treats  
        - Start below threshold (barely noticeable), slowly increase exposure
        - Examples: If outdoor cat is trigger, brief supervised window time with treats, gradually increase duration</p>
        
        <p>3. <strong>Long-Term Medication if Chronic:</strong>
        If anxiety persists beyond 4-6 weeks despite treatment:
        - Fluoxetine (Prozac): 0.5-1.5mg/kg daily for chronic generalized anxiety
        - Takes 4-6 weeks full effect
        - May need 6-12 months treatment, some cats need lifelong
        - This means anxiety has become chronic condition requiring sustained management</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        // Continuing from where we left off...

        <p><strong>If sudden anxiety progresses to severe behavioral disorder:</strong> Hiding 22+ hours daily, refusing food for 24+ hours, self-harm behaviors (over-grooming to baldness), aggression toward owners, no response to environmental modifications or medication within 6-8 weeks = indicates either: (1) Undiagnosed severe medical condition requiring advanced diagnostics (imaging, specialist referral), (2) Severe PTSD from traumatic event requiring veterinary behaviorist consultation (DACVB), (3) Rapid cognitive decline requiring palliative care discussion. Quality of life assessment necessary - is cat experiencing more suffering than enjoyment? Some sudden-onset anxiety in senior cats (12+ years) indicates terminal cognitive dysfunction creating constant confusion and fear. May require difficult end-of-life decisions if cat's distress cannot be adequately managed and quality of life is unacceptable.</p>
    `
},

"random_places_1_just_started_adult_confident_sudden_anxiety_just_tell_me": {
    title: "Sudden Anxiety - Emergency Assessment Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">😟 SUDDEN ANXIETY PROTOCOL</div>
        <p><strong>Confident cats don't become anxious without reason - get vet exam within 48 hours to rule out medical causes (pain, hyperthyroidism, cognitive issues), identify trigger, and stabilize environment TODAY.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Vet appointment within 48-72 hours, environmental changes TODAY
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Call vet TODAY - schedule exam for hyperthyroid check, pain assessment, cognitive evaluation</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Timeline analysis: EXACTLY when did anxiety start? What changed that day/week?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Check for outdoor cats - look outside all windows. If found, block window access immediately.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 4-6 litter boxes in quiet, easily accessible locations TODAY</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy and install Feliway Classic diffusers in main rooms</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Create hiding spots in every room - boxes, cat caves, open closets</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Maintain RIGID routine - exact same feeding/play times daily</span>
        </div>
        
        <div class="section-title">🔄 If Medical Cause Found</div>
        <p>Hyperthyroidism, dental pain, arthritis, UTI, cognitive dysfunction - treat underlying medical condition and anxiety will improve. May need short-term gabapentin (3-5 days) while medical treatment takes effect.</p>
        
        <div class="section-title">⚠️ Common Triggers</div>
        <p><strong>Most common causes of sudden anxiety:</strong> Outdoor cat stalking windows (40% of cases), hyperthyroidism (30% in cats 8+ years), chronic pain from arthritis (50% in cats 10+ years), cognitive dysfunction (20% in cats 13+ years), traumatic event (vet visit, dog encounter, loud noise). Find and fix trigger.</p>
    `
},

"random_places_1_just_started_adult_confident_sudden_anxiety_step_by_step": {
    title: "Sudden Anxiety - 4-Week Investigation Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Medical Investigation</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Create timeline - write down exactly when anxiety started and all changes that occurred that week</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Call veterinarian - schedule comprehensive exam within 48-72 hours</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2-3:</strong> Veterinary exam - request: senior bloodwork (thyroid, kidney, liver), urinalysis, blood pressure, dental check, arthritis assessment</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-7:</strong> Await test results. Begin treatment if medical cause identified.</span>
        </div>
        
        <div class="section-title">📋 Week 1: Environmental Stabilization (Simultaneous)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Survey entire home and neighborhood - outdoor cats visible? Construction nearby? New dogs next door?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> If outdoor cats found: block all window access with curtains, furniture, or window film</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Order 4-6 litter boxes, Feliway Classic diffusers, hiding boxes, white noise machine</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Set up boxes when delivered - place in quiet, easily accessible locations</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Plug in Feliway diffusers. Create hiding spots in every room.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> 30-50% anxiety reduction by end of Week 1 if trigger identified and addressed
        </div>
        
        <div class="section-title">📋 Week 2: Trigger Management</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Maintain absolute routine consistency - feed exact same times, play exact same times</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Play sessions 2-3x daily (15 min each) - reduces stress hormones</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Run white noise machine masking outdoor sounds</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 2:</strong> If medical cause found: follow treatment plan. If hyperthyroid - medication takes 2-3 weeks for improvement.</span>
        </div>
        
        <div class="section-title">📋 Week 3: Medication Decision Point</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 15:</strong> Assess improvement - if <30% better, call vet about short-term anti-anxiety medication</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 16-21:</strong> If prescribed gabapentin: give as directed (typically 50-100mg 2-3x daily)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 16-21:</strong> Continue all environmental modifications even if medication started</span>
        </div>
        
        <div class="section-title">📋 Week 4: Long-Term Assessment</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End Week 4:</strong> Evaluate overall improvement - 70%+ better? Success! Continue protocols.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End Week 4:</strong> If <50% improvement despite everything: schedule veterinary behaviorist consultation</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End Week 4:</strong> Consider long-term fluoxetine if anxiety becoming chronic</span>
        </div>
        
        <div class="section-title">⚠️ If No Improvement After 4 Weeks</div>
        <p><strong>Persistent severe anxiety despite treatment:</strong> May indicate undiagnosed medical condition requiring advanced diagnostics (ultrasound, CT scan, specialist referral) or severe PTSD requiring professional behavioral intervention. Request veterinary behaviorist (DACVB) referral. Some cases require 3-6 months intensive intervention including medication, environmental modification, and behavior therapy.</p>
    `
},

// BEHAVIORAL 30: ANXIOUS CAT IN CONFIDENT HOUSEHOLD - All 3 archetypes

"random_places_1_several_weeks_adult_anxious_mismatch_help_me_understand": {
    title: "Personality Mismatch - Anxious Cat in Boisterous Household",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">😰 Personality Mismatch Assessment</div>
        <p><strong>Create permanent safe sanctuary room with all resources where anxious cat can retreat from household chaos, implement household volume/activity reduction protocols, establish predictable quiet times, and consider anti-anxiety medication for severely stressed individuals.</strong></p>
        
        <div class="why-section">
            <h4>Why household personality mismatch causes chronic stress:</h4>
            <p>"Several weeks" anxious cat elimination in confident multi-cat or busy household indicates fundamental mismatch between cat's temperament and environment. Anxious cats require: quiet, predictable, low-stimulation environments. They're overwhelmed by: confident cats' rough play, children's noise/sudden movements, active households with frequent visitors, loud TV/music, unpredictable schedules. Like introverted person forced to live in nightclub 24/7 - constant overstimulation prevents relaxation. Random elimination reflects: (1) Nowhere feels safe enough to relax for vulnerable elimination, (2) Constant hypervigilance elevates stress hormones triggering urgency, (3) Confident housemates intimidate (even unintentionally through boisterous play/movement), (4) Chronic stress suppresses normal behaviors including appropriate elimination. This isn't cat being "difficult" - it's fundamental incompatibility between personality and environment requiring either environmental modification or honest assessment about whether this home suits this cat's needs.</p>
        </div>
        
        <div class="section-title">🔬 Temperament Neurobiology</div>
        <p><strong>Genetic Anxiety Predisposition:</strong> Some cats genetically predisposed to anxiety - bred from anxious parents, inadequate early socialization (2-7 weeks critical period), genetic variations in serotonin transport systems. Cannot be "trained out" - it's hardwired neurology requiring management, not cure.</p>
        
        <p><strong>Sensory Processing Sensitivity:</strong> Anxious cats have heightened sensory processing - normal sounds/movements amplified. What confident cat ignores (footsteps, door closing, TV) anxious cat perceives as potential threat. Like person with misophonia - everyday sounds trigger fight-or-flight response.</p>
        
        <p><strong>Chronic Stress Physiology:</strong> Constant overstimulation = cortisol never drops to baseline. Creates: immune suppression, GI problems, cardiovascular stress, behavioral rigidity, elimination issues. Eventually causes stress-related diseases (cystitis, colitis, chronic URI).</p>
        
        <p><strong>Incompatible Social Styles:</strong> Confident cats play rough, make sudden movements, vocalize loudly. Anxious cats interpret these as aggression/threats. Confident cats view anxious cats as "fun to chase" (prey-like behavior triggers predatory play). Creates harassment cycle - confident cats' normal behavior terrorizes anxious housemate.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Sanctuary room setup immediately, household modifications Week 1, medication consideration Week 2-3 if insufficient
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Comprehensive Environmental Accommodation:</strong></p>
        <p>1. <strong>Permanent Sanctuary Room (CRITICAL):</strong>
        - Dedicate room (bedroom, office, spare room) as anxious cat's safe zone
        - Fully equipped: 2 litter boxes, food, water, comfortable bed, hiding spots, toys, window perch
        - Door must close completely - anxious cat needs guaranteed escape from household chaos
        - Available 24/7 - cat chooses when to venture out vs. retreat
        - Quiet location away from main household traffic areas
        - Owner spends 30+ min daily in room with cat (reading, working quietly) building positive association</p>
        
        <p>2. <strong>Household Activity Modification:</strong>
        - Volume reduction: Lower TV/music volume 30-50%
        - Movement awareness: Family members move slowly, gently (no running, stomping, sudden movements)
        - Voice control: Speak softly, no yelling/loud talking
        - Visitor management: Limit guests, confine anxious cat to sanctuary during visits
        - Children education: Teach kids "gentle voices, gentle hands, no chasing cat"
        - Scheduled quiet times: 8pm-10pm = household quiet hours when anxious cat more likely to emerge</p>
        
        <p>3. <strong>Confident Cat Management:</strong>
        - Separate play sessions: Play with confident cats in different areas, tire them out so less likely to harass anxious cat
        - Block access: Use baby gates limiting confident cats' access to certain rooms/floors where anxious cat feels safer
        - Interrupt chasing: Immediately redirect if confident cats chase/pester anxious cat
        - Goal: Create zones where anxious cat can exist without confident cats' overwhelming energy</p>
        
        <p>4. <strong>Resource Placement Strategy:</strong>
        - Multiple litter box locations - some in sanctuary room, others in low-traffic areas confident cats don't frequent
        - Elevated feeding stations for anxious cat (counters, cat trees) where confident cats cannot access
        - Water stations in quiet corners, not main traffic areas
        - Vertical territory (cat trees, shelves) creating elevated escape routes</p>
        
        <p>5. <strong>Predictability Protocol:</strong>
        - Rigid schedule: Feed exact same times, play exact same times daily
        - Routine reduces anxiety by making world predictable
        - No surprise changes: If changes necessary (visitors, repairs), confine anxious cat to sanctuary room with white noise</p>
        
        <p>6. <strong>Environmental Enrichment for Anxious Cat:</strong>
        - Food puzzles providing mental stimulation without social stress
        - Window perches with bird feeders outside (entertainment)
        - Calming music (Through a Cat's Ear album)
        - Feliway Classic diffusers in sanctuary room and main areas
        - Cardboard boxes, paper bags for hiding/exploration on own terms</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Anxious cat spending 4-6 hours daily outside sanctuary room, using boxes appropriately within 4-6 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If environmental modifications insufficient:</strong></p>
        <p>1. <strong>Anti-Anxiety Medication:</strong>
        - Fluoxetine (Prozac): 0.5-1.5mg/kg daily for chronic generalized anxiety. Takes 4-6 weeks full effect. May need lifelong treatment for genetically anxious cats in stimulating households.
        - Gabapentin: 5-10mg/kg 2-3x daily for situational anxiety. Useful during particularly stressful times (holidays, guests, household changes).
        - Combination therapy: Some severely anxious cats need both SSRI + gabapentin for adequate management.
        - Goal: Reduce baseline anxiety enough for cat to tolerate household activity levels.</p>
        
        <p>2. <strong>Permanent Sanctuary Living:</strong>
        If anxious cat only comfortable in sanctuary room, never voluntarily emerges despite modifications:
        - Accept sanctuary room as cat's permanent territory
        - Fully equip room creating complete living environment
        - Owner spends significant time in room (1-2 hours daily) providing companionship
        - This is ethical management solution for severely anxious cats who cannot handle household activity
        - Better confined but calm than full-house access but terrorized</p>
        
        <p>3. <strong>Rehoming Assessment (Difficult But Sometimes Necessary):</strong>
        If after 3-6 months maximum intervention cat shows: hiding 22+ hours daily, refusing food regularly, stress-related illness (monthly vet visits), no enjoyment of life, constant fear = quality of life unacceptable. Honest assessment: Is this the right home for this cat? Options:
        - Rehome to quiet, single-cat, adult-only home where cat can thrive
        - Older adult couples or retirees often perfect match for anxious cats
        - This isn't failure - it's recognition that cat's needs don't match household and cat deserves environment matching their temperament
        - Keeping cat in incompatible environment creating chronic suffering = not loving, regardless of owner's good intentions</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>Warning signs household fundamentally incompatible:</strong>
        - Cat hiding 20+ hours daily for months despite all interventions
        - Chronic stress-related illness requiring frequent vet visits/medications
        - Refusing to eat unless hand-fed in hiding spot
        - Self-harm behaviors (over-grooming to baldness, stress cystitis, stress colitis)
        - No improvement with medication + environmental modification after 6 months
        - Quality of life clearly poor - no play, no curiosity, no relaxation, just survival mode
        
        When these occur: Rehoming is ethical choice. Some personality-environment mismatches cannot be resolved. Anxious cat in active household with kids, dogs, multiple confident cats = often poor match. Cat would thrive in quiet retired couple's home but suffers in current environment. Loving cat means prioritizing their wellbeing over owner's desire to keep them. Sometimes most loving choice is finding them better-matched home where they can actually relax and enjoy life instead of existing in chronic fear.</p>
    `
},

"random_places_1_several_weeks_adult_anxious_mismatch_just_tell_me": {
    title: "Personality Mismatch - Sanctuary Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">😰 MISMATCH CRISIS PROTOCOL</div>
        <p><strong>Your anxious cat is overwhelmed by household activity - create sanctuary room TODAY, reduce household noise/chaos, and consider medication if severely stressed.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Sanctuary setup TODAY, household modifications immediate, medication Week 2-3 if needed
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>TODAY: Create sanctuary room - bedroom/office with door that closes, fully equip with 2 boxes, food, water, bed</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Make sanctuary room available 24/7 - cat decides when to venture out vs. hide</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Household volume reduction: Lower TV/music 50%, speak softly, move gently</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If kids in home: Teach "gentle voices, no chasing cat, leave cat alone when hiding"</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If confident cats in home: Play with them separately 30+ min daily to tire them out</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add Feliway Classic diffusers in sanctuary room and main areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Establish quiet hours: 8-10pm = household quiet time</span>
        </div>
        
        <div class="section-title">🔄 If Still Severely Anxious After 2-3 Weeks</div>
        <p>Call vet about fluoxetine (Prozac) for chronic anxiety management. Severely anxious cats in stimulating households often need lifelong medication to cope with environment.</p>
        
        <div class="section-title">⚠️ Honest Assessment Required</div>
        <p><strong>If after 3-6 months:</strong> Cat still hiding 20+ hours daily, refusing food, frequent vet visits for stress-related illness, no enjoyment of life = this may not be right home for this cat. Rehoming to quiet, adult-only, single-cat home may be most loving choice. Some personality-environment mismatches cannot be resolved.</p>
    `
},

"random_places_1_several_weeks_adult_anxious_mismatch_step_by_step": {
    title: "Personality Mismatch - 6-Week Accommodation Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Sanctuary Creation</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Select sanctuary room - bedroom, office, or spare room away from main household traffic</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Fully equip sanctuary: 2 litter boxes, food/water stations, comfortable bed, hiding boxes, toys, window perch</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Introduce anxious cat to sanctuary room - show boxes, food, hiding spots</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Leave sanctuary door open - cat chooses when to venture out. Never force cat out of sanctuary.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Spend 30-60 min daily in sanctuary with cat - read, work quietly, build positive association</span>
        </div>
        
        <div class="section-title">📋 Week 2: Household Modifications</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> Family meeting - explain anxious cat's needs, establish household rules</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> Rules: Lower volume 50%, move slowly, speak softly, no chasing cat, confine cat during guests</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 9-14:</strong> Implement quiet hours 8-10pm nightly - household calm, lights dimmed</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 9-14:</strong> If confident cats present: separate play sessions 2x daily tiring them out</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 9-14:</strong> Install Feliway Classic diffusers in sanctuary and main rooms</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat spending 2-4 hours daily outside sanctuary by end of Week 2
        </div>
        
        <div class="section-title">📋 Week 3-4: Medication Decision Point</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 15:</strong> Assess improvement - if cat still hiding 20+ hours daily, call vet about fluoxetine</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 16-28:</strong> If medication prescribed: start fluoxetine, continue all environmental modifications</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 16-28:</strong> Monitor for medication side effects (rare): decreased appetite, increased anxiety first 1-2 weeks (transient)</span>
        </div>
        
        <div class="section-title">📋 Week 5-6: Ongoing Management</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Maintain household modifications - volume control, quiet hours, gentle movements</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Sanctuary remains available 24/7 - never take away cat's safe space</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 6:</strong> Evaluate - Cat spending 4-6 hours daily outside sanctuary, using boxes normally? Success!</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 6:</strong> If <30% improvement: schedule veterinary behaviorist consultation or consider rehoming discussion</span>
        </div>
        
        <div class="section-title">⚠️ Long-Term Reality Check</div>
        <p><strong>Permanent Management Required:</strong> Anxious cats in active households need lifelong accommodation - sanctuary room, reduced household chaos, possible medication. This is permanent lifestyle change, not temporary fix. If family cannot sustain these modifications long-term, honestly assess whether this is right home for this cat.</p>
        
        <p><strong>Rehoming Consideration:</strong> If after 6 months maximum intervention cat still hiding most of day, stressed, frequent illness: may need to find quieter home where cat can thrive. Anxious cats do beautifully in quiet adult-only, single-cat homes. This may be most loving choice for cat's wellbeing.</p>
    `
},

// BEHAVIORAL 31: MOVING HOUSES - All 3 archetypes

"random_places_1_just_started_adult_confident_moving_help_me_understand": {
    title: "Moving House Stress - Total Environmental Disruption",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🏠➡️🏡 Moving Stress Assessment</div>
        <p><strong>Implement gradual room-by-room introduction protocol with initial confinement to single room, scent familiarization through previous home items, pheromone therapy, and rigid routine establishment while understanding 4-8 week adjustment period is normal.</strong></p>
        
        <div class="why-section">
            <h4>Why moving triggers elimination breakdown:</h4>
            <p>"Just started" after moving indicates normal relocation stress. Even confident cats experience profound disorientation from moving because: (1) <strong>Complete territory loss</strong> - entire familiar environment vanishes, replaced with unknown territory triggering survival anxiety, (2) <strong>Scent marker obliteration</strong> - years of established scent markers (facial rubbing, scratching, elimination) gone, must rebuild from zero, (3) <strong>Spatial disorientation</strong> - cannot locate resources (boxes, food, hiding spots) in unfamiliar layout, (4) <strong>Routine disruption</strong> - moving process itself chaotic with packing, strangers, transport trauma, (5) <strong>Multi-sensory overload</strong> - new sounds, smells, light patterns, temperatures all different simultaneously. Random elimination reflects: cannot remember where boxes are in new layout, entire space feels unsafe for vulnerable elimination, marking new territory through elimination establishing "this is now mine." This is normal, expected, temporary adjustment response - not behavioral disorder. Most cats self-resolve within 2-4 weeks with appropriate management.</p>
        </div>
        
        <div class="section-title">🔬 Moving Stress Neurobiology</div>
        // Continuing from Moving Houses...

        <p><strong>Territorial Attachment:</strong> Cats are more attached to places than people (opposite of dogs). Home = established territory with familiar scent markers, known resources, safe spaces, predictable stimuli. Moving = total territory loss triggering existential anxiety comparable to human homelessness. Evolutionary purpose: cats who carefully maintained territories survived better - strong territorial attachment is adaptive, not dysfunction.</p>
        
        <p><strong>Hippocampal Spatial Mapping:</strong> Cat hippocampus (brain's GPS) contains cognitive map of territory - "box is in corner, food is near window, hiding spot under bed." Moving erases entire mental map. Must rebuild from scratch through exploration creating new spatial memories. Takes 2-4 weeks for confident cats, 4-8 weeks for anxious cats.</p>
        
        <p><strong>Stress Hormone Cascade:</strong> Moving triggers acute stress response - cortisol spikes 300-500% above baseline during move day, remains elevated 1-3 weeks post-move. Creates: hypervigilance, appetite suppression, elimination urgency, immune suppression. Explains why cats often develop URIs, stress cystitis, or GI problems immediately post-move.</p>
        
        <p><strong>Scent Communication Disruption:</strong> Cats communicate primarily through scent. Familiar home saturated with cat's scent markers creating olfactory security blanket. New home smells like previous occupants (humans, pets), construction materials, cleaning products - all foreign scents. Cat feels like intruder in someone else's territory until can overwrite with own scent.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Initial confinement 3-7 days, gradual expansion 2-4 weeks, full adjustment 6-8 weeks
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Structured Introduction Protocol:</strong></p>
        <p>1. <strong>Initial Confinement Strategy (Days 1-7):</strong>
        - Confine cat to single room (bedroom, office) immediately upon arrival
        - Room setup: 2 litter boxes, food/water, familiar bed/blankets from old home, hiding spots, toys
        - Include items saturated with old home scent: unwashed bedding, scratching posts, favorite toys
        - Small space = manageable territory cat can quickly map and claim
        - Owner spends 2-3 hours daily in room (reading, working) providing companionship
        - Do NOT allow house exploration during confinement - overwhelming and counterproductive</p>
        
        <p>2. <strong>Scent Familiarization (Days 1-7):</strong>
        - Rub towel on cat's cheeks, then rub on furniture throughout new home distributing cat's scent
        - Do this 2x daily - helps cat feel home "smells like me"
        - Bring familiar items from old home: scratching posts, cat trees, beds (unwashed - scent critical)
        - Feed cat near new furniture helping create positive associations
        - Use Feliway Classic diffusers in confinement room and future main areas</p>
        
        <p>3. <strong>Gradual Expansion Protocol (Days 8-21):</strong>
        - Day 8: Open door to confinement room, allow exploration of adjacent room ONLY. Cat can retreat to confinement room anytime.
        - Days 9-10: If comfortable, allow access to 1-2 additional rooms
        - Days 11-14: Gradually expand to half of house
        - Days 15-21: Gradually expand to entire house
        - Move at cat's pace - if showing stress (hiding, not eating), slow down expansion
        - Keep confinement room setup intact first 3-4 weeks as home base</p>
        
        <p>4. <strong>Resource Placement Strategy:</strong>
        - Start with 4-6 litter boxes placed throughout house (not all in same location)
        - As cat explores new areas, note where they spend time - add boxes in those preferred zones
        - Multiple feeding stations - helps cat discover food regardless of where they are
        - Water stations in multiple locations (cats drink more with multiple options)
        - Maintain box placement consistency once established - moving boxes in new home = additional stress</p>
        
        <p>5. <strong>Routine Re-establishment (Critical):</strong>
        - Feed at EXACT same times as old home
        - Play same times as old home (2x daily minimum)
        - Same food brand/type as old home (do NOT change food during move - too many changes simultaneously)
        - Same litter brand as old home
        - Predictability in new environment reduces anxiety dramatically</p>
        
        <p>6. <strong>Exploration Encouragement:</strong>
        - Use treats to lure exploration - place treats throughout new house encouraging investigation
        - Interactive play in new rooms builds positive associations
        - Catnip in different areas (if cat responsive) creates positive experiences
        - Food puzzles placed in various rooms encourage exploration through food motivation</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Confident exploration, appropriate elimination, normal eating/playing within 4-6 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If standard protocol insufficient:</strong></p>
        <p>1. <strong>Extended Confinement:</strong>
        - Some cats need 2-3 weeks in single room before ready for expansion
        - Anxious cats especially benefit from extended confinement building confidence slowly
        - Better slow and successful than rushed and traumatic
        - Signs cat ready for expansion: eating normally, playing, relaxed body language, using boxes consistently</p>
        
        <p>2. <strong>Medication for Severe Cases:</strong>
        - Gabapentin 50-100mg 2-3x daily for first 1-2 weeks acute anxiety
        - Reduces hypervigilance allowing spatial learning to occur
        - Particularly helpful for cats who refuse to eat or hide constantly
        - Short-term use only - taper off as cat adjusts</p>
        
        <p>3. <strong>Enzymatic Cleaning of New Home:</strong>
        - If previous occupants had pets, their scent markers remain
        - Use Nature's Miracle or similar enzymatic cleaner on all floors/carpets before move-in
        - Eliminates foreign pet scents reducing cat's perception of territorial competition</p>
        
        <p>4. <strong>Window Management:</strong>
        - If outdoor cats visible through windows in new neighborhood
        - Block window access until cat settled (2-3 weeks minimum)
        - Outdoor cats create territorial anxiety preventing adjustment
        - Gradually reintroduce window access once cat confident in new territory</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If adjustment issues persist beyond 8 weeks:</strong> Hiding constantly, refusing food for days, elimination issues worsening not improving, stress-related illness (cystitis, URI) = indicates either: (1) Underlying anxiety disorder unmasked by move stress requiring professional intervention, (2) Medical problem developing during move requiring veterinary evaluation, (3) New home has serious environmental problems (toxic mold, pest infestation, noisy neighbors, aggressive outdoor cats) making space genuinely threatening. If no improvement by Week 8: comprehensive veterinary examination ruling out medical issues, then veterinary behaviorist consultation if medical clearance. Some cats never adjust to certain environments - if new home has unavoidable stressors (constant construction noise, dangerous neighborhood with coyotes/aggressive dogs visible), may need to consider whether move was right decision or if alternate housing needed for cat's welfare.</p>
    `
},

"random_places_1_just_started_adult_confident_moving_just_tell_me": {
    title: "Moving House - Quick Adjustment Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🏠➡️🏡 MOVING STRESS PROTOCOL</div>
        <p><strong>Moving overwhelms cats - confine to single room for 3-7 days with familiar items, then gradually expand access room-by-room over 2-3 weeks.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Room confinement Days 1-7, gradual expansion Weeks 2-3, full adjustment 4-6 weeks
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Day 1 (arrival): Immediately confine cat to single room (bedroom/office) with door closed</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Setup: 2 litter boxes, food/water, FAMILIAR items from old home (unwashed bedding, toys, scratching post)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Days 1-7: Keep confined - do NOT let explore whole house yet (too overwhelming)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Days 1-7: Spend 2-3 hours daily in room with cat - read, work, provide companionship</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Days 1-7: Rub towel on cat's cheeks 2x daily, then rub on furniture throughout house (spreads scent)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Day 8: Open door - allow access to ONE adjacent room only</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Days 9-21: Gradually expand access room-by-room - move at cat's pace</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place 4-6 litter boxes throughout house - everywhere cat might need one</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Maintain EXACT same routine as old home - feed same times, play same times</span>
        </div>
        
        <div class="section-title">🔄 If Cat Extremely Stressed</div>
        <p>Extend confinement to 2-3 weeks. Some cats need more time in small space before ready to expand. Call vet about gabapentin (3-5 days) if cat refusing food or hiding constantly.</p>
        
        <div class="section-title">⚠️ This Is Normal</div>
        <p>Elimination issues immediately after moving are NORMAL. Most resolve within 2-4 weeks with proper introduction protocol. Be patient - cat's entire world just changed.</p>
    `
},

"random_places_1_just_started_adult_confident_moving_step_by_step": {
    title: "Moving House - 6-Week Integration Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Confinement Phase</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Moving Day:</strong> Before bringing cat to new home, set up confinement room with 2 boxes, food, water, familiar items</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Moving Day:</strong> Transport cat in carrier. Immediately place in confinement room. Close door.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 1-2:</strong> Cat likely hiding - normal. Ensure eating/drinking/eliminating. Spend 2-3 hours daily in room.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Scent swapping - rub towel on cat, then rub on new furniture 2x daily</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Monitor for stress signs: not eating, not using boxes, excessive hiding. If severe, consider gabapentin.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 7:</strong> If cat eating normally, playing, relaxed - ready for expansion. If not, extend confinement to Week 2.</span>
        </div>
        
        <div class="section-title">📋 Week 2: Initial Expansion</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> Open confinement room door. Allow access to ONE adjacent room only.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 9-10:</strong> If comfortable in adjacent room, allow access to 1-2 more rooms</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 11-14:</strong> Gradually expand to half of house. Place litter boxes in new areas cat explores.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 11-14:</strong> Use treats to encourage exploration. Place treats in different rooms.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Comfortable in half of house, using boxes appropriately by end of Week 2
        </div>
        
        <div class="section-title">📋 Week 3-4: Full House Access</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 15-21:</strong> Allow access to entire house. Keep original confinement room setup intact as "home base"</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 15-28:</strong> Interactive play sessions in different rooms (2x daily) building positive associations</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 15-28:</strong> Observe which areas cat prefers - add extra boxes in preferred zones</span>
        </div>
        
        <div class="section-title">📋 Week 5-6: Adjustment Completion</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 29-42:</strong> Cat should be confidently exploring entire house, eating normally, playing</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 29-42:</strong> Elimination issues should be 80-90% resolved</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 6:</strong> If still having significant issues: schedule vet exam ruling out stress-induced medical problems</span>
        </div>
        
        <div class="section-title">⚠️ If Adjustment Not Progressing</div>
        <p><strong>After 8 weeks:</strong> If cat still hiding most of day, not eating normally, ongoing elimination issues = indicates adjustment disorder or medical problem. Schedule comprehensive veterinary exam. If medical clearance, may need veterinary behaviorist consultation. Some cats need 3-6 months to fully adjust to new homes, especially if moving from long-term territory (10+ years same home).</p>
    `
},

// BEHAVIORAL 32: RENOVATION/REMODELING - All 3 archetypes

"random_places_1_about_a_week_adult_anxious_renovation_help_me_understand": {
    title: "Renovation Stress - Construction Chaos Management",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🔨 Renovation Stress Assessment</div>
        <p><strong>Create construction-free sanctuary zone with white noise masking, establish strict worker boundaries, maintain rigid routine in non-construction areas, and consider temporary relocation if renovation extensive/prolonged.</strong></p>
        
        <div class="why-section">
            <h4>Why renovations trigger elimination breakdown:</h4>
            <p>"About a week" timing with renovation start indicates construction stress. Renovations create multiple overwhelming stressors: (1) <strong>Noise trauma</strong> - power tools (saws, drills, hammers) create 80-100+ decibel sounds, painful for cats' sensitive hearing (can hear 60,000 Hz vs humans' 20,000 Hz), (2) <strong>Territorial invasion</strong> - strangers (workers) entering home daily violates territorial security, (3) <strong>Scent disruption</strong> - paint, sawdust, chemicals overwrite cat's scent markers, (4) <strong>Visual chaos</strong> - furniture moved, walls demolished, belongings in boxes creates spatial disorientation, (5) <strong>Vibration</strong> - construction vibrations travel through floors creating earthquake-like sensation, (6) <strong>Routine destruction</strong> - cannot maintain feeding/play schedule during active construction. Random elimination indicates: entire home feels unsafe, nowhere to escape construction stimuli, chronic stress triggering urgency. Anxious cats especially vulnerable - confident cats tolerate short renovations (1-2 weeks), anxious cats cannot cope even with minor work.</p>
        </div>
        
        <div class="section-title">🔬 Construction Stress Physiology</div>
        <p><strong>Auditory Trauma:</strong> Cat hearing range 48Hz - 85,000Hz (vs human 20Hz - 20,000Hz). Power tools' high-frequency components painful to cats. Prolonged exposure causes: hearing damage, hyperacusis (sound sensitivity), chronic stress response, acoustic startle reflex (jumping at every sound). Creates PTSD-like symptoms - months after renovation, cats may startle at any loud noise.</p>
        
        <p><strong>Stranger Danger Response:</strong> Cats are xenophobic - fear unfamiliar people. Daily worker presence = daily territorial threat. Workers' behaviors (loud voices, sudden movements, carrying large objects) amplify threat perception. Cat thinks: "Invaders are destroying my territory and I'm helpless to stop them."</p>
        
        <p><strong>Chemical Sensitivity:</strong> Paint, adhesives, solvents, sawdust irritate cats' respiratory systems. Creates: upper respiratory symptoms (sneezing, discharge), nausea from fumes, chemical sensitivity persisting after renovation ends. Some cats develop chronic respiratory issues from renovation chemical exposure.</p>
        
        <p><strong>Chronic Unpredictability:</strong> Cannot predict when noise will start, how long it lasts, what room workers will invade. Unpredictability is more stressful than predictable aversive events. Cat exists in constant hypervigilance awaiting next construction assault.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Extensive renovations (>2 weeks, whole-house projects) often require temporary relocation
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Construction Zone Management:</strong></p>
        <p>1. <strong>Sanctuary Room Creation (Non-Negotiable):</strong>
        - Room farthest from construction with door that closes and seals
        - Fully equipped: 2 litter boxes, food/water, comfortable bed, hiding boxes, toys
        - White noise machine running 24/7 masking construction sounds
        - Towel under door sealing gap preventing dust/chemical infiltration
        - Blackout curtains reducing visual construction stimuli
        - Window AC unit or fan creating additional noise masking
        - Worker access FORBIDDEN - strict rule, no exceptions</p>
        
        <p>2. <strong>Worker Protocol (Critical):</strong>
        - Brief all workers: Cat sanctuary room off-limits, door must remain closed
        - Post sign on sanctuary door: "CAT SANCTUARY - DO NOT ENTER - NO EXCEPTIONS"
        - Workers must knock before entering any room allowing cat to flee
        - No worker access to home before 9am or after 5pm (gives cat quiet time)
        - Weekend breaks - no construction Saturdays/Sundays minimum</p>
        
        <p>3. <strong>Schedule Optimization:</strong>
        - Request workers do loudest tasks (demolition, sawing) first thing in morning (9-11am)
        - Cat confined to sanctuary during loudest hours
        - Afternoon = quieter finishing work
        - Evening (5pm+) = worker-free time, open sanctuary allowing house access
        - Feed cat during quiet evening hours when appetite more likely</p>
        
        <p>4. <strong>Chemical Management:</strong>
        - Request low-VOC paints, adhesives
        - Maximum ventilation during painting/chemical use - open all windows
        - Keep cat in sanctuary 24-48 hours after painting until fumes dissipate
        - Air purifiers in sanctuary and main areas removing particulates</p>
        
        <p>5. <strong>Routine Maintenance in Chaos:</strong>
        - Feed exact same times daily despite construction
        - Play sessions during quiet evening hours (6-8pm)
        - Maintain litter box cleaning 2x daily even during chaos
        - Owner spends 1-2 hours evening in sanctuary with cat providing companionship</p>
        
        <p>6. <strong>Stress Monitoring:</strong>
        - Daily check: Is cat eating? Using boxes? Coming out of hiding during quiet hours?
        - If not eating for 24+ hours: immediate vet visit, consider temporary relocation
        - If developing URI symptoms (sneezing, discharge): vet visit, may need antibiotics and relocation
        - If elimination issues worsening: gabapentin short-term or temporary relocation</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat eating, using boxes, tolerating construction without severe distress
        </div>
        
        <div class="section-title">🔄 Backup Solution (Temporary Relocation)</div>
        <p><strong>When temporary relocation necessary:</strong></p>
        <p>- Renovation duration >3 weeks
        - Whole-house renovation (no construction-free zones)
        - Demolition phase (extreme noise, dust, chaos)
        - Cat showing severe stress: not eating, constant hiding, illness
        - Chemical exposure concerns (extensive painting, flooring, adhesives)</p>
        
        <p><strong>Relocation Options:</strong>
        1. <strong>Boarding at Vet:</strong> Medical supervision, climate-controlled, but stressful environment. Best for: short duration (1-2 weeks), medically fragile cats needing monitoring.
        
        2. <strong>Luxury Cat Boarding:</strong> Private suites, enrichment, less stressful than vet boarding. Cost: $30-60/day. Best for: 2-4 weeks, social cats who tolerate boarding.
        
        3. <strong>Trusted Friend/Family:</strong> Familiar person in quiet home. Requires: dedicated room for cat, person experienced with cats, daily communication with owner. Best for: any duration, anxious cats who know caretaker.
        
        4. <strong>Owner Temporary Housing:</strong> Owner rents short-term apartment, lives with cat during renovation. Cost: $1,500-3,000/month but ideal for cat welfare. Best for: extensive renovations (4+ weeks), severely anxious cats, owners financially able.
        
        **Decision Framework:** Minor renovations (paint one room, replace fixtures) = sanctuary room sufficient. Moderate renovations (kitchen remodel, bathroom gut) = sanctuary + possible medication. Major renovations (whole house, structural work, >3 weeks) = strongly consider temporary relocation. Cat's welfare trumps convenience/cost.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If cat develops acute stress response:</strong> Refusing food 24+ hours, hiding constantly refusing to emerge even during quiet hours, respiratory illness from dust/chemicals, severe elimination breakdown (multiple daily accidents), aggression toward owners = EMERGENCY requiring immediate intervention. Options: Immediate temporary relocation, veterinary examination with possible hospitalization if medically compromised, gabapentin or trazodone for acute anxiety management. Some cats experience such severe construction trauma they develop lasting behavioral changes requiring months of rehabilitation. Prevention through proactive management infinitely preferable to treating post-traumatic stress disorder. Honest assessment: Is staying in home during renovation best for cat's welfare, or does temporary relocation provide better outcome despite inconvenience to owner?</p>
    `
},

// Continuing BEHAVIORAL solutions...

"random_places_1_about_a_week_adult_anxious_renovation_just_tell_me": {
    title: "Renovation Stress - Emergency Containment",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🔨 RENOVATION CRISIS PROTOCOL</div>
        <p><strong>Construction chaos is terrorizing your cat - create sanctuary room with white noise TODAY, set strict worker boundaries, and consider boarding if renovation extensive (3+ weeks).</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Renovations >3 weeks or whole-house projects require temporary relocation
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>TODAY: Create sanctuary room farthest from construction with door that closes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Fully equip sanctuary: 2 boxes, food/water, bed, hiding spots, toys</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy white noise machine - run 24/7 in sanctuary masking construction sounds</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Post sign on sanctuary door: "CAT SANCTUARY - DO NOT ENTER - NO EXCEPTIONS"</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Brief ALL workers: Sanctuary off-limits, knock before entering any room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Confine cat to sanctuary during work hours (9am-5pm), allow house access evenings</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Request workers: loudest work 9-11am, no work before 9am/after 5pm/weekends</span>
        </div>
        
        <div class="section-title">🔄 If Cat Severely Stressed</div>
        <p>Not eating for 24+ hours, constant hiding, respiratory symptoms, or renovation >3 weeks = temporary relocation necessary. Board at trusted friend's home, luxury boarding facility, or rent short-term apartment. Cat's welfare > convenience.</p>
        
        <div class="section-title">⚠️ Daily Monitoring</div>
        <p>Check daily: eating? using boxes? comes out during quiet evening hours? If "no" to any = call vet about gabapentin or immediate relocation. Construction stress can kill cats (stress-induced illness, refusing food leading to hepatic lipidosis).</p>
    `
},

"random_places_1_about_a_week_adult_anxious_renovation_step_by_step": {
    title: "Renovation Stress - Construction Survival Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Pre-Construction Setup (Before Work Starts)</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>1 week before:</strong> Identify sanctuary room - farthest from construction zone, door that closes/locks</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>1 week before:</strong> Purchase: white noise machine, air purifier, blackout curtains, extra litter boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>3 days before:</strong> Set up sanctuary - 2 boxes, food/water, comfortable bed, hiding boxes, toys, white noise</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>3 days before:</strong> Introduce cat to sanctuary - feed meals there, play sessions, positive associations</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>1 day before:</strong> Post "CAT SANCTUARY - DO NOT ENTER" sign on door. Brief contractor about cat protocols.</span>
        </div>
        
        <div class="section-title">📋 During Construction (Daily Routine)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>8:30am:</strong> Before workers arrive - confine cat to sanctuary, turn on white noise, close door</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>9am-5pm:</strong> Cat remains in sanctuary during all work hours</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>12pm:</strong> Brief check during lunch - is cat eating/drinking? Using boxes? Adjust as needed.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>5:30pm:</strong> After workers leave - open sanctuary, allow house access</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>6-8pm:</strong> Quiet time - feed dinner, play sessions, companionship</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening:</strong> Spend 1-2 hours with cat - reading, TV in sanctuary room providing comfort</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat eating daily, using boxes, tolerating construction without severe distress
        </div>
        
        <div class="section-title">📋 Weekly Assessment</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End Week 1:</strong> Evaluate stress level - eating normally? Playing? Relaxed evenings?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 2:</strong> If stress manageable, continue protocols. If severe stress, consider medication or relocation.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3+:</strong> If renovation extending beyond 3 weeks, strongly consider temporary relocation</span>
        </div>
        
        <div class="section-title">📋 Post-Construction Recovery</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 post-construction:</strong> Deep clean entire house - vacuum dust, mop floors, remove chemical residues</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 1-3:</strong> Ventilate house thoroughly - open all windows 24-48 hours</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 1-7:</strong> Gradual reintroduction if extensive changes - treat like "moving house" protocol</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weeks 1-2:</strong> Maintain extra boxes, sanctuary room availability until cat fully readjusts</span>
        </div>
        
        <div class="section-title">⚠️ Temporary Relocation Decision Tree</div>
        <p><strong>Relocate if ANY of these apply:</strong>
        - Renovation duration >3 weeks
        - Whole-house renovation (no safe zones)
        - Cat not eating for 24+ hours
        - Cat developing respiratory symptoms
        - Extensive chemical use (painting entire house, new flooring)
        - Cat showing extreme distress despite all interventions
        
        <strong>Relocation timeline:</strong> Board 1 week before loudest work begins, return 3-5 days after construction fully complete and house cleaned/ventilated.</p>
    `
},

// BEHAVIORAL 33: OUTDOOR CAT VISIBLE THROUGH WINDOW - All 3 archetypes

"random_places_1_about_a_week_adult_confident_outdoor_cat_help_me_understand": {
    title: "Outdoor Cat Territorial Stress - Visual Threat Response",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🪟🐱 Outdoor Cat Stress Assessment</div>
        <p><strong>Immediately block all window access where outdoor cat visible, implement multi-layered window barriers (film, furniture, curtains), consider outdoor deterrents, and address territorial anxiety through environmental enrichment and possible short-term medication.</strong></p>
        
        <div class="why-section">
            <h4>Why outdoor cats trigger indoor cat elimination breakdown:</h4>
            <p>"About a week" timing suggests recent appearance of outdoor cat in territory. Even confident indoor cats experience profound territorial anxiety when outdoor cat visible through windows because: (1) <strong>Perceived invasion</strong> - sees intruder in "territory" (yard visible from windows = cat's visual territory) but cannot defend, creating helpless frustration, (2) <strong>Redirected aggression/anxiety</strong> - cannot reach outdoor cat to fight/chase, stress redirects toward environment through elimination, spraying, aggression toward household members, (3) <strong>Chronic hypervigilance</strong> - constantly monitoring windows for threat, never relaxes, (4) <strong>Territory insecurity</strong> - thinks: "If intruder outside, maybe they can get inside?" Creates generalized home insecurity. Random elimination indicates: marking territory in response to perceived invasion, stress-induced urgency from elevated cortisol, inability to relax enough for appropriate elimination. This is normal territorial response - not behavioral disorder. Removal of visual threat resolves 90% of cases within 1-2 weeks.</p>
        </div>
        
        <div class="section-title">🔬 Territorial Threat Response Neurobiology</div>
        <p><strong>Visual Territory Concept:</strong> Cats' territory = physical space they can access + visual territory (areas seen through windows). Outdoor cat in visual territory triggers same defensive response as intruder in home. This is why indoor cats can become obsessed with window-watching - they're "patrolling" visual territory boundaries.</p>
        
        <p><strong>Frustration-Induced Displacement Behavior:</strong> Cannot reach outdoor cat to chase away = "frustrated intention movement." Stress energy must discharge somehow. Redirects as: inappropriate elimination, aggression toward owners/other pets, excessive vocalization, destructive behavior (scratching furniture, knocking objects off surfaces), obsessive grooming.</p>
        
        <p><strong>Cortisol Cascade:</strong> Seeing outdoor cat = acute stress response = cortisol spike. If outdoor cat appears daily, cortisol never returns to baseline. Chronic elevation causes: immune suppression, GI problems, elimination urgency, behavioral changes, stress-related diseases (cystitis, colitis).</p>
        
        <p><strong>Scent Detection:</strong> Even if cat not visible, outdoor cat's scent markers (urine, feces, rubbing) on outdoor surfaces detectable by indoor cat. Explains why some cats become anxious without obvious outdoor cat sighting - they smell intruder even if not seen.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Window blocking immediately, behavioral improvement within 7-14 days
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Comprehensive Window Management:</strong></p>
        <p>1. <strong>Immediate Visual Barrier (Day 1):</strong>
        - Identify all windows where outdoor cat visible
        - Close curtains/blinds on those windows IMMEDIATELY
        - Block window access with furniture - move cat trees, perches away from affected windows
        - Block lower portions of windows where cat sits with cardboard, poster board (temporary until permanent solution)
        - Goal: Complete visual isolation from outdoor cat within 24 hours</p>
        
        <p>2. <strong>Permanent Window Solutions (Week 1):</strong>
        - <strong>Privacy film:</strong> One-way mirror film, frosted film, decorative window clings. Indoor cat cannot see out, outdoor cat cannot see in. Available at hardware stores ($15-30/window). Easy DIY installation.
        - <strong>Top-down blinds:</strong> Open top portion for light, close bottom portion blocking cat's eye level view. Maintains natural light while eliminating visual threat.
        - <strong>Interior shutters:</strong> Adjustable louvers controlling visibility. More expensive ($100-300/window) but attractive permanent solution.
        - <strong>Strategic furniture placement:</strong> Tall bookshelves, cabinets blocking lower window access where cats view.</p>
        
        <p>3. <strong>Alternative Visual Enrichment:</strong>
        - Move cat trees/perches to windows without outdoor cat activity
        - Install bird feeders on those "safe" windows providing enrichment without territorial threat
        - Goal: Redirect window-watching to non-threatening areas</p>
        
        <p>4. <strong>Outdoor Cat Deterrents (If Possible):</strong>
        - Motion-activated sprinklers in yard deterring outdoor cat from approaching windows
        - Ultrasonic cat deterrents aimed at yard (emit high-frequency sound cats dislike)
        - Remove attractants: secure garbage, don't feed outdoor cat, remove bird feeders attracting outdoor cat
        - If neighborhood cat: politely ask neighbor to keep cat indoors or away from your property
        - If feral cat: contact local TNR (trap-neuter-return) program for removal/relocation</p>
        
        <p>5. <strong>Indoor Cat Enrichment:</strong>
        - Increase play sessions to 3x daily (15 min each) - redirects territorial energy toward acceptable outlets
        - Food puzzles reducing boredom-driven window monitoring
        - New toys, cardboard boxes, paper bags creating indoor stimulation competing with window-watching
        - Feliway Classic diffusers reducing territorial anxiety</p>
        
        <p>6. <strong>Territorial Confidence Building:</strong>
        - Extra litter boxes (4-6 total) allowing cat to establish strong scent markers throughout home
        - Scratching posts in multiple locations (territorial marking through scratching)
        - Regular playing in all rooms "patrolling" territory with owner, reinforcing "this is MY space"</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Elimination issues resolve within 1-2 weeks of blocking window access
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If window blocking alone insufficient:</strong></p>
        <p>1. <strong>Short-Term Medication:</strong>
        - Gabapentin 50-100mg 2-3x daily for 5-7 days while outdoor cat situation resolves
        - Reduces acute territorial anxiety allowing indoor cat to calm down
        - Once outdoor cat stops appearing (or after 1 week window blocking), taper off medication</p>
        
        <p>2. <strong>Outdoor Cat Removal:</strong>
        If outdoor cat is stray/feral causing ongoing problems:
        - Contact animal control for humane trapping and removal
        - Local rescue organizations often assist with feral cat TNR
        - Some areas have ordinances requiring outdoor cats be contained to owner's property
        - Document outdoor cat's presence (photos, videos) if need legal action against negligent owner</p>
        
        <p>3. <strong>Complete Window Closure:</strong>
        If outdoor cat continues appearing despite deterrents:
        - Keep ALL curtains/blinds closed 24/7 on affected side of house
        - Accept reduced natural light as necessary tradeoff for cat's mental health
        - Install additional lighting to compensate for closed windows
        - Some cats never adjust to outdoor cat presence - permanent window blocking necessary</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If territorial anxiety persists despite window blocking:</strong> Cat may have developed chronic anxiety disorder from prolonged outdoor cat exposure. Signs: continues monitoring windows obsessively even with barriers, generalized anxiety beyond windows, ongoing elimination issues 3+ weeks post-blocking. Requires: veterinary examination ruling out stress-induced cystitis, long-term fluoxetine for chronic anxiety management, environmental enrichment maximization, possible veterinary behaviorist consultation. Some cats develop PTSD-like symptoms from intense territorial conflicts requiring months of rehabilitation. Prevention through immediate window blocking when outdoor cat first appears infinitely easier than treating established anxiety disorder.</p>
    `
},

"random_places_1_about_a_week_adult_confident_outdoor_cat_just_tell_me": {
    title: "Outdoor Cat Stress - Immediate Barrier Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🪟🐱 OUTDOOR CAT PROTOCOL</div>
        <p><strong>Outdoor cat visible through windows is causing territorial panic - block ALL window access where cat visible TODAY. 90% of cases resolve within 1-2 weeks.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Window blocking TODAY, resolution within 1-2 weeks
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>TODAY: Identify all windows where outdoor cat visible - survey entire house</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>TODAY: Close curtains/blinds on ALL affected windows immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Move cat trees/perches AWAY from affected windows - no access to outdoor cat view</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Week 1: Install privacy film, frosted film, or top-down blinds (hardware store, $15-30/window)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Relocate cat trees to "safe" windows without outdoor cat - install bird feeders there</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If outdoor cat belongs to neighbor: politely ask them to keep cat indoors</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If stray/feral cat: contact animal control or local TNR program for removal</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Increase play sessions to 3x daily - redirects territorial energy</span>
        </div>
        
        <div class="section-title">🔄 If Not Improving After 2 Weeks</div>
        <p>Request gabapentin from vet (5-7 days short-term) to reset anxiety. Consider motion-activated sprinklers in yard deterring outdoor cat from approaching house.</p>
        
        <div class="section-title">⚠️ This Works Fast</div>
        <p>Blocking visual access to outdoor cat resolves 90% of cases within 7-14 days. Your cat isn't "crazy" - they're responding normally to territorial threat. Remove threat = problem solved.</p>
    `
},

"random_places_1_about_a_week_adult_confident_outdoor_cat_step_by_step": {
    title: "Outdoor Cat Stress - 2-Week Elimination Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Day 1: Emergency Window Blocking</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Morning:</strong> Survey entire house - identify EVERY window where outdoor cat has been seen</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Morning:</strong> Close all curtains/blinds on affected windows immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Afternoon:</strong> Move cat trees, perches, furniture away from affected windows</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening:</strong> Order privacy film/frosted film online (Amazon, hardware stores) for permanent solution</span>
        </div>
        
        <div class="section-title">📋 Days 2-3: Permanent Barriers</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> If privacy film arrived, install on affected windows following product instructions</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Relocate cat trees to windows WITHOUT outdoor cat activity</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Install bird feeders outside "safe" windows providing alternative enrichment</span>
        </div>
        
        <div class="section-title">📋 Days 4-7: Outdoor Cat Management</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-7:</strong> If neighbor's cat, speak with neighbor about keeping cat indoors</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-7:</strong> If stray/feral, contact animal control or local rescue for TNR/removal</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-7:</strong> Consider motion-activated sprinklers deterring outdoor cat from yard ($40-80, hardware stores)</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> 50-70% improvement in elimination issues by end of Week 1
        </div>
        
        <div class="section-title">📋 Week 2: Indoor Cat Enrichment</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Play sessions 3x daily (15 min each) - redirects territorial energy toward play</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Food puzzles, new toys, cardboard boxes providing indoor stimulation</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 2:</strong> Add 2-3 extra litter boxes allowing territorial scent marking</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End Week 2:</strong> Elimination issues should be 80-90% resolved</span>
        </div>
        
        <div class="section-title">⚠️ If Not Resolved After 2 Weeks</div>
        <p><strong>Persistent anxiety despite window blocking:</strong> May indicate outdoor cat still visible somewhere, or cat developed chronic anxiety from prolonged exposure. Actions:
        - Re-survey ALL windows - outdoor cat visible anywhere?
        - Call vet about gabapentin (short-term anxiety management)
        - Consider complete curtain closure 24/7 on affected side of house
        - If anxiety severe: fluoxetine for chronic territorial anxiety management</p>
    `
},

// BEHAVIORAL 34: LITTER TRACKING/MESS ANXIETY - All 3 archetypes

"next_to_box_1_several_weeks_adult_anxious_litter_mess_help_me_understand": {
    title: "Litter Tracking Anxiety - Cleanliness Aversion",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">👣 Litter Mess Anxiety Assessment</div>
        <p><strong>Implement comprehensive litter containment system with high-sided boxes, litter mats, frequent tracking cleanup, possible litter type change, and address underlying fastidiousness through environmental modification.</strong></p>
        
        <div class="why-section">
            <h4>Why some cats avoid boxes due to litter tracking:</h4>
            <p>"Next to box" pattern in anxious cats with "several weeks" duration suggests aversion to litter mess, not box itself. Some fastidious cats experience distress from: (1) <strong>Paw contamination</strong> - litter stuck between toe pads feels uncomfortable/foreign, triggers compulsive paw licking, (2) <strong>Texture aversion</strong> - tracked litter on floor creates unpleasant walking surface approaching box, (3) <strong>Cleanliness standards</strong> - some cats have extremely high cleanliness standards (like humans with OCD), any mess = intolerable, (4) <strong>Learned avoidance</strong> - negative experience (stepped on sharp litter piece, slipped on tracked litter) creates box area avoidance. Eliminates directly next to box showing: "I know this is correct location but cannot tolerate entering messy area." This is fastidiousness issue, not behavioral disorder. More common in: previously outdoor cats (never had litter tracking issue outdoors), senior cats (arthritis makes navigating litter mess painful), cats with previous paw injuries (sensitized to paw discomfort), anxious personalities (everything bothers them more).</p>
        </div>
        
        <div class="section-title">🔬 Feline Fastidiousness Psychology</div>
        <p><strong>Grooming Drive:</strong> Cats spend 30-50% waking hours grooming. This isn't vanity - it's survival instinct (removes scent masking predators/prey, regulates temperature, reduces parasites). Litter stuck to paws triggers intense grooming drive creating stress if cannot remove it easily.</p>
        
        <p><strong>Tactile Sensitivity:</strong> Cat paw pads extremely sensitive - 200,000+ touch receptors (vs 17,000 in human fingertips). Foreign objects between pads (litter pieces) feel equivalent to human walking with pebbles in shoes. Chronically uncomfortable = box area avoidance.</p>
        
        <p><strong>Compulsive Cleanliness:</strong> Some cats develop OCD-like cleanliness compulsions. Indicators: excessive grooming (hair loss from over-grooming), refusing to eat if whiskers touch bowl edges, avoiding messy areas, distress when dirty. These cats need immaculate environments - any mess creates anxiety.</p>
        
        <p><strong>Learned Association:</strong> If tracked litter caused injury (cut paw on sharp piece, slipped causing fall), single traumatic event creates lasting avoidance. Classical conditioning: litter mess = danger = avoid entirely.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Litter containment implementation immediately, behavioral improvement 1-3 weeks
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Comprehensive Litter Containment System:</strong></p>
        <p>1. <strong>High-Sided Litter Boxes:</strong>
        - Replace standard boxes (5-6" sides) with high-sided boxes (12-15" sides)
        - Prevents litter scatter during digging/covering
        - Top-entry boxes (cat enters from top): maximum containment but some cats refuse (check cat's agility first)
        - Large storage containers (18-gallon totes) work well - cut entrance in side, 12"+ walls contain litter</p>
        
        <p>2. <strong>Litter Mat System (Critical):</strong>
        - Large litter mats (36" x 24" minimum) extending 24"+ from box entrance
        - Double-layer mats: top layer traps litter, bottom layer protects floor
        - Best types: Gorilla Grip (deep grooves), PetFusion (honeycomb), BlackHole (dual-layer)
        - Place mats on ALL sides of box - cats exit from multiple directions
        - Clean mats daily - shake outside, vacuum, or hand-wash weekly</p>
        
        <p>3. <strong>Litter Type Optimization:</strong>
        - Switch to low-tracking litter: larger granules don't stick to paws as easily
        - Best low-tracking types: pine pellets (Dr. Elsey's Paw Sensitive), crystal litter (Fresh Step), large-grain clay (World's Best)
        - Avoid: fine-grain clay (worst tracking), lightweight litters (stick to everything)
        - Test new litter gradually: mix 25% new with 75% old first week, increase ratio weekly</p>
        
        <p>4. <strong>Litter Depth Reduction:</strong>
        - Many cats dig excessively in deep litter (3-4" depth) causing more scatter
        - Reduce to 2" depth maximum - enough to cover but not enough for vigorous digging
        - Some fastidious cats prefer even shallower (1-1.5") - prevents digging entirely</p>
        
        <p>5. <strong>Frequent Tracking Cleanup:</strong>
        - Vacuum/sweep box area 2x daily minimum (morning/evening)
        - Handheld vacuum near box for quick spot-cleaning
        - Swiffer or microfiber mop for immediate cleanup of tracked litter
        - Goal: box area always pristine when cat approaches
        - Fastidious cats check area before using box - any mess = avoidance</p>
        
        <p>6. <strong>Box Placement Optimization:</strong>
        - Place boxes on easily cleanable surfaces: tile, linoleum, sealed hardwood
        - Avoid carpet (litter embeds in fibers, impossible to keep clean)
        - Corner placement reduces tracking spread (contained to one area vs. open floor)
        - Bathroom, laundry room ideal - hard floors, easy cleanup</p>
        
        <p>7. <strong>Multiple Clean Boxes:</strong>
        - Fastidious cats need 3-4 boxes minimum (for single cat)
        - Always one pristine box available even if others slightly tracked
        - Rotate boxes: Clean one thoroughly daily while cat uses others
        - Some owners maintain "show box" - immaculate box cleaned 3x daily for fastidious cat's primary use</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using boxes without next-to-box elimination within 2-3 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If standard containment insufficient:</strong></p>
        <p>1. <strong>Litter Box Furniture Enclosures:</strong>
        - Decorative cabinets designed as litter box enclosures
        - Contains all tracking within furniture piece
        - Built-in mats, high sides, hidden from view
        - Cost: $100-300 but effective for severe tracking issues
        - Examples: Refined Feline, Merry Pet, Good Pet Stuff brands</p>
        
        <p>2. <strong>DIY Litter Room:**
        - Dedicate small room (closet, bathroom) as "litter room"
        - Install cat door for access, place box inside
        - Large mats cover entire floor
        - Daily cleanup of entire room
        - Complete containment - no tracking into main house</p>
        
        <p>3. <strong>Alternative Substrates:</strong>
        - Some fastidious cats accept non-litter options better
        - Puppy pads in box: zero tracking, but some cats refuse
        - Pellet training: wood pellets (like Feline Pine) minimal tracking, sawdust easy to clean
        - Artificial grass: outdoor-style substrate, weekly washing, zero tracking
        - Note: Major substrate changes require gradual transition, some cats refuse entirely</p>
        
        <p>4. <strong>Paw Cleaning Station:</strong>
        - Shallow tray with damp microfiber cloth placed outside box
        - Train cat to step on cloth after exiting box (wipes paws)
        - Positive reinforcement: treat after stepping on cloth
        - Takes 2-3 weeks training but effective for some fastidious cats</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If tracking modifications fail after 4-6 weeks:</strong> May indicate: (1) Not actually tracking aversion - different issue causing next-to-box elimination (pain, box too small, covered box anxiety), (2) Severe OCD-like compulsive cleanliness requiring professional behavioral intervention, (3) Arthritis making entry/exit from high-sided boxes painful. Actions: Comprehensive veterinary examination ruling out pain/arthritis, trial of open low-sided box to eliminate physical access barrier, veterinary behaviorist consultation if true OCD suspected (may require fluoxetine for compulsive behavior management). Some fastidious cats never tolerate traditional litter - may need permanent alternative substrate solution (puppy pads, artificial grass, outdoor bathroom access if feasible). Quality of life assessment: If cat chronically stressed by litter despite maximum modifications, alternative housing situation with outdoor access may improve welfare (controversial but sometimes necessary for extremely fastidious individuals).</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_litter_mess_just_tell_me": {
    title: "Litter Tracking - Containment Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">👣 LITTER MESS PROTOCOL</div>
        <p><strong>Your fastidious cat hates litter tracking mess - implement high-sided boxes with large mats and 2x daily cleanup TODAY.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Containment setup TODAY, improvement within 1-2 weeks
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>TODAY: Buy high-sided litter boxes (12-15" walls) or large storage totes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>TODAY: Buy extra-large litter mats (36"x24" minimum) - Gorilla Grip, PetFusion, or BlackHole brands</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place mats on ALL sides of box - cats exit from multiple directions</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Reduce litter depth to 2" maximum (prevents excessive digging/scatter)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Switch to low-tracking litter: Dr. Elsey's Paw Sensitive, pine pellets, or crystal litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Vacuum/sweep box area 2x daily (morning/evening) - fastidious cats need pristine approach</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 2-3 more boxes - always one pristine box available</span>
        </div>
        
        <div class="section-title">🔄 If Still Not Using Boxes</div>
        <p>Consider litter box furniture enclosure ($100-300) containing ALL tracking. Or dedicate small room/closet as "litter room" with cat door - complete containment solution.</p>
        
        <div class="section-title">⚠️ This Is Fastidiousness Not Pickiness</div>
        <p>Your cat isn't being difficult - they have high cleanliness standards. Like human who can't walk on dirty floor. Fix the mess = fix the problem. Most cases resolve within 2 weeks with proper containment.</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_litter_mess_step_by_step": {
    title: "Litter Tracking - 3-Week Cleanup Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Containment System Setup</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Purchase high-sided litter boxes (12-15" walls) or large storage totes, large litter mats, low-tracking litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Set up new high-sided boxes. Transfer small amount of old litter to new boxes (scent familiarity).</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Place extra-large mats (36"x24") on all sides of boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Begin litter transition - mix 25% new low-tracking litter with 75% old litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 5-7:</strong> Vacuum/sweep box area 2x daily religiously. Monitor if cat using new boxes.</span>
        </div>
        
        <div class="section-title">📋 Week 2: Litter Transition and Optimization</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 8-10:</strong> Increase new litter to 50%, continue 2x daily cleanup</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 11-13:</strong> Increase to 75% new litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 14:</strong> Complete transition to 100% low-tracking litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 2:</strong> Reduce litter depth to 2" if not already done. Observe if less tracking occurs.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using boxes appropriately 70-80% of time by end of Week 2
        </div>
        
        <div class="section-title">📋 Week 3: Maintenance and Assessment</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Continue 2x daily cleanup - this is permanent requirement for fastidious cats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Clean mats - shake outside, vacuum, hand-wash weekly</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End Week 3:</strong> Evaluate - 90%+ using boxes appropriately? Success! Continue protocols permanently.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End Week 3:</strong> If <50% improvement: consider litter box furniture enclosure or dedicated litter room</span>
        </div>
        
        <div class="section-title">⚠️ Long-Term Maintenance</div>
        <p><strong>Permanent protocols required:</strong> Fastidious cats always need:
        - High-sided boxes
        - Large tracking mats
        - 2x daily area cleanup
        - Low-tracking litter
        - Multiple boxes (3-4 minimum)
        
        This is lifelong management, not temporary fix. Some cats have extremely high cleanliness standards requiring sustained effort. If cannot maintain these protocols, consider environmental modifications (litter room, furniture enclosure) or consult veterinary behaviorist about OCD management if truly pathological.</p>
    `
},

// BEHAVIORAL 35: VISITOR/GUEST STRESS - All 3 archetypes

"random_places_1_just_started_adult_anxious_visitor_stress_help_me_understand": {
    title: "Visitor Stress - Social Anxiety Response",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">👥 Visitor Stress Assessment</div>
        <p><strong>Confine anxious cat to quiet room during guest visits with all resources, establish visitor protocols minimizing cat interaction, gradually desensitize to visitors through controlled exposure if frequent guests, and consider anti-anxiety medication for holiday seasons or major events.</strong></p>
        
        <div class="why-section">
            <h4>Why visitors trigger elimination breakdown in anxious cats:</h4>
            <p>"Just started" after guest visit(s) indicates social anxiety response. Anxious cats experience profound stress from visitors because: (1) <strong>Stranger danger</strong> - unfamiliar people perceived as territorial threats, (2) <strong>Unpredictable behavior</strong> - guests move/talk/act differently than familiar household members, creating hypervigilance, (3) <strong>Space invasion</strong> - cat's hiding spots occupied by guests (sitting on furniture cat uses, entering rooms cat considers safe), (4) <strong>Forced interaction</strong> - well-meaning guests try to pet/hold cat despite fear signals, (5) <strong>Scent disruption</strong> - guests bring foreign scents (other pets, perfumes, food) overwhelming cat's scent markers. Random elimination indicates: nowhere feels safe, chronic hypervigilance prevents relaxed elimination, stress-induced urgency, territorial marking in response to perceived invasion. This is normal anxiety response, not behavioral disorder. Prevention through pre-emptive confinement eliminates problem in 95% of cases.</p>
        </div>
        
        <div class="section-title">🔬 Social Anxiety Neurobiology</div>
        <p><strong>Neophobia (Fear of New):</strong> Cats evolutionarily predisposed to fear novelty - novel = potentially dangerous until proven safe. Stranger danger is adaptive survival instinct, not irrationality. Anxious cats have heightened neophobia - takes weeks/months to accept new people, some never habituate.</p>
        
        <p><strong>Social Stress Response:</strong> Unfamiliar people trigger acute stress response: cortisol spike, increased heart rate, pupil dilation, fight-or-flight activation. For anxious cats, single guest visit = physiological equivalent of life-threatening encounter. Stress hormones remain elevated 24-48 hours post-visit affecting elimination behavior.</p>
        
        <p><strong>Forced Interaction Trauma:</strong> Guests who ignore cat's fear signals (ears back, crouching, retreating) and force interaction create learned helplessness. Cat learns: "I have no control over my environment, threats can access me anywhere." Generalizes to chronic anxiety affecting all behaviors including elimination.</p>
        
        <p><strong>Scent Territory Disruption:</strong> Guests sitting on cat's furniture deposit foreign scents. Cat smells: other pets (triggering territorial anxiety), unfamiliar humans (threat assessment), foreign environments. Creates olfactory insecurity requiring territory re-marking (through rubbing, scratching, elimination).</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Immediate confinement during guests, recovery 1-3 days post-visit
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Comprehensive Visitor Management:</strong></p>
        <p>1. <strong>Pre-Emptive Confinement (Critical):</strong>
        - Before guests arrive: confine cat to quiet room (bedroom, office) far from party/gathering area
        - Fully equipped: 2 litter boxes, food, water, comfortable bed, hiding spots, toys, white noise machine
        - Door must close and lock (prevent guests from "checking on kitty")
        - Post sign: "CAT RESTING - DO NOT DISTURB"
        - Confine 30 minutes before guests arrive, keep confined until 30 minutes after last guest leaves
        - This prevents stress entirely - cat unaware of visitor chaos</p>
        
        <p>2. <strong>Visitor Education (Non-Negotiable):</strong>
        - Brief all guests before entry: "Cat is anxious, confined to bedroom, please do not attempt to see/interact"
        - Specific instructions: Do not open bedroom door, do not call for cat, do not search for cat
        - Explain: Forcing interaction traumatizes cat, creates lasting behavioral problems
        - Post reminder signs on closed doors
        - Firm boundaries - no exceptions, even for "cat-loving" guests who "just want to say hello"</p>
        
        <p>3. <strong>Environmental Preparation:</strong>
        - White noise machine in confinement room masking party sounds
        - Feliway Classic diffuser in confinement room
        - Blackout curtains if guests visible through windows
        - TV or calming music providing additional sound masking
        - Comfort items: worn owner clothing, favorite blankets</p>
        
        <p>4. <strong>Post-Visit Recovery Protocol:</strong>
        - After guests leave: open confinement room but don't force cat out
        - Allow cat to emerge at own pace (may take hours or overnight)
        - Vacuum/clean areas where guests were - removes foreign scents
        - Maintain normal feeding/play schedule providing routine reassurance
        - Expect 24-48 hours for cortisol to return to baseline
        - Extra litter boxes in quiet areas if cat avoiding main areas post-visit</p>
        
        <p>5. <strong>Frequency Management:</strong>
        - If infrequent visitors (few times yearly): confinement adequate
        - If frequent visitors (weekly/monthly): need desensitization protocol or medication
        - Holiday seasons (Thanksgiving, Christmas): consider short-term gabapentin for multiple-week visitor period</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal behavior resumes within 1-2 days post-visit with confinement protocol
        </div>
        
        <div class="section-title">🔄 Backup Solution (Gradual Desensitization)</div>
        <p><strong>If frequent visitors make confinement impractical:</strong></p>
        <p>1. <strong>Gradual Exposure Therapy (Long-Term Project):</strong>
        - Start with single calm guest, brief visit (30 min)
        - Guest ignores cat completely - no eye contact, no attempts to interact
        - Cat has escape routes to hiding spots
        - Pair visit with high-value treats during and after
        - Gradually increase: visit duration, number of guests, guest activity level
        - Takes 3-6 months minimum for anxious cats to habituate to regular visitors
        - Success not guaranteed - some cats never accept guests</p>
        
        <p>2. <strong>Medication for Chronic Visitor Stress:</strong>
        - <strong>Gabapentin:</strong> 50-100mg given 2 hours before expected guests. Reduces acute anxiety for single events. Safe for occasional use.
        - <strong>Trazodone:</strong> Alternative to gabapentin, less sedating. 50-100mg 1-2 hours pre-visit.
        - <strong>Fluoxetine:</strong> Daily SSRI if visitors truly frequent (2-3x weekly). Takes 4-6 weeks to reach effectiveness. For households with constant stream of guests (multi-generational homes, frequent entertainers).</p>
        
        <p>3. <strong>Lifestyle Adaptation:</strong>
        - Host gatherings outside home when possible (restaurants, parks, community spaces)
        - Limit in-home entertaining to accommodate cat's needs
        - Create permanent "cat sanctuary" room guests never access
        - Some anxious cats cannot tolerate frequent visitor homes - honest assessment about lifestyle compatibility necessary</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If visitor stress creates chronic anxiety disorder:</strong> Single traumatic visitor incident (child grabbed cat, dog brought without warning, guest cornered hiding cat) can create lasting PTSD-like response. Signs: generalized anxiety beyond visitor events, constant hiding, aggression toward all people including owners, chronic elimination issues. Requires: Veterinary behavioral consultation, long-term fluoxetine, systematic desensitization under professional guidance, possible rehoming to quiet adult-only single-cat home if household lifestyle fundamentally incompatible with cat's temperament. Prevention through strict visitor protocols infinitely preferable to treating post-traumatic stress disorder.</p>
    `
},

"random_places_1_just_started_adult_anxious_visitor_stress_just_tell_me": {
    title: "Visitor Stress - Confinement Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">👥 VISITOR STRESS PROTOCOL</div>
        <p><strong>Guests are terrifying your anxious cat - confine to quiet room with all resources BEFORE guests arrive. This prevents 95% of visitor-related stress.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Confinement before arrival, release 30+ min after departure
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>30 min BEFORE guests arrive: Confine cat to quiet room (bedroom/office) far from gathering area</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Equip room: 2 litter boxes, food/water, comfortable bed, hiding spots, white noise machine</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Post sign on door: "CAT RESTING - DO NOT DISTURB - DO NOT OPEN"</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Brief ALL guests: Cat is anxious, confined to room, DO NOT attempt to see or interact</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Keep confined until 30+ minutes AFTER last guest leaves</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>After guests gone: Vacuum/clean areas guests occupied (removes foreign scents)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Open room but let cat emerge at own pace (may take hours)</span>
        </div>
        
        <div class="section-title">🔄 If Frequent Visitors</div>
        <p>Request gabapentin prescription from vet (50-100mg given 2 hours before guests). For holiday seasons with multiple weeks of visitors, short-term daily medication makes life tolerable.</p>
        
        <div class="section-title">⚠️ Never Force Interaction</div>
        <p>Well-meaning guests who "just want to pet the kitty" cause lasting trauma. Firm boundaries: NO guest access to cat, NO searching for cat, NO attempts to coax out of hiding. Your cat's welfare > guests' entertainment.</p>
    `
},

// Continuing BEHAVIORAL solutions...

"random_places_1_just_started_adult_anxious_visitor_stress_step_by_step": {
    title: "Visitor Stress - Event Management Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Pre-Event Preparation (24 Hours Before)</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day Before:</strong> Identify confinement room - bedroom or office farthest from gathering area</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day Before:</strong> Set up room with 2 litter boxes, food/water stations, comfortable bed, hiding boxes, toys</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day Before:</strong> Purchase/locate white noise machine, Feliway diffuser if not already owned</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day Before:</strong> Create "DO NOT DISTURB" signs for door - clear, large font, multiple signs</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening Before:</strong> Let cat explore confinement room, feed dinner there building positive association</span>
        </div>
        
        <div class="section-title">📋 Event Day Protocol</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>2 hours before guests:</strong> Plug in Feliway diffuser, turn on white noise machine</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>30 min before guests:</strong> Gently place cat in confinement room, close and lock door</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>30 min before guests:</strong> Post "DO NOT DISTURB" signs on door - multiple signs if needed</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>As guests arrive:</strong> Brief each guest: "Cat is anxious, confined to bedroom, please do not attempt to see or interact"</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>During event:</strong> Monitor door remains closed. If guest attempts to open, politely but firmly redirect.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Mid-event check:</strong> Quietly peek in (minimal disruption) - ensure cat has eaten/drunk/used boxes</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat remains calm in confinement, resumes normal behavior within 24 hours
        </div>
        
        <div class="section-title">📋 Post-Event Recovery</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>30 min after last guest leaves:</strong> Vacuum and clean all areas where guests were present</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>After cleaning:</strong> Open confinement room door but do NOT force cat out</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening:</strong> Maintain normal routine - feed dinner at usual time, play session if cat willing</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Next 24-48 hours:</strong> Allow cat to decompress - may hide more than usual, this is normal</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2-3 post-event:</strong> Cat should return to baseline behavior. If not, consider vet visit for stress management.</span>
        </div>
        
        <div class="section-title">⚠️ For Frequent Visitors or Holiday Seasons</div>
        <p><strong>If multiple events within short period (Thanksgiving through New Year's):</strong>
        - Request gabapentin prescription (50-100mg given 2 hours before each event)
        - Alternative: Daily trazodone or short-term fluoxetine for entire holiday period
        - Maintain confinement room permanently set up during holiday season
        - After season ends, allow 1-2 weeks recovery before next event
        
        <strong>If visitors weekly or more:</strong> Consider lifestyle modification (host outside home) or systematic desensitization program with veterinary behaviorist. Some cats cannot tolerate frequent visitor households - honest compatibility assessment necessary.</p>
    `
},

// BEHAVIORAL 36: HOLIDAY DECORATIONS STRESS - All 3 archetypes

"random_places_1_just_started_adult_anxious_holiday_decorations_help_me_understand": {
    title: "Holiday Decoration Stress - Environmental Disruption Response",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🎄 Holiday Decoration Assessment</div>
        <p><strong>Minimize decoration extent in cat's main areas, secure all decorations preventing toppling/breaking, avoid scented items, establish decoration-free safe zones, maintain rigid routine despite holiday chaos, and consider temporary confinement during active decorating periods.</strong></p>
        
        <div class="why-section">
            <h4>Why holiday decorations trigger elimination breakdown:</h4>
            <p>"Just started" after decoration installation indicates environmental disruption stress. Holiday decorations create multiple stressors for anxious cats: (1) <strong>Spatial disorientation</strong> - familiar environment suddenly unrecognizable with trees, lights, decorations obscuring normal landmarks, (2) <strong>Novel objects anxiety</strong> - large unfamiliar items (Christmas trees, menorahs, inflatables) perceived as potential threats requiring investigation/monitoring, (3) <strong>Scent disruption</strong> - pine trees, cinnamon candles, potpourri, air fresheners overwrite cat's scent markers creating territorial insecurity, (4) <strong>Routine disruption</strong> - decorating process itself chaotic with boxes, rearranged furniture, owner stress, (5) <strong>Dangerous curiosity</strong> - cats attracted to decorations (dangling ornaments, ribbon, tinsel) leading to punishment for natural behavior, creating stress. Random elimination indicates: environment no longer feels familiar/safe, cannot navigate confidently to boxes, stress-induced urgency, territorial marking in response to perceived invasion. This is normal response to major environmental change - most cats adjust within 1-2 weeks if decorations remain stable, but some anxious individuals never acclimate to holiday disruptions.</p>
        </div>
        
        <div class="section-title">🔬 Environmental Change Stress Response</div>
        <p><strong>Spatial Memory Disruption:</strong> Cats rely on spatial memory for navigation - mental map of furniture placement, pathways, resource locations. Major decoration changes (6-foot tree in living room, garland blocking hallways, furniture moved for displays) erases portions of mental map. Must relearn navigation - takes 1-2 weeks creating temporary disorientation affecting all behaviors including elimination.</p>
        
        <p><strong>Novelty Stress Response:</strong> Large novel objects (Christmas trees especially) trigger neophobia. Cat must determine: Is this threat? Is it alive? Will it attack me? Requires days of cautious investigation before accepting object as benign. During assessment period, cat exists in hypervigilance draining mental resources needed for normal behaviors.</p>
        
        <p><strong>Sensory Overload:</strong> Holiday decorations assault all senses simultaneously:
        - Visual: flashing lights, moving decorations, unfamiliar shapes
        - Auditory: musical decorations, door bells, increased visitor traffic
        - Olfactory: pine, cinnamon, peppermint, artificial scents
        - Tactile: stepping on dropped tinsel, brushing against garland
        Creates chronic sensory overstimulation preventing relaxation necessary for appropriate elimination.</p>
        
        <p><strong>Punishment Association:</strong> Cats naturally investigate new objects through pawing, chewing, climbing. Holiday decorations irresistible (movement, textures, heights) but forbidden. Repeated punishment for normal investigative behavior creates environmental stress - home becomes unpredictable minefield of "allowed" vs "forbidden" objects.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Adjustment period 1-2 weeks, longer if decorations constantly changing
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Cat-Conscious Holiday Decorating:</strong></p>
        <p>1. <strong>Decoration Extent Limitation:</strong>
        - Minimize decorations in cat's primary territory areas (main rooms where cat spends 70%+ time)
        - Heavy decorating in guest-only spaces: formal dining room, guest bathroom, entryway
        - Living room where cat lounges: minimal, secured decorations only
        - NO decorations in cat's safe spaces: bedroom, sanctuary room, favorite sleeping areas
        - Consider: Is massive holiday display worth cat's mental health?</p>
        
        <p>2. <strong>Tree Management (Major Issue):</strong>
        - <strong>Secure tree to ceiling with fishing line</strong> preventing toppling (cats WILL climb)
        - Place tree in room with closing door allowing tree isolation when unsupervised
        - Cover tree water with aluminum foil - water toxic with preservatives
        - Bottom 1/3 of tree: NO glass ornaments (shattering danger), NO edible decorations (food attraction), NO tinsel (deadly if ingested causing intestinal blockage)
        - Acceptable bottom decorations: shatterproof plastic, felt ornaments, wooden decorations
        - Alternative: Small tabletop tree on high surface cats cannot access</p>
        
        <p>3. <strong>Scent Management (Critical):</strong>
        - <strong>NO scented candles</strong> - powerful smells overwhelming to cats, fire hazard
        - <strong>NO potpourri</strong> - often contains essential oils toxic to cats
        - <strong>NO air fresheners, plugins</strong> - artificial scents cause respiratory irritation
        - <strong>NO essential oil diffusers</strong> - many oils toxic to cats (tea tree, eucalyptus, citrus, peppermint)
        - Real trees acceptable IF: unscented, watered regularly preventing needle drop
        - Artificial trees acceptable IF: unscented, stored in sealed container preventing dust accumulation</p>
        
        <p>4. <strong>Safe Decoration Practices:</strong>
        - Secure all decorations - nothing dangles temptingly at cat height
        - Tape down electrical cords (bitter spray if cat chews cords)
        - NO ribbon, tinsel, yarn decorations - deadly if ingested
        - Close tree/decoration room doors when leaving house
        - Provide acceptable outlets: empty boxes, paper bags, cat toys redirecting decorating curiosity</p>
        
        <p>5. <strong>Gradual Introduction Protocol:</strong>
        - Don't decorate entire house in one day - overwhelming sensory assault
        - Spread decorating over 4-5 days allowing adjustment between stages
        - Day 1: Tree installation only
        - Day 2: Tree decorating (cat confined during active decorating)
        - Day 3-4: Other room decorations
        - Day 5: Final touches
        - Allows cat to acclimate gradually vs. waking up to completely transformed environment</p>
        
        <p>6. <strong>Routine Maintenance:</strong>
        - Feed exact same times despite holiday chaos
        - Play sessions at regular times (even if owner tired from decorating)
        - Litter box cleaning 2x daily regardless of holiday busyness
        - Owner consistency is cat's anchor during environmental chaos</p>
        
        <p>7. <strong>Safe Zones Guarantee:</strong>
        - Cat's bedroom/sanctuary room: ZERO decorations
        - At least one completely unchanged room where cat can escape holiday chaos
        - Multiple litter boxes including one in decoration-free zone</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat adjusts to decorations within 2 weeks, no elimination issues
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If standard precautions insufficient:</strong></p>
        <p>1. <strong>Confinement During Active Decorating:</strong>
        - Confine cat to decoration-free room during tree setup, major decorating sessions
        - Prevents acute stress from watching decorating chaos
        - Reintroduce after decorations complete and owner has left/returned (decorations "appeared" vs. cat watching installation)
        - Some cats adjust better when decorations appear suddenly vs. watching gradual transformation</p>
        
        <p>2. <strong>Medication for Holiday Season:</strong>
        - Short-term gabapentin (5-7 days) during initial decoration period
        - Daily trazodone for entire holiday season (3-4 weeks) if multiple stressful events planned
        - Fluoxetine if cat has history of severe holiday stress - start 2 weeks before decorating
        - Goal: Reduce baseline anxiety allowing adjustment to occur</p>
        
        <p>3. <strong>Decoration Minimalism:</strong>
        - Honest assessment: Is elaborate decorating essential?
        - Consider minimalist approach: wreath on door, small tabletop tree, window clings
        - Some households abandon indoor trees entirely using outdoor-only decorations
        - Quality of life for cat 365 days > 30 days of decorations</p>
        
        <p>4. <strong>Temporary Boarding:</strong>
        - If hosting major holiday gatherings with decorations + visitors + chaos
        - Board cat at luxury facility or trusted friend's home for peak holiday week
        - Returns after decorations removed, house returned to normal
        - Extreme but sometimes necessary for severely anxious cats during Thanksgiving-New Year's period</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If holiday stress creates lasting behavioral changes:</strong> Some cats develop chronic anxiety from single traumatic holiday season (chewed electrical cord getting shocked, tree fell on cat, ingested tinsel requiring surgery, punished repeatedly for investigating decorations). Signs: refuses to enter previously-decorated rooms months after decorations removed, generalized anxiety year-round, fear of large objects. Requires: long-term fluoxetine, systematic desensitization to decorated environments, possible decision to abandon holiday decorating entirely. Prevention through cat-conscious decorating infinitely preferable to treating post-traumatic stress disorder. Reality check: If cat's stress level during holidays is severe (hiding constantly, not eating, elimination breakdown, requires medication to tolerate), owner must honestly evaluate whether elaborate decorating justifies cat's suffering. Some cats cannot tolerate holiday disruptions - choosing between holiday traditions and cat's welfare is difficult but necessary decision.</p>
    `
},

"random_places_1_just_started_adult_anxious_holiday_decorations_just_tell_me": {
    title: "Holiday Decorations - Cat-Safe Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🎄 HOLIDAY DECORATION PROTOCOL</div>
        <p><strong>Holiday decorations are overwhelming your anxious cat - minimize extent, secure all items, NO scented products, maintain decoration-free safe zone.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Cat-safe decorating over 4-5 days, adjustment within 1-2 weeks
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>MINIMIZE decorations in cat's main living areas - heavy decorating in guest-only spaces</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If tree: Secure to ceiling with fishing line, cover water reservoir, NO tinsel/ribbon ever</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Bottom 1/3 tree: Shatterproof ornaments ONLY - NO glass, NO edibles, NO dangling items</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>ZERO scented items: NO candles, NO potpourri, NO plugins, NO essential oils (toxic to cats)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Spread decorating over 4-5 days - don't transform entire house overnight</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Create decoration-free safe zone - cat's bedroom/sanctuary with ZERO holiday items</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Maintain normal routine - feed/play same times despite holiday chaos</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Close tree/decoration room doors when leaving house</span>
        </div>
        
        <div class="section-title">🔄 If Cat Extremely Stressed</div>
        <p>Request gabapentin from vet (5-7 days during initial decoration period). For entire holiday season stress: daily trazodone or consider minimalist decorating approach (small tabletop tree instead of 6-foot tree).</p>
        
        <div class="section-title">⚠️ Decoration Safety</div>
        <p><strong>DEADLY to cats if ingested:</strong> Tinsel, ribbon, yarn, thread decorations cause intestinal blockage requiring emergency surgery ($3,000-8,000). Essential oils toxic causing liver failure. Lilies (common holiday flowers) cause kidney failure. Tree water with preservatives toxic. NO EXCEPTIONS - cat's life > decorations.</p>
    `
},

"random_places_1_just_started_adult_anxious_holiday_decorations_step_by_step": {
    title: "Holiday Decorations - 5-Day Safe Setup Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Pre-Decoration Planning (Week Before)</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week before:</strong> Assess decoration extent - minimize in cat's main areas, concentrate in guest spaces</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week before:</strong> Inventory decorations - remove ALL tinsel, ribbon, yarn, string items (deadly if ingested)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week before:</strong> Purchase cat-safe alternatives: shatterproof ornaments, felt decorations, wooden items</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>3 days before:</strong> Designate cat's safe zone - bedroom or office remaining decoration-free</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>3 days before:</strong> Set up safe zone fully equipped: 2 boxes, food/water, bed, toys</span>
        </div>
        
        <div class="section-title">📋 Day 1: Tree Installation Only</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Morning:</strong> Confine cat to safe zone during tree setup</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Morning-Afternoon:</strong> Install tree, secure to ceiling with fishing line, cover water reservoir</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening:</strong> Release cat from confinement. Allow cautious investigation of bare tree.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening:</strong> Maintain normal routine - feed dinner at usual time, play session</span>
        </div>
        
        <div class="section-title">📋 Day 2: Tree Decorating</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Morning:</strong> Confine cat during active decorating</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Morning-Afternoon:</strong> Decorate tree - shatterproof only on bottom 1/3, secure all ornaments</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening:</strong> Release cat. Supervise initial interaction - redirect if overly interested in ornaments</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat tolerating decorated tree without excessive stress by Day 3
        </div>
        
        <div class="section-title">📋 Days 3-4: Additional Room Decorations</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Decorate ONE additional room. Cat can access but don't force interaction.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Decorate remaining rooms EXCEPT cat's safe zone (remains decoration-free)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-4:</strong> Monitor stress level - eating normally? Using boxes? Playing?</span>
        </div>
        
        <div class="section-title">📋 Day 5: Final Touches and Assessment</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Morning:</strong> Final decoration touches, secure all electrical cords</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Afternoon:</strong> Walk-through ensuring all decorations cat-safe and secured</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening:</strong> Assess cat's adjustment - if highly stressed, consider medication or decoration reduction</span>
        </div>
        
        <div class="section-title">📋 Ongoing Holiday Season Management</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Close tree/decoration room doors when leaving house</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Maintain rigid routine - feed/play same times despite holiday chaos</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Safe zone remains available 24/7 for escape from holiday stimulation</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weekly:</strong> Inspect decorations - any damaged items creating hazards? Replace or remove.</span>
        </div>
        
        <div class="section-title">⚠️ Post-Holiday Takedown</div>
        <p><strong>Removal protocol (reverse of setup):</strong>
        - Spread takedown over 3-4 days (not single day chaos)
        - Confine cat during active takedown sessions
        - Some cats MORE stressed during removal than installation
        - Return furniture to original locations helping cat recognize familiar environment
        - Thorough vacuuming removing pine needles, glitter, decoration debris
        - Allow 1 week adjustment after decorations fully removed before next major change</p>
    `
},


}; // closes behavioralSolutions object

// Optional: Log for debugging
console.log('✅ Behavioral solutions loaded:', Object.keys(BEHAVIORAL_SOLUTIONS).length);


                