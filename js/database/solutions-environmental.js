const ENVIRONMENTAL_SOLUTIONS = {
    // ENVIRONMENTAL 51: LITTER DUST ALLERGIES - All 3 archetypes

"next_to_box_1_about_a_week_adult_anxious_dust_help_me_understand": {
    title: "Litter Dust Respiratory Sensitivity",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🫁 Respiratory Sensitivity Assessment</div>
        <p><strong>Switch to 100% dust-free litter alternatives immediately (paper pellets, corn, walnut shells) and monitor for resolution of respiratory symptoms within 3-5 days.</strong></p>
        
        <div class="why-section">
            <h4>Why litter dust causes box avoidance:</h4>
            <p>Clay-based clumping litter creates fine silica dust particles that become airborne during digging/covering behaviors. Cats inhale this dust directly into sensitive nasal passages and lungs during vulnerable elimination position (face down, breathing deeply while straining). "About a week" onset after litter change suggests new litter brand has higher dust content than previous. Anxious cats are particularly sensitive to discomfort - associating box with breathing difficulty creates rapid aversion. Elimination next to box indicates: "I know where bathroom is, but using it makes me uncomfortable." Respiratory sensitivity signs include: sneezing during/after box use, watery eyes, pawing at nose, avoidance postures (standing at box entrance without entering), shallow breathing near boxes.</p>
        </div>
        
        <div class="section-title">🔬 Silica Dust and Respiratory Health</div>
        <p><strong>Clay Litter Composition:</strong> Most clumping litters use sodium bentonite clay containing crystalline silica. Creates dust particles 2.5-10 micrometers (respirable size - penetrates deep into lungs). OSHA classifies silica dust as respiratory hazard for humans; same applies to cats with smaller lung capacity.</p>
        <p><strong>Respiratory Effects:</strong> Acute exposure causes upper respiratory irritation (sneezing, nasal discharge, watery eyes). Chronic exposure linked to asthma development, chronic bronchitis, pulmonary inflammation. Cats with pre-existing respiratory conditions (asthma, chronic rhinitis) especially vulnerable.</p>
        <p><strong>Feline Asthma:</strong> Affects 1-5% of cats. Dust, smoke, pollen trigger bronchospasm (airway constriction). Symptoms: coughing, wheezing, open-mouth breathing, increased respiratory effort. Litter dust is common asthma trigger requiring dust-free alternatives.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Symptoms should improve within 3-5 days of dust-free litter switch
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Dust-Free Litter Alternatives:</strong></p>
        <p>1. <strong>Paper Pellets:</strong> Yesterday's News, Fresh News - 99% dust-free, made from recycled paper. Pros: virtually no dust, good odor control, softer on paws. Cons: some cats dislike pellet texture, doesn't clump (scoop solid waste, change when urine-soaked).</p>
        <p>2. <strong>Corn-Based:</strong> World's Best Cat Litter - natural corn, low dust, clumping. Pros: familiar texture (similar to clay), flushable, biodegradable. Cons: more expensive than clay, some cats attracted to corn smell (may try eating it).</p>
        <p>3. <strong>Walnut Shells:</strong> Blue Buffalo Naturally Fresh - crushed walnut shells, low dust, clumping. Pros: excellent odor control, natural, lightweight. Cons: darker color (harder to see urine clumps), can track.</p>
        <p>4. <strong>Wheat-Based:</strong> Swheat Scoop - natural wheat, minimal dust, clumping. Pros: biodegradable, similar texture to clay. Cons: yeast smell some cats/owners dislike.</p>
        <p><strong>Transition Protocol:</strong> Mix 75% old litter + 25% new dust-free litter for 3 days, then 50/50 for 3 days, then 25/75 for 3 days, then 100% new litter. Gradual transition prevents texture rejection.</p>
        <p><strong>Environmental:</strong> Clean area around boxes thoroughly to remove accumulated dust. Consider HEPA air purifier near litter area for additional dust control.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> No respiratory symptoms, normal box use within 5 days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If respiratory symptoms persist with dust-free litter:</strong> May indicate feline asthma or chronic rhinitis requiring veterinary evaluation. Schedule respiratory examination including: chest radiographs, bronchoscopy if indicated, asthma medication trial (bronchodilators like albuterol, corticosteroids like prednisolone). Some cats with severe respiratory sensitivity require non-litter alternatives permanently: puppy pads, artificial grass patches, shallow trays with paper towels.</p>
        <p><strong>If cat rejects all dust-free textures:</strong> Try multiple brands sequentially. Texture preference varies. Some cats accept paper pellets but reject corn-based (or vice versa). Patience with gradual transitions increases acceptance. Worst case: maintain clay litter but add HEPA air purifier, increase ventilation, scoop immediately after use to minimize dust exposure duration.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If severe respiratory distress develops:</strong> Open-mouth breathing, rapid breathing (>40 breaths/minute at rest), blue-tinged gums, extreme lethargy = emergency asthma attack requiring immediate veterinary care with oxygen therapy and injectable steroids. Chronic silica dust exposure potentially linked to pulmonary fibrosis in cats (similar to silicosis in humans) - rare but serious. Prevention through dust-free litter is critical for long-term respiratory health.</p>
    `
},

"next_to_box_1_about_a_week_adult_anxious_dust_just_tell_me": {
    title: "Litter Dust - Immediate Switch Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🫁 DUST SENSITIVITY PROTOCOL</div>
        <p><strong>Your cat is avoiding the box because litter dust is irritating their respiratory system. Switch to dust-free litter TODAY.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Respiratory symptoms improve within 3-5 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy dust-free litter TODAY: Yesterday's News (paper pellets) or World's Best (corn-based)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Remove 75% of dusty clay litter, mix in 25% new dust-free litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Vacuum/wipe area around boxes to remove accumulated dust</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Watch for respiratory symptoms: sneezing, watery eyes, coughing</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Gradually increase dust-free ratio over 7-10 days to 100%</span>
        </div>
        
        <div class="section-title">🔄 Best Dust-Free Options</div>
        <p><strong>Yesterday's News:</strong> Paper pellets, virtually zero dust, $15-20 per bag</p>
        <p><strong>World's Best:</strong> Corn-based, clumps like clay, low dust, $20-25 per bag</p>
        <p><strong>Naturally Fresh:</strong> Walnut shells, minimal dust, clumps well, $18-22 per bag</p>
        
        <div class="section-title">⚠️ Call Vet If</div>
        <p>Open-mouth breathing, rapid breathing, extreme coughing, blue gums = emergency asthma attack requiring immediate vet care with oxygen/steroids.</p>
    `
},

"next_to_box_1_about_a_week_adult_anxious_dust_step_by_step": {
    title: "Dust-Free Transition - 10-Day Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Daily Implementation Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Purchase dust-free litter (Yesterday's News, World's Best, or Naturally Fresh)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Evening):</strong> Remove 75% of current dusty litter. Mix in 25% new dust-free litter. Ratio: 75% old / 25% new.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Vacuum and wipe down area around boxes. Remove all accumulated dust.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 2-4:</strong> Monitor for sneezing, coughing, eye watering. Should decrease already.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Change ratio to 50% old / 50% new dust-free litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 5-7:</strong> Cat should be using boxes normally now with reduced respiratory symptoms</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 7:</strong> Change ratio to 25% old / 75% new dust-free litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 10:</strong> Switch to 100% dust-free litter. Discard all remaining dusty litter.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Zero respiratory symptoms, perfect box use by Day 10
        </div>
        
        <div class="section-title">🔄 If Cat Rejects New Texture</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Try different dust-free brand - texture matters more than dust-free property to some cats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Slow transition even more: 10% increments every 3 days instead of 25%</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Set up second box with 100% new litter - give cat choice between transitioning box and fully new box</span>
        </div>
        
        <div class="section-title">⚠️ Veterinary Evaluation Needed If</div>
        <p>Respiratory symptoms persist after 7 days with dust-free litter = may be feline asthma requiring prescription medication (bronchodilators, steroids), not just dust sensitivity. Schedule respiratory examination.</p>
    `
},

// ENVIRONMENTAL 52: CHEMICAL SENSITIVITY - All 3 archetypes

"next_to_box_1_just_started_adult_anxious_chemicals_help_me_understand": {
    title: "Chemical Cleaning Product Sensitivity",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🧪 Chemical Sensitivity Assessment</div>
        <p><strong>Stop using all scented or chemical cleaners near litter area immediately, switch to enzymatic or plain vinegar-water only, and thoroughly rinse boxes to remove residual chemicals.</strong></p>
        
        <div class="why-section">
            <h4>Why cleaning products cause immediate box aversion:</h4>
            <p>Household cleaning products contain volatile organic compounds (VOCs) that are 14x more intense to cats due to their 200 million olfactory receptors vs humans' 5 million. "Just started" timing after litter change suggests owner cleaned boxes with harsh chemicals rather than appropriate cleaners. Common offenders: bleach, ammonia-based products, scented all-purpose cleaners, disinfectants, air fresheners sprayed near boxes. These create: (1) olfactory overwhelm - chemical smell overpowers cat's ability to scent-mark appropriately, (2) respiratory irritation - VOCs irritate nasal passages and lungs, (3) ammonia paradox - ammonia-based cleaners smell like concentrated cat urine to cats, triggering marking behavior OUTSIDE box to compete with "intruder" scent.</p>
        </div>
        
        <div class="section-title">🔬 Toxic Cleaning Products for Cats</div>
        <p><strong>NEVER Use Near Litter Boxes:</strong></p>
        <p><strong>Bleach (Sodium Hypochlorite):</strong> Creates chlorine gas when mixed with acids or ammonia. Causes respiratory burns, can trigger asthma attacks. Cats attracted to bleach smell may try to mark over it, creating dangerous chemical exposure.</p>
        <p><strong>Ammonia-Based Cleaners:</strong> Windex, many glass cleaners. Smell mimics cat urine to feline noses - triggers territorial marking outside box. Creates confusion: "Someone else is using MY box - I need to mark elsewhere."</p>
        <p><strong>Pine/Tea Tree Oil Products:</strong> Pine-Sol, essential oil cleaners. Phenols (chemical in pine oils) are toxic to cats - cannot metabolize them properly. Causes liver damage, neurological symptoms, respiratory distress even from vapor inhalation.</p>
        <p><strong>Scented Products:</strong> Lysol, Febreze, scented all-purpose cleaners. Artificial fragrances contain phthalates and other chemicals overwhelming to cat olfactory system. Creates immediate box aversion.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Chemical aversion can develop after single exposure - prevention essential
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Decontamination:</strong></p>
        <p>1. <strong>Remove Chemical Residue:</strong> Empty all litter boxes completely. Rinse boxes with HOT water only - no soap, no cleaners. Rinse 3-4 times until no chemical smell remains. Air dry completely (24 hours) before refilling.</p>
        <p>2. <strong>Safe Cleaning Protocol Going Forward:</strong></p>
        <p>- <strong>Enzymatic Cleaners:</strong> Nature's Miracle, Simple Solution - break down organic waste without harsh chemicals. Safe for cats, effective odor control.</p>
        <p>- <strong>White Vinegar Solution:</strong> 1:1 white vinegar and water. Natural disinfectant, odor neutralizer, safe for cats. Rinse thoroughly after use.</p>
        <p>- <strong>Baking Soda:</strong> Sprinkle in clean box before adding litter for odor control. Natural, non-toxic.</p>
        <p>- <strong>Hot Water Only:</strong> For routine cleaning between deep cleans. Often sufficient with daily scooping.</p>
        <p>3. <strong>Never Use:</strong> Bleach, ammonia products, pine-based cleaners, scented products, essential oils, phenol-containing disinfectants near litter areas.</p>
        <p>4. <strong>Box Replacement:</strong> If boxes still smell like chemicals after rinsing, plastic has absorbed VOCs. Replace with new boxes entirely ($10-15 investment worth it).</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal box use within 24-48 hours after chemical removal
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If box avoidance persists after decontamination:</strong> Cat may have developed learned aversion association (box = bad smell = avoid). Solutions: (1) Purchase entirely new boxes and place in different location from chemically-cleaned boxes, (2) Add 2-3 additional boxes in other areas giving cat chemical-free alternatives, (3) Use attractive litter additives (Dr. Elsey's Cat Attract) to overcome negative association, (4) Time - some chemical aversions take 1-2 weeks to fade even after chemical removal.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If chemical exposure caused toxicity symptoms:</strong> Vomiting, drooling, difficulty breathing, weakness, seizures = acute chemical poisoning requiring emergency veterinary care. Bring cleaning product label/container to vet for toxin identification. Treatment: decontamination (bathing if skin contact), activated charcoal if ingested, IV fluids, liver support medications, oxygen therapy if respiratory distress. Prevention: NEVER use harsh chemicals in areas cats access. Cat-safe doesn't mean human-safe products diluted - means enzymatic or vinegar-based cat-specific products only.</p>
    `
},

"next_to_box_1_just_started_adult_anxious_chemicals_just_tell_me": {
    title: "Chemical Sensitivity - Immediate Decontamination",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🧪 CHEMICAL CONTAMINATION PROTOCOL</div>
        <p><strong>You used harsh chemicals to clean boxes - cats' sensitive noses can't tolerate this. Rinse boxes thoroughly with plain water TODAY or buy new boxes.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>NEVER USE:</strong> Bleach, ammonia cleaners, Pine-Sol, Lysol, Febreze near litter boxes
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Empty all litter boxes completely - discard all litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Rinse boxes with HOT water only - no soap, no chemicals - rinse 4-5 times</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Smell test: if boxes still smell like chemicals, THROW AWAY and buy new boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Let boxes air dry 24 hours before refilling</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy enzymatic cleaner (Nature's Miracle) - ONLY safe cleaner for boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>NEVER use harsh chemicals again - hot water or enzymatic cleaner only</span>
        </div>
        
        <div class="section-title">🔄 Going Forward</div>
        <p><strong>Safe cleaning options ONLY:</strong></p>
        <p>✅ Hot water only (daily rinse)</p>
        <p>✅ Enzymatic cleaner (Nature's Miracle, Simple Solution)</p>
        <p>✅ White vinegar + water 1:1 (rinse after)</p>
        <p>❌ Bleach, ammonia, Pine-Sol, Lysol, any scented products</p>
        
        <div class="section-title">⚠️ Emergency Signs</div>
        <p>If cat vomiting, drooling, difficulty breathing, weakness after chemical exposure = POISONING = ER immediately. Bring cleaning product bottle to vet.</p>
    `
},

"next_to_box_1_just_started_adult_anxious_chemicals_step_by_step": {
    title: "Chemical Decontamination - Recovery Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Decontamination Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Empty all litter boxes completely. Bag and discard all contaminated litter.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Rinse each box with hot water. No soap. Rinse, rinse, rinse - minimum 4-5 times.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Smell test each box. Still smells like chemicals? Box has absorbed it - throw away.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> If boxes passed smell test, let air dry 24 hours in well-ventilated area.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> If boxes failed smell test, go buy new boxes now ($10-15 each).</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Tomorrow:</strong> Refill clean/new boxes with fresh unscented litter. Place back in original locations.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using boxes normally within 24-48 hours
        </div>
        
        <div class="section-title">📋 Safe Cleaning Protocol (Going Forward)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Scoop waste. Quick rinse with hot water only if needed.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weekly (Complete Change):</strong> Empty box, rinse with hot water OR enzymatic cleaner if available.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weekly:</strong> If using enzymatic cleaner: spray, let sit 5 minutes, rinse thoroughly with plain water.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weekly:</strong> Alternative to enzymatic: white vinegar + water 1:1 ratio. Rinse well after.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Never:</strong> Bleach, ammonia products, Pine-Sol, Lysol, scented sprays anywhere near litter area.</span>
        </div>
        
        <div class="section-title">🔄 If Avoidance Continues (Days 3-7)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat developed chemical aversion - add 2 NEW boxes in completely different locations</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Try Cat Attract litter additive to create positive association</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Give 1-2 weeks for negative association to fade with clean environment</span>
        </div>
        
        <div class="section-title">⚠️ Prevention Forever</div>
        <p><strong>Write this down and post near cleaning supplies:</strong> "LITTER BOXES: Hot water or Nature's Miracle ONLY. NO bleach, NO ammonia, NO scented products EVER." Harsh chemicals create instant, lasting box aversion in sensitive cats. Not worth the risk.</p>
    `
},
// ENVIRONMENTAL 53: FOOD PROXIMITY - All 3 archetypes

"next_to_box_1_several_weeks_adult_confident_food_proximity_help_me_understand": {
    title: "Food/Water Proximity to Litter Box - Instinctual Avoidance",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🍽️ Resource Placement Assessment</div>
        <p><strong>Relocate food and water stations minimum 6+ feet away from all litter boxes immediately to honor cats' evolutionary instinct to separate elimination from food sources.</strong></p>
        
        <div class="why-section">
            <h4>Why food/litter proximity causes box avoidance:</h4>
            <p>Cats have innate evolutionary instinct to avoid eliminating near food sources - prevents contamination of food/water with parasites and bacteria from waste. This instinct developed over millions of years in wild felid populations where food contamination meant death from parasitic infection. "Several weeks" timeline in confident adult suggests recent household rearrangement placed food too close to boxes. Elimination next to (but not IN) box indicates: "I know proper location, but this area feels wrong for elimination." Confident cats maintain house training despite discomfort longer than anxious cats, but eventually biological imperative

 overcomes learned behavior. Threshold distance varies by individual: some cats tolerate 4-6 feet separation, others need 10+ feet or complete room separation.</p>
        </div>
        
        <div class="section-title">🔬 Evolutionary Biology of Resource Separation</div>
        <p><strong>Pathogen Avoidance:</strong> Wild cats never eliminate within 20-50 feet of kill sites or water sources. Prevents fecal-oral transmission of Toxoplasma, roundworms, coccidia, Giardia, bacteria. Domestic cats retain this hardwired instinct despite thousands of years of domestication.</p>
        <p><strong>Olfactory Conflict:</strong> Food smells should signal "safe, desirable area." Elimination smells signal "waste area, avoid." Mixing these signals in same spatial zone creates cognitive dissonance - cat cannot categorize area as safe feeding zone OR appropriate elimination zone, leading to avoidance of both resources.</p>
        <p><strong>Territorial Zoning:</strong> Cats naturally create mental maps dividing territory into: feeding zones, elimination zones, sleeping zones, play zones. Forcing resource overlap violates natural zoning behavior causing stress and behavioral disruption.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal box use within 3-5 days of spatial separation
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Spatial Reorganization:</strong></p>
        <p>1. <strong>Minimum Separation Distance:</strong> Move food/water bowls minimum 6 feet from nearest litter box. Measure with measuring tape if needed - 6 feet is non-negotiable minimum.</p>
        <p>2. <strong>Ideal Separation:</strong> Place food/water in completely different room from any litter box. Kitchen/dining area for food, bathroom/laundry/spare bedroom for litter. Complete spatial separation eliminates ambiguity.</p>
        <p>3. <strong>Vertical Separation Alternative:</strong> If space constraints prevent horizontal separation, use vertical separation - elevated feeding stations (counters, cat trees) with litter boxes on ground level different areas creates psychological distance even in small apartments.</p>
        <p>4. <strong>Multi-Cat Considerations:</strong> With multiple cats, ensure EACH feeding station is 6+ feet from ANY litter box. One cat's food near another cat's box still creates proximity stress.</p>
        <p>5. <strong>Scent Decontamination:</strong> After moving food away, thoroughly clean former food area with enzymatic cleaner to remove food odors that may have transferred to nearby litter zone.</p>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If spatial constraints severe (studio apartment, small space):</strong> Creative solutions: (1) Enclosed litter box furniture (cabinet-style boxes) creates visual/olfactory barrier even if proximity unavoidable, (2) Screen dividers between food and litter areas, (3) Opposite ends of longest room dimension, (4) Consider hallway or closet for litter box if only option, (5) Frequent litter cleaning (3x daily) reduces odor intensity making proximity more tolerable.</p>
        <p><strong>If avoidance persists after separation:</strong> Cat may have developed learned aversion during proximity period. Add 1-2 new boxes in completely different areas of home (far from both food and previous box location). Gives cat fresh start without negative associations. May take 1-2 weeks for learned aversion to extinguish even after spatial issue corrected.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>Rarely escalates</strong> - food/litter proximity issues resolve quickly (2-5 days) once spatial separation achieved. If elimination problems persist beyond 2 weeks after separation, indicates either: (1) Concurrent medical issue developed during proximity period requiring veterinary evaluation, (2) Severe learned aversion requiring extensive behavior modification, or (3) Other environmental stressors (multi-cat conflict, dirty boxes, substrate rejection) overshadowing proximity issue. Systematic evaluation of all potential factors needed.</p>
    `
},

"next_to_box_1_several_weeks_adult_confident_food_proximity_just_tell_me": {
    title: "Food Proximity - Immediate Separation",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🍽️ FOOD/LITTER SEPARATION PROTOCOL</div>
        <p><strong>Your food and litter are too close together - cats have biological instinct to keep these separated. Move food 6+ feet away TODAY.</strong></p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal box use within 3-5 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Measure distance between food bowls and nearest litter box - if <6 feet, too close</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Move food and water bowls to different room entirely (ideal solution)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>OR move bowls minimum 6 feet away from any litter box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Clean former food area with enzymatic cleaner</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Show cat new food location - place cat near bowls so they know where food moved</span>
        </div>
        
        <div class="section-title">🔄 Space Constraints?</div>
        <p><strong>Studio/small apartment:</strong> Place food and litter at opposite ends of room (maximum possible distance), use screen divider between them, or put litter in bathroom/closet separate from main living area.</p>
        
        <div class="section-title">⚠️ This Is Biology</div>
        <p>Not a preference - it's hardwired instinct from millions of years of evolution. Cats won't eliminate near food sources because in nature this spreads disease. Honor the biology, move the resources apart.</p>
    `
},

"next_to_box_1_several_weeks_adult_confident_food_proximity_step_by_step": {
    title: "Food Separation - Reorganization Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Reorganization Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Measure distance from food bowls to nearest litter box. Use measuring tape.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> If distance <6 feet: identify new food location in different room OR 6+ feet away</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Move food and water bowls to new location immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Clean old food area with enzymatic cleaner (remove food scent residue)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> When cat looks for food, gently carry to new location and place near bowls. Do this 2-3x today.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 2-3:</strong> Monitor - cat should find food easily within 24 hours and start using litter box normally</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal box use by Days 3-5
        </div>
        
        <div class="section-title">📋 Verification Steps (Days 4-7)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Measure again - confirm food is 6+ feet from ALL litter boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 5:</strong> Document litter box usage - should see significant improvement</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 6-7:</strong> If still having accidents, may be learned aversion - add new box in third location</span>
        </div>
        
        <div class="section-title">🔄 Small Space Solutions</div>
        <p><strong>If you live in studio or small apartment:</strong></p>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Option 1: Litter in bathroom/closet, food in main room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Option 2: Food and litter at opposite ends of longest room dimension</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Option 3: Use enclosed litter box furniture + room divider screen between resources</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Option 4: Elevated feeding station (counter/shelf) + ground-level litter different area</span>
        </div>
        
        <div class="section-title">⚠️ Prevention Forever</div>
        <p><strong>Rule for life:</strong> Food/water must ALWAYS be 6+ feet from any litter box. If you rearrange furniture, move apartments, add more cats/boxes - always maintain this separation. It's a biological requirement, not a preference.</p>
    `
},

// ENVIRONMENTAL 54: ISOLATED BOX LOCATION - All 3 archetypes

"next_to_box_1_several_weeks_adult_anxious_isolated_help_me_understand": {
    title: "Box Too Isolated - Hidden Location Anxiety",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🏚️ Litter Box Accessibility Assessment</div>
        <p><strong>Relocate all litter boxes from isolated basement/garage locations to main living level in quiet but accessible areas where cat actually spends time.</strong></p>
        
        <div class="why-section">
            <h4>Why isolated box locations cause avoidance:</h4>
            <p>Litter boxes placed in basements, garages, or isolated areas feel unsafe to anxious cats due to: (1) separation from family/territory core - cats are semi-social and want proximity to family even during elimination, (2) dark/scary environments triggering predator anxiety - basements often have furnaces, water heaters, other loud equipment, (3) excessive distance from living areas - if box is 2 flights of stairs away, urgency makes reaching it impossible, (4) isolation anxiety - anxious cats fear being trapped in remote areas without escape routes. "Several weeks" timing suggests boxes have ALWAYS been in these locations, but cat's tolerance has finally broken down. Elimination next to box on main level indicates: "I made the journey to where I THINK box should be (main floor), but actual box is too far away in scary basement." Common in homes where owners prioritize human convenience (hiding box from sight/smell) over cat's psychological needs.</p>
        </div>
        
        <div class="section-title">🔬 Feline Territorial Psychology</div>
        <p><strong>Core Territory:</strong> Cats divide home into core territory (where they sleep/eat/feel safest - usually main living areas near family) and peripheral territory (less frequented areas - basements, garages, attics). Forcing elimination into peripheral territory violates natural behavior patterns.</p>
        <p><strong>Predator Vulnerability:</strong> Elimination position (squatting, distracted, unable to escape quickly) is maximum vulnerability moment. Anxious cats will NOT eliminate in areas where they feel exposed to predator attack (real or imagined). Basement isolation triggers "predator could ambush me" fear response.</p>
        <p><strong>Distance Threshold:</strong> Research shows cats prefer litter boxes within 15-20 feet of primary living areas. Beyond this distance, usage drops 60-80% especially in multi-level homes requiring stair navigation.</p>
        <p><strong>Equipment Noise Phobias:</strong> Basements often house: furnaces (rumbling), water heaters (unexpected banging), washing machines (loud spin cycles), sump pumps (startling activation). Any single scary noise experience creates lasting basement aversion.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal box use within 2-3 days of relocation to main level
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Relocation Protocol:</strong></p>
        <p>1. <strong>Identify Core Territory:</strong> Where does cat spend 80%+ of their time? Living room, master bedroom, home office? These are core territory zones requiring box access.</p>
        <p>2. <strong>Optimal Placement:</strong> Quiet corners of main-level rooms: spare bedroom, home office corner, bathroom (with door always open/removed), laundry room on main level (not basement), large closet with door removed. Key criteria: main level, low traffic but not isolated, quiet but accessible, near where cat naturally roams.</p>
        <p>3. <strong>Privacy vs. Accessibility Balance:</strong> Anxious cats need BOTH privacy (corner placement, facing room entrance to see approaching threats) AND accessibility (easy to reach, multiple escape routes, not trapped in dead end). Corner of spare bedroom facing door = perfect. Basement corner with one staircase exit = terrible.</p>
        <p>4. <strong>Multi-Level Homes:</strong> MUST have boxes on every level cat accesses. Minimum one box per floor. Senior/arthritic cats need boxes on level where they sleep - cannot expect painful stair navigation for elimination.</p>
        <p>5. <strong>Gradual Transition (Optional):</strong> If cat strongly bonded to basement location, can do 2-week transition: Week 1 add new box on main level while keeping basement box, Week 2 remove basement box once main level box consistently used. Most cats, however, immediately prefer accessible main-level boxes.</p>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If main-level placement still creates anxiety:</strong> Some anxious cats need VERY specific placement: (1) Two boxes in different main-level locations giving choice, (2) Privacy screens (furniture, plants) without blocking escape routes, (3) Nightlights along path to boxes if cat navigates at night, (4) Feliway diffuser near new box location to create calm association, (5) Gradual exposure - confine cat to room with new box for 24-48 hours ensuring success before full house access.</p>
        <p><strong>Owner resistance to main-level boxes:</strong> Understanding - humans prefer hiding boxes from sight/smell. Solutions maintaining aesthetics: enclosed litter box furniture (looks like cabinet), decorative screens, placement in guest bathroom rarely used by people, high-quality odor control litter, twice-daily scooping eliminates smell issues. Cat's welfare > human aesthetic preferences.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If relocation insufficient:</strong> May indicate box placement was symptom, not cause. Investigate: (1) Box cleanliness - are they scooped 2x daily?, (2) Multi-cat resource competition even with main-level boxes, (3) Litter texture/scent issues, (4) Medical conditions developing during period of basement box tolerance (arthritis making stairs painful, cognitive decline forgetting basement route). Systematic evaluation needed. However, 85-90% of isolated-box cases resolve completely within 3-5 days of main-level relocation - this is high-success intervention requiring minimal effort beyond owner mindset shift about box visibility.</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_isolated_just_tell_me": {
    title: "Isolated Box - Immediate Main Level Access",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🏚️ ISOLATED BOX PROTOCOL</div>
        <p><strong>Your boxes are in the basement/garage where your cat never goes - move them to main living level TODAY where your cat actually spends time.</strong></p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal box use within 2-3 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Identify where cat spends most time - living room? Bedroom? Office?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Move litter boxes to quiet corner of main-level room TODAY</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Good locations: spare bedroom corner, office corner, main-level bathroom, large closet with door removed</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Bad locations: basement, garage, attic, anywhere requiring stairs or multiple rooms to reach</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Multi-level home: Add box on EVERY floor cat accesses</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Show cat new box location - place cat near box, let them investigate</span>
        </div>
        
        <div class="section-title">🔄 If You're Worried About Smell/Sight</div>
        <p><strong>Solutions maintaining aesthetics:</strong></p>
        <p>✅ Enclosed litter box furniture (looks like cabinet)</p>
        <p>✅ Decorative privacy screens</p>
        <p>✅ Guest bathroom with door always open</p>
        <p>✅ High-quality odor-control litter + scoop 2x daily = no smell</p>
        
        <div class="section-title">⚠️ Cat Welfare > Human Aesthetics</div>
        <p>Your cat can't use a box they're afraid to access. Basement boxes prioritize human convenience over cat's psychological needs. Main-level placement is non-negotiable for anxious cats.</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_isolated_step_by_step": {
    title: "Box Relocation - Accessibility Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Relocation Implementation Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Observe cat for 2 hours. Which rooms do they spend most time in?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Identify quiet corners in those main-level rooms for box placement</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Move existing box from basement/garage to chosen main-level location</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Place box in corner facing room entrance (cat can see approaching people/pets)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> Show cat new location - carry cat to box, let them sniff and investigate</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 1-2:</strong> Monitor usage. Most cats use main-level box immediately with relief.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using main-level box consistently within 48 hours
        </div>
        
        <div class="section-title">📋 Optimization (Days 3-7)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> If multi-level home and cat still having accidents on other floors: add second box on that level</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> If cat seems anxious about box visibility: add decorative screen or privacy furniture (don't block escape routes)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 5-7:</strong> Fine-tune placement based on cat's behavior. If avoiding corner, try different corner with better sight lines.</span>
        </div>
        
        <div class="section-title">🔄 Multi-Level Home Protocol</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Floor 1 (Main):</strong> 1-2 boxes in quiet corners of main living areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Floor 2 (Bedrooms):</strong> 1 box in master bedroom or upstairs bathroom</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Basement:</strong> Only include basement box if cat voluntarily spends time there AND has main-level boxes as primary option</span>
        </div>
        
        <div class="section-title">⚠️ Ongoing Maintenance</div>
        <p><strong>Rule for life:</strong> Boxes must be accessible where cat spends time, not where humans want to hide them. Never move boxes back to basement/isolated areas. If you move to new home, prioritize main-level box placement from Day 1. Accessibility = successful house training.</p>
    `
},

// ENVIRONMENTAL 32: SCENTED LITTER - All 3 archetypes

"next_to_box_1_just_started_adult_confident_scented_help_me_understand": {
    title: "Scented Litter Olfactory Overwhelm",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">👃 Olfactory Sensitivity Assessment</div>
        <p><strong>Replace ALL scented litter with unscented clumping litter immediately and scrub boxes to remove residual fragrance causing sensory overwhelm in cats with 40x more sensitive smell than humans.</strong></p>
        
        <div class="why-section">
            <h4>Why scented litter causes immediate box rejection:</h4>
            <p>Scented litters marketed to humans create olfactory assault on cats' hypersensitive smell receptors. "Just started" timing after litter change confirms causal relationship - confident adult cat had perfect box habits until new scented litter introduced. Cats have 200 million olfactory receptors vs humans' 5 million - scents pleasant to humans are overwhelming/painful to cats. Eliminating next to box indicates: "I know where bathroom is, but the smell inside is unbearable." Common scented litter fragrances: fake floral (lavender, rose), fake citrus (lemon), baby powder, "fresh scent" chemicals. ALL are aversive to cats regardless of how "light" humans perceive them. Natural instinct: cats prefer neutral earth/mineral scents for elimination, not artificial fragrances.</p>
        </div>
        
        <div class="section-title">🔬 Feline Olfactory System Superiority</div>
        <p><strong>Receptor Density:</strong> Cats have 200 million olfactory receptors in nasal epithelium vs humans' 5 million = 40x more sensitive. Detect scent molecules at concentrations 1/10,000th of human detection threshold. What smells "lightly scented" to humans overwhelms cats' sensory processing.</p>
        <p><strong>Vomeronasal Organ:</strong> Cats have additional scent-processing organ (Jacobson's organ) in roof of mouth. Explains "flehmen response" - open-mouth grimacing when encountering strong scents. Processes pheromones and chemical signals humans cannot detect.</p>
        <p><strong>Scent Memory:</strong> Olfactory bulb directly connected to amygdala (emotion center) and hippocampus (memory center). Single negative scent experience creates lasting aversion. One use of scented litter = permanent association "box = bad smell = avoid."</p>
        <p><strong>Chemical Sensitivity:</strong> Many "fresh scent" chemicals (phthalates, synthetic musks, aldehydes) are volatile organic compounds (VOCs) causing respiratory irritation, headaches, nausea in sensitive individuals. Cats more vulnerable than humans to VOC toxicity due to smaller body size and different metabolism.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Replace scented litter within 24 hours for immediate resolution
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Litter Replacement Protocol:</strong></p>
        <p>1. <strong>Remove ALL Scented Litter:</strong> Empty every litter box completely today. Do not try to "use up" remaining scented litter - it's unusable. Bag and discard. Cost of wasted litter ($10-20) worth it to resolve problem immediately.</p>
        <p>2. <strong>Deep Clean Boxes:</strong> Scented litter leaves fragrance residue in box plastic. Scrub thoroughly with hot water and unscented dish soap, OR enzymatic cleaner (Nature's Miracle - ironically, this is one product cats tolerate). Rinse 4-5 times until no fragrance smell remains. If boxes still smell perfumed after washing, plastic has absorbed fragrance - replace boxes entirely.</p>
        <p>3. <strong>Purchase Unscented Litter:</strong> Look for: "Unscented," "Fragrance-free," "No added scent." Avoid: "Fresh scent," "Lavender," "Lemon," "Baby powder," "Spring fresh," "Mountain air" - ALL are scented regardless of marketing claims. Recommended brands: Arm & Hammer Unscented, Tidy Cats Unscented, Dr. Elsey's (specifically formulated to be cat-preferred, completely unscented).</p>
        <p>4. <strong>Refill and Monitor:</strong> Fill boxes 3-4 inches deep with unscented litter. Most cats resume normal box use within 6-24 hours once offensive fragrance removed.</p>
        <p>5. <strong>Never Buy Scented Again:</strong> Scented litter is marketing to humans, not cats. Cats prefer completely neutral mineral/clay/earth scents. Proper scooping (2x daily) eliminates odor better than fragrance masking.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal box use within 24 hours of unscented litter
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If avoidance persists with unscented litter:</strong> Three possibilities: (1) Box still retains fragrance residue - replace boxes entirely with new ones, (2) Cat developed learned aversion during scented exposure - add 1-2 new boxes in different locations for fresh start, takes 3-5 days for negative association to extinguish, (3) Switched to different unscented brand with different texture/composition cat dislikes - not all unscented litters equal. Try Dr. Elsey's Cat Attract if texture rejection suspected (specifically formulated texture cats prefer, includes herbal attractant).</p>
        <p><strong>Odor control without fragrance:</strong> If owner concerned about litter box smell, solutions: (1) Scoop 2-3x daily minimum (removes odor source before it develops), (2) Complete litter change weekly, (3) Baking soda layer under litter (natural odor absorber, unscented), (4) High-quality clumping litter with good odor-trapping properties (many unscented litters excellent at this), (5) Air purifier with activated carbon filter near boxes, (6) Proper ventilation in litter room. Fragrance MASKS smell temporarily while cat suffers - proper cleaning ELIMINATES smell permanently.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>Rarely escalates</strong> - scented litter rejection resolves within 24-48 hours of switching to unscented in 95% of cases. This is one of easiest, fastest litter box fixes available. If problems persist beyond 3-5 days after unscented switch and box replacement: indicates concurrent issue developed during scented exposure period (stress-induced cystitis, medical condition, multi-cat conflict). Requires systematic evaluation of all potential factors. However, pure scented-litter aversion has essentially 100% resolution rate with proper unscented replacement - no escalation needed, just owner education about feline olfactory sensitivity.</p>
    `
},

"next_to_box_1_just_started_adult_confident_scented_just_tell_me": {
    title: "Scented Litter - Emergency Replacement",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">👃 SCENTED LITTER EMERGENCY</div>
        <p><strong>Scented litter is overwhelming your cat's sensitive nose - throw it ALL away TODAY and replace with unscented. Problem will resolve within 24 hours.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Replace litter TODAY - resolution within 24 hours
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Empty ALL litter boxes completely - throw away ALL scented litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Scrub boxes with hot water and unscented soap - rinse 4-5 times</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Smell test: If boxes still smell perfumed, throw boxes away and buy new ones</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy UNSCENTED litter - look for "Unscented" or "Fragrance-Free" on package</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Recommended: Arm & Hammer Unscented, Tidy Cats Unscented, Dr. Elsey's</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Refill boxes with unscented litter 3-4 inches deep</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>NEVER buy scented litter again - it's for humans, not cats</span>
        </div>
        
        <div class="section-title">🔄 Odor Control Without Fragrance</div>
        <p>Worried about smell? Scoop 2-3x daily + weekly complete change = zero odor. Fragrance masks smell while hurting your cat. Proper cleaning eliminates smell completely.</p>
        
        <div class="section-title">⚠️ This Is Simple</div>
        <p>Cats have 40x more sensitive smell than humans. Scented litter marketed to humans is torture for cats. Unscented litter = problem solved within 24 hours. This is one of the easiest fixes.</p>
    `
},

"next_to_box_1_just_started_adult_confident_scented_step_by_step": {
    title: "Scented Litter - 24-Hour Fix Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Replacement Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 1:</strong> Go to store and purchase unscented litter. Must say "Unscented" or "Fragrance-Free."</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 2:</strong> Empty all litter boxes completely. Bag and throw away ALL scented litter.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 2:</strong> Scrub each box with hot water and plain unscented dish soap.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 2:</strong> Rinse boxes thoroughly 4-5 times with hot water only.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 2:</strong> Smell test each box. Still smells perfumed? Throw it away, buy new box.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 3:</strong> Let boxes air dry 30 minutes OR dry with clean towel.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 3:</strong> Fill clean boxes with new unscented litter, 3-4 inches deep.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 4:</strong> Show cat the refreshed boxes. Most cats investigate and use immediately.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using boxes normally within 6-24 hours
        </div>
        
        <div class="section-title">📋 Verification (Days 1-3)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 Evening:</strong> Check for box usage. Most cats use boxes same day once fragrance removed.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Monitor - should see 90%+ normal box use by now</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> If still avoiding boxes: boxes may still have residual fragrance. Replace boxes entirely with new ones.</span>
        </div>
        
        <div class="section-title">🔄 If Avoidance Continues (Days 4-7)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat developed learned aversion - add 1-2 NEW boxes in different locations</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Try Dr. Elsey's Cat Attract litter (unscented + herbal attractant)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Give 5-7 days for negative scent association to fade</span>
        </div>
        
        <div class="section-title">⚠️ Prevention Forever</div>
        <p><strong>Shopping rule:</strong> Only buy litter that explicitly says "Unscented" or "Fragrance-Free." Ignore all marketing about "fresh scent," "lavender calm," "baby powder soft" - these are FOR HUMANS and HURT CATS. Proper daily scooping controls odor better than any fragrance. Write this down: UNSCENTED ONLY.</p>
    `
},

// ENVIRONMENTAL 34: CONSTRUCTION STRESS - All 3 archetypes

"random_places_1_about_a_week_adult_anxious_construction_help_me_understand": {
    title: "Construction Stress - Environmental Chaos Management",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🏗️ Construction Stress Assessment</div>
        <p><strong>Create isolated safe room during construction hours with HEPA air purifier, white noise machine, and all resources while considering temporary boarding during major phases.</strong></p>
        
        <div class="why-section">
            <h4>Why construction causes elimination breakdown:</h4>
            <p>Construction creates multi-sensory assault overwhelming anxious cats: (1) Noise pollution - power tools, hammering, voices create 70-90+ decibel environment (painful for cats with sensitive hearing), (2) Chemical exposure - paint fumes, adhesives, sealants, sawdust contain volatile organic compounds (VOCs) toxic to cats, (3) Territorial invasion - strangers moving through cat's territory triggers extreme stress, (4) Routine destruction - normal pathways blocked, furniture moved, resources relocated. "About a week" timing suggests construction just started. Random elimination indicates complete breakdown of security - cat eliminating wherever they are when panic/urgency strikes because entire environment feels unsafe. This is PTSD-level stress requiring protective intervention, not training.</p>
        </div>
        
        <div class="section-title">🔬 Construction-Related Health Hazards</div>
        <p><strong>Noise Trauma:</strong> Cats hear frequencies 48-85 kHz (humans max 20 kHz). Power tools, hammering create sound levels 70-100 decibels at frequencies painful to feline ears. Causes: anxiety, cortisol elevation, blood pressure spikes, hiding, anorexia, elimination issues. Chronic noise exposure linked to immune suppression, cardiovascular stress.</p>
        <p><strong>VOC Toxicity:</strong> Paint fumes contain toluene, xylene, formaldehyde. Wood stains/varnishes contain petroleum distillates. Adhesives contain acetone, methyl ethyl ketone. Cats more vulnerable to VOC toxicity than humans due to: smaller body size (higher dose per kg), different liver metabolism (cannot process certain chemicals), ground-level living (VOCs heavier than air, concentrate at floor level where cats breathe). Symptoms: respiratory distress, vomiting, lethargy, liver damage, neurological signs.</p>
        <p><strong>Particulate Matter:</strong> Sawdust, drywall dust, insulation fibers create respiratory irritation. Can trigger feline asthma, upper respiratory infections, eye irritation. Particles settle on food/water causing ingestion exposure.</p>
        <p><strong>Psychological Stress:</strong> Stranger invasion + noise + routine disruption = profound anxiety. Cortisol remains elevated 24/7 during construction period. Chronic stress causes: immune suppression (URI, UTI susceptibility), behavioral problems, elimination issues, aggression, depression.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Active construction = toxic environment requiring protective isolation
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Safe Room Protocol:</strong></p>
        <p>1. <strong>Location Selection:</strong> Room farthest from construction activity. Ideally opposite end of house, upstairs if construction on main level (or vice versa). Must have door that closes completely blocking noise/dust.</p>
        <p>2. <strong>Equipment Required:</strong></p>
        <p>- HEPA air purifier (removes VOCs, particulates) - run continuously. Minimum: 3-stage filtration with activated carbon</p>
        <p>- White noise machine OR radio playing soft music - masks construction sounds</p>
        <p>- Blackout curtains if windows face construction (reduces visual stress)</p>
        <p>- Towel under door to block dust infiltration</p>
        <p>3. <strong>Resource Setup:</strong> Litter box, food, water, bed, hiding boxes, toys all in safe room. Cat confined to safe room during active construction hours (typically 8am-5pm). Allow house access during quiet hours (evenings, weekends) if safe.</p>
        <p>4. <strong>Chemical Safety:</strong> Never paint, sand, or use chemicals in safe room or adjacent areas. VOCs travel through ventilation. If entire house being painted: temporary boarding essential.</p>
        <p>5. <strong>Duration Planning:</strong> Brief projects (1-3 days painting): safe room sufficient. Major renovations (2+ weeks demolition, new flooring, extensive work): seriously consider temporary boarding at cattery or trusted friend's home. Cost of boarding ($20-40/day) worth preventing stress-induced illness or permanent behavioral problems.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat calm in safe room, eating normally, using litter box
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If safe room insufficient (cat still distressed):</strong></p>
        <p>1. <strong>Temporary Boarding:</strong> Professional cattery with separate rooms, or trusted friend/family without pets. Better option for major renovations (kitchen remodels, whole-house projects, foundation work). Stress of new environment < stress of construction war zone.</p>
        <p>2. <strong>Medication Support:</strong> Request gabapentin prescription (50-100mg 2-3x daily) for construction duration. Reduces anxiety enough to tolerate safe room confinement. Short-term use (2-4 weeks) safe and often necessary.</p>
        <p>3. <strong>Restrict Construction Hours:</strong> If you're hiring contractors: negotiate quieter hours (10am-3pm only), no weekends, advance notice of especially loud phases. Owner-occupied renovations have more control over timing.</p>
        <p>4. <strong>Sequential Approach:</strong> If possible, complete renovation one room at a time rather than whole-house simultaneously. Allows cat sanctuary space throughout project.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>Emergency signs requiring immediate intervention:</strong> Cat stops eating for 24+ hours (construction stress can trigger hepatic lipidosis), respiratory distress (panting, open-mouth breathing from VOC exposure), extreme hiding with aggression when approached, complete litter box refusal, self-harm behaviors (over-grooming to baldness). If any occur: (1) Remove cat from house immediately to safe location, (2) Emergency vet visit if respiratory or appetite issues, (3) Do not return cat until construction phase complete and house aired out 48+ hours.</p>
        <p><strong>Post-construction recovery:</strong> After construction completes: air out house 48 hours (windows open, fans running), HEPA filter running continuously, clean all surfaces to remove dust. Gradually reintroduce cat to renovated areas over 3-5 days. Some cats develop lasting anxiety about construction workers/strangers requiring months of desensitization. Professional behaviorist consultation if post-construction behavioral problems persist beyond 2-3 weeks.</p>
    `
},

"random_places_1_about_a_week_adult_anxious_construction_just_tell_me": {
    title: "Construction Stress - Emergency Safe Room",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🏗️ CONSTRUCTION EMERGENCY PROTOCOL</div>
        <p><strong>Active construction is toxic hell for cats - create safe room with air purifier and white noise TODAY, or board cat temporarily if major renovation.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Paint fumes, sawdust, and noise are dangerous - cat needs protected space NOW
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Choose room farthest from construction - opposite end of house if possible</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy TODAY: HEPA air purifier ($50-150), white noise machine or radio ($20-30)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Set up safe room: litter box, food, water, bed, hiding box, toys</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Run HEPA purifier 24/7. Turn on white noise machine during construction hours.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Put towel under door to block dust/fumes from entering</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Confine cat to safe room 8am-5pm (construction hours) daily</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Allow house access evenings/weekends if construction not active</span>
        </div>
        
        <div class="section-title">🔄 If Major Renovation (2+ weeks)</div>
        <p><strong>Seriously consider boarding:</strong> Professional cattery or trusted friend's home. $20-40/day boarding < vet bills for stress-induced illness or permanent behavioral damage. Major renovations (kitchen remodel, whole-house project) too intense for safe room alone.</p>
        
        <div class="section-title">⚠️ Emergency Signs</div>
        <p>Stop eating 24+ hours, panting/open-mouth breathing, extreme hiding with aggression = REMOVE CAT FROM HOUSE immediately and see emergency vet. Construction can cause life-threatening stress/toxicity.</p>
    `
},

"random_places_1_about_a_week_adult_anxious_construction_step_by_step": {
    title: "Construction Management - Daily Protection Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Safe Room Setup</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Identify room farthest from construction zone. Must have door that closes.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Purchase HEPA air purifier (minimum $50, 3-stage filtration) and white noise machine</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Move litter box, food, water, bed, toys into safe room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Add cardboard box or cat cave for hiding</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> Plug in air purifier - run on high setting continuously</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 6:</strong> Set up white noise machine near door (masks construction sounds)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 7:</strong> Roll towel and place under door to block dust infiltration</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat eating normally, using box in safe room, showing reduced stress
        </div>
        
        <div class="section-title">📋 Daily Construction Routine</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>7:30am (before construction starts):</strong> Move cat to safe room with treats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>8:00am:</strong> Turn on white noise machine. Close and secure safe room door.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>12:00pm (lunch):</strong> Check on cat through door crack. Refresh food/water if possible without letting cat out.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>5:30pm (after workers leave):</strong> Allow cat out of safe room IF construction complete for day</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening:</strong> Spend quality time with cat - play, treats, attention to counteract day's stress</span>
        </div>
        
        <div class="section-title">📋 Weekend Protocol</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If no construction on weekends: allow full house access for recovery time</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Clean dust from all surfaces before allowing cat access to construction areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Run HEPA purifier in construction zones 24 hours before cat accesses them</span>
        </div>
        
        <div class="section-title">⚠️ Escalation Decision Tree</div>
        <p><strong>Week 1:</strong> If cat adapting well to safe room (eating, using box, not extremely stressed) - continue protocol</p>
        <p><strong>Week 2:</strong> If cat showing severe stress (not eating, hiding constantly, aggressive) - request gabapentin from vet</p>
        <p><strong>Week 3+:</strong> If construction extending beyond 2-3 weeks - seriously consider temporary boarding. Chronic construction stress causes lasting behavioral problems and potential illness.</p>
    `
},

// ENVIRONMENTAL 35: DOG INTRODUCTION - All 3 archetypes

"soft_surfaces_1_just_started_adult_social_dog_help_me_understand": {
    title: "Dog Introduction - Litter Box Access Blocking",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🐕 Dog-Cat Integration Assessment</div>
        <p><strong>Install physical barriers (baby gates with cat doors OR elevated box locations) immediately and implement strict separation protocol for minimum 72 hours before supervised gradual introduction.</strong></p>
        
        <div class="why-section">
            <h4>Why dog introduction causes litter box avoidance:</h4>
            <p>Dogs create multiple litter box access problems for cats: (1) Physical blocking - dogs investigate/guard litter boxes, preventing cat access or creating ambush anxiety, (2) Coprophagia - many dogs eat cat feces (disgusting to humans, normal canine behavior), making cats feel boxes are "contaminated" or unsafe, (3) Territorial stress - sudden introduction of large predator-sized animal into cat's core territory, (4) Chase behavior - dogs' play drive triggers chase response when cats run, reinforcing cat's perception of threat. "Just started" timing after new dog arrival confirms causation. Soft surface seeking in social cats indicates seeking alternate elimination sites away from dog-controlled box areas. This is safety-driven behavior, not spite or dominance.</p>
        </div>
        
        <div class="section-title">🔬 Dog-Cat Behavioral Incompatibility</div>
        <p><strong>Predator-Prey Dynamics:</strong> Despite domestication, cats retain predator wariness. Dogs are larger, louder, more physically imposing. Size differential triggers cat's predator-avoidance instincts especially during vulnerable elimination. Even friendly dogs feel threatening to cats in confined spaces.</p>
        <p><strong>Communication Barrier:</strong> Dogs and cats use opposite body language. Dog play bow = friendly invitation (to dogs), looks like predator crouch (to cats). Dog direct stare = friendly interest (to dogs), threatening challenge (to cats). Wagging tail = happiness (dogs), agitation (cats). Natural communication incompatibility creates constant misunderstanding.</p>
        <p><strong>Space Requirements:</strong> Cats need vertical territory (climbing, elevated perches) unavailable to dogs. Without vertical escape routes, cats feel perpetually cornered. Dogs' ground-level dominance makes floor-level resources (litter boxes) feel inaccessible/unsafe.</p>
        <p><strong>Coprophagia Behavior:</strong> 16-24% of dogs regularly eat feces. Cat feces especially attractive (high protein content from cat's carnivorous diet). Dogs lurking near boxes waiting for "snacks" = cats avoiding boxes entirely. This is normal dog behavior requiring management, not punishment.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Physical barriers within 24 hours, 2-3 weeks for successful integration
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Separation and Barrier Installation:</strong></p>
        <p>1. <strong>Physical Barriers - Option A (Preferred):</strong> Install baby gates with cat doors in doorways to litter box rooms. Cat door size: 6"x6" or 5.5"x7.75" - small enough dogs cannot follow (adjust based on dog size). Allows cat unrestricted box access while completely excluding dog. Cost: $30-60 per gate with cat door.</p>
        <p>2. <strong>Physical Barriers - Option B:</strong> Elevate litter boxes to surfaces dog cannot reach. Place boxes on sturdy tables, counters, shelving units. Add cat stairs/ramps for cat access. Dogs cannot jump/climb = natural barrier. Requires: furniture modification, ramps ($30-50), secure box placement preventing falls.</p>
        <p>3. <strong>Add Boxes in Dog-Free Zones:</strong> Identify rooms where dog never/rarely goes (bedroom with closed door, basement if dog stays main level, spare room). Add 2+ boxes in these safe zones. Gives cat options away from any dog interaction.</p>
        <p>4. <strong>Separation Protocol (First 72 Hours):</strong> Keep dog and cat in separate parts of house with NO visual contact. Feed separately, play separately, completely separate resources. Allows cat to stabilize after initial introduction shock. Too-fast integration causes lasting fear/avoidance.</p>
        <p>5. <strong>Gradual Introduction (Weeks 2-3):</strong> After 72-hour separation: scent swapping (rub towel on each animal, place in other's area), feeding on opposite sides of closed door, visual contact through baby gate only, supervised meetings in neutral space with dog on leash, gradually increase contact duration. Never force interaction.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat accessing boxes freely without dog interference within 1-2 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If barriers insufficient (dog still blocking/stressing cat):</strong></p>
        <p>1. <strong>Permanent Territorial Separation:</strong> Dog lives main level, cat lives upstairs (or vice versa). Baby gates at stairs. Each species has dedicated territory. Interaction only during supervised sessions. Some dog-cat combinations never successfully integrate - permanent separation maintains both animals' welfare.</p>
        <p>2. <strong>Dog Training:</strong> Professional dog trainer to teach: "leave it" command around litter boxes, settle/stay training, impulse control exercises. Dogs CAN learn to ignore litter areas but requires weeks of consistent training. Cost: $200-500 for private training sessions.</p>
        <p>3. <strong>Top-Entry Litter Boxes:</strong> Clevercat or similar - cat enters through hole in top. Dogs cannot access (physically cannot reach, hole too small). Cons: some cats refuse top-entry boxes, difficult for senior/arthritic cats. Try with one box while maintaining traditional boxes as backup.</p>
        <p>4. <strong>Covered Box with Cat Flap:</strong> Large covered box with cat-door flap. Dog cannot easily push through flap (nose doesn't work like paw). Caution: some anxious cats refuse covered boxes - test carefully.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If dog shows predatory behavior toward cat:</strong> Stalking, intense staring, chasing with intent (not play), aggressive lunging = dangerous situation requiring immediate permanent separation. Predatory drift (friendly dog suddenly attacking smaller animal) is real risk especially with high prey-drive breeds (terriers, sight hounds, herding breeds). Signs of predatory drift: dog fixated on cat, not responding to commands, excessive arousal/excitement when cat visible. If suspected: DO NOT allow any contact, consult professional dog behaviorist immediately, consider whether rehoming dog or cat is safer option. Cat's life > owner's desire for multi-species household.</p>
        <p><strong>If cat develops severe fear:</strong> Hiding 24/7, refusing to eat, complete litter box avoidance despite barriers, stress-induced illness (cystitis, URI) = dog-cat integration has failed. Options: permanent total separation, rehoming one animal, anti-anxiety medication for cat (short-term while assessing long-term plan). Some cats never adapt to dog presence - forcing coexistence causes chronic suffering. Ethical responsibility requires honest assessment of both animals' quality of life.</p>
    `
},

"soft_surfaces_1_just_started_adult_social_dog_just_tell_me": {
    title: "Dog Introduction - Emergency Barrier Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🐕 DOG-CAT SEPARATION PROTOCOL</div>
        <p><strong>Your dog is blocking your cat from litter boxes - install baby gates with cat doors TODAY and separate animals for 72 hours minimum.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Barriers within 24 hours, 2-3 weeks for safe integration
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy baby gates with cat doors (6"x6" opening) - install in doorways to litter rooms</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>OR elevate litter boxes to tables/counters dog cannot reach + add cat ramps</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 2 more boxes in rooms where dog never goes (bedroom, spare room)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Separate dog and cat completely for 72 hours - different rooms, no visual contact</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Feed separately, play separately, resources in separate areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>After 72 hours: begin SLOW reintroduction (feeding opposite sides of door, visual through gate only)</span>
        </div>
        
        <div class="section-title">🔄 If Dog Still Blocks Access</div>
        <p>Permanent territorial separation - dog main level, cat upstairs (or reverse). Some dog-cat pairs never integrate. Separation maintains both animals' welfare better than forced coexistence.</p>
        
        <div class="section-title">⚠️ Predatory Behavior = Emergency</div>
        <p>If dog stalks, chases with intensity, or shows predatory fixation on cat = DANGEROUS. Permanent separation required immediately. Some dogs have prey drive incompatible with cats. Cat safety is paramount.</p>
    `
},

"soft_surfaces_1_just_started_adult_social_dog_step_by_step": {
    title: "Dog-Cat Integration - 3-Week Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Separation and Barriers</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Order baby gates with cat doors (Amazon, pet store). Get 2-3 gates.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Completely separate dog and cat to different areas of house. No contact.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Install baby gates when delivered. Place in doorways to litter box rooms.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Test cat door size - cat should go through easily, dog cannot fit</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-4:</strong> Maintain complete separation. Feed on opposite sides of closed door to build positive association.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 5-7:</strong> Scent swapping - rub towel on dog, place in cat's area (and vice versa). No visual contact yet.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using protected boxes normally, both animals calm in separate spaces
        </div>
        
        <div class="section-title">📋 Week 2: Visual Contact Only</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 8-10:</strong> Allow visual contact through baby gate only. Feed on opposite sides of gate.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 11-14:</strong> If both animals calm during visual contact: supervised meeting in neutral room with dog on leash. 5 minutes max. End on positive note.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 11-14:</strong> Watch dog's body language - intense staring, lunging, excessive excitement = TOO MUCH stimulation. Return to separation.</span>
        </div>
        
        <div class="section-title">📋 Week 3: Supervised Interaction</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 15-21:</strong> Gradually increase supervised meeting duration to 10-15 minutes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 15-21:</strong> Dog must remain calm/controlled. Use treats to reward calm behavior.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>End of Week 3:</strong> If both animals comfortable: allow brief unsupervised contact. Maintain baby gates at litter areas permanently.</span>
        </div>
        
        <div class="section-title">⚠️ Signs Integration Isn't Working</div>
        <p><strong>Week 2-3 red flags:</strong> Dog fixated on cat, cat hiding constantly and refusing to eat, any aggressive lunging from dog, cat eliminating from stress despite barriers = integration failing. Options: permanent separation, professional behaviorist consultation, or honest assessment whether multi-species household is viable.</p>
    `
},

// ENVIRONMENTAL 36: NEW CAT INTRODUCTION - All 3 archetypes

"specific_room_2_just_started_adult_social_new_cat_help_me_understand": {
    title: "New Cat Introduction - Territory Establishment Failure",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🐱➕🐱 Multi-Cat Introduction Assessment</div>
        <p><strong>Immediately separate cats completely (different rooms/floors with NO contact) and implement structured reintroduction protocol over 2-4 weeks while adding boxes in each cat's designated territory.</strong></p>
        
        <div class="why-section">
            <h4>Why failed cat introductions cause territorial elimination:</h4>
            <p>Specific room elimination in social cat after new cat arrival indicates territorial stress response - subordinate cat claiming space in only remaining "safe" territory (often owner's bedroom where new cat hasn't been). "Just started" timing confirms failed introduction caused breakdown. Proper cat introductions require 2-4 weeks of gradual, structured protocol. Common owner mistake: "letting them work it out" by placing both cats in same space immediately. Results: territorial warfare, fear conditioning, permanent mutual hostility, elimination problems. Cats are semi-social territorial species - new cats = territorial invasion requiring careful negotiation, not immediate integration. Specific room pattern shows: resident cat or newcomer establishing "this is MY safe zone" through scent marking/elimination. Social cats especially affected - they WANT companionship but need proper introduction protocol to form bonds.</p>
        </div>
        
        <div class="section-title">🔬 Feline Territorial Behavior</div>
        <p><strong>Core vs. Home Territory:</strong> Cats divide space into core territory (sleeping/eating zones - most defended), home territory (general living space), and peripheral territory (edges, less important). New cat introduction throws ALL territorial zones into chaos requiring complete renegotiation.</p>
        <p><strong>Scent Communication:</strong> Cats recognize individuals through scent (pheromones from facial glands, paw pads, urine, feces). Unfamiliar cat scent = intruder alert = territorial defense response. Proper introduction requires scent familiarization BEFORE visual/physical contact.</p>
        <p><strong>Social Hierarchy Establishment:</strong> Unlike dogs (clear pack hierarchy), cats form complex spatial hierarchies. Multiple cats can coexist by time-sharing spaces - "I use living room mornings, you use afternoons." Requires weeks of negotiation. Forced immediate contact prevents natural hierarchy formation.</p>
        <p><strong>Stress-Induced Elimination:</strong> Territorial stress elevates cortisol causing: increased urination frequency (marking territory), avoidance of contested areas, elimination in "safe" rooms where other cat doesn't go. This is territorial communication, not behavioral disorder.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Immediate separation required to prevent permanent hostility formation
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Complete Separation and Structured Reintroduction:</strong></p>
        <p><strong>Phase 1 - Total Separation (Week 1):</strong></p>
        <p>1. Separate cats to completely different areas - different floors or opposite ends of house. ZERO visual/physical/auditory contact.</p>
        <p>2. Each cat gets: own litter boxes (2 per cat minimum), food/water stations, beds, toys, scratching posts. No shared resources initially.</p>
        <p>3. Owner time with EACH cat separately. Pet one cat, wash hands thoroughly, then interact with other cat. Prevents scent transfer during early separation.</p>
        <p>4. Duration: Minimum 7 days. Some cases need 10-14 days if either cat very stressed.</p>
        
        <p><strong>Phase 2 - Scent Swapping (Week 2):</strong></p>
        <p>1. Rub separate towels on each cat (facial glands, sides, paws). Place Cat A's towel in Cat B's area and vice versa.</p>
        <p>2. Feed cats on opposite sides of closed door - builds positive association with other cat's scent (scent = food = good).</p>
        <p>3. Swap spaces - put Cat A in Cat B's room while Cat B goes to Cat A's room. Allows investigation of other cat's scent in safe context.</p>
        <p>4. Watch for relaxed response to scents - eating normally, playing, no hissing at towels. When achieved, progress to Phase 3.</p>
        
        <p><strong>Phase 3 - Visual Contact (Week 3):</strong></p>
        <p>1. Install baby gate or crack door 2 inches allowing visual contact only.</p>
        <p>2. Feed on opposite sides of gate/door. Gradual decrease distance over multiple sessions.</p>
        <p>3. Watch body language: relaxed = good (sitting, slow blinks, ignoring each other). Tense = too fast (hissing, growling, stalking, puffed tails).</p>
        <p>4. If tension: increase distance, slow progression. Never force faster pace than cats comfortable with.</p>
        
        <p><strong>Phase 4 - Supervised Contact (Week 4):</strong></p>
        <p>1. Brief supervised meetings (5-10 minutes) in neutral space. Have treats ready.</p>
        <p>2. Redirect attention to play if tension builds. Feather wands, laser pointers - side-by-side play without direct interaction.</p>
        <p>3. Gradually increase session length over 7-10 days.</p>
        <p>4. When cats ignore each other or briefly investigate without aggression: ready for unsupervised access.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cats coexisting peacefully, both using boxes appropriately within 4-6 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If reintroduction protocol fails:</strong></p>
        <p>1. <strong>Extend Timeline:</strong> Some cats need 6-8 weeks for successful integration. Patience critical - rushing causes permanent failure.</p>
        <p>2. <strong>Feliway Multi-Cat Diffusers:</strong> Install in main living areas. Reduces inter-cat tension through synthetic calming pheromones.</p>
        <p>3. <strong>Resource Multiplication:</strong> Ensure N+1 litter boxes (3 boxes for 2 cats minimum) in separate locations. Add multiple feeding stations (8+ feet apart). Vertical territory (cat trees, shelves) effectively doubles available space.</p>
        <p>4. <strong>Professional Behaviorist:</strong> If reintroduction attempts repeatedly fail after 8+ weeks: veterinary behaviorist consultation for advanced behavior modification protocols.</p>
        <p>5. <strong>Permanent Separation:</strong> Some cat combinations are fundamentally incompatible. If quality of life declining for either cat despite proper protocol: permanent territorial separation (different floors with baby-gated stairs) or rehoming one cat may be most humane option. Not every cat wants/needs feline companionship.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If aggression escalates to fighting:</strong> Biting, fur flying, screaming, injuries = dangerous situation requiring immediate permanent separation and professional intervention. Fighting cats can cause serious injuries (bite abscesses, eye damage, psychological trauma). Never allow fights to continue hoping "they'll work it out." Once fighting establishes, relationship very difficult to repair - may require months of separation with careful reconditioning or permanent separation/rehoming. Prevention through proper initial introduction infinitely easier than repairing damaged relationship. If adopting new cat: ALWAYS do 2-4 week structured introduction regardless of how "friendly" either cat seems initially.</p>
    `
},

"specific_room_2_just_started_adult_social_new_cat_just_tell_me": {
    title: "New Cat Introduction - Emergency Separation",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🐱➕🐱 FAILED INTRODUCTION PROTOCOL</div>
        <p><strong>You introduced cats too fast - separate them completely NOW and start proper 4-week introduction protocol or risk permanent hostility.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Immediate separation prevents permanent mutual hatred
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>RIGHT NOW: Separate cats to different rooms or different floors - ZERO contact</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Each cat gets: 2 litter boxes, food, water, bed, toys in their separate area</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Week 1: Complete separation. Feed on opposite sides of closed door only interaction.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Week 2: Scent swapping - rub towel on each cat, place in other cat's room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Week 3: Visual contact through baby gate or cracked door. Feed on opposite sides.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Week 4: Brief supervised meetings (5-10 min) in neutral space with treats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy Feliway Multi-Cat diffusers - plug in main areas to reduce tension</span>
        </div>
        
        <div class="section-title">🔄 Don't Rush</div>
        <p>Each phase takes 7 days MINIMUM. Some cats need 8-12 weeks total. Rushing = permanent failure. Patience = lifetime friendship.</p>
        
        <div class="section-title">⚠️ If Cats Fighting</div>
        <p>Biting, fur flying, injuries = SEPARATE IMMEDIATELY. Some cats never integrate successfully. Permanent separation or rehoming one cat may be necessary. Cat safety > owner's desire for multi-cat home.</p>
    `
},

"specific_room_2_just_started_adult_social_new_cat_step_by_step": {
    title: "Cat Introduction - 4-Week Structured Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Complete Separation</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Immediately separate cats to different rooms/floors. ZERO visual, physical, or auditory contact.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Set up complete resources for each cat: 2 boxes, food, water, bed, toys, scratching post in separate areas</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 2-3:</strong> Spend quality time with EACH cat separately. Wash hands between interactions.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-5:</strong> Feed cats on opposite sides of closed door. 3 feet from door initially.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 6-7:</strong> If both eating calmly, gradually move food bowls closer to door (decrease by 6 inches daily)</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Both cats eating calmly near closed door with other cat's scent present
        </div>
        
        <div class="section-title">📋 Week 2: Scent Introduction</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> Rub separate clean socks/towels on each cat (cheeks, sides, paws)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> Place Cat A's sock in Cat B's room, Cat B's sock in Cat A's room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 9-10:</strong> Watch reactions. Hissing at sock = normal initially. Should decrease over 48 hours.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 11:</strong> Room swap - put Cat A in Cat B's room while Cat B goes to Cat A's room (cats not meeting, just investigating scent)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 12-14:</strong> Continue feeding on opposite sides of door. By now bowls should be right at door base.</span>
        </div>
        
        <div class="section-title">📋 Week 3: Visual Contact</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 15:</strong> Install baby gate in doorway OR crack door 2 inches - visual contact only, cannot physically reach</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 15-16:</strong> Feed on opposite sides of gate/door. Start 3 feet back from barrier.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 17-21:</strong> Gradually move food closer to barrier (6 inches per day) while monitoring body language</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 17-21:</strong> Good signs: ignoring each other, eating calmly, slow blinks. Bad signs: hissing, growling, stalking, puffed tails.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>If tension:</strong> Increase distance again, slow down progression. Never force faster pace.</span>
        </div>
        
        <div class="section-title">📋 Week 4: Supervised Physical Contact</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 22:</strong> First supervised meeting in neutral room. 5 minutes maximum. Have treats ready.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 23-24:</strong> If Day 22 went well (no hissing/aggression): 10-minute sessions 2x daily</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 23-24:</strong> If Day 22 went well (no hissing/aggression): 10-minute sessions 2x daily</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 25-26:</strong> Increase to 15-20 minute sessions. Engage both cats in side-by-side play (feather wands)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 27-28:</strong> If cats ignoring each other or briefly investigating without tension: allow 30-minute supervised sessions</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 29+:</strong> When cats comfortable in same space for extended periods: begin brief unsupervised access (15 min while you're home)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 5-6:</strong> Gradually increase unsupervised time. Maintain separate safe spaces each cat can retreat to.</span>
        </div>
        
        <div class="section-title">⚠️ Red Flags Requiring Slower Pace</div>
        <p><strong>At ANY phase if you see:</strong> Sustained hissing, growling, stalking, puffed tails, ears flat back, lunging = STOP current phase, return to previous phase for another 3-5 days before trying again.</p>
        <p><strong>Some cats need 8-12 weeks total.</strong> This is normal. Rushing causes permanent failure. Patience creates lifetime bonds.</p>
        
        <div class="section-title">⚠️ When to Abandon Integration</div>
        <p>If after 12 weeks of proper protocol cats still showing aggression toward each other, or if either cat's quality of life severely declining (not eating, hiding constantly, stress-induced illness): may need permanent territorial separation or rehoming one cat. Not all cats want/tolerate feline companionship. That's okay.</p>
    `
},

// ENVIRONMENTAL 37: NEW BABY - All 3 archetypes

"random_places_1_about_a_week_adult_anxious_baby_help_me_understand": {
    title: "New Baby Stress - Household Upheaval Management",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">👶 New Baby Adjustment Assessment</div>
        <p><strong>Create cat-only safe zones away from nursery immediately, maintain pre-baby routines as much as possible, and install barriers preventing nursery access while managing acoustic and schedule disruptions.</strong></p>
        
        <div class="why-section">
            <h4>Why new babies cause elimination breakdown:</h4>
            <p>New baby arrival creates catastrophic household disruption for anxious cats: (1) Acoustic assault - baby crying reaches 100-120 decibels (painful for cats with sensitive hearing 48-85 kHz range), unpredictable screaming triggers constant startle response, (2) Routine destruction - feeding schedules shift, owner attention diverted, sleep disruption affects entire household including cat, (3) Territory invasion - nursery setup, new furniture, baby equipment creates spatial reorganization, (4) Decreased owner interaction - exhausted parents have minimal energy for cat care. "About a week" timing after baby's arrival confirms causation. Random elimination indicates complete environmental destabilization - cat eliminating wherever they are when overwhelmed by chaos. Anxious cats especially vulnerable - require predictability and routine for emotional stability, both completely disrupted by newborn care demands.</p>
        </div>
        
        <div class="section-title">🔬 Feline Acoustic and Social Stress</div>
        <p><strong>Sound Sensitivity:</strong> Cats hear frequencies up to 64 kHz (humans max 20 kHz). Baby crying creates not just volume stress but frequency stress - high-pitched wailing in cat's sensitive hearing range feels like sonic assault. Unlike humans who habituate to baby sounds, cats' predator-prey alert system remains activated - high-pitched cries trigger "prey distress" response causing agitation.</p>
        <p><strong>Social Displacement:</strong> Cats form strong bonds with primary caregivers. New baby suddenly shifts owner attention from cat to infant 24/7. Cats experience this as social rejection - bonded companion suddenly ignoring them creates confusion, anxiety, attention-seeking behaviors, stress-related elimination.</p>
        <p><strong>Routine Disruption Effects:</strong> Cats are crepuscular (most active dawn/dusk) but adapt to owner schedules. Newborn care eliminates all routine - feeding times irregular, sleep schedules destroyed, house constantly active at "wrong" times. Cortisol elevation from chronic unpredictability causes: immune suppression, behavioral problems, elimination issues, appetite changes.</p>
        <p><strong>Territory Reorganization:</strong> Nursery preparation claims significant territory. New furniture, baby equipment (swings, play mats, strollers) block familiar pathways. Cats navigate by mental maps - reorganization creates navigation confusion and territorial insecurity.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Environmental modifications within 24 hours, 2-4 weeks for adjustment
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Cat-Safe Zone Creation:</strong></p>
        <p>1. <strong>Nursery Exclusion:</strong> Install baby gate at nursery door BEFORE baby arrives. Make nursery permanently off-limits to cat. Prevents: cat hair in baby's space, cat sleeping near infant (suffocation concern - unfounded but parental anxiety real), territorial stress from baby "claiming" room.</p>
        <p>2. <strong>Cat Sanctuary Room:</strong> Designate spare bedroom, home office, or master bedroom as cat-only zone. Include: litter box, food/water, bed, hiding boxes, elevated perches, scratching post. Door remains open for cat access but baby never enters. Provides guaranteed escape from household chaos.</p>
        <p>3. <strong>Acoustic Management:</strong> White noise machines in cat's safe room mask baby crying sounds. Close doors between nursery and cat areas during peak crying times (evening colic hours). Consider sound-dampening curtains in nursery to contain noise.</p>
        <p>4. <strong>Routine Maintenance:</strong> Despite exhaustion, maintain cat's schedule: feed at EXACT same times daily (use automatic feeders if needed), 10-minute play session daily (even if exhausted - this is cat's psychological stability requirement), maintain existing sleeping arrangements if cat slept in bedroom (don't suddenly exclude cat).</p>
        <p>5. <strong>Feliway Diffusers:</strong> Install in 2-3 main areas. Synthetic calming pheromones reduce stress response to environmental changes. Not solution alone but helpful supplement.</p>
        <p>6. <strong>Additional Litter Boxes:</strong> Add 2 boxes in quiet areas away from nursery/high-traffic zones. Anxious cats need easily accessible options during stress periods.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat adjusting, elimination normalizing within 3-4 weeks
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If adjustment insufficient after 2-3 weeks:</strong></p>
        <p>1. <strong>Temporary Anti-Anxiety Medication:</strong> Request gabapentin (50-100mg 2-3x daily) from vet for first 4-6 weeks post-baby. Reduces anxiety enough to adapt to new normal. Wean off once household settles.</p>
        <p>2. <strong>Partner Cat Care Division:</strong> Designate one partner as primary cat caregiver. Ensures cat receives consistent attention even when other partner overwhelmed with baby. 10 minutes daily dedicated cat time from designated person.</p>
        <p>3. <strong>Extended Family Help:</strong> If available: grandparent/friend visits specifically to give cat attention while parents focus on baby. Even 15-minute daily play sessions from familiar visitor helps.</p>
        <p>4. <strong>Baby Sleep Schedule Alignment:</strong> Use baby's nap times for cat interaction. When baby sleeps, spend 5-10 minutes with cat before addressing household tasks. Shows cat they still matter.</p>
        <p>5. <strong>Realistic Expectations:</strong> Some elimination issues persist 4-6 weeks post-baby arrival. This is normal adjustment period. Focus on preventing worsening rather than expecting immediate resolution. Most cats adapt fully by 6-8 weeks if given appropriate support.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If cat shows aggression toward baby:</strong> Hissing, swatting near infant, stalking baby = immediate professional intervention required. While extremely rare (cats typically fear babies, not attack), any aggressive displays require: complete separation (baby and cat never in same room), veterinary behaviorist consultation, possibly rehoming cat if aggression persists. Baby safety absolute priority - cannot compromise.</p>
        <p><strong>If cat's health declining:</strong> Not eating for 24+ hours (hepatic lipidosis risk), hiding constantly without emerging, stress-induced illness (cystitis, URI), severe weight loss = cat not adapting, stress overwhelming coping ability. Options: (1) More intensive environmental modifications, (2) Anti-anxiety medication evaluation, (3) Honest assessment whether cat can remain in household - some anxious cats cannot adapt to baby chaos, rehoming to quieter home may be most humane option. Difficult decision but cat's welfare requires consideration alongside family needs.</p>
        <p><strong>Prevention for future babies:</strong> If planning more children: implement baby-prep protocols BEFORE next baby arrives (safe zones established, routine adjustments made gradually, desensitization to baby sounds/equipment). Second babies typically easier - cat already adapted to household baby presence, just needs refresher on safe zones and routine maintenance.</p>
    `
},

"random_places_1_about_a_week_adult_anxious_baby_just_tell_me": {
    title: "New Baby Stress - Immediate Stability Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">👶 BABY CHAOS PROTOCOL</div>
        <p><strong>Your cat is overwhelmed by new baby chaos - create cat-only safe room TODAY and maintain feeding schedule no matter how exhausted you are.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Safe zone setup within 24 hours, 3-4 weeks for adjustment
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Install baby gate at nursery door - make nursery permanently off-limits to cat</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Designate spare bedroom or office as cat-only safe room with all resources</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add litter box, food, water, bed, hiding boxes in cat's safe room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy white noise machine for cat's room - masks baby crying sounds</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Feed cat at EXACT same times daily - use phone alarms to remember</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Spend 10 minutes daily with cat - even if exhausted, this is essential</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 2 more litter boxes in quiet areas away from nursery</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Install Feliway diffusers in 2 main rooms</span>
        </div>
        
        <div class="section-title">🔄 If Still Struggling After 2 Weeks</div>
        <p>Call vet for temporary gabapentin prescription (reduces anxiety during adjustment). Designate one partner as primary cat caregiver for consistency.</p>
        
        <div class="section-title">⚠️ Baby Safety</div>
        <p>Never leave baby and cat together unsupervised. Any cat aggression toward baby (hissing, swatting) = immediate separation and professional consultation. Baby safety is non-negotiable priority.</p>
    `
},

"random_places_1_about_a_week_adult_anxious_baby_step_by_step": {
    title: "New Baby Adjustment - 4-Week Adaptation Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Week 1: Immediate Stabilization</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Install baby gate at nursery entrance. Nursery is permanently off-limits to cat starting now.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Choose room for cat sanctuary - spare bedroom, office, or allow master bedroom as cat retreat</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Set up cat sanctuary: litter box, food/water, bed, hiding box, scratching post, toys</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Purchase white noise machine and Feliway diffusers. Install/activate same day.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Set phone alarms for cat feeding times. Feed at EXACT times despite chaos. Use automatic feeder if needed.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Spend 10 minutes daily with cat during baby's nap times. Non-negotiable even when exhausted.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using safe room, eating normally, reduced accidents by Week 2
        </div>
        
        <div class="section-title">📋 Week 2: Routine Establishment</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Maintain exact feeding schedule. Consistency is cat's stability anchor.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> During baby's afternoon nap: 10-minute play session with cat (feather wand, laser pointer)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 2:</strong> Add 2 additional litter boxes if not done yet - one in cat's safe room, one in quiet corner</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 2:</strong> If accidents persisting: call vet to discuss temporary gabapentin for anxiety</span>
        </div>
        
        <div class="section-title">📋 Week 3: Adjustment Monitoring</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Document litter box usage. Should see 40-60% reduction in accidents by now.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily:</strong> Monitor cat's appetite, hiding behavior, interaction willingness. Improvement = adapting well.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3:</strong> If cat still highly stressed: consider medication, or honest assessment if household too chaotic for this cat</span>
        </div>
        
        <div class="section-title">📋 Week 4: New Normal Establishment</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 4:</strong> By now, elimination should be 80-90% normalized if cat adapting successfully</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 4:</strong> Maintain all established routines - feeding schedule, safe room, daily interaction time</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Ongoing:</strong> Cat's safe room and routine maintenance are PERMANENT, not temporary. New baby chaos lasts months - cat needs sustained support.</span>
        </div>
        
        <div class="section-title">⚠️ Long-Term Reality</div>
        <p><strong>Weeks 5-12:</strong> Most cats fully adapt by 6-8 weeks post-baby. Some need 10-12 weeks. Maintain all protocols throughout adjustment period. As baby develops sleep schedule (around 3-4 months), household stabilizes and cat stress naturally reduces.</p>
        <p><strong>If not adapting after 8 weeks:</strong> Some anxious cats cannot adapt to baby chaos. Requires honest assessment: can modifications be intensified, or is rehoming to quieter home more humane? Difficult decision but cat's wellbeing matters.</p>
    `
},

// ENVIRONMENTAL 38: HOUSEHOLD GUESTS - All 3 archetypes

"random_places_1_just_started_adult_anxious_guests_help_me_understand": {
    title: "Guest Stress - Temporary Territory Invasion",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">👥 Guest-Induced Stress Assessment</div>
        <p><strong>Create isolated guest-free safe room with all cat resources during peak guest activity and maintain normal routines during quiet hours to minimize temporary territorial stress.</strong></p>
        
        <div class="why-section">
            <h4>Why houseguests trigger elimination breakdown:</h4>
            <p>Houseguests create temporary but intense territorial invasion for anxious cats: (1) Unfamiliar humans occupying cat's core territory - strange voices, scents, movements in spaces cat considers "theirs", (2) Routine disruption - mealtimes shift, owner attention diverted to guests, household activity patterns change, (3) Resource access blocking - guests inadvertently block pathways to litter boxes, food, water, safe spaces, (4) Social exhaustion - anxious cats expend enormous energy being hypervigilant around strangers. "Just started" timing with guest arrival confirms causation. Random elimination indicates: stress-driven urgency (eliminating wherever cat is when overwhelmed) or avoidance of guest-occupied areas where boxes located. This is temporary anxiety response requiring protective management, not training. Most cats return to normal within 24-48 hours after guests depart.</p>
        </div>
        
        <div class="section-title">🔬 Feline Territorial Psychology</div>
        <p><strong>Core Territory Defense:</strong> Cats establish core territories (sleeping/eating/grooming areas) within larger home range. Strangers in core territory trigger territorial anxiety even if strangers ignore cat. Physical presence alone = invasion response.</p>
        <p><strong>Scent Contamination:</strong> Guests bring unfamiliar scents (perfumes, detergents, other pets on clothing). Cats process information primarily through smell - household suddenly filled with foreign scents = territorial insecurity. Cat may try to "re-scent" areas by rubbing, scratching, or elimination.</p>
        <p><strong>Social Energy Depletion:</strong> Anxious cats monitoring strangers requires constant vigilance - elevated heart rate, cortisol spike, hypervigilance exhausts cat mentally/physically within hours. Stress-induced urgency or elimination avoidance results from depleted coping capacity.</p>
        <p><strong>Temporary vs. Chronic Stress:</strong> Guest visits = acute temporary stress (hours to days). Different from chronic stress (weeks/months). Cats can tolerate short-term stress elevation if given recovery periods and safe retreat options. Without safe space, temporary stress becomes overwhelming.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Safe room setup before guests arrive, resolution 24-48 hours post-departure
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Guest-Free Safe Room Protocol:</strong></p>
        <p>1. <strong>Pre-Arrival Setup:</strong> Before guests arrive, establish cat sanctuary room (spare bedroom, home office, master bedroom with door closed). Include: litter box, food/water, bed, hiding boxes, toys, scratching post. Make room comfortable - cat may spend majority of guest visit here.</p>
        <p>2. <strong>Confinement During Peak Activity:</strong> During active guest hours (daytime socializing, meal times, evening gatherings), confine cat to safe room. Prevents: forced interaction with strangers, resource access blocking, stress accumulation from constant vigilance. Post sign on door: "Cat room - please do not enter."</p>
        <p>3. <strong>Quiet Hour Access:</strong> During quiet periods (overnight, morning before guests wake, if guests leave house for activities), allow cat access to full house. Allows cat to re-establish territorial scent markers, check familiar areas, use preferred resources. Supervised initially to ensure guests not unexpectedly present.</p>
        <p>4. <strong>Routine Maintenance:</strong> Despite guest disruption, maintain cat's schedule: feed at exact same times (set phone alarms), brief play session daily even if guests present (do this in cat's safe room), maintain sleeping arrangements if cat typically sleeps with owner (allow cat in bedroom at night even if guests visiting).</p>
        <p>5. <strong>Guest Education:</strong> Brief guests: "Cat is anxious, please ignore them. No eye contact, no reaching to pet, no following if cat appears. If cat approaches you, remain still and quiet." Well-meaning guests often exacerbate anxiety by trying to "make friends."</p>
        <p>6. <strong>Duration Planning:</strong> Short visits (1-3 days): safe room protocol sufficient. Extended stays (week+): requires more intensive management - scheduled house access periods, Feliway diffusers, possible anti-anxiety medication consultation.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat calm in safe room during guest stay, normal behavior within 48 hours post-departure
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If safe room protocol insufficient:</strong></p>
        <p>1. <strong>Extended Guest Stays:</strong> Visits longer than 5-7 days may overwhelm even with safe room. Options: rotate house access (guests stay in living areas during day, cat has living room access at night), temporary boarding for cat during extended guest stays (removes stressor entirely), anti-anxiety medication (gabapentin 50-100mg 2-3x daily for guest duration).</p>
        <p>2. <strong>Multiple Guest Situations:</strong> Large gatherings (holidays, parties) create extreme stress. Consider: temporary boarding during event, confine cat to safe room for entire event duration with white noise machine masking party sounds, end-of-event check-in before releasing cat (ensure all guests departed, house quiet).</p>
        <p>3. <strong>Guest Room Conflicts:</strong> If guests sleeping in room normally used as cat's safe space, establish alternate safe room week before arrival. Allow cat to acclimate to new safe space before guests arrive.</p>
        <p>4. <strong>Repeat Visitors:</strong> For guests who visit regularly (in-laws, frequent friends), gradual desensitization possible. First visit: strict safe room protocol. Subsequent visits: gradually decrease confinement duration as cat habituates to specific individuals' presence. Some cats never fully comfortable but tolerance improves with repeated exposure to same familiar guests.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>Rarely escalates</strong> - guest-related stress is temporary by nature. Most cats return to baseline within 24-48 hours post-departure. If elimination issues persist beyond 72 hours after guests leave: may indicate either: (1) Guest visit triggered underlying anxiety disorder requiring broader management, (2) Concurrent medical issue developed during guest stress period (cystitis, UTI), (3) Territory "contamination" - cat perceives home as still "invaded" requiring intensive scent re-establishment through owner interaction, pheromone diffusers, time. If issues persist beyond 1 week post-guest departure, schedule veterinary evaluation to rule out stress-induced medical conditions and consider whether anxiety management protocols needed beyond guest situations.</p>
    `
},

"random_places_1_just_started_adult_anxious_guests_just_tell_me": {
    title: "Guest Stress - Quick Safe Room Setup",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">👥 GUEST INVASION PROTOCOL</div>
        <p><strong>Your cat is stressed by houseguests - create safe room with all resources TODAY and confine cat during peak guest activity. Problem resolves 24-48 hours after guests leave.</strong></p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Temporary stress - resolves within 48 hours post-departure
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Choose room guests won't access - spare bedroom, office, or master bedroom with door closed</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Set up cat safe room: litter box, food, water, bed, hiding box, toys</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Post sign on door: "Cat room - please do not enter"</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Confine cat to safe room during active guest hours (8am-10pm typically)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Allow house access during quiet times (overnight, if guests leave house)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Maintain cat's feeding schedule despite guest chaos - use phone alarms</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Brief guests: "Please ignore cat completely. No eye contact, no petting attempts, no following cat."</span>
        </div>
        
        <div class="section-title">🔄 For Extended Stays (Week+)</div>
        <p>Consider temporary boarding if guests staying 7+ days. Extended guest presence overwhelming even with safe room. Boarding removes stressor entirely.</p>
        
        <div class="section-title">⚠️ This Is Temporary</div>
        <p>Guest stress resolves naturally within 24-48 hours after guests depart. Not a long-term problem - just acute temporary stress requiring brief management. Cat returns to normal quickly once strangers gone.</p>
    `
},

"random_places_1_just_started_adult_anxious_guests_step_by_step": {
    title: "Guest Visit Management - Daily Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Pre-Arrival Preparation</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>2 Days Before Arrival:</strong> Choose room for cat sanctuary - room guests won't need to access</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>1 Day Before Arrival:</strong> Set up safe room completely: litter box, food/water bowls, bed, cardboard hide box, toys, scratching post</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day Before Arrival:</strong> Let cat explore safe room for a few hours. Make it familiar before confinement needed.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day Before Arrival:</strong> Create sign for door: "Cat room - Please do not disturb"</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat calm in safe room, no accidents during guest stay
        </div>
        
        <div class="section-title">📋 During Guest Stay - Daily Routine</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>7:00am (before guests wake):</strong> Release cat from safe room if confined overnight. Allow 30-60 min house exploration.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>8:00am (when guests wake):</strong> Return cat to safe room before guest activity begins</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Morning feeding time:</strong> Feed cat in safe room at normal time. Spend 5 minutes with cat.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Afternoon (if guests leave house):</strong> Optionally allow cat house access during guest absence - supervised only</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening feeding time:</strong> Feed at normal time in safe room. Brief play session (5-10 min).</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>10:00pm (after guests to bed):</strong> If cat normally sleeps with you, allow cat in bedroom overnight. OR keep in safe room if cat comfortable there.</span>
        </div>
        
        <div class="section-title">📋 Post-Departure Recovery</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day guests leave:</strong> After guests depart, allow cat full house access immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 post-departure:</strong> Cat will extensively explore house re-establishing scent markers. This is normal.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 1-2 post-departure:</strong> Return to completely normal routine. Elimination should normalize within 24-48 hours.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3 post-departure:</strong> If still having accidents, may need Feliway diffuser for 7-10 days to help with territorial re-establishment</span>
        </div>
        
        <div class="section-title">⚠️ Extended Stay Modification</div>
        <p><strong>If guests staying 7+ days:</strong> Schedule daily 1-hour house access periods when guests out of house. Prevents cat from feeling permanently displaced. Consider boarding for stays longer than 10 days - extended guest presence can be more stressful than temporary boarding.</p>
    `
},

// ENVIRONMENTAL 40: AUTOMATIC BOX FEAR - All 3 archetypes

"next_to_box_1_just_started_adult_anxious_automatic_help_me_understand": {
    title: "Automatic Litter Box - Mechanism Fear Response",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🤖 Automatic Box Fear Assessment</div>
        <p><strong>Unplug and disable automatic cleaning mechanism immediately, set up traditional open box adjacent to it, and accept that many anxious cats never adapt to automated boxes requiring manual scooping long-term.</strong></p>
        
        <div class="why-section">
            <h4>Why automatic boxes cause immediate fear aversion:</h4>
            <p>Automatic litter boxes create multiple fear triggers for anxious cats: (1) Sudden mechanical movement - rake/rotation starts unexpectedly while cat nearby or immediately after use, startling cat during vulnerable post-elimination moment, (2) Unfamiliar sounds - motors, mechanical parts create noise cats cannot predict or control, (3) Trapped sensation - some automatic boxes have enclosed designs cats perceive as traps especially when mechanism activates, (4) Learned fear - single scary incident (cat in box when mechanism starts, cat investigated box and got startled by sudden movement) creates lasting avoidance. "Just started" timing after automatic box installation confirms causation. Elimination next to box indicates: "I know proper location but terrified to enter that death trap." This is legitimate fear response, not stubbornness or spite. Common brands triggering fear: Litter-Robot (rotating globe motion), automatic rake-style boxes (sudden scraping sound/movement), any box with loud motors.</p>
        </div>
        
        <div class="section-title">🔬 Feline Startle Response and Fear Conditioning</div>
        <p><strong>Predator Hypervigilance:</strong> Cats evolved to detect subtle environmental changes signaling predator presence. Sudden movements or sounds trigger immediate fight-or-flight response - automatic box activation mimics predator ambush. Nervous system cannot distinguish "harmless cleaning mechanism" from "actual threat."</p>
        <p><strong>Classical Conditioning:</strong> Single aversive experience creates lasting association. Cat learns: litter box = unpredictable scary event = avoid box entirely. Unlike gradual habituation (cat slowly accepts new stimulus), sudden fear imprinting creates immediate persistent avoidance requiring extensive counter-conditioning to reverse.</p>
        <p><strong>Temporal Punishment:</strong> If mechanism activates during or immediately after box use, cat associates elimination itself with scary event. Creates double avoidance: afraid of box AND afraid to eliminate because elimination triggers the scary thing. Particularly difficult to reverse.</p>
        <p><strong>Loss of Control:</strong> Anxious cats need environmental predictability. Automatic boxes remove control - cat cannot predict when mechanism activates, cannot prevent activation, cannot escape if trapped when it starts. Learned helplessness develops - "I cannot make environment safe, so I avoid it entirely."</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Disable automatic box within 24 hours, traditional box acceptance within 2-3 days
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate De-Automation Protocol:</strong></p>
        <p>1. <strong>Unplug Automatic Box:</strong> Disable ALL automated functions immediately. Turn off power, disconnect sensors, physically prevent mechanism from operating. Box becomes static, non-moving environment.</p>
        <p>2. <strong>Add Traditional Box:</strong> Place standard open litter box immediately adjacent to disabled automatic box. Use identical litter type. Gives cat safe alternative while remaining in familiar bathroom location.</p>
        <p>3. <strong>Manual Scooping Both Boxes:</strong> Scoop both boxes 2x daily manually. Automatic box now functions as oversized traditional box (expensive but functional if otherwise good box design).</p>
        <p>4. <strong>Observation Period (1 Week):</strong> Monitor which box cat prefers. Most anxious cats immediately switch to traditional box and never return to automatic. Some cats will use disabled automatic box once movement threat removed.</p>
        <p>5. <strong>Gradual Reintroduction Attempt (Optional, Low Success Rate):</strong> If determined to use automation: After 2 weeks successful traditional box use, try reactivating automatic feature on silent/slow mode during times cat not nearby. Set timer delay so mechanism waits 15+ minutes post-use before activating. Success rate: <30% for anxious cats - most remain fearful despite gradual reintroduction.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using traditional box consistently within 2-3 days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If traditional box still avoided (area contamination):</strong> Cat may have generalized fear to entire bathroom location where automatic box located. Solutions: (1) Move traditional box to completely different room/area - clean slate location without scary associations, (2) Use enzyme cleaner (Nature's Miracle) on floor around automatic box area to remove stress pheromones cat deposited during fear episodes, (3) Feliway diffuser near new box location creates calming associations, (4) Time - some location fears take 1-2 weeks to extinguish even after threat removed.</p>
        <p><strong>If owner insists on automation:</strong> Some alternatives anxious cats tolerate better: (1) Timed boxes that activate only at night when cat unlikely to be near (3am-5am activation window), (2) Silent sifting systems (no motors, just manual lift/sift requiring owner action), (3) Top-entry boxes with manual cleaning (different design = no fear association carryover), (4) Reality check: automatic boxes marketed for human convenience, not cat preference. If cat terrorized by automation, manual scooping is non-negotiable for cat's welfare.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If fear generalizes beyond boxes:</strong> Some cats develop severe anxiety around entire bathroom/laundry room where automatic box located, refusing to enter room even with traditional boxes. Indicates trauma-level fear response requiring: (1) Relocation of ALL litter boxes to completely different areas of home, (2) Possible anti-anxiety medication consultation (gabapentin for situational anxiety), (3) Professional behaviorist for systematic desensitization protocol, (4) Realistic assessment - some automatic box fears never fully resolve. Cat's mental health > owner's desire for automated cleaning. Manual scooping 2x daily takes 3 minutes - small price for cat's emotional wellbeing.</p>
        <p><strong>Market reality:</strong> Automatic litter boxes have 30-40% rejection rate across all cats, higher (60-70%) in anxious individuals. Manufacturers don't publicize this. Many returned boxes or relegated to storage. Not cat being "difficult" - design fundamentally incompatible with feline psychology for significant portion of cats. Traditional manual boxes have near-100% acceptance rate when properly maintained. Sometimes old-fashioned methods are best.</p>
    `
},

"next_to_box_1_just_started_adult_anxious_automatic_just_tell_me": {
    title: "Automatic Box Fear - Emergency Manual Reversion",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🤖 AUTOMATIC BOX TERROR PROTOCOL</div>
        <p><strong>Your cat is terrified of the automatic box mechanism - unplug it NOW and set up regular box next to it. Most anxious cats never adapt to automatic boxes.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Traditional box acceptance within 24-48 hours
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>UNPLUG automatic box immediately - disable all automated functions</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy traditional open litter box TODAY - place right next to disabled automatic box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Fill traditional box with same litter type as automatic box used</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Scoop BOTH boxes manually 2x daily - automatic box now just expensive regular box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Watch which box cat prefers over 2-3 days</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Accept reality: Most anxious cats NEVER adapt to automatic boxes. Manual scooping required.</span>
        </div>
        
        <div class="section-title">🔄 If Still Avoiding Area</div>
        <p>Cat may fear entire bathroom now. Move traditional box to completely different room - bedroom, office, different bathroom. Clean slate location without scary memories.</p>
        
        <div class="section-title">⚠️ Expensive Lesson</div>
        <p>Automatic boxes cost $200-700. Many end up in storage because cats refuse them. Manual scooping takes 3 minutes daily. Your cat's mental health > convenience. Accept the L on the purchase, return to traditional boxes permanently.</p>
    `
},

"next_to_box_1_just_started_adult_anxious_automatic_step_by_step": {
    title: "Automatic Box Reversal - 3-Day Reset",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Reversal Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 1:</strong> Unplug automatic litter box. Disable all sensors and automated functions.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 2:</strong> Go buy traditional open litter box (any pet store, $10-20)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 3:</strong> Set up traditional box immediately next to disabled automatic box. Same location, safe alternative.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 3:</strong> Fill traditional box with same litter type. Pour 3-4 inches deep.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 4:</strong> Show cat the new traditional box. Place cat near it, let them investigate.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using traditional box within 24 hours
        </div>
        
        <div class="section-title">📋 Days 1-3: Observation</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Scoop both boxes manually 2x (morning and evening). Watch which box cat uses.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Most cats will use traditional box immediately. Continue manual scooping both boxes.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> If cat exclusively using traditional box: remove automatic box entirely. Donate, sell, or store.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> If cat won't use either box: move traditional box to different room/location away from scary automatic box area</span>
        </div>
        
        <div class="section-title">🔄 If Considering Reintroduction (Low Success)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3:</strong> Only if cat using traditional box perfectly: try reactivating automatic box on slowest/quietest setting</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3:</strong> Set long delay timer - mechanism waits 30+ minutes after use before activating</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3:</strong> Activate only at night (3am-5am) when cat unlikely to be near</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 4:</strong> If cat shows ANY fear (avoiding area, not using box), permanently abandon automation. Manual scooping is final answer.</span>
        </div>
        
        <div class="section-title">⚠️ Reality Check</div>
        <p><strong>Success rate for anxious cat automation reintroduction: <30%.</strong> Most anxious cats never overcome automatic box fear. Manual scooping 2x daily takes 3 minutes total. That's 21 minutes weekly. Less time than one TV show episode. Your cat's mental health is worth 21 minutes weekly. Accept manual scooping as permanent solution.</p>
    `
},

// ENVIRONMENTAL 41: HIGH TRAFFIC - All 3 archetypes

"next_to_box_1_several_weeks_adult_anxious_traffic_help_me_understand": {
    title: "High-Traffic Area Stress - Privacy Need vs. Exposure",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🚶 Box Placement Privacy Assessment</div>
        <p><strong>Relocate ALL litter boxes from high-traffic areas (kitchens, hallways, main living spaces) to quiet, low-traffic locations with good sight lines to room entrances allowing both privacy and security.</strong></p>
        
        <div class="why-section">
            <h4>Why high-traffic box placement causes avoidance:</h4>
            <p>High-traffic areas create constant interruption anxiety for cats during vulnerable elimination: (1) Frequent human/pet movement - family members, dogs, children walking past box repeatedly triggers startle response, (2) Unpredictable interruptions - cat never knows when someone will appear, cannot relax during elimination, (3) Lack of privacy - elimination is vulnerable position requiring perceived safety from observation/ambush, (4) Noise exposure - kitchens (appliances, dishes), hallways (foot traffic, doors), living rooms (TV, conversations) create acoustic stress. "Several weeks" timeline in anxious adult suggests boxes have been in these locations but cat's tolerance finally exhausted. Elimination next to box indicates: "I'm trying to use correct area but cannot tolerate exposure level in this location." Anxious cats need privacy WITHOUT isolation - quiet corners with escape routes, not busy thoroughfares OR isolated basements.</p>
        </div>
        
        <div class="section-title">🔬 Feline Privacy vs. Security Balance</div>
        <p><strong>Vulnerability During Elimination:</strong> Elimination position (squatting, focused on physical process, reduced situational awareness) is maximum vulnerability moment. Wild cats seek locations offering: concealment from predators (privacy), clear sight lines to detect approaching threats (security), multiple escape routes (not trapped). Domestic cats retain these instincts.</p>
        <p><strong>Startle Response Sensitization:</strong> Repeated startle events during elimination create classical conditioning - box becomes associated with unpredictable stress. Each interruption (person walking past, door opening nearby, appliance starting) reinforces association: "Box = being startled = unsafe." Anxious cats highly susceptible to this conditioning.</p>
        <p><strong>Privacy Paradox:</strong> Cats need privacy but NOT complete isolation. High-traffic = too exposed. Isolated basement = too removed from family/resources. Optimal: quiet corner of low-traffic room (spare bedroom, office, guest bathroom), facing room entrance (cat can see approaching people/pets), near but not in main activity centers.</p>
        <p><strong>Individual Variation:</strong> Some confident cats tolerate high-traffic boxes fine. Anxious cats require low-traffic placement. No universal perfect location - must assess individual cat's comfort level and stress responses.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Relocation within 24 hours, acceptance within 2-3 days
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Strategic Relocation Protocol:</strong></p>
        <p>1. <strong>Identify Quiet Locations:</strong> Assess home for low-traffic areas: spare bedrooms (ideal - naturally quiet), home office corners, guest bathrooms (with door always open or removed), main-level laundry room (if quiet - not during appliance operation), large bedroom closets (remove door so not isolated). Avoid: kitchens, main hallways, living rooms during TV hours, near front doors.</p>
        <p>2. <strong>Optimal Placement Within Room:</strong> Place box in corner FACING room entrance - allows cat to see approaching people/pets. Never place box facing wall/corner (cat's back to room = vulnerable, can't see threats approaching). Ensure clear sight lines from box to doorway. Add privacy screens (furniture, plants) to sides/back without blocking escape routes or visibility to entrance.</p>
        <p>3. <strong>Multiple Escape Routes:</strong> Never place box in dead-end locations (back of closets, corners with furniture blocking exit). Cat needs to feel they can quickly leave if threatened. Open floor plans = add furniture partially surrounding box creating "booth" with front open.</p>
        <p>4. <strong>Traffic Pattern Analysis:</strong> Observe household movement for 24 hours. Which areas see <5 trips hourly = low traffic. Which areas see 10+ trips hourly = high traffic avoid. Children's playrooms, kitchen during meal prep, main hallways to bedrooms = always high traffic.</p>
        <p>5. <strong>Gradual vs. Immediate Relocation:</strong> If moving boxes short distance (same room, different corner): immediate full relocation fine. If moving to different room/floor: consider 1-week overlap - keep old box in place while adding new box in better location. Once cat consistently uses new location 3+ days, remove old box. Reduces stress of sudden change.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using relocated boxes without fear/interruption within 3-5 days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If relocated boxes still show avoidance:</strong></p>
        <p>1. <strong>Too Much Privacy:</strong> If moved to very isolated location (basement, far end of house), may have overcorrected. Cat needs proximity to family for security even while wanting quiet. Try: main-level spare bedroom = privacy + proximity balance.</p>
        <p>2. <strong>Privacy Screens:</strong> If good location but still exposed feeling: add decorative folding screens ($30-60) creating visual privacy without blocking escape. Place screen creating three-sided booth with front open to room entrance.</p>
        <p>3. <strong>Multiple Options:</strong> Add 2-3 boxes in different low-traffic locations throughout house. Gives cat choice - some cats prefer bedroom corners, others prefer office spaces. Let cat vote with their usage patterns.</p>
        <p>4. <strong>Nightlights Along Pathways:</strong> If box in quiet area but cat avoids at night (fear of navigating dark hallways), add motion-sensor nightlights creating safe illuminated path from sleeping areas to box locations.</p>
        <p>5. <strong>Feliway Diffusers:</strong> Near new box locations for 2 weeks - creates calming associations with relocated areas. Helps anxious cats accept change faster.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>Rarely escalates</strong> - traffic-related stress resolves quickly with appropriate relocation in 90% of cases. If avoidance persists beyond 1 week after relocation to genuinely quiet locations: indicates either: (1) Concurrent medical issue developed during high-traffic stress period requiring veterinary evaluation, (2) Learned aversion so strong that location change alone insufficient - may need completely new boxes in new areas (cat associates old boxes with stress regardless of location), (3) Other environmental stressors overshadowing traffic issue (multi-cat conflict, substrate rejection, cleaning product issues). Systematic evaluation needed. However, most cats show immediate preference for properly relocated boxes - relief visible in relaxed body language during box use (no head-checking, no rushed elimination, comfortable time spent in box).</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_traffic_just_tell_me": {
    title: "High Traffic - Immediate Quiet Relocation",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🚶 HIGH TRAFFIC BOX PROTOCOL</div>
        <p><strong>Your boxes are in busy areas where cat gets constantly interrupted - move them to quiet room TODAY. Problem solves within 2-3 days.</strong></p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Relocation today, normal use within 2-3 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Identify where boxes are now - kitchen? Hallway? Living room? These are BAD locations.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Choose quiet low-traffic room: spare bedroom, office, guest bathroom (door open), bedroom closet (door removed)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Move boxes to corner of quiet room FACING room entrance (not facing wall)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Ensure clear sight lines - cat can see doorway from box position</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Show cat new location - carry to room, place near box, let investigate</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If moving far distance: keep old box for 3 days while cat adjusts to new location, then remove old box</span>
        </div>
        
        <div class="section-title">🔄 Good vs. Bad Locations</div>
        <p><strong>GOOD:</strong> Spare bedroom corner, office corner, guest bathroom, main bedroom (if quiet)</p>
        <p><strong>BAD:</strong> Kitchen, main hallways, living room during TV time, near front door, laundry during washer operation</p>
        
        <div class="section-title">⚠️ Balance Privacy + Proximity</div>
        <p>Don't overcorrect to isolated basement. Cat needs quiet but NOT complete isolation from family. Quiet main-level room = perfect balance.</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_traffic_step_by_step": {
    title: "Traffic Reduction - Relocation Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Relocation Assessment and Planning</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Document current box locations and traffic levels (count people walking past in 1 hour)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Survey home for quiet areas - spare rooms, offices, guest bathrooms, bedroom corners</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Count traffic in potential locations (should be <5 trips/hour to qualify as low-traffic)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Choose best location: low traffic + main level + faces room entrance + near cat's usual areas</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using new location comfortably within 3 days
        </div>
        
        <div class="section-title">📋 Relocation Execution</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Morning):</strong> If moving to adjacent room: relocate boxes immediately to new corner</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Morning):</strong> If moving to different floor/distant room: add NEW boxes in quiet location, keep old boxes temporarily</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Afternoon):</strong> Place boxes in corner FACING room entrance - never facing wall</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Evening):</strong> Show cat new box location - carry cat to room, place near box, allow investigation</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 2-3:</strong> Monitor which boxes cat uses. Should strongly prefer quiet new location.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> If cat using new location consistently: remove old high-traffic boxes</span>
        </div>
        
        <div class="section-title">📋 Optimization (Days 5-7)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 5:</strong> Observe cat's body language during box use - relaxed? or still checking over shoulder?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 6:</strong> If still anxious: add privacy screen to sides (leave front open to entrance)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 7:</strong> If perfect usage: success! Maintain this location permanently.</span>
        </div>
        
        <div class="section-title">⚠️ Troubleshooting</div>
        <p><strong>If cat still avoiding after 1 week:</strong> Location may be TOO isolated (basement, far from family). Try main-level room closer to household activity but still quiet. Balance is: low traffic + proximity to family + privacy + escape routes.</p>
    `
},

// ENVIRONMENTAL 42: APPLIANCE NOISE - All 3 archetypes

"next_to_box_1_about_a_week_adult_anxious_appliance_help_me_understand": {
    title: "Appliance Noise Phobia - Sound-Triggered Fear",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🔊 Noise Phobia Assessment Protocol</div>
        <p><strong>Immediately relocate litter boxes away from laundry room/noisy appliance areas to quiet bedroom or office location, and implement noise desensitization protocol if appliance proximity unavoidable.</strong></p>
        
        <div class="why-section">
            <h4>Why appliance noise creates immediate box avoidance:</h4>
            <p>Household appliances create sudden loud noises triggering acute fear response in anxious cats: (1) Startle trauma - washer/dryer spin cycles, furnace ignition, water heater banging create 70-90+ decibel sounds without warning while cat in vulnerable elimination position, (2) Unpredictability - cat cannot predict when appliance will activate, cannot control timing, creates constant hypervigilance in appliance vicinity, (3) Vibration component - appliances create floor vibrations cats feel through paws during box use, adds tactile stress to acoustic stress, (4) Classical conditioning - single traumatic appliance-startle during elimination creates lasting box-area avoidance. "About a week" timing suggests recent appliance noise scared cat during box use, immediate association formed. Elimination next to box indicates: "I remember this is correct location but terrified to enter the danger zone where loud scary thing happens." Common triggers: washer/dryer (laundry rooms typical box locations), furnace (basement boxes), water heater (utility room boxes), HVAC startups (boxes near vents).</p>
        </div>
        
        <div class="section-title">🔬 Acoustic Trauma and Fear Conditioning</div>
        <p><strong>Feline Hearing Sensitivity:</strong> Cats hear 48-85 kHz frequency range (humans max 20 kHz). Appliance sounds contain high-frequency components painful to cats but inaudible/tolerable to humans. Washer spin cycle, furnace rumble feel louder/more aversive to cats than humans perceive.</p>
        <p><strong>Single-Event Conditioning:</strong> Unlike gradual habituation (repeated exposure reduces response), single acoustic trauma during vulnerable moment creates immediate lasting association. One washer spin cycle starting mid-elimination = permanent "box area = scary loud noise = avoid" even if appliance rarely runs.</p>
        <p><strong>Temporal Pairing:</strong> If appliance noise occurred during or immediately after elimination, cat associates elimination behavior itself with trauma. Creates double-learning: avoid location AND avoid elimination action that triggered scary event. Particularly difficult to reverse without professional intervention.</p>
        <p><strong>Generalization:</strong> Fear can generalize from specific appliance to entire room, all mechanical sounds, or even similar-sounding stimuli (dishwasher sounds may trigger fear originally conditioned to washer). Anxious cats prone to fear generalization requiring careful desensitization.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Relocation within 24 hours, acceptance 2-3 days OR desensitization 4-6 weeks
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Relocation Protocol:</strong></p>
        <p>1. <strong>Move Boxes Away From Appliances:</strong> Relocate ALL boxes from laundry rooms, utility rooms, near furnaces/water heaters to: spare bedroom, home office, main bathroom (if no appliances), bedroom closets (quiet, no mechanical equipment). Distance required: minimum 15-20 feet from appliance OR different room entirely with closed door blocking sound transmission.</p>
        <p>2. <strong>Sound Mapping:</strong> Test new location during appliance operation. Run washer/dryer, listen for furnace, test water heater. If appliance sound audible in new box location, find quieter area. Goal: box location where appliance sounds completely inaudible or barely perceptible.</p>
        <p>3. <strong>Immediate Implementation:</strong> Don't attempt gradual transition from scary location. Remove boxes from appliance area today, set up in quiet location, show cat new area. Most cats immediately prefer safe quiet location over traumatic loud area.</p>
        <p>4. <strong>Appliance Scheduling (If Possible):</strong> Run noisy appliances only when cat in different area of house. Laundry during work hours if cat sleeps in bedroom. Overnight dishwasher cycles. Reduces overall household noise stress even with relocated boxes.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using relocated boxes confidently within 2-3 days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If relocation insufficient (fear generalized to entire house):</strong></p>
        <p>1. <strong>Systematic Desensitization:</strong> Professional behaviorist-designed protocol: Record appliance sounds, play at very low volume (barely audible) near new box location during cat's positive experiences (meal times, play), gradually increase volume over 4-6 weeks until cat comfortable with actual appliance sounds. Success rate: 60-70% with patient implementation.</p>
        <p>2. <strong>Counter-Conditioning:</strong> Pair appliance sounds with highly positive experiences. Every time appliance runs: immediately give cat favorite treats, engage in play, offer special food. Creates new association: appliance sound = good things happen. Requires consistent implementation every single time appliance operates for 3-4 weeks.</p>
        <p>3. <strong>Medication Support:</strong> For severe phobias: gabapentin (50-100mg) given 1-2 hours before planned appliance use reduces anxiety enough to tolerate sounds. Allows cat to use boxes during appliance operation without panic. Wean off once desensitization successful or once relocated boxes established as safe.</p>
        <p>4. <strong>White Noise Masking:</strong> Install white noise machine in new box location. Creates consistent background sound masking unpredictable household noises including distant appliances. Some cats find white noise security-enhancing.</p>
        <p>5. <strong>Reality Assessment:</strong> If cat remains terrified despite relocation + desensitization attempts: may need to accept appliance phobia as permanent. Maintain boxes in quietest possible locations, never run appliances when cat might need box access (during typical elimination times: morning, evening, post-meal). Some phobias never fully resolve - management > cure.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If noise phobia generalizes to all mechanical sounds:</strong> Some cats develop severe noise phobias affecting quality of life beyond litter boxes - hiding constantly, refusing to eat when refrigerator hums, panic at HVAC cycling. Indicates severe anxiety disorder requiring: (1) Veterinary behavioral consultation for comprehensive anxiety management, (2) Daily anti-anxiety medication (fluoxetine long-term, gabapentin as-needed), (3) Possible environmental modifications (sound-dampening materials, quieter appliances if replacing), (4) Realistic quality of life assessment - if cat's fear so severe they cannot function in normal household, may need specialized quiet home environment or consideration of whether current environment sustainable for this cat's needs. Prevention through careful box placement away from appliances (never in laundry rooms for anxious cats) prevents most cases. Once phobia established, much harder to resolve than prevent.</p>
    `
},

"next_to_box_1_about_a_week_adult_anxious_appliance_just_tell_me": {
    title: "Appliance Noise - Emergency Quiet Zone",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🔊 APPLIANCE TERROR PROTOCOL</div>
        <p><strong>Washer/dryer or other appliance scared your cat - move boxes to quiet bedroom or office TODAY, away from all noisy equipment.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Relocation today, normal use within 2-3 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Identify appliance that scared cat - washer/dryer? Furnace? Water heater?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Move ALL boxes away from laundry room/utility room/basement with appliances</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Relocate to quiet room: spare bedroom, office, main bathroom (if no appliances)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Test new location: run appliance, check if sound audible in new box area. If yes, find quieter spot.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Show cat new location immediately - carry to room, place near box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Run appliances only when cat in different part of house if possible</span>
        </div>
        
        <div class="section-title">🔄 If Still Fearful</div>
        <p>Some cats develop severe appliance phobias needing medication (gabapentin before appliance use) or professional desensitization training. Call vet if cat still terrified after relocation.</p>
        
        <div class="section-title">⚠️ Prevention</div>
        <p>NEVER place litter boxes in laundry rooms for anxious cats. Washer/dryer spin cycles are too loud and unpredictable. Quiet bedroom/office locations prevent these phobias from developing.</p>
    `
},

"next_to_box_1_about_a_week_adult_anxious_appliance_step_by_step": {
    title: "Appliance Noise - Relocation and Recovery",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Relocation Plan</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Identify which appliance scared cat (washer, dryer, furnace, water heater, dishwasher)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Survey home for rooms with NO loud appliances - bedrooms, office, bathrooms without vent fans</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Choose new box location far from appliances (different room + closed door blocking sound ideal)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Move boxes to new quiet location immediately - no gradual transition needed</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> Test new location - have someone run scary appliance while you check sound level in new box room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 6:</strong> If appliance sound audible in new location: find even quieter room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Evening:</strong> Show cat new box location - carry to room, place near box, let investigate</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using new quiet location confidently within 2-3 days
        </div>
        
        <div class="section-title">📋 Days 1-3: Monitoring</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Most cats immediately prefer quiet location. Monitor first box use - should seem relaxed.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Run appliances at normal times. Cat should remain calm in quiet box area.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> If using new location perfectly: success! Keep boxes here permanently.</span>
        </div>
        
        <div class="section-title">🔄 If Fear Persists (Week 2)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> If cat still fearful despite quiet location: fear may have generalized to all sounds</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 9:</strong> Call vet for gabapentin prescription (50-100mg before appliance use times)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 10-14:</strong> Consider white noise machine in box room to mask distant sounds</span>
        </div>
        
        <div class="section-title">⚠️ Severe Phobia Management</div>
        <p><strong>If cat won't use boxes even in quietest location:</strong> May need professional behaviorist for systematic desensitization protocol (4-6 weeks of gradual sound exposure paired with positive experiences). Some severe phobias require long-term anti-anxiety medication. Schedule veterinary behavioral consultation if problem persists beyond 2 weeks.</p>
    `
},

// ENVIRONMENTAL 43: BOX TOO SMALL - All 3 archetypes

"next_to_box_1_several_weeks_adult_confident_size_help_me_understand": {
    title: "Undersized Litter Box - Physical Constraint Issue",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">📏 Litter Box Size Assessment</div>
        <p><strong>Replace undersized boxes immediately with boxes measuring 1.5x cat's nose-to-tail-base length, using large storage bins for large cats if commercial boxes inadequate.</strong></p>
        
        <div class="why-section">
            <h4>Why undersized boxes cause box-adjacent elimination:</h4>
            <p>Cats require adequate space to enter, turn around, position properly, dig, cover waste, and exit comfortably. "Several weeks" pattern in confident adult cat suggests: (1) Cat outgrew kitten-sized box but owner didn't upsize, (2) Large-breed cat (Maine Coon, Ragdoll, Norwegian Forest) never had appropriately sized box, (3) Recent weight gain made previously adequate box too small, (4) Standard commercial boxes too small for average adult cats (most sold boxes 18"x14" - inadequate for 10+ lb cats). Elimination directly next to box indicates: "I know this is the correct place, but physically cannot use this tiny container properly." Confident cats maintain appropriate location targeting despite physical limitations. This is spatial constraint problem, not behavioral issue. Standard rule: box should be 1.5x cat's body length (nose to base of tail, not including tail). For 12-inch cat: 18-inch box minimum. For 18-inch cat (large breeds): 27-inch box needed - most commercial boxes inadequate requiring creative solutions.</p>
        </div>
        
        <div class="section-title">🔬 Feline Elimination Spatial Requirements</div>
        <p><strong>Turning Radius:</strong> Cats need sufficient space to enter, turn 180-360 degrees, position for elimination, dig before/after, and exit without contorting bodies. Insufficient turning radius creates frustration - cat may start elimination in box but finish outside because cannot position properly.</p>
        <p><strong>Digging Behavior:</strong> Natural feline instinct includes pre-elimination digging (creating depression/latrine), post-elimination covering (burying waste). Requires room to move paws freely without hitting box walls. Boxes too narrow restrict digging behavior - cat may dig outside box where more space available.</p>
        <p><strong>Perching vs. Full Entry:</strong> Undersized boxes force cats to perch on edge rather than fully entering - creates precarious balance, potential for falling, spillage over sides, incomplete coverage. Cat naturally seeks nearby level surface offering more stability.</p>
        <p><strong>Cleanliness Maintenance:</strong> Cats instinctively avoid stepping in waste. Small boxes fill up quickly, leaving insufficient clean area for cat to position without paw contact with waste. Cat eliminates adjacent to box seeking clean surface.</p>
        <p><strong>Size Guidelines by Weight:</strong>
        - 8-10 lbs: 18"x15" minimum
        - 10-15 lbs: 22"x18" minimum (most adult cats)
        - 15-20 lbs: 24"x20" minimum (large cats)
        - 20+ lbs: 28"x22" or larger (giant breeds)</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Replace boxes within 24 hours, acceptance immediately
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Proper Box Sizing Protocol:</strong></p>
        <p>1. <strong>Measure Cat:</strong> Use soft measuring tape. Measure from nose tip to base of tail (where tail attaches to body - do NOT include tail length). Record length in inches.</p>
        <p>2. <strong>Calculate Required Size:</strong> Multiply cat length by 1.5. Example: 16-inch cat needs 24-inch box minimum. Round UP not down.</p>
        <p>3. <strong>Commercial Box Options:</strong>
        - Standard boxes (18"x14"): Only suitable for small cats <10 lbs or kittens
        - Large boxes (22"x18"): Most adult cats 10-15 lbs
        - Extra-large boxes (24"x20"): Large cats 15-20 lbs
        - Giant boxes (rare, expensive): 20+ lb cats
        Most pet stores stock only small/standard - must seek specialty retailers for truly large boxes.</p>
        <p>4. <strong>Storage Bin Alternative (Highly Recommended for Large Cats):</strong>
        - Purchase large plastic storage bins (Sterilite, Rubbermaid)
        - Sizes: 30-40 quart bins = 24"x16", 50-60 quart = 28"x18", 66+ quart = 30"x20"
        - Cost: $8-15 vs $30-50 for specialty giant boxes
        - Modification: Drill 6-8 drainage holes in bottom (⅜" bit) for urine drainage
        - Entry: Use as-is (high sides - cut entrance if needed for seniors), or cut one short side down to 3-4 inches for easy access
        - Advantages: massive space, cheap, customizable, readily available</p>
        <p>5. <strong>Immediate Implementation:</strong> Set up properly sized box next to undersized box. Most cats immediately prefer spacious option. Remove undersized box after 2-3 days successful large box usage.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using appropriately sized box immediately with visible comfort
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If standard large boxes still insufficient:</strong></p>
        <p>1. <strong>Under-Bed Storage Containers:</strong> Extra shallow, extra wide. Dimensions 36"x18"x6" - perfect for giant cats, senior cats needing low entry, cats who prefer sprawling vs. squatting. Cost: $15-25, available at Target, Walmart, Container Store.</p>
        <p>2. <strong>Cement Mixing Tubs:</strong> Available at hardware stores. Dimensions 36"x24"x8" - industrial-grade, huge capacity, virtually indestructible. Cost: $10-20. Downside: utilitarian appearance (can disguise with furniture).</p>
        <p>3. <strong>Custom Built Solutions:</strong> For extreme cases (25+ lb cats, mobility issues requiring ramps): plywood box construction custom-sized to cat's needs. Requires carpentry skills but provides perfect fit. Line interior with pond liner for waterproofing.</p>
        <p>4. <strong>Multiple Medium Boxes:</strong> If space constraints prevent single large box: provide 2-3 medium boxes in close proximity. Allows cat to spread elimination across multiple containers achieving needed total space. Less ideal than single large box but workable compromise.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>Rarely escalates</strong> - box sizing issues resolve immediately upon provision of adequately sized container. If cat continues eliminating adjacent to properly sized box: indicates either: (1) Learned preference for specific location from weeks of forced adjacent elimination - add enzyme cleaner to floor area, may take 5-7 days to break habit, (2) Concurrent issues beyond size (substrate rejection, location problems, cleanliness dissatisfaction), (3) Medical issues causing urgency where even proper box cannot be reached in time. Systematic evaluation needed. However, 95%+ of pure size-constraint cases resolve within 24-48 hours of appropriate box provision - dramatic immediate preference visible. Many owners shocked at how enthusiastically cat uses properly sized box after months/years of inadequate containers. Common owner testimony: "I had no idea box was too small - cat immediately used new giant box and hasn't had accident since."</p>
        <p><strong>Prevention:</strong> When acquiring cats: research adult size before buying boxes. Maine Coons, Ragdolls, Norwegian Forest, Savannahs reach 18-25+ lbs requiring jumbo boxes from start. Don't assume standard boxes adequate. When kitten grows: upsize boxes at 6-9 months as cat approaches adult size. Annual measurement recommended - weight gain, aging body changes may require periodic upsizing throughout cat's life.</p>
    `
},

"next_to_box_1_several_weeks_adult_confident_size_just_tell_me": {
    title: "Undersized Box - Immediate Upsize",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">📏 BOX TOO SMALL PROTOCOL</div>
        <p><strong>Your box is too small for your cat - buy storage bin or jumbo box TODAY. Problem solves immediately.</strong></p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> New box today, immediate acceptance
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Measure cat: nose to base of tail (not including tail itself)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Multiply by 1.5 - this is minimum box length needed</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Go to store TODAY - buy large plastic storage bin (30-60 quart size)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Drill 6-8 drainage holes in bottom (⅜" bit)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Optional: Cut one short side down to 3-4" for easy entry</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Fill with litter 3-4" deep, place next to old undersized box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat will immediately prefer large box - remove small box after 2 days</span>
        </div>
        
        <div class="section-title">🔄 Quick Size Guide</div>
        <p><strong>Cat 10-15 lbs:</strong> 22"+ box (most adults)</p>
        <p><strong>Cat 15-20 lbs:</strong> 24"+ box (large breeds)</p>
        <p><strong>Cat 20+ lbs:</strong> 28"+ box (use storage bins - easier to find)</p>
        
        <div class="section-title">⚠️ This Is Simple</div>
        <p>Box too small = cat physically cannot use it properly. Bigger box = problem solved. Storage bins from Target/Walmart work better and cheaper than expensive "jumbo" pet boxes. Done.</p>
    `
},

"next_to_box_1_several_weeks_adult_confident_size_step_by_step": {
    title: "Box Sizing - Measurement and Replacement",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Sizing Assessment Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Get soft measuring tape (fabric tape or string + ruler)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Measure cat from nose tip to tail base (where tail meets body). Record in inches.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Multiply measurement by 1.5. Example: 16" cat × 1.5 = 24" minimum box length</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Measure current box length. Compare to required size calculated above.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> If current box smaller than required: BOX TOO SMALL confirmed. Replacement needed.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using properly sized box with obvious comfort
        </div>
        
        <div class="section-title">📋 Box Replacement Protocol</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 6:</strong> Go to Target, Walmart, or hardware store. Go to storage bin aisle.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 7:</strong> Choose bin based on cat size: 40-50 quart for 10-15 lb cats, 60-70 quart for 15-20 lb cats, 80+ quart for 20+ lb cats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 8:</strong> Purchase bin ($8-15), bring home</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 9:</strong> Drill 6-8 drainage holes in bin bottom using ⅜" drill bit</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 10:</strong> Optional: Use utility knife to cut one short side down to 3-4" height for easy entry (especially for seniors)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 11:</strong> Fill new bin with litter 3-4" deep</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 12:</strong> Place new large box next to current small box</span>
        </div>
        
        <div class="section-title">📋 Days 1-3: Observation</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Cat will likely use large box immediately. Observe comfort level - should see cat fully entering, turning easily, digging comfortably.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Continued preference for large box. Note: no more perching on edges, no more eliminating next to box.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Remove old undersized box once cat using large box consistently. Donate or discard small box.</span>
        </div>
        
        <div class="section-title">⚠️ Ongoing Maintenance</div>
        <p><strong>Annual check:</strong> Measure cat yearly. Weight gain or aging may require further upsizing. Large boxes require more litter but provide infinitely better cat experience. Cost: extra $5-10/month in litter. Value: cat's comfort and proper house training. Worth it.</p>
    `
},

// ENVIRONMENTAL 44: MULTI-STORY STAIRS - All 3 archetypes

"random_places_1_several_weeks_senior_independent_stairs_help_me_understand": {
    title: "Multi-Story Home - Stair Navigation Barrier",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🏢 Multi-Level Accessibility Assessment</div>
        <p><strong>Add minimum one litter box per floor (ideally 2 boxes per level in larger homes) immediately to eliminate painful stair navigation requirement and consider single-floor confinement for severely mobility-impaired seniors.</strong></p>
        
        <div class="why-section">
            <h4>Why multi-story homes cause elimination breakdown in seniors:</h4>
            <p>Multi-level homes create multiple elimination barriers for senior independent cats: (1) Arthritis pain - climbing stairs creates joint pain (hips, knees, spine), descending worse (compression on arthritic joints), single staircase journey may require 5-10 minutes for painful senior vs 30 seconds for young cat, (2) Urgency timing - kidney disease causes increased urination frequency and urgency, arthritis delays reaching distant boxes, urgency overwhelms ability to navigate stairs, (3) Cognitive decline - senior cats forget box locations on different floors, confusion about which floor boxes located, navigation difficulties in multi-level environments, (4) Energy depletion - chronic illness (kidney disease, hyperthyroidism, heart disease) causes weakness, stairs require energy seniors don't have. "Several weeks" in senior independent cat indicates progressive mobility decline - could tolerate stairs initially but cumulative arthritis/illness now overwhelming. Random elimination pattern (different floors, different locations) indicates: "eliminating wherever I am when urgency strikes because cannot make journey to distant floor where box located." This is geriatric accessibility issue, not behavioral problem requiring architectural accommodation.</p>
        </div>
        
        <div class="section-title">🔬 Senior Cat Mobility Decline</div>
        <p><strong>Arthritis Prevalence:</strong> 90%+ of cats over age 12 have radiographic evidence of arthritis (X-ray changes), 60-70% show clinical signs (limping, reduced jumping, stair avoidance). Pain medication often underutilized - owners attribute mobility changes to "normal aging" rather than treatable pain.</p>
        <p><strong>Stair Biomechanics:</strong> Ascending stairs: hip/knee flexion, spine extension, quadriceps/gluteal muscle contraction - all painful with arthritis. Descending stairs: compression forces on joints, eccentric muscle contraction (harder than concentric), balance challenges. Descending typically more difficult/painful than ascending for arthritic cats.</p>
        <p><strong>Kidney Disease + Urgency:</strong> Chronic kidney disease affects 30-40% of cats over age 10, 50%+ over age 15. Creates polyuria (increased urination), polydipsia (increased drinking), urgency (sudden strong need to urinate immediately). Normal young cat urinates 2-3x daily with comfortable control. CKD senior may need to urinate 6-12x daily with 30-second warning before loss of control. Stairs become impossible barrier when urgency strikes.</p>
        <p><strong>Cognitive Dysfunction:</strong> Feline Cognitive Dysfunction (FCD) affects 50% of cats 15+ years, 28% of cats 11-14 years. Causes disorientation, memory loss, confusion. Multi-floor layout exceeds cognitive capacity - cat cannot remember which floor contains boxes, gets lost navigating stairs, eliminates in confusion.</p>
        <p><strong>Muscle Atrophy:</strong> Chronic illness (CKD, hyperthyroidism, cancer) causes progressive muscle wasting. Stairs require muscle strength seniors have lost. Weakness + pain + urgency = perfect storm eliminating stair navigation capability.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Multi-floor homes require boxes on EVERY floor senior cat accesses
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Multi-Floor Box Distribution Protocol:</strong></p>
        <p>1. <strong>Minimum One Box Per Floor:</strong> If cat accesses 3 floors: need minimum 3 boxes (one per floor). Place boxes on each level in easily accessible locations near where cat spends time on that floor. Never expect senior cat to navigate stairs for elimination - guaranteed failure.</p>
        <p>2. <strong>Optimal Placement (Main Floor Priority):</strong>
        - Main floor (where cat spends most time): 2-3 boxes in different areas
        - Upstairs bedrooms: 1-2 boxes near sleeping areas
        - Basement (if cat still goes there): 1 box, but consider blocking access if rarely used
        Goal: box within 15-20 feet maximum distance on every level cat frequents</p>
        <p>3. <strong>Ultra-Low Entry Boxes:</strong> All boxes should have <3" entry height. Senior mobility requires minimal lifting effort. Cut down standard box sides, use low-profile boxes, or use puppy pad systems if box entry still too difficult.</p>
        <p>4. <strong>Non-Slip Mats:</strong> Place textured mats (bath mats, yoga mats) around all boxes and at top/bottom of stairs if cat still using them. Reduces slip/fall risk on smooth floors - arthritic cats have poor balance.</p>
        <p>5. <strong>Pain Management Consultation:</strong> Schedule veterinary examination for arthritis assessment. Pain medication (gabapentin 5-10mg/kg 2-3x daily, Solensia monthly injection, meloxicam if kidney function adequate) dramatically improves mobility and quality of life. Don't accept "just old age" - arthritis is treatable condition.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Box within 15 feet on every floor, reduced/eliminated accidents
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If multi-floor box distribution insufficient:</strong></p>
        <p>1. <strong>Single-Floor Confinement:</strong> For severely mobility-impaired seniors: confine cat to single floor (typically main level where family spends time). Block stair access with baby gates. Provide all resources (boxes, food, water, beds, toys) on one level. Eliminates stair navigation entirely. Some owners initially resist ("cat always had full house access") but quality of life > access to unused spaces. Confined cat is safe, comfortable, pain-free vs multi-floor cat falling, injuring, eliminating from desperation.</p>
        <p>2. <strong>Stair Ramp Addition:</strong> For cats still wanting multi-floor access: install pet ramps over stairs or create gradual-incline ramps alongside stairs. Reduces joint compression compared to stair stepping. Works for motivated cats with moderate mobility impairment. Severe cases still need single-floor solution.</p>
        <p>3. <strong>Carpet/Traction Strips on Stairs:</strong> Add carpet runners or adhesive traction strips to hardwood/tile stairs. Reduces slip risk. Helps cats maintain confidence in stair use. Combined with pain medication, may extend stair use period before confinement needed.</p>
        <p>4. <strong>Progressive Restriction:</strong> As mobility declines, progressively reduce accessible floors: Months 1-3: full house with boxes everywhere. Months 4-6: main + upstairs only, block basement. Months 7+: main floor only. Matches accommodation to declining capability rather than sudden change.</p>
        <p>5. <strong>Puppy Pad Backup Systems:</strong> Even with boxes on every floor, add washable puppy pads in areas where cat sleeps/rests. Urgency sometimes too severe for even nearby box access. Pads as backup prevent floor damage while maintaining cat's dignity.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If mobility continues declining despite accommodations:</strong> Progressive mobility loss indicates advancing arthritis, worsening kidney disease, or other age-related decline. Stages:</p>
        <p><strong>Stage 1 - Mild:</strong> Boxes on every floor + pain medication = successful management</p>
        <p><strong>Stage 2 - Moderate:</strong> Single-floor confinement + pain medication + ultra-low boxes = maintenance</p>
        <p><strong>Stage 3 - Severe:</strong> Cannot use boxes even with 2" sides, puppy pads throughout, possible incontinence developing = quality of life assessment needed</p>
        <p><strong>End-Stage Considerations:</strong> When senior cat: cannot stand to eliminate (falls over during posturing), complete incontinence (no control, leaking constantly), refuses food despite appetite stimulants, crying/vocalizing from pain despite maximum medication, more bad days than good = humane euthanasia discussion warranted. Multi-system organ failure in geriatric cats reaches point where accommodation cannot maintain quality of life. Mobility-based elimination issues often part of larger decline picture requiring honest assessment: Is cat comfortable? Having good days? Enjoying life? Or merely existing in pain/confusion? Compassionate owners recognize when treatments extend life but not quality - humane euthanasia is final act of love preventing suffering. Multi-floor elimination issues in seniors often first visible sign of broader geriatric decline requiring ongoing monitoring and realistic end-of-life planning.</p>
    `
},

"random_places_1_several_weeks_senior_independent_stairs_just_tell_me": {
    title: "Multi-Story Stairs - Emergency Box Distribution",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🏢 STAIR BARRIER PROTOCOL</div>
        <p><strong>Your senior cat cannot navigate stairs for litter boxes - add box on EVERY floor TODAY or confine to single level.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Stairs = impassable barrier for arthritic/sick seniors
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Count floors cat accesses - main level, upstairs, basement?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy boxes TODAY - need minimum 1 per floor, ideally 2 on main level</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Get ultra-low entry boxes (<3" sides) or cut standard boxes down</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place 2 boxes on main floor near where cat spends most time</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place 1 box upstairs near bedroom if cat sleeps there</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place 1 box in basement ONLY if cat still goes there regularly</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Call vet for arthritis pain medication - gabapentin or Solensia monthly injection</span>
        </div>
        
        <div class="section-title">🔄 If Cat Still Struggling</div>
        <p>Consider single-floor confinement - install baby gate blocking stairs, keep cat on main level with all resources. Better to confine to one comfortable floor than injure falling on stairs.</p>
        
        <div class="section-title">⚠️ This Is Aging</div>
        <p>90% of senior cats have arthritis. Stairs cause pain. Multi-floor homes require boxes on every floor - non-negotiable for senior care. This is geriatric accommodation, not spoiling.</p>
    `
},

"random_places_1_several_weeks_senior_independent_stairs_step_by_step": {
    title: "Multi-Level Adaptation - Senior Accommodation Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Multi-Floor Assessment</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Count floors in home cat currently accesses</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Observe which floor cat spends most time on (usually main level)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Watch cat navigate stairs. Signs of difficulty: hesitation, slow movement, crying, limping after stairs = arthritis pain</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Calculate boxes needed: Minimum 1 per floor. Main floor gets 2. Total: usually 3-5 boxes for typical 2-story home.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Box within 15 feet on every floor cat uses
        </div>
        
        <div class="section-title">📋 Box Installation Protocol</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Purchase 3-5 ultra-low entry litter boxes (or plan to cut standard boxes down to 2-3" sides)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Evening):</strong> Set up boxes on each floor: Main level - 2 boxes in different areas near where cat rests/eats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Evening):</strong> Set up boxes on each floor: Main level - 2 boxes in different areas near where cat rests/eats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Evening):</strong> Upstairs - 1 box near bedroom/sleeping area</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1 (Evening):</strong> Basement - 1 box ONLY if cat still goes there voluntarily</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Show cat box locations on each floor. Place cat near each box, let them investigate.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 2-3:</strong> Add non-slip mats around all boxes and at top/bottom of stairs</span>
        </div>
        
        <div class="section-title">📋 Medical Support (Week 1)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Call vet and schedule arthritis/senior wellness exam</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 5:</strong> Vet appointment - discuss pain management (gabapentin, Solensia injection, meloxicam if kidneys okay)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 6:</strong> Start pain medication as prescribed</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 7:</strong> Monitor improvement - pain medication takes 3-5 days to show full effect</span>
        </div>
        
        <div class="section-title">📋 Weeks 2-4: Monitoring and Adjustment</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 2:</strong> Document which floors cat still uses. If avoiding upstairs/basement, consider blocking access permanently.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3:</strong> If accidents reduced 75%+: success! Maintain current setup.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3:</strong> If still having frequent accidents: may need single-floor confinement</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 4:</strong> Reassess mobility. If declining further, implement single-floor plan (see below).</span>
        </div>
        
        <div class="section-title">🔄 Single-Floor Confinement Protocol (If Needed)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Step 1:</strong> Choose floor for confinement - usually main level where family spends time</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Step 2:</strong> Install baby gates at stairs blocking access to other floors</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Step 3:</strong> Move all resources to confined floor: 2-3 litter boxes, food/water stations, beds, favorite toys</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Step 4:</strong> Monitor for 1 week - most seniors adapt quickly and show relief at not navigating stairs</span>
        </div>
        
        <div class="section-title">⚠️ Ongoing Quality of Life Assessment</div>
        <p><strong>Monthly check:</strong> Can cat stand to eliminate? Eating well? More good days than bad? If mobility continues declining (cannot enter even ultra-low boxes, falling during elimination, incontinence developing), schedule quality of life discussion with vet. Multi-floor elimination issues in seniors often first sign of broader decline requiring honest assessment of remaining quality time vs. suffering.</p>
        
        <p><strong>This is normal aging:</strong> Not failure. Accommodation = compassionate senior care. Single-floor confinement with proper resources provides better quality of life than painful multi-floor navigation with falls, injuries, and elimination desperation.</p>
    `
},

// ENVIRONMENTAL 43: DIRTY BOXES - All 3 archetypes

"random_places_1_several_weeks_adult_confident_dirty_boxes_help_me_understand": {
    title: "Cleanliness Threshold Exceeded - Owner Responsibility",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🧹 Litter Box Hygiene Assessment</div>
        <p><strong>Perform complete litter box reset today (discard all litter, scrub boxes, fresh fill) and commit to twice-daily scooping permanently - this is non-negotiable cat care requirement.</strong></p>
        
        <div class="why-section">
            <h4>Why dirty boxes cause elimination breakdown:</h4>
            <p>Cats have 200 million olfactory receptors vs humans' 5 million - their sense of smell is 14x more sensitive than ours. Ammonia buildup in uncleaned litter boxes is not just unpleasant but physically painful to cats' nasal passages. "Several weeks" of inadequate cleaning in confident adult cat indicates owner maintenance failure, not cat behavioral problem. Confident cats maintain proper elimination habits as long as possible, but weeks of accumulating waste overwhelm even tolerant cats. Random elimination represents: (1) avoidance of painful ammonia exposure, (2) seeking cleaner alternatives (soft surfaces, bathtubs, houseplants), (3) breakdown of established house training when appropriate option becomes intolerable.</p>
        </div>
        
        <div class="section-title">🔬 Ammonia Toxicity and Cat Health</div>
        <p><strong>Ammonia Buildup:</strong> Cat urine breaks down into ammonia gas. Uncleaned boxes accumulate ammonia to concentrations 10-20x higher than clean boxes. At high concentrations, ammonia causes: respiratory irritation, eye watering, headaches (cats get these too), nausea, stress response.</p>
        <p><strong>Bacterial Growth:</strong> Dirty litter becomes bacterial culture medium. E. coli, Staphylococcus, fecal bacteria proliferate. Can cause paw infections, UTIs from contaminated paws, GI infections from grooming contaminated paws.</p>
        <p><strong>Parasites:</strong> Toxoplasma gondii oocysts remain infectious in dirty litter for months. Other parasite eggs (roundworms, hookworms) survive in contaminated boxes.</p>
        <p><strong>Owner Health Risk:</strong> Ammonia exposure causes human respiratory irritation. Toxoplasmosis risk (especially dangerous for pregnant women, immunocompromised individuals). Bacterial contamination spreads to household surfaces.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> This is owner care failure requiring immediate correction and permanent behavior change
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Reset Protocol:</strong></p>
        <p>1. <strong>Today:</strong> Empty ALL litter boxes completely. Discard every grain of old litter.</p>
        <p>2. <strong>Scrub:</strong> Wash boxes with enzymatic cleaner (Nature's Miracle, Simple Solution) and hot water. Scrub thoroughly to remove urine scale buildup. Rinse completely with plain water.</p>
        <p>3. <strong>Inspect:</strong> Check for cracks, scratches, or odor retention in box plastic. If boxes smell like ammonia even after washing, replace with new boxes entirely.</p>
        <p>4. <strong>Refill:</strong> Fill with fresh unscented clumping litter to 3-4 inches depth (deeper = better odor control).</p>
        <p>5. <strong>Maintenance Schedule:</strong> Set phone reminders for scooping TWICE DAILY minimum (morning and evening). Complete litter change and box washing weekly.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal box use within 3-5 days with proper maintenance
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If cat still avoids boxes after reset:</strong> Boxes may have permanent odor memory in plastic. Purchase brand new boxes completely (old ones harbor odor molecules in scratches/pores). Add 1-2 extra boxes beyond minimum to ensure always-clean option available. Consider automatic litter boxes if owner struggles with manual maintenance (but still require daily waste removal and monthly deep cleaning).</p>
        <p><strong>If owner cannot commit to twice-daily scooping:</strong> Seriously reconsider cat ownership. This is minimum care requirement, not optional. Alternatives: hire pet care service for daily scooping visits, automatic litter boxes (Litter-Robot, etc), or honestly assess whether cat's needs can be met in current household.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>Long-term owner neglect causes:</strong> Chronic stress in cat (elevates cortisol, immune suppression), recurrent UTIs from contaminated environment, behavioral problems that may become permanent even after hygiene improves, breakdown of human-animal bond. Some cats develop permanent soft surface preferences after prolonged dirty box exposure requiring months of retraining. Prevention through consistent maintenance is infinitely easier than correcting problems from neglect.</p>
        <p><strong>This is non-negotiable:</strong> Minimum cat care = twice daily scooping, weekly complete change, adequate number of boxes (N+1 rule). Cannot be reduced or compromised. If life circumstances prevent meeting these requirements, ethical responsibility requires rehoming cat to environment where needs can be met.</p>
    `
},

"random_places_1_several_weeks_adult_confident_dirty_boxes_just_tell_me": {
    title: "Dirty Boxes - Immediate Clean and Commit",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🧹 BOX HYGIENE CRISIS</div>
        <p><strong>Your cat has been suffering from dirty boxes. Complete reset TODAY and commit to twice-daily scooping permanently - this is your responsibility as a cat owner.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Dirty boxes = owner care failure, not cat behavior problem
        </div>
        
        <div class="section-title">✅ Action Checklist - DO TODAY</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Empty ALL litter boxes completely - discard every grain of litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Scrub boxes with enzymatic cleaner and hot water - remove all ammonia buildup</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If boxes still smell after scrubbing: throw away and buy NEW boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Fill with fresh unscented litter 3-4 inches deep</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Set TWO phone alarms daily: morning and evening for scooping</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Calendar reminder: complete litter change + box wash EVERY SUNDAY</span>
        </div>
        
        <div class="section-title">🔄 Permanent Maintenance Required</div>
        <p><strong>Minimum care (non-negotiable):</strong></p>
        <p>- Scoop twice daily (morning + evening)</p>
        <p>- Complete litter change weekly</p>
        <p>- Deep box scrubbing weekly</p>
        <p>- Replace boxes every 12 months</p>
        
        <div class="section-title">⚠️ If You Cannot Maintain This</div>
        <p>If life circumstances prevent twice-daily scooping: (1) Hire pet care service, (2) Purchase automatic litter box ($500-700 investment), or (3) Rehome cat to someone who can meet their needs. Neglecting basic hygiene is unfair to the cat and causes suffering.</p>
    `
},

"random_places_1_several_weeks_adult_confident_dirty_boxes_step_by_step": {
    title: "Box Hygiene - Reset and Maintenance Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Reset Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Empty all litter boxes completely. Bag and discard all old litter.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Fill sink/tub with hot water. Add enzymatic cleaner (Nature's Miracle).</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Scrub each box thoroughly - sides, bottom, corners. Remove all urine scale/residue.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Rinse boxes completely with plain water. Let air dry 30 minutes.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> Smell test - if boxes still have ammonia smell, throw away and purchase new boxes.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 6:</strong> Fill boxes with fresh unscented clumping litter to 3-4 inches depth.</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using clean boxes within 24-48 hours
        </div>
        
        <div class="section-title">📋 Daily Maintenance Schedule (PERMANENT)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Every Morning (8am):</strong> Scoop all solid waste from all boxes. Remove clumps. Takes 2-3 minutes.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Every Evening (6pm):</strong> Scoop again. Top off litter if level below 3 inches.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Set phone reminders:</strong> Two daily alarms labeled "SCOOP LITTER" - morning and evening</span>
        </div>
        
        <div class="section-title">📋 Weekly Maintenance (Every Sunday)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Sunday morning:</strong> Empty all boxes completely</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Sunday morning:</strong> Scrub all boxes with enzymatic cleaner and hot water</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Sunday morning:</strong> Rinse and dry boxes thoroughly</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Sunday morning:</strong> Refill with fresh litter 3-4 inches deep</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Set calendar reminder:</strong> Recurring weekly reminder "COMPLETE LITTER CHANGE"</span>
        </div>
        
        <div class="section-title">⚠️ Ongoing Commitment</div>
        <p><strong>This is permanent routine, not temporary fix.</strong> Cats require consistent hygiene maintenance for their entire lives (15-20 years). If unable to commit to this schedule: consider automatic litter boxes, hire pet care service, or assess whether cat ownership is sustainable in current life circumstances. Neglect causes suffering - responsible ownership requires meeting basic needs consistently.</p>
    `
},

// Soft Surface Preference Solution

// Understanding Seeker (detailed)
"soft_surfaces_1_about_a_week_adult_social_help_me_understand": {
    title: "Soft Surface Preference - Texture Sensitivity",
    archetype: "Understanding Seeker",
    urgency: "MEDIUM",
    content: `
        <div class="section-title">🛏️ Soft Surface Preference Assessment</div>
        <p><strong>Switch to softer litter texture and add washable bath mats around your litter box area.</strong></p>
            
        <div class="why-section">
            <h4>Why your cat seeks soft surfaces:</h4>
            <p>Soft surface elimination indicates texture preference rather than location rejection. Social cats seek comfort from familiar-smelling surfaces when stressed or uncomfortable.</p>
        </div>
            
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using litter box 80%+ of the time within 1 week
        </div>
            
        <div class="section-title">📋 Implementation Steps</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span>Replace litter with paper-based or fine-grain texture</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span>Add washable bath mats around litter area</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span>Set up second box with different soft texture</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span>Clean accident areas with enzyme cleaner</span>
        </div>
    `
},
    
// Crisis Handler (direct)
"soft_surfaces_1_about_a_week_adult_social_just_tell_me": {
    title: "Soft Surface - Quick Fix",
    archetype: "Crisis Handler",
    urgency: "MEDIUM",
    content: `
        <div class="section-title">🛏️ TEXTURE PROBLEM - QUICK FIX</div>
        <p><strong>Your cat doesn't like the current litter texture. Switch to paper-based litter TODAY.</strong></p>
            
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Improvement within 5-7 days
        </div>
            
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span>Buy paper-based litter TODAY (Yesterday's News or similar)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span>Replace current litter completely</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span>Add washable mats around boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span>Clean all soft surface accidents with enzyme cleaner</span>
        </div>
            
        <div class="section-title">🔄 If This Doesn't Work</div>
        <p>Try corn-based or walnut shell litter. Block access to soft areas temporarily with foil.</p>
    `
},
    
// Step-by-Step Follower (daily plan)
"soft_surfaces_1_about_a_week_adult_social_step_by_step": {
    title: "Soft Surface - Week-by-Week Plan",
    archetype: "Step-by-Step Follower",
    urgency: "MEDIUM",
    content: `
        <div class="section-title">📋 Daily Implementation Plan</div>
            
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Purchase paper-based litter and washable bath mats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Replace current litter completely and install mats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Set up second box with alternative soft texture</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span><strong>Days 4-7:</strong> Monitor preferences and clean boxes 2x daily</span>
        </div>
            
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using boxes instead of soft surfaces for 5 consecutive days
        </div>
            
        <div class="section-title">🔄 Backup Plan (Week 2 if needed)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span><strong>Day 8:</strong> Try different soft litter type if no improvement</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="app.toggleTask(this)"></div>
            <span><strong>Days 9-10:</strong> Block access to preferred soft areas with foil</span>
        </div>
    `
},

// Add these to ENVIRONMENTAL_SOLUTIONS object in solutions-environmental.js

// ENVIRONMENTAL 45: CLAY TO NON-CLAY TRANSITION FAILURE - All 3 archetypes

"next_to_box_1_just_started_adult_confident_clay_transition_help_me_understand": {
    title: "Clay Litter Transition Failure - Substrate Rejection",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🏺 Litter Substrate Transition Assessment</div>
        <p><strong>Return to clay litter immediately and implement gradual 3-week transition protocol mixing increasing percentages of new litter to prevent texture-based rejection in cats requiring familiar substrate feel.</strong></p>
        
        <div class="why-section">
            <h4>Why sudden clay-to-non-clay transitions fail:</h4>
            <p>Cats develop strong substrate preferences based on: (1) Texture familiarity - clay's fine grain mimics natural sand/dirt cats evolved to eliminate in, feels "correct" to paw pads, (2) Sensory consistency - sudden texture change from fine clay to pellets/crystals/alternative substrates feels wrong/alien causing immediate rejection, (3) Digging satisfaction - clay allows natural digging/covering behaviors, pellets roll away frustrating natural instincts, (4) Learned association - if cat house-trained with clay, brain associates "proper elimination" with clay texture specifically. "Just started" timing after immediate complete litter change confirms transition too abrupt. Elimination next to box indicates: "I know location is correct but this substance inside box is wrong/unacceptable." This is texture rejection requiring gradual habituation, not location or behavioral issue. Confident cats show clear substrate preferences - will seek alternative locations rather than use rejected texture.</p>
        </div>
        
        <div class="section-title">🔬 Feline Substrate Preference Science</div>
        <p><strong>Texture Sensitivity:</strong> Cat paw pads contain highly sensitive mechanoreceptors detecting texture, moisture, temperature. Clay litter: fine grain (grain size 0.5-2mm), loose texture, familiar feel developed through kitten house training. Non-clay alternatives drastically different: paper pellets (6-8mm cylindrical, hard), pine pellets (similar size, woody texture), walnut shells (irregular shapes, different density), crystal litter (large irregular silica crystals 3-5mm). Sudden complete change = sensory overwhelm causing immediate rejection.</p>
        <p><strong>Digging Behavior:</strong> Natural feline elimination includes pre-elimination digging (creating depression), post-elimination covering (burying waste to hide scent from predators/competitors). Clay litter: easy to manipulate, stays where dug, covers waste effectively. Pellet litters: roll/scatter when dug, frustrate covering instinct. Crystal litter: hard/sharp, uncomfortable to dig, incomplete coverage. Inability to perform natural behaviors creates stress and substrate rejection.</p>
        <p><strong>Critical Period Learning:</strong> Kittens develop substrate preferences during house training period (4-8 weeks old). Texture experienced during this critical window becomes "correct" substrate template. Cats house-trained on clay retain preference lifelong - non-clay textures perceived as "wrong" without gradual habituation.</p>
        <p><strong>Owner Motivations for Switching:</strong> Common reasons: reduced tracking (pellets don't stick to paws), environmental concerns (biodegradable alternatives), odor control (crystals advertised as superior), dust reduction (clay creates silica dust). These are human-driven preferences, not cat preferences. Cat's acceptance must be prioritized over human convenience.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Return to clay immediately, 3-week gradual transition if switching essential
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Clay Restoration + Gradual Transition Protocol:</strong></p>
        <p>1. <strong>Emergency Reversion (Today):</strong> Remove ALL non-clay litter from boxes. Refill completely with original clay litter used before. Cat should resume normal box use within 24-48 hours once familiar substrate restored.</p>
        <p>2. <strong>Assess Necessity of Switch:</strong> Question: Is switching genuinely necessary or owner preference? If clay works perfectly, strongest recommendation = don't switch. "If it ain't broke, don't fix it." If switching essential (severe dust allergies, environmental commitment, etc), proceed to gradual protocol.</p>
        <p>3. <strong>Gradual Transition Protocol (3 Weeks Minimum):</strong>
        - Week 1: 75% clay + 25% new litter. Mix thoroughly. Monitor for any hesitation/avoidance. If cat using box normally, proceed.
        - Week 2: 50% clay + 50% new litter. Continue monitoring. Some cats show resistance at this threshold - if avoidance begins, return to 75/25 for additional week.
        - Week 3: 25% clay + 75% new litter. Final habituation week.
        - Week 4: 100% new litter only if cat showed zero resistance through weeks 1-3.</p>
        <p>4. <strong>Dual Box Strategy:</strong> During transition, maintain TWO boxes: one with gradual-transition mix, one with 100% clay backup. If cat rejects transition mix at any stage, 100% clay box prevents accidents while allowing time to slow transition pace.</p>
        <p>5. <strong>Texture Bridging for Difficult Transitions:</strong> Some texture jumps too extreme (clay → large pellets). Consider intermediate steps: clay → fine-grain corn litter (similar texture) → corn-based pellets → target substrate. Adds time but increases success rate for texture-sensitive cats.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using 100% new litter consistently for 7 consecutive days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If gradual transition fails after 6-8 weeks:</strong></p>
        <p>1. <strong>Permanent Dual Substrate System:</strong> Some cats never fully accept non-clay alternatives. Compromise: maintain one box with clay (cat's preference), one box with alternative substrate (owner's preference). Allows both needs to coexist. Cost: more boxes, more maintenance. Benefit: cat uses appropriate locations, owner gets some benefit of alternative substrate.</p>
        <p>2. <strong>Try Different Non-Clay Option:</strong> Not all alternatives equal. Cat may reject pine pellets but accept paper pellets, or reject corn but accept walnut shells. Texture variations significant between brands/types. Systematic testing: try each alternative type through full 3-week gradual protocol before declaring all non-clay options rejected.</p>
        <p>3. <strong>Specialized Transition Litters:</strong> Dr. Elsey's Cat Attract (clay-based with herbal attractant) can serve as bridge - familiar clay texture with added appeal encouraging box use during stressful transitions. Mix this with target substrate to increase acceptance.</p>
        <p>4. <strong>Accept Clay as Permanent Solution:</strong> Reality: 20-30% of cats never accept non-clay alternatives regardless of gradual introduction method. This is legitimate substrate preference, not stubbornness. Owner must decide: cat's comfort vs human preference. If cat adamantly rejects all alternatives after multiple proper attempts, ethical choice = return to clay permanently. Compromise options: low-dust clay formulations, natural clay alternatives, more frequent complete changes to reduce buildup.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If substrate rejection creates severe stress:</strong> Some cats develop anxiety around litter boxes during failed transition attempts - multiple texture changes create confusion, stress, learned avoidance. Signs: extended sniffing/circling boxes without entering, partial entry then immediate exit, elimination immediately adjacent to box (location correct, substrate rejected). Recovery requires: (1) Return to original clay immediately, (2) Leave untouched 2-4 weeks allowing cat to rebuild box confidence, (3) Enzyme clean all accident areas removing stress pheromones, (4) Consider whether transition worth attempting again or if clay should be permanent solution. Some cats cannot handle substrate changes - forcing repeated attempts damages house training foundation potentially causing permanent behavioral problems. Know when to accept cat's preferences and abandon transition efforts.</p>
    `
},

"next_to_box_1_just_started_adult_confident_clay_transition_just_tell_me": {
    title: "Clay Transition Failure - Emergency Reversion",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🏺 SUBSTRATE REJECTION PROTOCOL</div>
        <p><strong>You switched litter too fast - cat rejects new texture. Return to clay litter TODAY, then do 3-week gradual mix if you must switch.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Return to clay today, cat resumes normal use within 24-48 hours
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Remove ALL non-clay litter from boxes immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Refill boxes with original clay litter 3-4 inches deep</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat should use boxes normally within 24-48 hours</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If switching still desired: wait 1 week, then start 75% clay + 25% new litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Gradual transition: 75/25 week 1, 50/50 week 2, 25/75 week 3, 100% new week 4</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Keep backup box with 100% clay during entire transition</span>
        </div>
        
        <div class="section-title">🔄 Reality Check</div>
        <p>20-30% of cats NEVER accept non-clay litter no matter how gradual the transition. If clay works, don't switch. Your convenience < cat's comfort. If you must switch for allergies/environmental reasons, be prepared for possible failure requiring permanent return to clay.</p>
    `
},

"next_to_box_1_just_started_adult_confident_clay_transition_step_by_step": {
    title: "Clay Transition - Gradual Habituation Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Reversion Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today:</strong> Empty all boxes completely - remove rejected non-clay litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today:</strong> Refill with original clay litter cat was house-trained on</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 1-2:</strong> Cat should resume normal box use within 48 hours</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 3-7:</strong> Allow cat to rebuild confidence with familiar substrate before attempting transition</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal box use restored, ready for gradual transition attempt
        </div>
        
        <div class="section-title">📋 Week 1: 75% Clay / 25% New</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> Mix 75% clay + 25% new litter thoroughly in all boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 8-14:</strong> Monitor closely - watch for any hesitation, extended sniffing, or avoidance</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 8-14:</strong> Set up backup box with 100% clay in different location</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 14:</strong> If cat using mixed box normally, proceed to Week 2. If avoiding, stay at 75/25 another week.</span>
        </div>
        
        <div class="section-title">📋 Week 2: 50% Clay / 50% New</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 15:</strong> Adjust ratio to 50% clay + 50% new litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 15-21:</strong> This is critical threshold - many cats show resistance here</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 15-21:</strong> If ANY avoidance begins, return to 75/25 for additional 7 days</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 21:</strong> If cat comfortable, proceed to Week 3</span>
        </div>
        
        <div class="section-title">📋 Week 3: 25% Clay / 75% New</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 22:</strong> Adjust to 25% clay + 75% new litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 22-28:</strong> Monitor for final acceptance or rejection</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 28:</strong> If cat using mixed box confidently, proceed to 100% new</span>
        </div>
        
        <div class="section-title">📋 Week 4: 100% New Litter</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 29:</strong> Switch to 100% new litter in all boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 29-35:</strong> Keep backup 100% clay box for 7 more days as safety net</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 35:</strong> If cat using 100% new litter perfectly for 7 days: SUCCESS. Remove backup clay box.</span>
        </div>
        
        <div class="section-title">⚠️ Failure Points and Recovery</div>
        <p><strong>If transition fails at ANY week:</strong> Return to previous successful ratio, stay there 2 additional weeks, then try advancing again. If cat rejects transition twice at same threshold, that's their limit - maintain that ratio permanently (compromise) or return to 100% clay (cat's preference wins).</p>
        <p><strong>After 8 weeks of proper gradual protocol:</strong> If cat still rejecting non-clay alternatives, accept this as permanent substrate preference. Some cats simply never transition. Return to clay permanently rather than continuing to stress cat with repeated failed attempts.</p>
    `
},

// ENVIRONMENTAL 46: PELLET LITTER REJECTION - All 3 archetypes

"next_to_box_1_just_started_adult_confident_pellet_rejection_help_me_understand": {
    title: "Pellet Litter Rejection - Large Format Texture Aversion",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🌲 Pellet Substrate Rejection Assessment</div>
        <p><strong>Replace pellet litter with fine-grain clay or clumping alternative immediately and accept that large-format pellets fundamentally incompatible with natural feline elimination preferences for most cats.</strong></p>
        
        <div class="why-section">
            <h4>Why pellet litters fail for most cats:</h4>
            <p>Pellet litters (paper, pine, walnut) create multiple sensory problems: (1) Size mismatch - natural substrate preference is sand/fine soil (grain size 0.5-2mm), pellets are 6-10mm (10-20x larger than preferred), feels wrong to paw pads, (2) Rolling behavior - pellets scatter/roll when cat digs, frustrating natural burial instinct, cannot create proper depression or covering, (3) Hard texture - compressed pellets feel uncomfortable compared to soft fine litter, some cats refuse to stand on them, (4) Incomplete coverage - large pellets leave waste visible/exposed, violates natural covering instinct. "Just started" after pellet introduction confirms immediate rejection. Elimination next to box indicates: "I understand this is bathroom location but cannot use this substance inside." This is legitimate texture rejection backed by feline behavioral science, not cat being "picky" or "difficult." Marketing claims about pellets ("natural," "eco-friendly," "low tracking") are human benefits, not cat benefits. Most cats strongly prefer fine-grain substrates matching evolutionary sand/soil template.</p>
        </div>
        
        <div class="section-title">🔬 Pellet Litter vs. Natural Substrate Preferences</div>
        <p><strong>Grain Size Research:</strong> Studies on feline substrate preference consistently show: 85-90% of cats prefer fine-grain litter (clumping clay, fine sand) over large pellets when given choice. Wild/feral cats naturally select fine sand, loose soil, ash for elimination - average grain size 0.5-2mm. Domestic cats retain this hardwired preference. Pellet litters violate size preference by factor of 10-20x.</p>
        <p><strong>Paw Pad Sensitivity:</strong> Cat paw pads evolved for silent stalking requiring sensitive tactile feedback. Fine sand distributes weight evenly across pads feeling natural/comfortable. Large pellets create pressure points (fewer contact points, concentrated weight) feeling uncomfortable/unnatural. Some cats tolerate discomfort briefly but most reject immediately.</p>
        <p><strong>Digging Frustration:</strong> Pre-elimination digging serves two purposes: (1) creating depression to contain waste, (2) sensory ritual preparing for vulnerable elimination moment. Pellets roll away when dug, cannot maintain depression, breaking natural behavioral sequence. Post-elimination covering equally frustrated - pellets scatter rather than forming concealing layer. Incomplete behavioral sequences create stress and substrate rejection.</p>
        <p><strong>Types of Pellet Litters:</strong>
        - Paper pellets (Yesterday's News, Fresh News): 8-10mm cylindrical, hard compressed texture, virtually dust-free. Rejection rate: 60-70%
        - Pine pellets (Feline Pine): 6-8mm, wood texture, sawdust smell, disintegrates when wet. Rejection rate: 65-75% (phenol concerns add to rejection)
        - Walnut shell pellets (Blue Naturally Fresh): 5-7mm irregular shapes, harder than paper, darker color. Rejection rate: 55-65%
        - Corn-based pellets: 4-6mm, softer than wood/paper, closer to clay texture. Rejection rate: 40-50% (lowest but still high)</p>
        <p><strong>Owner Motivations:</strong> Pellets marketed for: reduced tracking (larger size doesn't stick to paws), biodegradability (eco-friendly disposal), dust reduction (no silica dust), odor control (absorption properties). These are legitimate human benefits but don't outweigh cat's fundamental texture rejection. Success requires cat acceptance, not human preference.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Pellet rejection rate 55-75% across all brands - high-failure substrate type
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Substrate Replacement:</strong></p>
        <p>1. <strong>Emergency Reversion (Today):</strong> Remove ALL pellet litter. Cat's comfort > environmental preferences. Replace with: unscented clumping clay (highest acceptance rate), fine-grain corn litter (World's Best - good eco-friendly compromise with better texture), silica gel crystals (if must avoid dust - NOT pellets, actual crystals 2-4mm), or very fine paper litter (not pellets - shredded paper, 1-2mm pieces).</p>
        <p>2. <strong>Gradual Pellet Introduction Attempt (Low Success Rate):</strong> If owner determined to use pellets despite rejection: only chance = extremely gradual introduction over 6-8 weeks. Week 1-2: 90% fine litter + 10% pellets. Week 3-4: 80/20. Week 5-6: 70/30. Week 7-8: 60/40. NEVER exceed 50% pellets - most cats tolerate small amounts mixed with preferred substrate but reject pure pellet boxes. Even with gradual method, success rate only 30-40%. Most cats maintain preference for fine-grain boxes throughout.</p>
        <p>3. <strong>Dual Box System:</strong> If pellets essential for some reason (severe dust allergies requiring pellet option), provide one pellet box + two fine-grain boxes. Gives cat choice, pellet box gets minimal use but exists as option. Better than forcing 100% pellet usage causing complete elimination breakdown.</p>
        <p>4. <strong>Alternative Eco-Friendly Options:</strong> If environmental concerns drove pellet choice, alternatives with higher acceptance: corn-based clumping (World's Best, Sustainably Yours), wheat-based (Swheat Scoop), cassava-based (CatSpot), fine walnut litter not pellets (Pioneer Pet Smart Cat). These biodegradable options maintain fine-grain texture cats prefer while meeting eco-goals.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using fine-grain litter normally within 24-48 hours
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If owner refuses to abandon pellets:</strong></p>
        <p>1. <strong>Pellet Softening Modifications:</strong> Add shredded paper (office shredder, newspaper) to pellet litter creating mix with varied textures. Ratio: 50% pellets + 50% shredded paper. Provides some fine texture while maintaining pellet presence. Increases acceptance slightly (50-60% vs 30% pure pellets).</p>
        <p>2. <strong>Try Different Pellet Type:</strong> Not all pellets equally rejected. Softest/smallest pellets (corn-based 4-5mm) have higher acceptance than large hard pine pellets (8-10mm). Systematic testing: try each pellet type for 2 weeks with dual fine-grain backup box. May find one type cat tolerates.</p>
        <p>3. <strong>Accept Partial Pellet Use:</strong> Reality compromise: maintain primarily fine-grain litter (80-90%) with small pellet addition (10-20%) providing some tracking/environmental benefits without complete rejection. Not ideal for either party but workable compromise.</p>
        <p>4. <strong>Outdoor Litter Box Option:</strong> If truly committed to pellets despite rejection: place pellet boxes outdoors (covered porch, garage) for secondary option while maintaining preferred fine-grain boxes indoors for primary use. Reduces indoor tracking concerns (pellet benefit) while respecting cat's substrate preference (fine-grain benefit).</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If pellet forcing causes elimination breakdown:</strong> Prolonged exposure to rejected substrate creates: learned litter box avoidance (location becomes associated with uncomfortable experience), permanent soft surface preferences (cat seeks comfortable alternatives - beds, carpets, clothing), stress-related medical issues (cystitis from chronic elimination stress), complete house training failure requiring months of retraining. Once cat develops alternative elimination preferences, extremely difficult to reverse even after returning to acceptable substrate. Prevention through appropriate substrate selection infinitely easier than correcting behavior damage from forced pellet use. Some cats never recover completely - maintain lifelong preference for inappropriate locations learned during pellet rejection period. Don't let human environmental preferences destroy cat's house training - compromise on alternative eco-friendly fine-grain options or accept clay/traditional substrates as necessary for cat's welfare.</p>
    `
},

"next_to_box_1_just_started_adult_confident_pellet_rejection_just_tell_me": {
    title: "Pellet Rejection - Emergency Fine-Grain Reversion",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🌲 PELLET FAILURE PROTOCOL</div>
        <p><strong>Your cat rejects pellet litter - 60-75% of cats do. Return to fine-grain litter TODAY. Pellets don't work for most cats despite marketing claims.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Pellet litter rejection rate 55-75% - high-failure substrate type
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Remove ALL pellet litter from boxes immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Replace with fine-grain clumping litter TODAY (clay or corn-based)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Fill boxes 3-4 inches deep with fine texture</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat should use boxes normally within 24-48 hours</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If eco-concerned: try corn/wheat/cassava CLUMPING (not pellets) - fine grain + biodegradable</span>
        </div>
        
        <div class="section-title">🔄 Eco-Friendly Alternatives to Pellets</div>
        <p><strong>These have fine-grain texture cats actually use:</strong></p>
        <p>✅ World's Best (corn-based clumping)</p>
        <p>✅ Swheat Scoop (wheat-based clumping)</p>
        <p>✅ CatSpot (cassava-based)</p>
        <p>✅ Sustainably Yours (corn/cassava blend)</p>
        <p>❌ Paper pellets, pine pellets, walnut pellets - cats hate these</p>
        
        <div class="section-title">⚠️ Accept Reality</div>
        <p>Pellets marketed for humans (tracking, eco, dust) but 60-75% of cats reject them. Your environmental preferences < cat's house training. Use fine-grain biodegradable alternatives if eco-important, or accept clay if that's what cat needs.</p>
    `
},

"next_to_box_1_just_started_adult_confident_pellet_rejection_step_by_step": {
    title: "Pellet Rejection - Immediate Substrate Change",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Emergency Pellet Removal Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 1:</strong> Remove ALL pellet litter from boxes, bag and discard</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 2:</strong> Go buy fine-grain clumping litter - clay, corn, or wheat based</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 3:</strong> Fill all boxes with new fine-grain litter 3-4 inches deep</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Evening:</strong> Most cats use fine-grain boxes immediately with obvious relief</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Normal box use within 24-48 hours
        </div>
        
        <div class="section-title">📋 Days 1-3: Monitoring Recovery</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Cat should use fine-grain boxes eagerly - watch for obvious preference</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Accidents should stop immediately once fine texture available</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> If using fine-grain perfectly: SUCCESS. Pellets were the problem.</span>
        <div class="section-title">📋 Choosing Eco-Friendly Fine-Grain Alternative</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>If environmental concerns drove pellet choice:</strong> Research biodegradable fine-grain options</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 1:</strong> World's Best Cat Litter (corn-based, clumps, flushable, fine grain)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 2:</strong> Swheat Scoop (wheat-based, biodegradable, fine texture)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 3:</strong> CatSpot (cassava-based, lightweight, fine grain)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Test each:</strong> Buy small bag, try for 1 week, see which texture cat prefers</span>
        </div>
        
        <div class="section-title">⚠️ If Determined to Try Pellets Again</div>
        <p><strong>Only attempt if cat fully recovered (2+ weeks normal fine-grain use):</strong></p>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 1-2:</strong> 90% fine-grain + 10% pellets (barely noticeable amount)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 3-4:</strong> If tolerating 10%, try 80% fine + 20% pellets</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 5-6:</strong> Maximum 70% fine + 30% pellets (NEVER go beyond 50/50)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Reality check:</strong> Even with gradual method, 60-70% of cats still reject pellets. If ANY avoidance, return to 100% fine-grain permanently.</span>
        </div>
        
        <div class="section-title">⚠️ Long-Term Reality</div>
        <p><strong>Most cats never accept pellets.</strong> Pellet litters marketed heavily (tracking reduction, eco-friendly) but don't mention 55-75% failure rate. This is normal cat behavior, not your cat being difficult. Fine-grain substrate = 14 million years of feline evolution. Large pellets = 20 years of human marketing. Evolution wins. Accept fine-grain as permanent solution and choose biodegradable options if environmental concerns important.</p>
    `
},

// ENVIRONMENTAL 47: CRYSTAL LITTER AVERSION - All 3 archetypes

"next_to_box_1_just_started_adult_confident_crystal_aversion_help_me_understand": {
    title: "Crystal Litter Aversion - Sharp Texture Rejection",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">💎 Crystal Silica Gel Substrate Assessment</div>
        <p><strong>Replace crystal litter with soft-textured clumping alternative immediately as sharp irregular crystals cause paw discomfort and digging frustration in most cats despite marketing claims of superior odor control.</strong></p>
        
        <div class="why-section">
            <h4>Why crystal litter fails for many cats:</h4>
            <p>Silica gel crystal litters create multiple sensory problems: (1) Sharp texture - irregular crystal shapes 3-5mm with hard edges feel uncomfortable/painful to sensitive paw pads, (2) Digging impossibility - crystals don't shift/move like sand, cannot create depression or proper covering, (3) Loud noise - crystals create crunching/rattling sounds when stepped on, startles cats during vulnerable elimination, (4) Moisture absorption - crystals turn from clear to yellow/blue when saturated, visual change some cats find aversive, (5) Weight distribution - large crystals create pressure points vs even weight distribution of fine litter. "Just started" after crystal introduction confirms immediate rejection. Elimination next to box indicates: "I know this is correct location but this substance is uncomfortable/wrong." Marketing emphasizes human benefits (30-day odor control, low maintenance, no scooping) but ignores cat comfort. Crystal litter rejection rate: 40-50% - moderate-high failure substrate.</p>
        </div>
        
        <div class="section-title">🔬 Silica Gel Crystal Properties and Feline Response</div>
        <p><strong>Crystal Composition:</strong> Silica gel (silicon dioxide) formed into irregular porous crystals 2-6mm size. Structure: sharp angles, hard surface, lightweight but uncomfortable texture. Functions by absorbing urine into porous structure (can hold 40% of weight in liquid). Solid waste sits on surface requiring daily removal despite "no scoop" marketing claims.</p>
        <p><strong>Paw Pad Sensitivity:</strong> Cat paw pads evolved for silent hunting requiring soft substrate. Fine sand: even pressure distribution, comfortable. Crystal litter: concentrated pressure on fewer contact points (large irregular shapes), sharp edges create discomfort. Some cats tolerate briefly but most show immediate rejection or gradual avoidance as paw discomfort accumulates.</p>
        <p><strong>Acoustic Aversion:</strong> Crystals create crunching/rattling sounds when cat walks on them - volume 60-70 decibels (moderate but startling in quiet environment). Cats associate box with unpredictable noise during vulnerable moment. Anxious cats especially sensitive to acoustic feedback during elimination.</p>
        <p><strong>Digging Frustration:</strong> Crystals are rigid substrate - don't shift/flow like sand or clay. Cat cannot create pre-elimination depression (digging just moves crystals aside temporarily, they roll back). Post-elimination covering equally frustrated - crystals don't form covering layer, waste remains visible. Incomplete natural behavioral sequence creates stress.</p>
        <p><strong>Color Change Aversion:</strong> Saturated crystals change from clear/white to yellow (urine) or blue (indicator crystals). Some cats disturbed by visual change - expects consistent substrate appearance, color shifts feel "wrong" triggering avoidance. Similar to cats avoiding dirty litter - visual contamination cue.</p>
        <p><strong>Crystal Litter Marketing:</strong> Heavily advertised for: 30-day odor control (appeals to owners wanting low maintenance), no scooping required (misleading - solid waste still needs daily removal), lightweight (easier carrying), low dust. These benefits prioritize human convenience over cat comfort. Odor control achieved by silica absorption but doesn't address texture rejection issue.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Replace crystals immediately, cat resumes normal use within 24-48 hours
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Crystal Removal Protocol:</strong></p>
        <p>1. <strong>Emergency Reversion (Today):</strong> Remove ALL crystal litter. Replace with soft-textured options: unscented clumping clay (most familiar), fine-grain corn litter (World's Best), wheat-based (Swheat Scoop), paper-based non-pellet (shredded paper litter 1-2mm pieces, NOT pellets). Key criterion: soft texture without sharp edges.</p>
        <p>2. <strong>Box Deep-Cleaning:</strong> Crystal litter leaves residue (silica dust) in box scratches. Wash boxes thoroughly with hot water and enzymatic cleaner. Rinse completely. Dry before refilling. Residual crystal dust can irritate paws even with new litter.</p>
        <p>3. <strong>Gradual Crystal Introduction Attempt (Very Low Success):</strong> If owner determined to use crystals: only chance = mixing with preferred substrate. Week 1-2: 90% soft litter + 10% crystals. Week 3-4: 80/20. Never exceed 30% crystals - most cats tolerate small amounts mixed with comfortable substrate but reject pure crystal boxes. Success rate even with gradual method: only 20-30%. Lowest acceptance rate of all common litter types.</p>
        <p>4. <strong>Alternative Low-Maintenance Options:</strong> If low-maintenance drove crystal choice, alternatives with better acceptance: high-quality clumping clay with excellent odor control (Dr. Elsey's, Arm & Hammer), large boxes requiring less frequent complete changes (bigger box = more dilution = longer usability), automatic litter boxes (Litter-Robot) for automated cleaning. These maintain better cat comfort while reducing owner maintenance burden.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using soft-textured litter comfortably within 24-48 hours
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If owner refuses to abandon crystals:</strong></p>
        <p>1. <strong>Micro-Crystal Alternatives:</strong> Try finer crystal formulations (2-3mm vs 4-6mm standard). Smaller crystals = fewer pressure points, slightly softer feel. Brands: PrettyLitter (health-monitoring crystals, finer texture), Fresh Step Crystals (smaller than average). Still not ideal but better acceptance than large crystals. Improvement from 30% acceptance to maybe 40-45%.</p>
        <p>2. <strong>Crystal + Soft Litter Mix:</strong> Create 70% soft litter (clay/corn) + 30% crystals blend. Soft component provides comfortable texture, crystal component adds some odor absorption. Not perfect for either goal but workable compromise. Many cats tolerate this when pure crystals rejected.</p>
        <p>3. <strong>Dual Box System:</strong> One crystal box (owner preference) + two soft-textured boxes (cat preference). Cat will preferentially use soft boxes but crystal box exists as backup. Owner gets some crystal benefit (one box low-maintenance) while respecting cat's comfort needs (primary boxes comfortable).</p>
        <p>4. <strong>Paw Protection Assessment:</strong> Some crystal rejection relates to existing paw issues. Check cat's paws for: dryness/cracking (crystals worsen), declawing (declawed cats extra-sensitive to hard substrates), arthritis (standing on hard crystals painful for arthritic joints), injuries (cuts, infections). If paw issues present, crystals absolutely contraindicated - must use softest possible substrate.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If crystal forcing causes injury or severe avoidance:</strong> Prolonged crystal exposure can cause: paw pad irritation/dryness (silica desiccant properties dry out skin), micro-abrasions from sharp crystal edges (not visible but painful), learned litter box phobia (associates all boxes with discomfort), permanent alternative surface preferences (seeks soft surfaces - beds, carpets, laundry). Crystal-induced paw sensitivity sometimes takes weeks to resolve even after substrate change - paws need time healing from repeated crystal irritation. If cat develops severe box phobia during crystal use, recovery requires: (1) Complete substrate change to softest option available, (2) Paw pad treatment with moisturizing balm (Musher's Secret, Bag Balm), (3) 2-4 weeks of consistent positive box experiences rebuilding confidence, (4) Possible addition of puppy pads as stepping stones back to box use. Some cats never fully recover from severe crystal trauma - maintain soft surface preferences lifelong requiring permanent alternative solutions (puppy pad training, outdoor access, soft substrate-only boxes). Prevention through appropriate substrate selection avoids these complex recovery scenarios. Crystal litter = high-risk substrate choice with limited benefit over cat-friendly alternatives.</p>
    `
},

"next_to_box_1_just_started_adult_confident_crystal_aversion_just_tell_me": {
    title: "Crystal Litter - Emergency Soft Substrate",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">💎 CRYSTAL REJECTION PROTOCOL</div>
        <p><strong>Crystal litter is too sharp/uncomfortable - 40-50% of cats reject it. Replace with soft clumping litter TODAY.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Replace today, normal use within 24-48 hours
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Remove ALL crystal litter from boxes immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Wash boxes to remove silica dust residue</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Replace with soft-textured clumping litter (clay, corn, or wheat based)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Fill 3-4 inches deep with soft texture</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat should use boxes normally within 24-48 hours</span>
        </div>
        
        <div class="section-title">🔄 If You Want Low-Maintenance</div>
        <p><strong>Alternatives to crystals that cats actually tolerate:</strong></p>
        <p>✅ High-quality clumping clay (Dr. Elsey's - excellent odor control, easy scooping)</p>
        <p>✅ Larger boxes (more litter = longer between complete changes)</p>
        <p>✅ Automatic litter boxes (Litter-Robot - automated cleaning)</p>
        <p>❌ Crystal litter - uncomfortable, high rejection rate</p>
        
        <div class="section-title">⚠️ Crystal Reality</div>
        <p>Crystals marketed for 30-day odor control but ignore cat comfort. Sharp edges hurt paws, can't dig properly, loud crunching sounds. 40-50% rejection rate. Your low-maintenance preference < cat's paw comfort. Use comfortable substrate with good maintenance routine instead.</p>
    `
},

"next_to_box_1_just_started_adult_confident_crystal_aversion_step_by_step": {
    title: "Crystal Aversion - Immediate Soft Transition",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Crystal Removal Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Empty all boxes completely - remove all crystal litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Wash boxes with hot water and soap - remove silica dust residue</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Rinse boxes thoroughly and dry completely</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Go buy soft-textured clumping litter (clay, corn, or wheat based)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> Fill boxes with new soft litter 3-4 inches deep</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using soft litter boxes comfortably within 24-48 hours
        </div>
        
        <div class="section-title">📋 Days 1-3: Recovery Monitoring</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Most cats use soft litter immediately - watch for obvious relief/comfort</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Check cat's paws for any crystal-induced irritation (dryness, redness)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Accidents should stop completely with comfortable substrate available</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> If using soft litter perfectly: SUCCESS. Crystals were the problem.</span>
        </div>
        
        <div class="section-title">📋 If Paw Irritation Present</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Apply paw balm (Musher's Secret or Bag Balm) to dry/cracked pads</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-7:</strong> Continue paw treatment daily until pads soft and healthy again</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Week 2:</strong> Paws should fully recover with soft substrate use</span>
        </div>
        
        <div class="section-title">⚠️ Choosing Long-Term Soft Substrate</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 1:</strong> Unscented clumping clay (Arm & Hammer, Tidy Cats, Dr. Elsey's)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 2:</strong> Corn-based clumping (World's Best - soft + eco-friendly)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 3:</strong> Wheat-based (Swheat Scoop - biodegradable, soft texture)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Test:</strong> Try small bags of each, see which texture cat prefers most</span>
        </div>
        
        <div class="section-title">⚠️ Prevention Forever</div>
        <p><strong>Rule for life:</strong> Avoid hard, sharp, or large-format substrates. Cats prefer soft, fine-grain textures matching natural sand/soil. Crystal litter prioritizes human convenience over cat comfort - not worth the elimination problems. Stick with soft clumping litters permanently. If paw sensitivity develops, use ONLY softest options available (paper-based shredded, ultra-fine clay, corn-based).</p>
    `
},

// ENVIRONMENTAL 48: GRAIN SIZE SENSITIVITY - All 3 archetypes

"next_to_box_1_about_a_week_adult_anxious_grain_size_help_me_understand": {
    title: "Litter Grain Size Sensitivity - Texture Preference Specificity",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🔬 Grain Size Sensitivity Assessment</div>
        <p><strong>Switch to ultra-fine grain litter (0.5-1mm particle size) immediately as anxious cats often reject coarse textures that feel wrong to sensitive paw pads despite same litter type/brand.</strong></p>
        
        <div class="why-section">
            <h4>Why grain size matters more than litter type:</h4>
            <p>Grain size is most critical texture variable affecting cat acceptance. "About a week" of avoidance after switching litter brands suggests: (1) Same litter type (clay to clay, corn to corn) but different grain size caused rejection, (2) Paw pad sensitivity to coarse particles - larger grains create pressure points, uncomfortable texture, (3) Digging satisfaction - fine grains shift smoothly allowing natural digging, coarse grains feel chunky/unnatural, (4) Covering effectiveness - fine grains form smooth covering layer, coarse grains leave gaps/uneven coverage. Anxious cats particularly sensitive to texture variations - what humans perceive as "same litter" (both clay, both unscented) cats experience as completely different based on grain size alone. Grain size spectrum: Ultra-fine (0.5-1mm - sand-like), Fine (1-2mm - most clumping clay), Medium (2-4mm - some clay, most alternatives), Coarse (4-6mm+ - poor acceptance). Most cats prefer ultra-fine to fine range matching natural sand substrate.</p>
        </div>
        
        <div class="section-title">🔬 Grain Size Impact on Feline Comfort</div>
        <p><strong>Paw Pad Mechanoreceptors:</strong> Cat paw pads contain dense concentrations of touch receptors (Meissner's corpuscles, Merkel cells) providing detailed texture feedback. Fine grains: distributed pressure across many contact points, smooth comfortable feel. Coarse grains: concentrated pressure on fewer points, chunky uncomfortable texture. Anxious cats have heightened sensory sensitivity - process texture differences more intensely than confident cats.</p>
        <p><strong>Grain Size Categories:</strong>
        - Ultra-fine (0.5-1mm): Premium clumping clay (Dr. Elsey's Ultra), some silica gels. Closest to natural sand texture. Highest acceptance rate (90-95%).
        - Fine (1-2mm): Standard clumping clay (Tidy Cats, Arm & Hammer). Good acceptance (80-85%).
        - Medium (2-4mm): Some clay blends, corn litter, wheat litter. Moderate acceptance (60-70%).
        - Coarse (4-6mm+): Large-grain clay, walnut shells, some crystals. Lower acceptance (40-60%).</p>
        <p><strong>Digging Mechanics:</strong> Fine grains flow smoothly when dug - cat can create clean depression, satisfying pre-elimination ritual. Coarse grains resist flow - clumpy movement, gaps in depression, frustrating digging experience. Natural feline substrate (sand, loose soil) is fine-grain (0.5-2mm) establishing evolutionary template cats judge all substrates against.</p>
        <p><strong>Covering Behavior:</strong> Post-elimination covering serves sanitation (reduce odor attracting predators/competitors) and psychological closure (completing elimination sequence). Fine grains: smooth coverage layer, waste fully concealed, behavioral sequence completed satisfactorily. Coarse grains: lumpy coverage, visible waste gaps, incomplete behavioral sequence creating mild stress (repeated failed covering attempts).</p>
        <p><strong>Moisture Interaction:</strong> Fine grains: clump tightly around urine forming solid mass easy to remove. Coarse grains: looser clumping, crumblier, more litter waste during scooping. Affects cleanliness perception - boxes with coarse litter look/smell dirtier faster even with same scooping frequency.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Switch to ultra-fine grain within 24 hours, acceptance within 2-3 days
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Ultra-Fine Grain Transition Protocol:</strong></p>
        <p>1. <strong>Immediate Switch to Ultra-Fine (Today):</strong> Replace current coarse litter with ultra-fine options: Dr. Elsey's Ultra (0.5-1mm premium clay, specifically formulated for cats refusing other litters), Precious Cat Ultra (similar ultra-fine clay), World's Best Multi-Cat (fine-grain corn formula), Arm & Hammer Clump & Seal (finer than standard Arm & Hammer). Key criterion: grain size <2mm, preferably <1mm.</p>
        <p>2. <strong>No Gradual Transition Needed:</strong> Unlike litter type changes (clay to non-clay), grain size changes within same litter type don't require gradual mixing. Anxious cat rejecting coarse grain will immediately prefer fine grain of same material. Direct complete switch appropriate.</p>
        <p>3. <strong>Texture Comparison Test:</strong> If uncertain whether grain size is problem: set up two boxes side-by-side. Box A: current coarse litter. Box B: ultra-fine alternative. Monitor 48 hours - if cat shows strong preference for fine-grain box (uses 80%+ of time), grain size confirmed as issue. Remove coarse box, add second fine-grain box for appropriate total.</p>
        <p>4. <strong>Depth Matters with Fine Grain:</strong> Ultra-fine litter needs adequate depth (3-4 inches minimum) to allow proper digging. Thin layer (1-2 inches) of fine grain doesn't satisfy digging instinct - cat digs to hard plastic bottom feeling wrong. Deeper layer provides sand-like experience allowing complete natural behaviors.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Confident box use with visible comfort within 2-3 days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If ultra-fine still shows avoidance:</strong></p>
        <p>1. <strong>Multi-Texture Testing:</strong> Grain size may not be sole issue. Test multiple ultra-fine options: clay-based (Dr. Elsey's), corn-based (World's Best), wheat-based (Swheat Scoop fine formula). Same fine grain size but different materials/scents. Some cats accept one fine-grain type while rejecting others - material sensitivity overlays grain size preference.</p>
        <p>2. <strong>Sand Substrate Trial:</strong> For extremely texture-sensitive cats: try children's play sand (thoroughly washed, food-grade). Natural substrate closest to evolutionary template. Drawbacks: doesn't clump (requires complete daily changes), tracks heavily, messy. But some highly sensitive cats only accept actual sand - worth testing if ultra-fine litters all rejected.</p>
        <p>3. <strong>Paw Sensitivity Medical Check:</strong> If cat rejects all comfortable-grain substrates: investigate underlying paw issues. Schedule veterinary examination checking for: pododermatitis (paw pad inflammation), arthritis affecting paw joints, neurological issues causing altered sensation, declawing complications (if applicable). Medical paw sensitivity requires addressing underlying condition, not just substrate adjustment.</p>
        <p>4. <strong>Alternative Substrates:</strong> If conventional litters all rejected regardless of grain size: consider non-traditional options: shredded paper (office shredder, newspaper - ultra-soft, 1mm strips), puppy pads (some cats accept these over any litter), artificial grass patches (Fresh Patch - mimics outdoor elimination), soil/dirt boxes (outdoor cats adapted to natural substrate). These aren't ideal but provide acceptable alternatives for cats with severe texture sensitivities.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If grain size sensitivity part of broader anxiety disorder:</strong> Texture rejection sometimes symptom of generalized anxiety rather than isolated preference. Indicators: (1) Multiple substrate types rejected despite appropriate grain size, (2) Excessive circling/sniffing before box entry even with accepted litter, (3) Other anxiety behaviors present (hiding, over-grooming, aggressive, appetite changes), (4) Improvement with substrate changes temporary - avoidance returns after days/weeks. If broader anxiety suspected: requires comprehensive anxiety management: (1) Environmental modifications beyond just litter (Feliway diffusers, safe hiding spaces, routine consistency), (2) Veterinary behavioral consultation for anxiety diagnosis, (3) Possible anti-anxiety medication (fluoxetine long-term, gabapentin situational), (4) Systematic desensitization to box area, (5) Realistic assessment whether cat's anxiety level manageable in current environment or if specialized placement needed. Grain size optimization is important first step but sometimes insufficient alone for severely anxious individuals requiring multi-modal anxiety intervention.</p>
    `
},

"next_to_box_1_about_a_week_adult_anxious_grain_size_just_tell_me": {
    title: "Grain Size - Emergency Ultra-Fine Switch",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🔬 GRAIN SIZE REJECTION PROTOCOL</div>
        <p><strong>Your litter grain size is too coarse - anxious cats need ultra-fine texture. Switch to Dr. Elsey's Ultra or similar TODAY.</strong></p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Switch today, acceptance within 2-3 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Remove current coarse-grain litter from all boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy ultra-fine grain litter TODAY: Dr. Elsey's Ultra (best for anxious cats)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Fill boxes 3-4 inches deep with ultra-fine texture (depth matters!)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat should use boxes with obvious comfort within 48 hours</span>
        </div>
        
        <div class="section-title">🔄 Best Ultra-Fine Options</div>
        <p><strong>Ranked by grain fineness:</strong></p>
        <p>1. Dr. Elsey's Ultra (0.5-1mm - finest available, best for sensitive cats)</p>
        <p>2. Precious Cat Ultra (0.5-1mm - similar to Dr. Elsey's)</p>
        <p>3. World's Best Multi-Cat (1-1.5mm - fine-grain corn)</p>
        <p>4. Arm & Hammer Clump & Seal (1-2mm - finer than standard A&H)</p>
        
        <div class="section-title">⚠️ Grain Size Reality</div>
        <p>Anxious cats feel texture differences humans can't perceive. Coarse grain (3-5mm) feels like walking on gravel to sensitive paws. Ultra-fine (0.5-1mm) feels like soft sand - what cats evolved to use. This isn't pickiness - it's sensory sensitivity. Use finest grain available.</p>
    `
},

"next_to_box_1_about_a_week_adult_anxious_grain_size_step_by_step": {
    title: "Grain Size - Ultra-Fine Transition Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Ultra-Fine Switch Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Empty all boxes - remove coarse-grain litter completely</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Go buy ultra-fine grain litter - Dr. Elsey's Ultra preferred</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Fill boxes with ultra-fine litter to 3-4 inches depth (NOT 1-2 inches - needs depth)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Show cat the new ultra-fine texture - place cat near box, let them investigate</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using boxes comfortably with no hesitation within 2-3 days
        </div>
        
        <div class="section-title">📋 Days 1-3: Texture Acceptance Monitoring</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Watch first box use - cat should enter confidently, dig comfortably, cover properly</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Good signs: immediate comfortable digging, no hesitation, relaxed body language</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Accidents should stop completely with comfortable grain size available</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> If using ultra-fine perfectly: SUCCESS. Grain size was the issue.</span>
        </div>
        
        <div class="section-title">📋 If Still Showing Hesitation (Days 4-7)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Try different ultra-fine brand - Dr. Elsey's vs World's Best vs Precious Cat</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 5:</strong> Set up comparison test - Box A with one ultra-fine brand, Box B with another</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 6-7:</strong> Monitor which box cat prefers - use that brand exclusively</span>
        </div>
        
        <div class="section-title">📋 Depth Verification Check</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Measure litter depth:</strong> Should be 3-4 inches minimum for ultra-fine to work properly</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Common mistake:</strong> Using only 1-2 inches - cat digs to hard bottom, feels wrong</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Correct depth:</strong> Cat should be able to dig 2-3 inches deep without hitting box bottom</span>
        </div>
        
        <div class="section-title">⚠️ Long-Term Grain Size Maintenance</div>
        <p><strong>Rule for life:</strong> Once ultra-fine grain accepted, NEVER switch back to coarser textures. Anxious cats with grain sensitivity maintain this preference lifelong. Stick with finest grain options permanently. When buying new litter, always choose "ultra" or "fine grain" formulations - standard or coarse versions will cause regression.</p>
        
        <p><strong>Brand consistency:</strong> Once you find ultra-fine brand cat loves (Dr. Elsey's, Precious Cat, etc), stick with that exact product. Even within "ultra-fine" category, subtle grain variations exist. Anxious cats prefer consistency - same texture every time.</p>
    `
},

// ENVIRONMENTAL 49: WET LITTER AVERSION - All 3 archetypes

"next_to_box_1_several_weeks_adult_confident_wet_litter_help_me_understand": {
    title: "Wet Litter Aversion - Clump Adhesion Sensitivity",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">💧 Wet Litter Clump Adhesion Assessment</div>
        <p><strong>Increase scooping frequency to 3x daily minimum and switch to premium hard-clumping formula that forms tight non-sticky clumps preventing paw contamination that confident cats find intolerable after weeks of exposure.</strong></p>
        
        <div class="why-section">
            <h4>Why wet litter clumps cause box avoidance:</h4>
            <p>Wet litter creating paw contamination problems indicates: (1) Insufficient scooping frequency - urine clumps sit too long, outer layer stays moist/sticky, (2) Poor-quality litter - weak clumping formula creates soft muddy masses instead of hard discrete clumps, (3) Box saturation - litter used beyond capacity, bottom layer permanently damp, (4) High-volume urination - multiple cats or medical polyuria overwhelms litter absorption. "Several weeks" in confident adult suggests progressive problem - initially tolerated occasional paw contact with clumps, but cumulative experience of repeated contamination exceeded tolerance. Elimination next to box indicates: "I know correct location but standing in wet sticky substance is intolerable." Cats are fastidious groomers - paw contamination triggers immediate disgust response. After elimination, cat grooms paws by licking - wet litter stuck to paws means ingesting litter particles, unpleasant taste, stress. Confident cats show clear disgust responses - will shake paws vigorously, avoid box, seek clean alternative surfaces.</p>
        </div>
        
        <div class="section-title">🔬 Wet Litter Formation and Feline Response</div>
        <p><strong>Clumping Chemistry:</strong> Clumping litter (typically sodium bentonite clay) absorbs urine and expands, clay particles bind together forming solid mass. Quality clumping: rapid absorption (clump forms within seconds), hard exterior (dry surface prevents tracking), tight binding (clump holds together during scooping). Poor clumping: slow absorption (urine spreads before clumping), soft exterior (stays moist/sticky hours after formation), loose binding (clump crumbles during removal leaving debris).</p>
        <p><strong>Clump Aging Timeline:</strong>
        - 0-2 hours post-formation: Clump exterior dries, interior remains moist. Surface slightly tacky but manageable.
        - 2-8 hours: Exterior fully dried forming crust. If undisturbed, minimal paw contact risk.
        - 8-24 hours: Cat stepping on aged clump breaks crust, exposing moist interior. Sticky layer transfers to paws.
        - 24+ hours: Multiple cats disturbing clumps, or new urine added near old clumps, creates wet litter "minefield" - numerous sticky spots scattered throughout box.
        - 3-7 days: If scooping neglected, entire box becomes damp/sticky - bottom layer saturated, fresh litter on top cosmetic only.</p>
        <p><strong>Paw Contamination Impacts:</strong> When wet litter adheres to paws: (1) Immediate discomfort - sticky texture between toes, (2) Grooming ingestion - cat licks paws clean, swallows clay particles (usually harmless but unpleasant), (3) Tracking - wet litter sticks to floors, furniture, bedding throughout house, (4) Learned avoidance - brain associates box with disgusting sticky paw experience, seeks alternative clean surfaces. Confident cats tolerate brief occasional contamination but reject chronically wet boxes decisively.</p>
        <p><strong>High-Risk Scenarios:</strong>
        - Multi-cat households: 2+ cats sharing boxes = rapid clump accumulation overwhelming single-daily scooping
        - Medical polyuria: Kidney disease, diabetes, hyperthyroidism cause increased urination (4-6x normal volume) saturating litter quickly
        - Humid climates: High ambient humidity slows clump drying, keeps exterior tacky longer
        - Poor ventilation: Litter rooms without air circulation = slow moisture evaporation, prolonged stickiness
        - Inadequate litter depth: <3 inches depth = urine reaches box bottom before absorbed, creates damp layer cat stands on</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Premium litter + 3x daily scooping = improvement within 3-5 days
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Wet Litter Elimination Protocol:</strong></p>
        <p>1. <strong>Complete Litter Replacement (Today):</strong> Current litter likely saturated at bottom even if surface looks clean. Empty ALL boxes completely. Wash with hot water removing all residue. Dry thoroughly before refilling.</p>
        <p>2. <strong>Premium Hard-Clumping Litter:</strong> Replace with highest-quality clumping formula: Dr. Elsey's Precious Cat Ultra (rock-hard clumps, minimal dust), Arm & Hammer Clump & Seal (hard clumps, excellent odor seal), World's Best Multi-Cat (corn-based, tight clumping, natural), Boxiecat (premium clay, instant hard clumps). Avoid: generic/store-brand clay (weak clumping), non-clumping clay (absorbs but doesn't contain = bottom saturation), crystal (doesn't clump, entire box stays damp).</p>
        <p>3. <strong>Increase Scooping Frequency:</strong> Minimum 3x daily for multi-cat or high-use boxes. Morning, afternoon, evening. Removes clumps before they age into sticky stage. Set phone reminders. Non-negotiable if wet litter is problem.</p>
        <p>4. <strong>Adequate Litter Depth:</strong> Fill boxes to 4-5 inches depth (deeper than standard 3 inches). Extra depth provides buffer - urine absorbed in middle layers, never reaches bottom. Top layer remains dry and comfortable.</p>
        <p>5. <strong>Box Number Increase:</strong> Add 1-2 additional boxes beyond N+1 rule. More boxes = usage distributed = each box gets less urine = stays drier longer between scoopings. For 2 cats: minimum 4 boxes instead of standard 3.</p>
        <p>6. <strong>Box Replacement:</strong> Old boxes with scratches harbor moisture/bacteria. Scratches prevent complete drying even with frequent scooping. Replace boxes every 6-12 months depending on usage intensity. Smooth plastic = better drainage and cleaning.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Paws stay clean after box use, normal elimination within 5-7 days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If premium litter + frequent scooping insufficient:</strong></p>
        <p>1. <strong>Medical Polyuria Investigation:</strong> If cat urinating excessively (>4x daily, large volumes), investigate medical causes. Schedule veterinary examination including: urinalysis (specific gravity, glucose, protein), blood work (kidney values, glucose, thyroid), blood pressure. Chronic kidney disease, diabetes mellitus, hyperthyroidism all cause polyuria overwhelming any litter system. Treat underlying condition, not just symptom.</p>
        <p>2. <strong>Non-Clumping Alternatives:</strong> If clumping formula creating unavoidable stickiness: try non-clumping alternatives that don't form wet masses: Pine pellets (Fresh Step non-clumping - pellets disintegrate into sawdust when wet, absorbs without sticky clumps), Paper pellets (Yesterday's News - absorbs deeply, minimal surface moisture), Crystal litter (silica gel absorbs internally, surface stays dry). Trade-off: requires complete litter changes more frequently (3-5 days vs weekly) since cannot scoop urine, only solids.</p>
        <p>3. <strong>Litter Box Liners:</strong> Disposable or reusable liners create barrier between litter and box bottom. Prevents saturation penetration. Drawbacks: some cats dislike liner texture, may dig/tear liner, not universal solution. Worth testing if bottom saturation is specific problem.</p>
        <p>4. <strong>Self-Cleaning Litter Boxes:</strong> Automatic boxes (Litter-Robot, CatGenie) remove waste within minutes of deposit. Prevents clump aging = no sticky stage. Expensive ($400-700) but effective solution for owners unable to scoop 3x daily. Caution: some cats reject automated boxes - review automatic box fear solutions before purchasing.</p>
        <p>5. <strong>Litter Additives:</strong> Moisture-absorbing additives mixed with litter: baking soda (1 cup per box), zeolite granules (natural mineral absorber), commercial litter fresheners. Help absorb excess moisture, reduce stickiness. Supplement to frequent scooping, not replacement.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If wet litter created permanent soft surface preference:</strong> Prolonged exposure to chronically wet boxes can condition permanent alternative location preferences. Cat learned: "soft dry surfaces (beds, carpets, laundry) are comfortable. Litter boxes are wet and sticky = avoid." Recovery requires: (1) Complete litter system overhaul (premium litter, 3x daily scooping, multiple boxes), (2) Enzyme cleaning all alternative surfaces removing attraction, (3) Temporary blocking of preferred soft areas (aluminum foil, plastic sheeting), (4) Litter attractants (Dr. Elsey's Cat Attract) rebuilding positive box associations, (5) Time - 2-4 weeks minimum for learned preference to extinguish even after wet litter problem solved. Some cats never fully overcome soft surface preferences learned during chronic wet litter exposure - require permanent management strategies (waterproof mattress covers, restricted access to bedrooms, puppy pad backups). Prevention through proper litter maintenance infinitely easier than correcting entrenched alternative preferences. Wet litter tolerance has limits - once exceeded, difficult to reverse damage to house training foundation.</p>
    `
},

"next_to_box_1_several_weeks_adult_confident_wet_litter_just_tell_me": {
    title: "Wet Litter - Emergency Dry Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">💧 WET LITTER PROTOCOL</div>
        <p><strong>Your litter is staying wet/sticky - cat getting it on paws and avoiding boxes. Scoop 3x daily and use premium hard-clumping litter.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Changes today, improvement within 3-5 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Empty ALL boxes completely - current litter likely saturated at bottom</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Wash and dry boxes completely before refilling</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy premium hard-clumping litter: Dr. Elsey's Ultra, Arm & Hammer Clump & Seal, or World's Best</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Fill boxes 4-5 inches deep (deeper than usual - needs depth for absorption)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Scoop 3x DAILY - morning, afternoon, evening (set phone alarms)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Add 1-2 more boxes to distribute usage (keeps each box drier)</span>
        </div>
        
        <div class="section-title">🔄 If Cat Urinating Excessively</div>
        <p>If cat using box 4-6+ times daily with large volumes: medical issue (kidney disease, diabetes, hyperthyroidism). Call vet for blood work/urinalysis. Medical polyuria overwhelms any litter system.</p>
        
        <div class="section-title">⚠️ Scooping Reality</div>
        <p>3x daily scooping = 9 minutes total per day (3 minutes each session). That's what's required to keep boxes dry with multiple cats or high use. Less frequent = wet sticky litter = cat avoidance. Set reminders. Make it routine. Non-negotiable.</p>
    `
},

"next_to_box_1_several_weeks_adult_confident_wet_litter_step_by_step": {
    title: "Wet Litter - Drying Protocol Implementation",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Complete Litter Reset</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Empty all litter boxes completely - bag and discard all old litter</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Wash each box with hot water and soap - scrub bottom and sides thoroughly</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Rinse completely and dry with towels (or air dry 2 hours)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Inspect boxes for deep scratches - if heavily scratched, replace with new boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> Purchase premium hard-clumping litter (Dr. Elsey's Ultra, Arm & Hammer Clump & Seal, or World's Best Multi-Cat)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 6:</strong> Fill boxes to 4-5 inches depth (measure with ruler - needs extra depth)</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Litter stays dry, paws stay clean, normal box use within 5-7 days
        </div>
        
        <div class="section-title">📋 Daily Scooping Schedule (PERMANENT)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Morning (8am):</strong> Scoop all clumps from all boxes. Remove any solid waste. Takes 3 minutes.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Afternoon (3pm):</strong> Scoop again - removes fresh clumps before they age into sticky stage. Takes 3 minutes.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening (9pm):</strong> Final scoop of day - ensures overnight boxes stay clean. Takes 3 minutes.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Set 3 phone alarms:</strong> Label as "SCOOP LITTER" at 8am, 3pm, 9pm daily</span>
        </div>
        
        <div class="section-title">📋 Weekly Maintenance</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Every Sunday:</strong> Complete litter change even if looks clean (bottom layer may be damp)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Every Sunday:</strong> Wash boxes, dry completely, refill to 4-5 inches</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Every Sunday:</strong> Top off litter depth mid-week if fallen below 4 inches</span>
        </div>
        
        <div class="section-title">📋 Days 1-7: Monitoring Improvement</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> After each scoop session, check litter surface - should be completely dry</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 2-3:</strong> Watch cat's paws after box use - should emerge clean, no litter stuck to pads</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-5:</strong> Accidents should reduce significantly as cat realizes boxes staying dry now</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 7:</strong> If boxes staying completely dry and cat using normally: SUCCESS. Maintain 3x daily scooping permanently.</span>
        </div>
        
        <div class="section-title">⚠️ If Still Wet After Week 1</div>
        <p><strong>Possible causes requiring additional action:</strong></p>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Too many cats, not enough boxes:</strong> Add 2 more boxes to distribute usage</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Medical polyuria:</strong> Cat urinating 4-6+ times daily = schedule vet appointment (kidney/diabetes/thyroid check)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Humid climate/poor ventilation:</strong> Run dehumidifier or fan in litter room</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Litter quality:</strong> Try different premium brand - some clump harder than others</span>
        </div>
        
        <div class="section-title">⚠️ Long-Term Commitment</div>
        <p><strong>Reality check:</strong> 3x daily scooping = permanent requirement if wet litter is problem in your household. This is 9 minutes daily total - less than one TV commercial break. Cat's comfort and house training > minor inconvenience. Set alarms, build routine, maintain consistency. Skipping sessions = wetlitter returns = cat avoidance returns. No shortcuts.</p>
    `
},

// ENVIRONMENTAL 50: HOOD CLAUSTROPHOBIA - All 3 archetypes

"next_to_box_1_several_weeks_adult_anxious_hood_help_me_understand": {
    title: "Covered Box Claustrophobia - Enclosure Anxiety",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🏠 Covered Box Anxiety Assessment</div>
        <p><strong>Remove ALL covers/hoods from litter boxes immediately as enclosed designs create entrapment anxiety, ammonia concentration, and predator vulnerability perception that anxious cats cannot tolerate.</strong></p>
        
        <div class="why-section">
            <h4>Why covered boxes cause anxiety and avoidance:</h4>
            <p>Covered/hooded litter boxes create multiple psychological and physical problems for anxious cats: (1) Entrapment fear - single entrance/exit creates vulnerability, cat fears being cornered without escape route during elimination, (2) Ammonia concentration - cover traps odors, ammonia levels 300-500% higher than open boxes, painful to sensitive nasal passages, (3) Visual isolation - cannot see approaching threats (humans, other pets) while in vulnerable elimination position, (4) Size constriction - hood reduces usable interior space, large cats physically cramped, turning difficult. "Several weeks" suggests initial tolerance breaking down as cumulative anxiety experiences overwhelm coping. Elimination next to box indicates: "I know correct location but cannot tolerate enclosed space." This is legitimate claustrophobia response, not behavioral defiance. Covered boxes marketed to humans for aesthetics/odor containment but create cat welfare problems. Anxious cats especially vulnerable - need environmental control and escape options impossible in covered designs.</p>
        </div>
        
        <div class="section-title">🔬 Covered Box Design Problems</div>
        <p><strong>Entrapment Psychology:</strong> During elimination, cat is maximally vulnerable - focused on physical process, reduced situational awareness, compromised escape position (squatting). In nature, cats eliminate in open areas allowing 360° visual surveillance for predators/competitors. Covered box violates this instinct - single small entrance (typically 7-9" opening), walls blocking peripheral vision, hood preventing overhead monitoring. Anxious cats process this as "trap" - triggering fight-or-flight response even in safe domestic environment.</p>
        <p><strong>Ammonia Toxicity:</strong> Cat urine breaks down into ammonia gas. Open boxes: ammonia disperses into room air, diluted to tolerable levels. Covered boxes: ammonia trapped under hood, concentrates to 300-500% higher levels than open boxes. At these concentrations causes: eye watering, nasal irritation, respiratory discomfort, headaches. Cats' 200 million olfactory receptors vs humans' 5 million = exponentially more painful ammonia exposure. Standing in enclosed space filled with concentrated ammonia = chemical torture, not just unpleasant odor.</p>
        <p><strong>Size Constraints:</strong> Standard covered box interior: 18"L x 14"W x 12"H. Minus hood structure = usable space ~16"x12"x9". For 15+ lb cat (12-15" body length): barely enough room to turn around, cannot dig comfortably, exits require awkward crouching. Large breeds (Maine Coon, Ragdoll, Norwegian Forest) physically cannot fit comfortably - forced contortions during elimination create stress and avoidance.</p>
        <p><strong>Door Flap Complications:</strong> Many covered boxes include plastic door flaps supposedly providing privacy. Actually create additional problems: (1) Physical barrier - cat must push through, requires effort/confidence, (2) Noise - flap makes clattering sound when pushed, startles during vulnerable moment, (3) Entrapment intensification - flap closing behind cat creates complete enclosure, (4) Tail caught - long-haired cats risk tail catching in flap causing pain/fear. Anxious cats often refuse boxes with door flaps entirely.</p>
        <p><strong>Marketing vs Reality:</strong> Covered boxes marketed for: "privacy" (cats don't want/need privacy from trusted family - they need visibility for security), "odor control" (traps odor inside box making it worse for cat while hiding it from humans), "aesthetics" (humans prefer hidden boxes, cats prefer accessible open designs). Human preferences directly contradicting cat welfare.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Remove covers immediately - anxious cats cannot adapt to covered designs
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Hood Removal Protocol:</strong></p>
        <p>1. <strong>Remove All Covers Today:</strong> Detach and discard (or store) all hoods, covers, door flaps from every litter box. Create completely open boxes - no barriers, no partial covers, no privacy screens attached to boxes. Most anxious cats resume normal box use within 24-48 hours once covers removed.</p>
        <p>2. <strong>Proper Open Box Placement:</strong> Removing cover exposes box contents to view. Place open boxes in appropriate locations: corners of low-traffic rooms facing room entrance (cat can see approaching people), spare bedrooms, home offices, bathrooms with door always open. Never place open boxes in: high-traffic hallways, kitchens, living rooms with constant activity. Balance needed: accessible but not in middle of household chaos.</p>
        <p>3. <strong>Large Open Box Selection:</strong> If previous covered boxes were standard size, upgrade to larger open boxes: 22"x18" minimum for average cats, 24"x20" for large breeds. Removing hood should improve space, not maintain cramped conditions. Consider extra-large storage bins (30-40 quart) providing maximum space and comfort.</p>
        <p>4. <strong>Privacy Screens (Optional, Separate from Box):</strong> If owner concerned about box visibility: add decorative folding screens, plants, or furniture creating visual barrier AROUND box location without covering box itself. Difference: screens provide human visual privacy while maintaining cat's 360° awareness and escape routes. Place screens 12-18" away from box sides, never attached to box structure.</p>
        <p>5. <strong>Odor Control Without Covers:</strong> If odor drove covered box choice: proper open box odor management: (1) Scoop 2x daily minimum (removes odor source before it develops), (2) Premium clumping litter with excellent odor control (Dr. Elsey's, Arm & Hammer Clump & Seal), (3) Weekly complete litter changes, (4) Box washing with enzymatic cleaner, (5) Activated carbon air filters in litter room, (6) Adequate ventilation (window, fan). These manage odor effectively without covering box and torturing cat.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using open boxes confidently within 24-48 hours
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If removing cover insufficient (generalized box fear developed):</strong></p>
        <p>1. <strong>Complete Box Replacement:</strong> Cat may have developed negative association with specific boxes used during covered-box trauma period. Purchase entirely NEW open boxes, place in DIFFERENT locations from previous covered boxes. Gives clean slate - new boxes without scary memories. Remove old covered boxes completely from house.</p>
        <p>2. <strong>Ultra-Low Entry Open Boxes:</strong> If residual anxiety about entering any box structure: use ultra-shallow boxes. Options: under-bed storage containers (36"x18"x6" - huge surface, minimal walls), cement mixing tubs from hardware stores (36"x24"x8"), top-entry boxes with top removed (converts to shallow open box). Extremely low sides provide maximum openness reducing any remaining enclosure anxiety.</p>
        <p>3. <strong>Multiple Small Open Boxes vs Few Large:</strong> Instead of 2-3 standard boxes: provide 4-5 smaller open boxes (shoe-box sized litter pans) distributed throughout house. Gives anxious cat many choices, reduces "commitment" needed to use any single box. More options = more control = reduced anxiety.</p>
        <p>4. <strong>Gradual Desensitization (If Must Use Covered):</strong> ONLY if apartment lease absolutely requires covered boxes (rare). Extremely gradual reintroduction over 8-12 weeks: Weeks 1-4: Open box only, rebuild confidence. Weeks 5-6: Hood placed NEXT to box (not on it), cat habituates to presence. Weeks 7-8: Hood balanced on box edge, not secured. Weeks 9-10: Hood loosely attached, easily displaced if cat pushes. Weeks 11-12: Hood secured but door flap removed permanently. Success rate: <40% even with perfect gradual protocol. Most anxious cats never accept covers - owner must prioritize cat welfare over lease preferences or seek exception from landlord citing pet welfare needs.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If covered box created severe lasting trauma:</strong> Some cats develop generalized litter box phobia from extended covered box exposure - avoid ALL boxes regardless of design due to association between "enclosed space" and "elimination." Signs: circling boxes without entering, sniffing entrance then fleeing, elimination in completely different areas (bathtubs, sinks, corners), hiding after elimination attempts. Recovery requires: (1) Complete environmental reset - new boxes, new locations, new litter type, (2) Feliway diffusers throughout home creating calm associations, (3) Litter attractants (Dr. Elsey's Cat Attract) rebuilding positive box associations, (4) Possible anti-anxiety medication (gabapentin, fluoxetine) during retraining period, (5) Professional veterinary behaviorist consultation for systematic desensitization protocol, (6) Time - severe box phobias require 1-3 months intensive retraining, some never fully resolve. Prevention infinitely easier: NEVER use covered boxes with anxious cats. Open boxes are cat welfare requirement, not optional preference. If aesthetics important: invest in attractive furniture-style enclosed litter box FURNITURE (cat enters furniture piece containing open boxes inside) maintaining open box design while hiding from human view. Companies: Tidy Cats Breeze Hooded System (misleading name - actually furniture cabinet), Modern Cat Designs, Way Basics. These satisfy human aesthetic needs without compromising cat's open-box welfare requirements.</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_hood_just_tell_me": {
    title: "Covered Box - Emergency Hood Removal",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🏠 COVERED BOX PANIC PROTOCOL</div>
        <p><strong>Covered boxes trap your anxious cat in enclosed space with concentrated ammonia - remove ALL hoods TODAY. Problem solves within 24-48 hours.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Covered boxes = entrapment fear + ammonia torture for anxious cats
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Remove ALL hoods/covers from every litter box immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Remove door flaps if present (throw away - don't reuse)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place open boxes in low-traffic corners facing room entrances</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat should use open boxes normally within 24-48 hours</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If worried about visibility: add decorative screen 12-18" AWAY from box (not attached)</span>
        </div>
        
        <div class="section-title">🔄 Odor Control Without Covers</div>
        <p><strong>Covers don't eliminate odor - they trap it inside torturing your cat. Real solutions:</strong></p>
        <p>✅ Scoop 2x daily minimum</p>
        <p>✅ Premium odor-control litter (Dr. Elsey's, Arm & Hammer Clump & Seal)</p>
        <p>✅ Weekly complete litter changes</p>
        <p>✅ Air purifier with carbon filter in litter room</p>
        <p>❌ Covered boxes - trap ammonia inside, make problem worse for cat</p>
        
        <div class="section-title">⚠️ Covered Box Reality</div>
        <p>Covered boxes marketed for human aesthetics/privacy but create cat welfare crisis. Ammonia concentration 300-500% higher inside covers. Anxious cats feel trapped. One exit = predator vulnerability. Your cat avoiding box because it's actual torture chamber, not because they're being difficult. Open boxes = immediate solution.</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_hood_step_by_step": {
    title: "Hood Removal - Immediate Open Box Transition",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Hood Removal Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Detach and remove ALL hoods/covers from every litter box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Remove door flaps completely (discard - these are never cat-friendly)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Clean boxes thoroughly - covered boxes accumulate more waste residue</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Refill with fresh litter to 3-4 inches depth</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> Position open boxes in corners of low-traffic rooms facing room entrance</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 6:</strong> Show cat the newly opened boxes - place cat near box, let them investigate</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using open boxes confidently within 24-48 hours
        </div>
        
        <div class="section-title">📋 Days 1-2: Recovery Monitoring</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Watch first open box use - cat should enter confidently without hesitation</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Good signs: immediate entry, relaxed body language, no head-checking/scanning, normal digging</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Accidents should stop completely with open boxes available</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> If using open boxes perfectly: SUCCESS. Covers were the problem.</span>
        </div>
        
        <div class="section-title">📋 If Concerned About Box Visibility</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 1:</strong> Place decorative folding screen 12-18" away from box (not attached) for human visual barrier</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 2:</strong> Use tall plants flanking box location creating natural privacy screen</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 3:</strong> Invest in furniture-style litter box cabinet (open boxes inside furniture, hidden from human view)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>NEVER:</strong> Reattach hoods/covers - cat's welfare > human aesthetics</span>
        </div>
        
        <div class="section-title">📋 Odor Management Without Covers</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Morning:</strong> Scoop all open boxes thoroughly</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening:</strong> Scoop again - 2x daily minimum prevents odor buildup</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weekly:</strong> Complete litter change and box washing</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Continuous:</strong> Run air purifier with carbon filter in litter room</span>
        </div>
        
        <div class="section-title">⚠️ Prevention Forever</div>
        <p><strong>Rule for life:</strong> NEVER use covered/hooded boxes with anxious cats. They cannot adapt to enclosed designs - it's entrapment psychology, not preference. Open boxes are cat welfare requirement. If you move, get new cats, or buy new boxes - ALWAYS choose open designs. Covered boxes marketed for humans, not cats. Prioritize cat's psychological needs over human aesthetic preferences. Open boxes + proper maintenance = no odor problems and happy cat.</p>
    `
},

// ENVIRONMENTAL 51: DOOR FLAP BLOCKING - All 3 archetypes

"next_to_box_1_just_started_adult_anxious_door_flap_help_me_understand": {
    title: "Door Flap Barrier - Physical Access Blocking",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🚪 Door Flap Barrier Assessment</div>
        <p><strong>Remove plastic door flap immediately as physical barrier creates entry anxiety, acoustic startle, and entrapment fear that anxious cats refuse to overcome despite marketing claims of providing privacy.</strong></p>
        
        <div class="why-section">
            <h4>Why door flaps cause immediate box rejection:</h4>
            <p>Plastic door flaps attached to covered litter boxes create multiple barrier problems: (1) Physical resistance - cat must push through flap requiring effort/confidence, anxious cats interpret resistance as "blocked access," (2) Acoustic startle - flap makes clattering/rattling sound when pushed, loud noise during vulnerable approach moment triggers avoidance, (3) Flap closing behind cat - creates complete enclosure once inside, triggers entrapment panic, (4) Visual obstruction - cannot see inside box before entering, unknown environment anxiety, (5) Tail catching - long-haired cats risk tail catching in flap causing pain/fear conditioning. "Just started" timing after introducing covered box with flap confirms immediate rejection. Elimination next to box indicates: "I know proper location but cannot pass through this barrier." This is legitimate physical obstacle and psychological barrier combined, not stubbornness. Door flaps marketed as "privacy feature" but cats don't want/need privacy from trusted family - they need easy access and escape routes. Anxious cats especially unable to tolerate physical barriers between them and resources.</p>
        </div>
        
        <div class="section-title">🔬 Door Flap Psychological and Physical Barriers</div>
        <p><strong>Physical Resistance Problem:</strong> Door flaps require active pushing to enter. Confident cats learn this quickly, push through with minimal concern. Anxious cats interpret physical resistance as "this entrance is blocked/dangerous." Natural cat behavior: if entrance requires unusual effort, assume threat/trap and seek alternative route. Flap doesn't distinguish between "door" and "predator blocking entrance" - anxious brain processes both as "barrier = danger."</p>
        <p><strong>Acoustic Startle Response:</strong> Plastic door flaps create 50-70 decibel clattering sound when pushed/released. In quiet household, sudden loud noise startles cat during approach. Classical conditioning: approach box → push flap → loud rattling → startle response = learned association "box approach = scary noise = avoid." After 2-3 startle experiences, cat refuses to approach box entirely. Anxious cats have lower startle thresholds - sounds confident cats ignore trigger fear responses in anxious individuals.</p>
        <p><strong>Entrapment Psychology:</strong> Flap swings closed behind cat once inside covered box. From cat's perspective: entered enclosed space, exit now blocked by flap (appears blocked even though pushable from inside). Anxious cats panic - feel trapped, cannot see exit clearly, must push through barrier again to escape. Maximum vulnerability (elimination position) + perceived entrapment = overwhelming anxiety causing complete box rejection.</p>
        <p><strong>Visual Obstruction:</strong> Opaque door flaps block view into box interior. Cat cannot assess: is box clean?, is another cat inside?, is litter acceptable? Must commit to entering before gathering information. Anxious cats require environmental assessment before approaching resources - visual obstruction violates security needs.</p>
        <p><strong>Tail Catching Incidents:</strong> Long-haired breeds (Persian, Maine Coon, Ragdoll) or long-tailed cats: tail can catch in flap hinges or between flap and frame. Causes sudden sharp pain during entry/exit. Single traumatic tail-catching incident creates lasting box avoidance - cat associates box with pain, refuses to enter even after flap removed. Fear conditioning from single aversive event very difficult to reverse.</p>
        <p><strong>Design Variations:</strong>
        - Rigid plastic flaps (most common): Hard plastic, noisy, significant resistance
        - Flexible rubber flaps: Quieter but still requires pushing, tactile aversion for some cats
        - Brush-style flaps: Soft bristles part when cat enters - less resistance but still physical barrier, some cats afraid of brush texture
        - Magnetic flaps: Close tightly after cat passes - loudest option, most startle-inducing
        ALL varieties problematic for anxious cats regardless of specific design.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Remove flap immediately - anxious cats never adapt to flap barriers
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Flap Removal Protocol:</strong></p>
        <p>1. <strong>Remove Door Flap Today:</strong> Detach flap completely from covered box frame. Most flaps attach with plastic clips or hinges - pop out or unscrew. Discard flap permanently - don't store for potential reuse. Once flap removed, covered box becomes semi-open (hood still present but entrance unobstructed). Most anxious cats resume use within 24-48 hours once physical/acoustic barrier eliminated.</p>
        <p>2. <strong>Hood Removal Consideration:</strong> If cat still hesitant after flap removal: remove entire hood/cover as well. Covered boxes without flaps still problematic (ammonia concentration, entrapment anxiety, size constriction) but less so than with flaps. Two-step approach: (1) Remove flap immediately, (2) Remove hood after 3-5 days if cat still avoiding. Some cats tolerate hoodless boxes better than fully open, but most anxious cats prefer completely open designs.</p>
        <p>3. <strong>Alternative Privacy Solutions (If Human Concerned):</strong> If door flap was installed for "privacy," address through different methods: decorative screens placed 12-18" away from open boxes (creates human visual barrier without impacting cat access), placement in low-traffic private rooms (spare bedroom, office, guest bathroom), furniture-style litter box cabinets (open boxes inside enclosed furniture - cat has easy access, humans see furniture not box).</p>
        <p>4. <strong>Gradual Flap Reintroduction (Very Low Success Rate):</strong> ONLY if absolutely required (some apartment leases mandate covered boxes with flaps - rare). Attempt over 8-10 weeks: Weeks 1-3: Open box, rebuild confidence. Weeks 4-5: Flap hung next to entrance (not blocking), habituate to presence/sound. Weeks 6-7: Flap loosely draped over entrance, easily displaced by gentle touch. Weeks 8-9: Flap attached but propped open with clip. Week 10: Remove clip, allow flap to hang naturally. Success rate: <20% even with perfect gradual protocol. Most anxious cats never accept flaps. If required by lease: request accommodation exception citing pet welfare, provide veterinarian letter documenting anxiety disorder, or seek different housing prioritizing cat's needs.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using flap-free box normally within 24-48 hours
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If flap removal insufficient (fear generalized):</strong></p>
        <p>1. <strong>Complete Box Replacement:</strong> Cat may have developed negative association with specific box used during flap-barrier period. Purchase entirely NEW box (preferably completely open design, no hood), place in DIFFERENT location from flapped box. New box + new location = clean slate without scary memories. Remove old flapped box from house completely.</p>
        <p>2. <strong>Counter-Conditioning Protocol:</strong> If cat developed fear of box entrance itself (not just flap): systematic desensitization required. Place high-value treats progressively closer to box entrance over 5-7 days. Day 1: treats 3 feet from box. Day 2: 2 feet. Day 3: 1 foot. Day 4: at box entrance. Day 5: just inside box entrance. Day 6-7: deeper inside box. Rebuilds positive associations with box approach/entry through food rewards. Patience essential - rushing causes failure.</p>
        <p>3. <strong>Feliway Diffuser Near Box:</strong> Install synthetic feline facial pheromone diffuser (Feliway) near new flap-free box. Creates calm associations with box area. Supplement to flap removal, not replacement. Helps anxious cats feel safer approaching/using boxes during recovery period.</p>
        <p>4. <strong>Medical Anxiety Management:</strong> If flap trauma created severe box phobia: consider short-term anti-anxiety medication during retraining. Gabapentin (50-100mg 2-3x daily) or fluoxetine (0.5-1mg/kg daily) reduces anxiety enough to allow relearning box use without overwhelming fear. Consult veterinarian for appropriate medication and dosing. Typically needed 4-8 weeks during intensive behavior modification, then weaned off.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If flap created lasting trauma with multiple complications:</strong> Some cats experience cascade of problems from flap barriers: (1) Initial flap rejection, (2) Prolonged avoidance while owner troubleshoots, (3) Development of alternative inappropriate locations (soft surfaces, bathtubs), (4) Generalized litter box phobia extending beyond flapped box, (5) Medical stress cystitis from elimination stress, (6) Complete house training breakdown requiring extensive retraining. Prevention infinitely easier than recovery: NEVER use door flaps with anxious cats. Flaps are unnecessary design feature prioritizing human perception of "privacy" that cats neither want nor need. Open easy access = fundamental cat welfare requirement. If cat experienced flap trauma: full recovery requires: (1) Immediate flap removal + possible hood removal, (2) New boxes in new locations, (3) Enzyme cleaning all inappropriate elimination areas, (4) Litter attractants (Dr. Elsey's Cat Attract), (5) Feliway environmental support, (6) Possible anti-anxiety medication, (7) Professional veterinary behaviorist consultation if severe, (8) Time - 4-12 weeks intensive rehabilitation depending on severity. Some cats never fully recover from severe flap trauma - maintain heightened box anxiety requiring permanent environmental management (multiple easily accessible open boxes, ongoing Feliway use, possible long-term anxiety medication). Door flaps seem like minor design feature but create major welfare problems for susceptible cats. Avoid entirely with anxious individuals.</p>
    `
},

"next_to_box_1_just_started_adult_anxious_door_flap_just_tell_me": {
    title: "Door Flap - Emergency Barrier Removal",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🚪 DOOR FLAP BARRIER PROTOCOL</div>
        <p><strong>Door flap is physical barrier your anxious cat can't push through - remove it TODAY. Problem solves within 24-48 hours.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Flaps create entry anxiety + loud noise startle + entrapment fear
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Detach and remove door flap from covered box immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Throw flap away - don't store for reuse (never cat-friendly)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If cat still hesitant: remove entire hood/cover as well</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat should use flap-free box normally within 24-48 hours</span>
        </div>
        
        <div class="section-title">🔄 Why Flaps Fail</div>
        <p><strong>Problems door flaps create:</strong></p>
        <p>❌ Physical resistance - cat must push through, anxious cats interpret as "blocked"</p>
        <p>❌ Loud clattering noise - startles during vulnerable approach</p>
        <p>❌ Flap closes behind cat - creates entrapment feeling</p>
        <p>❌ Visual obstruction - can't see inside before entering</p>
        <p>❌ Tail catching risk - long-haired cats get hurt, develop fear</p>
        
        <div class="section-title">⚠️ Flap Reality</div>
        <p>Door flaps marketed as "privacy feature" but cats don't want privacy from family - they want EASY ACCESS. Flaps are barriers, not benefits. Anxious cats refuse to push through physical barriers to resources. Remove flap = immediate solution. If you want privacy: use decorative screen 12-18" away from box, not attached to it.</p>
    `
},

"next_to_box_1_just_started_adult_anxious_door_flap_step_by_step": {
    title: "Door Flap Removal - Immediate Access Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Flap Removal Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Locate door flap attachment points on covered box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Remove flap - usually clips out or unscrews easily</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Discard flap permanently (don't save for possible reuse)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Show cat the newly opened entrance - place cat near box, let them see unobstructed access</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat entering box without hesitation within 24-48 hours
        </div>
        
        <div class="section-title">📋 Days 1-2: Access Recovery Monitoring</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Watch first box approach after flap removal - should enter confidently</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Good signs: walks straight in, no pausing at entrance, no hesitation</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Accidents should stop completely with easy box access restored</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> If using box perfectly: SUCCESS. Flap was the barrier.</span>
        </div>
        
        <div class="section-title">📋 If Still Hesitant (Days 3-5)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Cat may still fear covered box even without flap - remove entire hood</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Create completely open box - no barriers whatsoever</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-5:</strong> Most cats use fully open boxes immediately with obvious relief</span>
        </div>
        
        <div class="section-title">📋 Counter-Conditioning (If Fear Generalized)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Place high-value treats 3 feet from box entrance</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Move treats to 2 feet from entrance</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Move treats to 1 foot from entrance</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Place treats at box entrance threshold</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 5:</strong> Place treats just inside box entrance</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 6-7:</strong> Place treats deeper inside box - rebuilding positive association</span>
        </div>
        
        <div class="section-title">⚠️ Prevention Forever</div>
        <p><strong>Rule for life:</strong> NEVER use door flaps on litter boxes for anxious cats. They are physical and psychological barriers preventing resource access. Flaps marketed for "privacy" cats don't need. Easy unobstructed access = fundamental welfare requirement. If you buy new boxes, move apartments, adopt new cats - ALWAYS avoid covered boxes with door flaps. Open boxes = successful house training. Flapped boxes = guaranteed failure with anxious individuals.</p>
    `
},

// ENVIRONMENTAL 52: BOX NEAR WASHER/DRYER - All 3 archetypes

"next_to_box_1_about_a_week_adult_anxious_washer_dryer_help_me_understand": {
    title: "Washer/Dryer Proximity - Appliance Startle Trauma",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🌀 Laundry Appliance Proximity Assessment</div>
        <p><strong>Relocate litter boxes immediately away from laundry room to quiet bedroom or office location minimum 20+ feet from washer/dryer as spin cycle noise and vibration create acute startle trauma during vulnerable elimination moments that anxious cats cannot habituate to.</strong></p>
        
        <div class="why-section">
            <h4>Why washer/dryer proximity causes box avoidance:</h4>
            <p>Laundry appliances create multiple trauma triggers during operation: (1) Sudden loud noise - spin cycles reach 70-90 decibels, startling cats during vulnerable elimination, (2) Unpredictable timing - cat cannot predict when appliance will start, creates constant hypervigilance, (3) Floor vibration - washing machines vibrate floors intensely, cats feel through paws creating additional sensory stress, (4) Duration - cycle lasts 30-60 minutes, sustained acoustic/vibrational assault vs brief noise, (5) Classical conditioning - single traumatic startle during elimination creates lasting association "box area = scary loud vibrating place = avoid." "About a week" suggests recent laundry appliance startle during box use triggered immediate avoidance. Anxious cats have lower startle thresholds and stronger fear conditioning than confident cats - single scary experience sufficient to create permanent location avoidance. Laundry rooms common litter box locations (owner convenience - plumbing nearby, floor easily cleaned, hidden from main areas) but worst possible location for anxious cats requiring quiet predictable environments.</p>
        </div>
        
        <div class="section-title">🔬 Laundry Appliance Acoustic and Vibrational Stress</div>
        <p><strong>Washer/Dryer Sound Profiles:</strong>
        - Fill cycle: 55-65 dB (water rushing, hoses, valves)
        - Wash cycle: 60-70 dB (agitation, tumbling, motor)
        - Spin cycle: 70-90 dB (high-speed rotation, unbalanced loads louder)
        - Dryer tumbling: 60-75 dB (constant rumbling, occasional thumping)
        - Buzzer/alerts: 80-95 dB (loud sharp sound at cycle completion)
        For comparison: Normal conversation 60 dB, Vacuum cleaner 70 dB, Lawn mower 90 dB. Spin cycles approach lawn mower intensity in enclosed laundry room.</p>
        <p><strong>Feline Hearing Sensitivity:</strong> Cats hear 48-85 kHz (humans max 20 kHz). Laundry appliances create sounds containing high-frequency components painful to cats but tolerable to humans. What sounds "moderately loud" to human ears overwhelms feline auditory system. Sustained exposure (30-60 minute cycles) creates acoustic stress accumulation vs brief tolerance.</p>
        <p><strong>Vibration Component:</strong> Washing machines during spin cycle create intense floor vibrations radiating 10-15 feet from appliance. Cats standing in litter boxes feel vibrations through sensitive paw pads. Combined acoustic + tactile stress = overwhelming sensory assault. Some cats tolerate noise alone or vibration alone, but combination exceeds coping capacity.</p>
        <p><strong>Unpredictability Factor:</strong> Unlike predictable household sounds (doorbell, phone ring - same sound, same source), laundry appliances: start without warning (cat cannot anticipate), vary in volume/intensity (unbalanced loads louder), occur at irregular times (owner's laundry schedule). Unpredictable threats create chronic hypervigilance anxiety vs habituating to predictable sounds. Anxious cats in laundry-proximate boxes remain in perpetual state of "when will scary thing happen?" stress.</p>
        <p><strong>Classical Fear Conditioning:</strong> Single traumatic pairing sufficient for lasting association. Scenario: cat eliminating → spin cycle starts suddenly → extreme startle response (possibly falls, scrambles to escape, incomplete elimination) → brain forms association "litter box location = terrifying unpredictable danger." After one incident, cat avoids area even when appliances silent. Fear memory persists months/years without intervention.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Relocate boxes within 24 hours, 3-5 days for fear extinction
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Laundry Room Evacuation Protocol:</strong></p>
        <p>1. <strong>Emergency Relocation (Today):</strong> Move ALL litter boxes out of laundry room immediately to: spare bedroom, home office, main bathroom (if no laundry connections), bedroom closets (quiet, no appliances). Minimum distance from washer/dryer: 20+ feet with closed door between. Preferably different floor entirely. Goal: box location where appliance sounds completely inaudible or barely perceptible background noise.</p>
        <p>2. <strong>Sound Test New Location:</strong> Before finalizing placement: run full washer/dryer cycle while standing in proposed box location. If appliance clearly audible or vibrations felt through floor: find quieter location. Box area must be acoustic sanctuary during appliance operation for anxious cat to feel safe.</p>
        <p>3. <strong>Fear Extinction Period:</strong> Even after relocation, cat may avoid new boxes initially due to generalized fear. Expect 3-7 days gradual reintroduction period. Show cat new location multiple times daily, place near boxes with treats/play, allow time for brain to unlearn "box = danger" association. Some cats use new boxes immediately (relief at safe location), others need days building confidence.</p>
        <p>4. <strong>Laundry Scheduling (Supplemental):</strong> If possible, run laundry only when cat in different area of house. Morning laundry during work hours if cat naps in bedroom. Evening laundry after cat fed/settled. Reduces overall household acoustic stress even with relocated boxes. Not primary solution (relocation is) but helpful supplemental management.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using relocated quiet boxes confidently within 3-5 days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If relocation insufficient (fear generalized broadly):</strong></p>
        <p>1. <strong>Complete Box Replacement:</strong> Cat may have formed negative association with specific boxes used during laundry trauma period. Purchase entirely NEW boxes (different color/style from old), place in new quiet locations. New boxes + new areas = clean slate without trauma memories. Remove old laundry-room boxes completely.</p>
        <p>2. <strong>Counter-Conditioning Protocol:</strong> For cats with severe appliance phobias affecting confidence even in relocated quiet areas: systematic desensitization under professional guidance. Record appliance sounds, play at very low volume during positive experiences (feeding, play), gradually increase volume over 4-6 weeks. Pairs appliance sounds with rewards, rebuilding neutral/positive associations. Success rate: 50-60% with patient implementation. Some cats never overcome severe appliance phobias requiring permanent quiet location management.</p>
        <p>3. <strong>Anti-Anxiety Medication:</strong> If fear created broader anxiety affecting box use despite quiet locations: short-term medication support during retraining. Gabapentin (50-100mg 2-3x daily) or fluoxetine (0.5-1mg/kg daily) reduces anxiety enough to allow relearning safe box use. Consult veterinarian. Typically needed 4-8 weeks during intensive behavior modification, then weaned.</p>
        <p>4. <strong>White Noise Masking:</strong> Install white noise machine in new box location. Creates consistent gentle background sound masking distant household noises including faint appliance sounds. Some anxious cats find white noise security-enhancing - constant predictable sound vs alarming silence potentially interrupted by scary noise.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If appliance trauma created severe generalized sound phobia:</strong> Some cats develop broader noise sensitivities after traumatic appliance exposure - fear all mechanical sounds (dishwasher, vacuum, HVAC, garage door, blender). Indicates severe anxiety disorder requiring comprehensive intervention: (1) Complete household sound mapping (identify all triggers), (2) Systematic desensitization protocol for each sound (professional behaviorist guidance), (3) Daily anti-anxiety medication (fluoxetine long-term, gabapentin as-needed), (4) Environmental modifications (sound-dampening materials, strategic appliance placement), (5) Realistic quality of life assessment - if cat's fear so severe they cannot function in normal household, may need specialized quiet home environment. Laundry appliance phobias sometimes gateway to broader sound sensitivities requiring extensive management. Prevention through proper initial box placement (NEVER in laundry rooms for anxious cats) infinitely easier than rehabilitating traumatized cats. If purchasing/renting home: consider appliance locations when planning litter box areas. Quiet bedrooms/offices > convenient laundry rooms for cat welfare.</p>
    `
},

"next_to_box_1_about_a_week_adult_anxious_washer_dryer_just_tell_me": {
    title: "Washer/Dryer - Emergency Quiet Relocation",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🌀 LAUNDRY APPLIANCE TERROR PROTOCOL</div>
        <p><strong>Washer/dryer spin cycle scared your cat during box use - move boxes to quiet bedroom/office TODAY, minimum 20+ feet from appliances.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Relocate today, cat recovers within 3-5 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Move ALL boxes out of laundry room immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Relocate to quiet room: spare bedroom, office, main bathroom (no laundry)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Test new location: run washer/dryer cycle, check if sound audible. If yes, find quieter spot.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Show cat new location multiple times - place near boxes with treats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Run laundry only when cat in different part of house if possible</span>
        </div>
        
        <div class="section-title">🔄 Why Laundry Rooms Fail</div>
        <p><strong>Problems with washer/dryer proximity:</strong></p>
        <p>❌ Spin cycle 70-90 decibels - approaching lawn mower intensity</p>
        <p>❌ Unpredictable timing - cat can't predict when machine starts</p>
        <p>❌ Floor vibrations - intense shaking felt through paws</p>
        <p>❌ Single startle during elimination = lasting fear conditioning</p>
        
        <div class="section-title">⚠️ Laundry Room Reality</div>
        <p>Laundry rooms convenient for humans (plumbing, easy-clean floors, hidden) but WORST location for anxious cats. One traumatic spin cycle startle = permanent location avoidance. Quiet bedroom/office = cat welfare priority. Your convenience < cat's psychological safety.</p>
    `
},

"next_to_box_1_about_a_week_adult_anxious_washer_dryer_step_by_step": {
    title: "Appliance Relocation - Quiet Zone Protocol",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Laundry Room Evacuation</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Identify current box location relative to washer/dryer</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Survey home for quietest rooms far from laundry appliances</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Choose new location: spare bedroom, office, or main bathroom (if no washer/dryer connections)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Move all boxes to new quiet location immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> Test new location - have someone run full washer/dryer cycle while you stand in box area</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 6:</strong> If appliance clearly audible or vibrations felt: find even quieter location (different floor, opposite end of house)</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using quiet boxes confidently within 3-5 days
        </div>
        
        <div class="section-title">📋 Days 1-3: Fear Extinction Period</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Show cat new box location 3-4 times throughout day - carry to boxes, place near them with treats</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Cat may be hesitant initially - fear takes time to extinguish even in safe location</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Play near boxes with interactive toys (feather wands) - creates positive associations with box area</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> Most cats begin using quiet boxes normally by now - relief visible in body language</span>
        </div>
        
        <div class="section-title">📋 Days 4-7: Confidence Building</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-5:</strong> Accidents should reduce significantly as cat realizes new location is safe</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 6:</strong> If using quiet boxes perfectly: SUCCESS. Appliance proximity was the problem.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 7:</strong> If still hesitant: may need new boxes (current boxes associated with trauma) in addition to new location</span>
        </div>
        
        <div class="section-title">📋 Laundry Schedule Optimization</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Identify cat's location patterns:</strong> Where does cat spend most time? When do they typically use boxes?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Schedule laundry accordingly:</strong> Run cycles when cat in different area or outside (if applicable)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Morning laundry:</strong> If cat naps in bedroom during work hours, run laundry then</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Evening laundry:</strong> After cat fed and settled for night</span>
        </div>
        
        <div class="section-title">⚠️ Prevention Forever</div>
        <p><strong>Rule for life:</strong> NEVER place litter boxes in laundry rooms for anxious cats. Convenient for humans (plumbing, floors) but traumatic for cats. Spin cycles create 70-90 decibel noise + floor vibrations = acoustic assault during vulnerable elimination. Single scary experience creates lasting avoidance. Quiet bedrooms/offices = permanent solution. If you move, get new appliances, or rearrange: always keep boxes minimum 20+ feet from washer/dryer with closed door between. Cat's acoustic safety > human convenience.</p>
    `
},

// ENVIRONMENTAL 53: BOX IN CLOSET - All 3 archetypes

"next_to_box_1_several_weeks_adult_anxious_closet_help_me_understand": {
    title: "Closet Placement - Excessive Enclosure Anxiety",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🚪 Closet Enclosure Assessment</div>
        <p><strong>Relocate litter boxes out of closets immediately to open room corners as enclosed closet spaces create entrapment anxiety, poor ventilation, and insufficient escape routes that anxious cats cannot tolerate despite appearing "private."</strong></p>
        
        <div class="why-section">
            <h4>Why closet placement causes box avoidance:</h4>
            <p>Closet litter box placement creates multiple anxiety triggers: (1) Excessive enclosure - four walls + ceiling creating cave-like environment feels like trap, not safe den, (2) Single exit point - doorway is only escape route, violates cats' need for multiple exit options during vulnerable elimination, (3) Poor ventilation - ammonia concentrates in small enclosed space reaching toxic levels, (4) Door closure risk - cat fears being accidentally locked in closet, even if door always kept open, (5) Visual isolation - cannot see approaching threats from inside closet, forced to eliminate without environmental monitoring. "Several weeks" suggests initial tolerance breaking down as cumulative anxiety experiences accumulate. Anxious cats need visibility and control - closets provide neither despite owner assumptions about "privacy." Cats don't seek human-style privacy (enclosed personal space) - they seek security (ability to monitor environment while vulnerable). Closets confuse enclosure with privacy, creating opposite of cat's actual needs.</p>
        </div>
        
        <div class="section-title">🔬 Closet Environment Problems</div>
        <p><strong>Entrapment Psychology:</strong> Closets designed for storage, not habitation. Dimensions typically: 4-6 feet deep, 2-4 feet wide, 8 feet high. Narrow rectangular space with single entrance. From cat's perspective during elimination: entered narrow corridor, only one way out (back the way I came), walls surrounding me on three sides, overhead enclosed. Triggers claustrophobia response even in non-anxious cats. Anxious cats especially sensitive to spatial constriction - elevated cortisol, increased heart rate, hypervigilance in enclosed spaces.</p>
        <p><strong>Ammonia Concentration:</strong> Poor air circulation in closets creates dangerous ammonia buildup. Open rooms: ammonia disperses throughout space, diluted by room volume and air movement. Closets: ammonia trapped in small volume (typical closet ~48-96 cubic feet vs bedroom ~960 cubic feet = 10-20x concentration differential). Levels reach: 50-100+ ppm in poorly ventilated closets (vs 5-10 ppm open rooms). At these concentrations: respiratory irritation, eye watering, headaches, nausea. Cats' heightened smell sensitivity = exponentially worse experience than humans. Standing in enclosed ammonia-filled space during vulnerable elimination = chemical torture.</p>
        <p><strong>Escape Route Deficiency:</strong> Natural feline elimination behavior includes: scan environment for threats, select safe location with multiple escape routes, eliminate while maintaining partial environmental awareness, cover waste, exit via clearest path. Closets violate escape route requirement - single narrow doorway is only exit. If threat appears (real or imagined - other pet, loud noise, person approaching), cat feels cornered. Must exit through same doorway threat might block. Anxious cats refuse elimination in cornered positions - survival instinct overrides elimination urge.</p>
        <p><strong>Door Closure Anxiety:</strong> Even with door always open, cat associates closets with "spaces that close." Humans instinctively close closet doors (storage areas stay closed). Cat's fear: "If I'm inside when human closes door, I'm trapped." Single accidental closure (door swings shut from draft, human absentmindedly closes not realizing cat inside) creates lasting trauma - cat refuses closet entry permanently. Anxious cats pre-emptively avoid spaces with closure risk rather than risk experiencing actual entrapment.</p>
        <p><strong>Visual Monitoring Impossibility:</strong> Closet depth (4-6 feet) + box placement at back = cat must enter narrow space with back to entrance during elimination. Cannot monitor doorway (only escape route) while positioned over box. Violates security needs - must choose between eliminating properly OR maintaining situational awareness. Confident cats compromise (rapid elimination, minimal covering, quick exit). Anxious cats refuse entirely - risk too high.</p>
        <p><strong>Clothing/Storage Contamination:</strong> Closets contain clothing, shoes, storage items absorbing litter odors even with perfect box maintenance. Entire closet becomes "litter smell zone" to cat. Some cats avoid eliminating where they smell previous elimination markers extensively (prefer clean areas over heavily scent-marked). Dense odor presence in closets can trigger avoidance in scent-sensitive cats.</p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Closets provide enclosure, not security - violates cats' spatial needs
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Closet Evacuation Protocol:</strong></p>
        <p>1. <strong>Remove from Closet Today:</strong> Move ALL boxes out of closets to open room corners: bedroom corners, office corners, bathroom corners (main living level). Key placement criteria: corner positioning (two walls providing backdrop security), facing room entrance (cat can see approaching threats), low-traffic area (quiet but not isolated), open space (no overhead enclosure, good air circulation).</p>
        <p>2. <strong>Proper Corner Placement:</strong> Optimal setup: Place box in corner 12-18 inches from both walls (not pushed tight into corner - allows cat to circle box, approach from sides). Box positioned diagonally or parallel to wall with clear sight line to room entrance. Cat can monitor doorway while using box. Multiple escape routes available (can exit around either side of box into open room space). Maintains some privacy from corner backdrop without excessive enclosure.</p>
        <p>3. <strong>Remove Closet Door (If Closet Must Be Used):</strong> ONLY if absolutely no alternative locations available (studio apartment, extremely limited space). Remove closet door completely from hinges - eliminates closure anxiety. Install bright lighting - reduces cave-like darkness. Add fan or air purifier - improves ventilation. Position box at closet entrance (not back) - reduces depth cat must enter. This is compromise solution with ~50% success rate - much better than door-on closet but inferior to proper open corner placement.</p>
        <p>4. <strong>Visual Privacy Screens (If Owner Concerned):</strong> If closet placement was for hiding boxes from view: use decorative screens, plants, or furniture creating visual barrier AROUND open corner box placement. Screens positioned 12-18 inches away from box (not enclosing box), creating human visual privacy while maintaining cat's 360° awareness and escape routes. Difference: screens hide box from human view without creating enclosed space cat must enter.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using open corner boxes confidently within 2-3 days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If open corner placement insufficient (generalized spatial anxiety):</strong></p>
        <p>1. <strong>Ultra-Open Placement:</strong> For cats with severe enclosure anxiety extending beyond closets: place boxes in middle of rooms temporarily (away from all walls). Maximizes openness and escape routes during confidence rebuilding period. After 1-2 weeks successful middle-of-room use, gradually move toward preferred corner locations (6 inches closer to corner every 3 days). Some cats never accept corner placement - maintain mid-room boxes permanently prioritizing cat's spatial comfort over human aesthetic preferences.</p>
        <p>2. <strong>Multiple Small Open Boxes:</strong> Instead of 2-3 standard boxes in specific locations: provide 4-6 smaller shallow boxes (under-bed storage containers 36"x18"x6") distributed throughout home in various open locations. Gives anxious cat maximum choice and control. More options = reduced anxiety about "committing" to any single location. Distribution also ensures always-nearby option reducing urgency stress.</p>
        <p>3. <strong>Complete Environmental Reset:</strong> Cat may have developed negative associations with specific rooms/areas where closet boxes were located. Purchase entirely NEW boxes, place in DIFFERENT rooms from previous closet locations. New boxes + new areas = clean slate without spatial trauma memories. Some cats need complete environmental refresh to overcome closet-induced location fears.</p>
        <p>4. <strong>Anti-Anxiety Medication Support:</strong> If closet exposure created severe generalized spatial anxiety: short-term medication during retraining. Gabapentin (50-100mg 2-3x daily) or fluoxetine (0.5-1mg/kg daily) reduces anxiety enough to allow relearning safe box use in open locations. Consult veterinarian. Typically needed 4-8 weeks during intensive environmental modification, then weaned as confidence rebuilds.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If closet placement created lasting spatial trauma:</strong> Some cats develop generalized enclosed-space phobias from prolonged closet box exposure - avoid entering ANY narrow spaces (hallways, bathrooms, under furniture) due to association between "enclosed feeling" and "elimination stress." Indicates severe anxiety requiring comprehensive intervention: (1) Complete spatial assessment - identify all triggering enclosures, (2) Systematic desensitization to enclosed spaces (professional behaviorist guidance), (3) Daily anti-anxiety medication managing underlying anxiety disorder, (4) Environmental modifications maximizing open spaces throughout home, (5) Realistic quality of life assessment - if cat cannot function in typical home layouts, may need specialized open-floor-plan living environment. Closet box placement seems minor design choice but creates major spatial trauma in susceptible cats. Prevention through proper initial placement (open corners, never closets) infinitely easier than rehabilitating spatially traumatized cats. Some never fully recover - maintain lifelong enclosed-space sensitivity requiring permanent open-layout accommodations. Owner education critical: "privacy" for cats ≠ human privacy concepts. Cats need visibility and escape routes, not enclosure and isolation. Well-intentioned closet placement violates fundamental feline spatial psychology causing predictable welfare problems.</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_closet_just_tell_me": {
    title: "Closet Box - Emergency Open Space Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🚪 CLOSET ENTRAPMENT PROTOCOL</div>
        <p><strong>Closet boxes = enclosed trap with ammonia concentration and single exit. Move to open room corners TODAY - problem solves within 2-3 days.</strong></p>
        
        <div style="background: var(--emergency-red); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>CRITICAL:</strong> Closets = entrapment + poor ventilation + ammonia torture
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Move ALL boxes out of closets immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place in open room corners: bedroom, office, or bathroom corners</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Position boxes 12-18" from walls in corner (not pushed tight), facing room entrance</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat should use open corner boxes normally within 2-3 days</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If worried about visibility: add decorative screen 12-18" AWAY from box (not enclosing)</span>
        </div>
        
        <div class="section-title">🔄 Why Closets Fail</div>
        <p><strong>Problems with closet placement:</strong></p>
        <p>❌ Enclosed 4-wall space = entrapment feeling</p>
        <p>❌ Single exit = no escape routes, cat feels cornered</p>
        <p>❌ Poor ventilation = ammonia concentration 10-20x higher than open rooms</p>
        <p>❌ Door closure risk = cat fears being locked in</p>
        <p>❌ Cannot see threats while inside = security violation</p>
        
        <div class="section-title">⚠️ Closet Reality</div>
        <p>Closets provide enclosure, not privacy. Cats don't want human-style privacy (isolated enclosed space) - they want SECURITY (ability to monitor environment while vulnerable). Open room corners = backdrop security + visibility + escape routes + good ventilation. Your aesthetic preference (hide box in closet) < cat's spatial psychology needs. Open corners = immediate solution.</p>
    `
},

"next_to_box_1_several_weeks_adult_anxious_closet_step_by_step": {
    title: "Closet Evacuation - Open Corner Transition",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Closet Removal Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Identify all boxes currently in closets</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Survey home for suitable open room corners (bedrooms, office, bathrooms)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Move boxes from closets to chosen open corners</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Position boxes 12-18 inches from corner walls (not pushed tight into corner)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> Angle boxes so cat can see room entrance while using box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 6:</strong> Show cat new open corner locations - carry to boxes, let investigate</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using open corner boxes confidently within 2-3 days
        </div>
        
        <div class="section-title">📋 Days 1-3: Spatial Confidence Recovery</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Most cats use open corner boxes immediately - visible relief at having escape routes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Watch body language: should enter confidently, no hesitation at "entrance" (no entrance to worry about)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Accidents should stop completely with open accessible boxes available</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> If using open corners perfectly: SUCCESS. Closet enclosure was the problem.</span>
        </div>
        
        <div class="section-title">📋 Optimal Corner Positioning</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Correct:</strong> Box in corner 12-18" from walls, angled or parallel allowing room entrance view</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Incorrect:</strong> Box pushed tight into corner with cat's back to room entrance (blocks sight lines)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Check:</strong> Stand where cat would stand in box - can you see room doorway clearly? If yes, good placement.</span>
        </div>
        
        <div class="section-title">📋 If Concerned About Box Visibility</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 1:</strong> Place decorative 3-panel folding screen 12-18" away from box sides (not enclosing box)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 2:</strong> Use tall plants flanking box creating natural visual barrier for humans</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Option 3:</strong> Low furniture (bookshelf, dresser) positioned creating visual block without spatial enclosure</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Key difference:</strong> Privacy screens hide box from HUMAN view while maintaining cat's open space and escape routes</span>
        </div>
        
        <div class="section-title">⚠️ Prevention Forever</div>
        <p><strong>Rule for life:</strong> NEVER place litter boxes in closets for anxious cats. Closets are storage spaces designed for enclosure, not cat resources requiring accessibility. Open room corners provide: backdrop security (two walls), environmental monitoring (can see room), escape routes (360° access), good ventilation (ammonia doesn't concentrate). Closets provide NONE of these cat welfare requirements. If you move, rearrange furniture, or get new cats - ALWAYS choose open corners over closets. Cat's spatial psychology > human desire to hide boxes from view.</p>
    `
},

// ENVIRONMENTAL 54: BOX UNDER STAIRS - All 3 archetypes

"next_to_box_1_several_weeks_adult_confident_under_stairs_help_me_understand": {
    title: "Under-Stair Placement - Awkward Access and Confinement",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🪜 Under-Stair Placement Assessment</div>
        <p><strong>Relocate litter boxes from under-stair locations immediately to open accessible areas as angled ceilings, awkward entry angles, and confined triangular spaces create physical discomfort and psychological stress even in confident cats after cumulative negative experiences.</strong></p>
        
        <div class="why-section">
            <h4>Why under-stair placement causes progressive avoidance:</h4>
            <p>Under-stair spaces create unique problems: (1) Decreasing headroom - angled ceiling forces cat to crouch/duck progressively lower approaching box at deepest point, (2) Awkward entry angles - must enter sideways or at angle due to triangular space geometry, (3) Physical discomfort - cannot stand at full height inside space, forced hunched posture during elimination, (4) Claustrophobic triangular space - narrowing wedge shape feels confining vs open rectangular rooms, (5) Poor lighting - under-stair areas typically dark, reduced visibility triggers insecurity. "Several weeks" in confident adult suggests cumulative physical discomfort finally exceeding tolerance - each awkward cramped elimination experience adds stress until threshold reached causing permanent avoidance. Under-stair spaces appeal to owners (utilize "dead" space, hidden from view, contains mess) but violate cats' needs for comfortable body positioning and adequate space. Even confident cats eventually reject physically uncomfortable elimination positions.</p>
        </div>
        
        <div class="section-title">🔬 Under-Stair Spatial Geometry Problems</div>
        <p><strong>Decreasing Headroom Challenge:</strong> Staircase geometry: triangular space with maximum height at entrance (6-8 feet), minimum height at apex under highest stair (2-4 feet). Owners typically place boxes at deepest point (maximizes hidden placement, utilizes full depth). Cat approaching box experiences: comfortable standing entrance → gradual ceiling lowering → forced crouch at mid-point → extreme hunching at box location. Average cat standing height: 12-18 inches. Space height at box: 24-36 inches. Clearance ratio uncomfortable - cannot stand normally, whiskers touch ceiling/walls (whisker stress), forced into hunched defensive posture during vulnerable elimination.</p>
        <p><strong>Awkward Entry Angles:</strong> Triangular spaces have irregular geometry. Box placement at apex typically requires: entering from front of stairs, navigating around supports/walls, approaching box at angle (not straight-on), turning to position over box in confined space. Natural cat elimination sequence: straight approach → enter box → turn to position → eliminate → cover → exit along same path. Under-stair placement disrupts sequence: angled approach → squeeze into space → contort to position → eliminate in hunched posture → awkward exit navigation. Multiple departures from natural behavior pattern cumulative stress.</p>
        <p><strong>Physical Discomfort Accumulation:</strong> Single under-stair elimination: tolerable, mildly uncomfortable. Weekly experiences over months: cumulative strain. Older cats/arthritic cats: hunched positioning painful (compresses arthritic spine/hips). Large cats: insufficient space for turning/positioning (Maine Coons, Ragdolls physically cramped). Long-haired cats: fur touches low ceilings/walls collecting dust. Each elimination reinforces association: "box location = physical discomfort = seek comfortable alternative."</p>
        <p><strong>Triangular Space Psychology:</strong> Cats evolved in environments with: rectangular dens (rock crevices, hollow logs), open areas (grasslands, clearings). Triangular wedge spaces feel geometrically wrong - no natural analog. Narrowing space toward apex creates unconscious stress - perception of "space running out." Even confident cats prefer rectangular spaces matching evolutionary templates vs unusual geometries.</p>
        <p><strong>Lighting and Visibility:</strong> Under-stair areas typically dark: no windows, enclosed by stairs above, often without dedicated lighting. Cats have excellent night vision but prefer SOME light during elimination (allows threat monitoring). Complete darkness or extreme dimness triggers insecurity - cannot adequately scan environment. Some cats refuse dark under-stair boxes entirely, others tolerate temporarily then develop avoidance as discomfort accumulates.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Relocate within 24 hours, acceptance of comfortable locations within 2-3 days
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Under-Stair Evacuation Protocol:</strong></p>
        <p>1. <strong>Remove from Under Stairs Today:</strong> Move ALL boxes from under-stair locations to open accessible areas: main-level room corners (bedrooms, offices, bathrooms), laundry rooms on main level (NOT basements under stairs), large closets with doors removed and good lighting. Key criteria: full standing headroom (minimum 6 feet ceiling clearance), straight-line box approach (no navigation around obstacles), adequate turning space around box, good lighting (natural or artificial).</p>
        <p>2. <strong>Proper Open Space Placement:</strong> Optimal setup: corner of room with 8+ foot ceilings, box positioned 12-18 inches from corner walls, clear 3-4 foot radius around box allowing comfortable approach from multiple angles, facing room entrance for visibility, natural or bright artificial lighting. Cat can stand at full height, enter/exit easily, turn comfortably, maintain environmental monitoring during use.</p>
        <p>3. <strong>Size Upgrade if Needed:</strong> If previous under-stair placement used standard boxes (to fit awkward space): upgrade to larger open boxes now that space constraints removed. Move from cramped 18"x14" to spacious 22"x18" or 24"x20" boxes. Extra space especially important if physical discomfort contributed to under-stair avoidance - generous sizing prevents any remaining spatial stress.</p>
        <p>4. <strong>Under-Stair Space Repurposing:</strong> To prevent reverting to under-stair placement: repurpose space for other uses. Install storage shelves, create reading nook, place decorative items. Make space unavailable/unsuitable for litter boxes removing temptation to return to convenient-but-inappropriate location.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using comfortable open-space boxes confidently within 2-3 days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If open space placement insufficient (residual spatial anxiety):</strong></p>
        <p>1. <strong>Ultra-Spacious Options:</strong> For cats with heightened spatial sensitivity after under-stair trauma: provide maximum-space boxes. Use extra-large storage bins (40-60 quart), under-bed storage containers (36"x18"x6" - huge surface area), or cement mixing tubs (36"x24"x8"). Generous sizing reassures cat abundant comfortable space available - opposite of previous cramped conditions.</p>
        <p>2. <strong>Multiple Distributed Boxes:</strong> Instead of 2-3 boxes in specific locations: provide 4-5 boxes distributed throughout main living level in various accessible locations. Gives cat choice and control. Multiple options reduce anxiety about "committing" to any single location - if one feels slightly uncomfortable, others available. Redundancy = security.</p>
        <p>3. <strong>Lighting Enhancement:</strong> If cat developed darkness sensitivity from dim under-stair experience: ensure all new box locations well-lit. Install motion-sensor nightlights near boxes, use floor lamps providing ambient lighting, keep curtains open during day for natural light. Bright accessible boxes opposite of previous dark cramped conditions.</p>
        <p>4. <strong>Physical Comfort Assessment:</strong> If under-stair hunching caused/revealed physical issues: schedule veterinary examination. Check for: arthritis (painful to crouch/hunch), spine problems (hunched positioning exposed pain), obesity (difficulty positioning in tight spaces). Address underlying physical discomfort improving overall box use even in proper locations.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If under-stair placement created lasting physical or psychological problems:</strong> Some cats develop: (1) Chronic spatial anxiety - avoid all confined spaces even after relocation, (2) Physical pain associations - hunched positioning during under-stair period caused arthritic flares, now associates elimination with pain even in comfortable spaces, (3) Generalized box avoidance - cumulative negative experiences destroyed confidence in ALL box locations. Recovery requires: (1) Complete environmental reset (new boxes, new locations, new litter), (2) Pain management if physical issues present (gabapentin, Solensia injection, meloxicam), (3) Anti-anxiety medication if severe spatial phobia (fluoxetine, gabapentin), (4) Professional veterinary behaviorist for systematic desensitization, (5) Time - 4-12 weeks intensive rehabilitation depending on severity. Prevention infinitely easier: NEVER place boxes under stairs. Utilizes "dead" space but creates active welfare problems. Cats need comfortable accessible locations, not hidden cramped triangular spaces. If space constraints severe: reduce total boxes if necessary but place remaining boxes in genuinely accessible locations. One properly placed box > three awkwardly placed boxes hidden for human convenience.</p>
    `
},

"next_to_box_1_several_weeks_adult_confident_under_stairs_just_tell_me": {
    title: "Under Stairs - Emergency Comfortable Access",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🪜 UNDER-STAIR CRAMPED PROTOCOL</div>
        <p><strong>Under-stair boxes = cramped triangular space with awkward access forcing uncomfortable hunched elimination. Move to open room corners TODAY.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Relocate today, comfortable use within 2-3 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Move ALL boxes from under-stair locations immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Place in open room corners with full standing headroom (8+ foot ceilings)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Ensure straight-line approach (no navigating around obstacles)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Provide good lighting (natural or bright artificial)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Consider larger boxes now that space constraints removed</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat should use comfortable open-space boxes normally within 2-3 days</span>
        </div>
        
        <div class="section-title">🔄 Why Under-Stair Fails</div>
        <p><strong>Problems with under-stair placement:</strong></p>
        <p>❌ Decreasing headroom - forces progressive crouching/hunching</p>
        <p>❌ Awkward angles - must navigate around obstacles, approach sideways</p>
        <p>❌ Triangular space - geometrically wrong, feels confining</p>
        <p>❌ Poor lighting - typically dark, triggers insecurity</p>
        <p>❌ Physical discomfort - cannot stand at full height, hunched posture during elimination</p>
        
        <div class="section-title">⚠️ Under-Stair Reality</div>
        <p>Under-stair spaces utilize "dead" space for humans but create active welfare problems for cats. Cramped triangular geometry + low ceilings + awkward access = cumulative physical discomfort. Even confident cats eventually reject uncomfortable elimination positions. Open room corners with full headroom and straight-line access = immediate solution. Your space utilization < cat's physical comfort.</p>
    `
},

"next_to_box_1_several_weeks_adult_confident_under_stairs_step_by_step": {
    title: "Under-Stair Evacuation - Comfortable Access Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Under-Stair Removal Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Identify all boxes currently under stairs</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Measure ceiling height at box location - likely 24-36 inches (too low)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Find open rooms with 8+ foot ceilings for new box placement</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Move boxes to open room corners with full standing headroom</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> Position boxes with clear 3-4 foot radius - no obstacles blocking approach</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 6:</strong> Add lighting if needed - nightlights or floor lamps near boxes</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using comfortable open-space boxes within 2-3 days
        </div>
        
        <div class="section-title">📋 Days 1-3: Physical Comfort Recovery</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Watch first box use in new location - cat should stand at full height comfortably</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Good signs: straight-line approach, no ducking/hunching, relaxed body posture</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 2:</strong> Accidents should stop completely with comfortable accessible boxes available</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 3:</strong> If using open-space boxes perfectly: SUCCESS. Under-stair cramping was the problem.</span>
        </div>
        
        <div class="section-title">📋 Spatial Comfort Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Ceiling height:</strong> Minimum 6 feet, ideally 8+ feet (cat can stand at full height with clearance)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Approach path:</strong> Straight-line access with no obstacles to navigate around</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Turning space:</strong> 3-4 foot clear radius around box for comfortable positioning</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Lighting:</strong> Natural light or bright artificial lighting (no dark corners)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Geometry:</strong> Rectangular room space (not triangular/wedge-shaped)</span>
        </div>
        
        <div class="section-title">📋 Box Size Upgrade (Optional)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> If previous boxes were standard size to fit under stairs: consider upgrading</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 4:</strong> Purchase larger boxes: 22"x18" or 24"x20" - generous sizing prevents any spatial stress</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 5-7:</strong> Transition to larger boxes if cat showing complete comfort with new locations</span>
        </div>
        
        <div class="section-title">⚠️ Prevention Forever</div>
        <p><strong>Rule for life:</strong> NEVER place litter boxes under stairs. Triangular spaces with decreasing headroom create cumulative physical discomfort and psychological stress. Cats need: full standing headroom (8+ feet ideal), straight-line approach paths, adequate turning space, good lighting, rectangular room geometry. Under-stair spaces provide NONE of these requirements. If you move, rearrange, or get new cats - ALWAYS choose open accessible room corners over cramped under-stair spaces. Cat's physical comfort during vulnerable elimination > human desire to utilize every available space.</p>
        
        <p><strong>Repurpose under-stair space:</strong> Install storage shelves, create reading nook, or place decorative items. Make space permanently unavailable for litter boxes to prevent future misplacement.</p>
    `
},

// ENVIRONMENTAL 55: BOX BEHIND FURNITURE - All 3 archetypes

"next_to_box_1_several_weeks_adult_confident_behind_furniture_help_me_understand": {
    title: "Furniture-Blocked Access - Navigation Barrier Avoidance",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🛋️ Furniture Obstruction Assessment</div>
        <p><strong>Immediately clear all furniture blocking direct box access creating minimum 3-foot wide clear pathways as navigation obstacles trigger approach anxiety and escape route deficiency that confident cats tolerate temporarily but reject after cumulative negative experiences.</strong></p>
        
        <div class="why-section">
            <h4>Why furniture-blocked boxes cause progressive avoidance:</h4>
            <p>Furniture placement blocking box access creates multiple problems: (1) Difficult approach - must navigate around/between furniture pieces rather than straight-line access, (2) Escape route obstruction - if startled during elimination, cannot quickly exit blocked area, (3) Size constraints - squeeze between furniture and wall, tight spaces uncomfortable especially for large cats, (4) Trap perception - furniture creates "dead end" feeling, box at end of narrow corridor formed by furniture, (5) Physical barriers - bumping furniture during approach/exit, whiskers touching obstacles creating stress. "Several weeks" in confident adult indicates cumulative frustration - initial willingness to navigate obstacles deteriorates as repeated awkward access experiences accumulate. Each difficult approach reinforces: "box location requires uncomfortable navigation = seek easier alternatives." Furniture blocking appeals to owners (hides box from view, uses otherwise-empty floor space) but creates significant access barriers cats eventually reject.</p>
        </div>
        
        <div class="section-title">🔬 Navigation Barrier Psychology and Physics</div>
        <p><strong>Direct Access Preference:</strong> Natural cat elimination behavior: identify safe location → straight-line approach → enter box → eliminate → cover → straight-line exit along same path. Furniture obstacles disrupt sequence: approach → assess navigation route → squeeze between obstacles → reach box → eliminate with reduced confidence → navigate obstacles again during exit. Multiple departures from natural behavioral template create stress. Cats prefer efficiency and ease - obstacles violate both.</p>
        <p><strong>Escape Route Deficiency:</strong> During elimination, cats maintain environmental awareness for threat detection. Furniture-blocked boxes create escape route problems: single narrow path to/from box (furniture blocks alternative routes), must pass through same obstacles when fleeing (slows escape if startled), perception of "trapped at end of corridor" (furniture forms walls). Confident cats tolerate reduced escape options temporarily, but cumulative vulnerability experiences trigger avoidance - survival instinct eventually overrides learned behavior.</p>
        <p><strong>Physical Navigation Challenges:</strong>
        - Average cat width: 8-10 inches body, 12-14 inches with whiskers extended
        - Tight furniture gaps: 12-18 inches between furniture and wall
        - Clearance ratio: uncomfortable, whiskers touch obstacles (whisker stress), occasional body contact with furniture edges
        - Large cats: 10-12 inch body width, 14-16 inch with whiskers - cannot fit through narrow gaps without sideways positioning/compression
        - Senior/arthritic cats: reduced flexibility makes navigating tight spaces painful (cannot easily compress body, awkward angles stress joints)</p>
        <p><strong>Multi-Cat Competition:</strong> If multiple cats sharing blocked boxes: furniture creates "bottleneck" effect. Dominant cat controls narrow access point, subordinate cat hesitates entering (fear of ambush in narrow space), furniture allows resource guarding (one cat blocks path preventing others' access). Open accessible boxes reduce competition stress - multiple approach routes prevent single-point control.</p>
        <p><strong>Owner Furniture Arrangements:</strong> Common blocking scenarios:
        - Box behind couch with 15-inch gap between couch and wall
        - Box at end of hallway blocked by decorative console table
        - Box in corner with bookshelf creating L-shaped narrow access corridor
        - Box behind chair requiring cat to navigate through chair legs
        - Box placement requiring jumping onto furniture then down into box area
        All create access difficulty progressive avoidance.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Clear furniture obstacles within 24 hours, use normalizes within 3-5 days
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Furniture Clearance Protocol:</strong></p>
        <p>1. <strong>Remove All Furniture Obstacles (Today):</strong> Rearrange furniture creating minimum 3-foot wide clear pathways to all litter boxes. Move: couches away from walls, bookshelves to different walls, tables to non-blocking positions, chairs out of access routes. Goal: cat can walk straight to boxes without navigating obstacles, approaching from multiple angles, exiting along any direction without squeezing through gaps.</p>
        <p>2. <strong>3-Foot Clearance Rule:</strong> Minimum 36 inches clear space on at least two sides of every litter box. Allows: comfortable approach without body/whisker contact with obstacles, turning space for positioning over box, multiple escape routes if startled, accommodation of multiple cats accessing simultaneously without crowding. Measure with tape measure if needed - humans underestimate required clearance.</p>
        <p>3. <strong>Alternative Box Placement:</strong> If furniture clearance impossible (small room, fixed furniture): relocate boxes entirely to different rooms/areas with naturally clear access. Don't compromise cat welfare trying to maintain specific box location. Better: one box in open accessible location than three boxes in furniture-blocked areas. Accessibility > quantity.</p>
        <p>4. <strong>Furniture Arrangement Principles:</strong> When arranging furniture around boxes: place boxes first (cat resources are priority), arrange furniture second (work around cat resources, not vice versa), maintain sight lines (cat should see room entrances from box location), avoid creating corridors/dead ends (furniture shouldn't form narrow passages leading to boxes).</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using clearly accessible boxes confidently within 3-5 days
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If furniture clearance insufficient (residual approach anxiety):</strong></p>
        <p>1. <strong>Ultra-Clear Placement:</strong> For cats with heightened spatial sensitivity: provide maximum clearance. Move boxes to room centers temporarily (away from ALL walls/furniture). 360° open access during confidence rebuilding. After 1-2 weeks successful center-room use, gradually move toward preferred corner locations (6 inches per day). Some cats never fully comfortable with furniture-proximate boxes - maintain generous clearance permanently.</p>
        <p>2. <strong>Multiple Distributed Boxes:</strong> Instead of 2-3 boxes in specific furniture-crowded locations: provide 4-5 boxes distributed in naturally open areas throughout home. Gives cat choices - if one location has unavoidable furniture nearby, others completely clear. Redundancy = security and ease of access.</p>
        <p>3. <strong>Visual Pathway Marking:</strong> For cats needing additional confidence: create clearly defined pathways to boxes. Use: contrast-colored rugs leading to boxes (visual pathway), remove obstacles along specific routes (dedicated clear corridors), nightlights along pathways (illuminated routes reduce anxiety). Makes "correct path" obvious reducing navigation stress.</p>
        <p>4. <strong>Size-Appropriate Access:</strong> If large cats struggling with furniture gaps: ensure clearance accommodates their size. Maine Coons, Ragdolls, Norwegian Forest cats need 18-24 inch minimum clearances (vs 12-15 inches for average cats). Measure cat's actual width including whiskers, provide 50% extra clearance minimum.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If furniture blocking created lasting approach anxiety:</strong> Some cats develop generalized navigation anxiety from prolonged furniture-obstacle exposure - hesitate approaching ANY boxes even in completely clear areas, fear "something will block me" even when no obstacles present, over-scan environment before box approach checking for barriers. Indicates learned helplessness requiring intervention: (1) Complete environmental reset (new boxes, ultra-clear locations), (2) Counter-conditioning with treat trails leading to boxes (positive associations with approach), (3) Feliway diffusers near boxes (calming pheromones reduce approach stress), (4) Anti-anxiety medication if severe (gabapentin during retraining), (5) Professional veterinary behaviorist for systematic desensitization. Recovery time: 4-8 weeks intensive rehabilitation. Prevention infinitely easier: NEVER block box access with furniture. Maintain 3-foot minimum clearance on at least two box sides as permanent arrangement. Aesthetics and furniture placement are secondary to cat resource accessibility. Many owners prioritize room appearance over function - furniture arranged for human visual appeal blocking practical cat access. Functional cat household requires: resources placed first (boxes in optimal accessible locations), furniture arranged second (work around cat needs), aesthetic considerations last (make accessible setup attractive vs making attractive setup functional). Reversing this priority order creates predictable welfare problems. Confident cats tolerate suboptimal conditions temporarily but eventually assert basic needs through avoidance behaviors. Listen to cat's feedback - if using alternative locations, something wrong with provided boxes (often access barriers from furniture placement).</p>
    `
},

"next_to_box_1_several_weeks_adult_confident_behind_furniture_just_tell_me": {
    title: "Furniture Blocked - Emergency Access Clearance",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🛋️ FURNITURE OBSTRUCTION PROTOCOL</div>
        <p><strong>Furniture blocking box access = navigation barriers your cat's tired of climbing through. Clear 3-foot pathways TODAY - problem solves within 3-5 days.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Clear furniture today, normal use within 3-5 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Move furniture away from boxes - minimum 3 feet clear space on 2 sides</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Remove tables, chairs, couches blocking direct box access</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat should be able to walk STRAIGHT to boxes without navigating obstacles</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Test clearance: can YOU walk to box easily? If yes, cat can too.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Cat should use clearly accessible boxes normally within 3-5 days</span>
        </div>
        
        <div class="section-title">🔄 Why Furniture Blocking Fails</div>
        <p><strong>Problems with furniture-blocked boxes:</strong></p>
        <p>❌ Navigation barriers - must squeeze through tight gaps</p>
        <p>❌ Whisker stress - whiskers touch obstacles constantly</p>
        <p>❌ Escape route blocked - single narrow path in/out feels like trap</p>
        <p>❌ Large cats can't fit - 15" gaps too narrow for 12" cats + whiskers</p>
        <p>❌ Multi-cat bottleneck - dominant cat guards narrow access point</p>
        
        <div class="section-title">⚠️ Furniture Reality</div>
        <p>Blocking boxes behind furniture hides them from human view but creates access hell for cats. Cumulative frustration from repeated awkward navigation = eventual rejection. Clear direct pathways (3 feet minimum) = immediate solution. Rearrange furniture around cat resources, not vice versa. Cat welfare > room aesthetics.</p>
    `
},

"next_to_box_1_several_weeks_adult_confident_behind_furniture_step_by_step": {
    title: "Furniture Clearance - Access Restoration Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Furniture Clearance Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 1:</strong> Identify all furniture blocking or near litter boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 2:</strong> Measure clearance - if <3 feet on any side, furniture must move</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 3:</strong> Rearrange furniture creating 36+ inch clear pathways on minimum 2 sides of each box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 4:</strong> Test access - walk to boxes yourself. If you must navigate around obstacles, so must cat.</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Step 5:</strong> Ensure multiple approach angles available (not single narrow corridor to box)</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Cat using clear-access boxes confidently within 3-5 days
        </div>
        
        <div class="section-title">📋 Days 1-5: Access Confidence Recovery</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Watch first box approach after furniture clearance - should walk straight without hesitation</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Good signs: direct approach, no squeezing/sideways navigation, relaxed body language</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 2-3:</strong> Accidents should reduce significantly with easy access restored</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-5:</strong> If using clear-access boxes perfectly: SUCCESS. Furniture obstruction was the problem.</span>
        </div>
        
        <div class="section-title">📋 Clearance Verification Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Measure:</strong> Minimum 36 inches (3 feet) clear space on at least 2 sides of each box</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Approach test:</strong> Can cat walk straight to box from multiple angles without obstacles?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Exit test:</strong> Can cat leave box area in multiple directions without squeezing through gaps?</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Size test:</strong> For large cats (15+ lbs), ensure 42+ inch clearances accommodating their width</span>
        </div>
        
        <div class="section-title">📋 Furniture Arrangement Principles</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Priority 1:</strong> Place litter boxes in optimal accessible locations FIRST</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Priority 2:</strong> Arrange furniture around cat resources (work around boxes, not vice versa)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Priority 3:</strong> Make accessible setup attractive (aesthetics come AFTER function)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Never:</strong> Compromise box accessibility for room appearance - cat welfare > human aesthetics</span>
        </div>
        
        <div class="section-title">⚠️ Prevention Forever</div>
        <p><strong>Rule for life:</strong> Maintain 3-foot minimum clearance on at least 2 sides of every litter box permanently. When rearranging furniture, moving, or redecorating: ALWAYS preserve clear box access. Furniture goes around cat resources, never blocking them. If room layout makes clearance impossible: relocate boxes to different rooms with natural openness. One box in truly accessible location > three boxes in furniture-blocked areas. Accessibility = successful house training. Obstacles = guaranteed eventual rejection.</p>
    `
},

// ENVIRONMENTAL 56: SEASONAL ALLERGIES - All 3 archetypes

"next_to_box_1_just_started_adult_anxious_seasonal_help_me_understand": {
    title: "Seasonal Allergies - Pollen and Litter Dust Combination",
    archetype: "Understanding Seeker",
    content: `
        <div class="section-title">🌸 Seasonal Allergy Exacerbation Assessment</div>
        <p><strong>Switch to 100% dust-free litter immediately and implement air filtration near boxes as seasonal pollen allergies combined with existing litter dust exposure create respiratory distress overwhelming anxious cats' tolerance during high-pollen periods.</strong></p>
        
        <div class="why-section">
            <h4>Why seasonal allergies trigger sudden box avoidance:</h4>
            <p>Seasonal pattern indicates: (1) Baseline litter dust sensitivity tolerable most of year but overwhelms during pollen season, (2) Combined allergen exposure (environmental pollen + litter dust) exceeds respiratory threshold, (3) "Just started" timing correlates with seasonal allergy onset (spring tree pollen, fall ragweed), (4) Nasal congestion + dust inhalation during digging = painful breathing making box use intolerable. Anxious cats especially vulnerable - stress lowers immune tolerance, heightens sensory sensitivity. During non-allergy seasons: cat tolerates clay litter dust adequately. During allergy seasons: baseline respiratory irritation from pollen + additional dust exposure from litter = combined assault overwhelming system. Elimination next to box indicates: "I know proper location but entering dusty box while already congested = cannot breathe properly." This is legitimate respiratory distress, not behavioral problem. Pattern repeats annually during same seasons confirming allergen-driven causation.</p>
        </div>
        
        <div class="section-title">🔬 Feline Seasonal Allergies and Respiratory Response</div>
        <p><strong>Feline Atopic Dermatitis (Environmental Allergies):</strong> Affects 10-15% of cats. Common allergens: tree pollen (spring), grass pollen (summer), weed pollen especially ragweed (fall), mold spores (spring/fall damp seasons), dust mites (year-round but worse humid seasons). Symptoms: excessive grooming, face rubbing, ear infections, skin lesions, respiratory signs (sneezing, nasal discharge, congestion). Seasonal pattern: symptoms appear/worsen during specific seasons, improve/resolve during others.</p>
        <p><strong>Clay Litter Dust Composition:</strong> Clumping clay litter creates silica dust particles 2.5-10 micrometers (respirable size - penetrates deep into airways). Normal use: particles become airborne during digging, covering, box entry/exit. Concentration: highest at nose-level during digging behavior (cat's face directly over disturbed litter). Even "low-dust" clay formulations create some dust - marketing reduces but doesn't eliminate.</p>
        <p><strong>Combined Exposure Synergy:</strong> 
        - Baseline (non-allergy season): Clay dust alone = tolerable respiratory irritation, cat adapts
        - Allergy season baseline: Pollen exposure = nasal congestion, mild respiratory irritation, cat compensates
        - Combined exposure: Pollen congestion + clay dust = synergistic effect, exceeds coping capacity
        - Nasal congestion forces mouth breathing → dust inhaled directly into lungs vs filtered through nose → increased respiratory distress
        - Inflamed airways (from pollen) + dust particles = exaggerated irritation response</p>
        <p><strong>Temporal Correlation:</strong> Box avoidance timing matches regional pollen seasons:
        - March-May: Tree pollen (oak, birch, maple, cedar) - spring box avoidance
        - June-August: Grass pollen (timothy, bermuda, rye) - summer box avoidance  
        - August-October: Weed pollen (ragweed primary culprit) - fall box avoidance
        - October-April: Indoor mold/dust mite season - winter box avoidance (less common)
        Owner tracks pattern: "Every spring my cat avoids boxes for 6-8 weeks, then resumes normal use" = seasonal allergen correlation</p>
        <p><strong>Anxious Cat Vulnerability:</strong> Chronic stress suppresses immune function, reduces allergen tolerance thresholds. Anxious cats: heightened sensory processing (notice dust/congestion more intensely), lower distress tolerance (less able to push through discomfort), faster conditioning (fewer negative experiences needed to create avoidance). Combined factors make anxious cats first to show seasonal allergy-triggered box problems.</p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Dust-free litter + air filtration = improvement within 3-5 days
        </div>
        
        <div class="section-title">🎯 Primary Solution</div>
        <p><strong>Immediate Respiratory Relief Protocol:</strong></p>
        <p>1. <strong>Switch to 100% Dust-Free Litter (Today):</strong> Replace ALL clay litter with genuinely dust-free alternatives: paper pellets (Yesterday's News, Fresh News - 99% dust-free), corn-based fine grain (World's Best - minimal dust, maintains familiar texture), wheat-based (Swheat Scoop - low dust), walnut shells (Naturally Fresh - minimal dust). Key criterion: packaging states "99% dust-free" or "dust-free formula." Avoid: all clay litters (even "low-dust" creates some particulate), crystal litters (silica gel dust different but still respiratory irritant).</p>
        <p>2. <strong>HEPA Air Filtration:</strong> Install HEPA air purifier near litter box area. Specifications: minimum 3-stage filtration (pre-filter, HEPA filter, activated carbon), coverage appropriate for room size, continuous operation 24/7 during allergy season. Removes: airborne litter dust particles, environmental pollen tracked indoors, other allergens. Positioning: 3-6 feet from litter boxes capturing dust before dispersal throughout room. Brands: Levoit, Coway, Honeywell, Winix (affordable $80-200 options).</p>
        <p>3. <strong>Enhanced Box Maintenance:</strong> During allergy season increase scooping frequency to 3x daily (vs standard 2x). More frequent removal = less dust generation from multiple cats disturbing same litter. Wipe box exteriors daily with damp cloth removing settled dust. Weekly complete litter changes vs allowing gradual depletion.</p>
        <p>4. <strong>Environmental Pollen Reduction:</strong> Supplemental measures reducing total allergen load: keep windows closed during high-pollen days (check local pollen forecasts), wipe cat's paws/fur after outdoor access removing pollen (if indoor/outdoor cat), run HVAC system with high-MERV filters (minimum MERV 11), vacuum frequently with HEPA vacuum. Lower environmental pollen = more tolerance capacity for unavoidable litter dust.</p>
        <p>5. <strong>Veterinary Allergy Management:</strong> If seasonal pattern severe/recurring: schedule veterinary examination. Options: allergy testing (intradermal or blood test identifying specific allergens), immunotherapy (allergy shots desensitizing cat over time), anti-histamines (chlorpheniramine 2-4mg twice daily), corticosteroids short-term (prednisolone during severe flares), Cytopoint injections (monoclonal antibody blocking itch, lasts 4-8 weeks). Treating underlying allergies increases tolerance for any remaining litter dust exposure.</p>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Using dust-free boxes normally throughout allergy season
        </div>
        
        <div class="section-title">🔄 Backup Solution</div>
        <p><strong>If dust-free litter + air filtration insufficient:</strong></p>
        <p>1. <strong>Veterinary Allergy Medication:</strong> If respiratory symptoms persist despite environmental modifications: medical management required. Consult veterinarian for: oral antihistamines (cetirizine 5mg daily, chlorpheniramine 2-4mg twice daily), inhaled corticosteroids (fluticasone via AeroKat chamber for feline asthma), oral corticosteroids short-term (prednisolone 0.5-1mg/kg daily for 5-7 days during severe flares), Cytopoint/Apoquel alternatives (newer allergy medications). Medication bridges gap between environmental modifications and complete symptom relief.</p>
        <p>2. <strong>Seasonal Litter Rotation:</strong> Use dust-free alternatives ONLY during allergy season (identified 8-12 week periods), return to preferred clay litter during non-allergy seasons if cat prefers clay texture. Avoids year-round texture compromise while protecting during vulnerable periods. Transition gradually (week of 75/25 mix entering/exiting allergy season) preventing sudden changes.</p>
        <p>3. <strong>Alternative Box Locations:</strong> During allergy season: relocate boxes to rooms with better air quality. Move from: dusty basements, unventilated laundry rooms, areas near HVAC returns (circulate allergens). Move to: bedrooms with air purifiers, bathrooms with exhaust fans, offices with good natural ventilation. Better baseline air quality = reduced total allergen exposure.</p>
        <p>4. <strong>Non-Litter Alternatives:</strong> For cats with severe allergies unmanageable with dust-free litter: consider non-traditional substrates during allergy season. Options: puppy pads (some cats accept, completely dust-free), artificial grass patches (Fresh Patch - outdoor-style elimination, zero dust), shallow soil/dirt boxes (natural substrate, minimal dust if kept damp). Not ideal long-term but acceptable temporary solutions during 8-12 week allergy peaks.</p>
        
        <div class="section-title">⚠️ Escalation Path</div>
        <p><strong>If seasonal allergies progress to feline asthma:</strong> Chronic untreated allergies can trigger feline asthma development - 1-5% of cats affected, allergies are leading cause. Asthma symptoms: coughing (dry hacking, often mistaken for hairballs), wheezing (whistling breathing sound), increased respiratory effort (breathing with open mouth, extended neck, heaving sides), exercise intolerance, acute crisis (blue gums, gasping, collapse = EMERGENCY). Litter dust common asthma trigger even in non-allergic cats - allergic cats exponentially more vulnerable. If asthma develops: (1) Emergency veterinary care if respiratory distress (oxygen therapy, injectable steroids, bronchodilators), (2) Diagnostic workup (chest X-rays showing bronchial pattern, bronchoalveolar lavage if indicated), (3) Long-term medication (inhaled corticosteroids via AeroKat device, bronchodilators as needed), (4) Permanent dust-free environment (100% dust-free litter forever, HEPA filtration continuously, trigger avoidance), (5) Emergency action plan (bronchodilator available, know nearest emergency clinic). Asthma is manageable but not curable - requires lifelong environmental control and medication. Prevention through early allergen management (dust-free litter during allergy seasons) infinitely better than managing full asthma development. Seasonal box avoidance is early warning sign - address proactively before progressing to chronic respiratory disease. Annual pattern should trigger immediate environmental modifications, not "wait and see" approach risking permanent respiratory damage.</p>
    `
},

"next_to_box_1_just_started_adult_anxious_seasonal_just_tell_me": {
    title: "Seasonal Allergies - Emergency Dust-Free Protocol",
    archetype: "Crisis Handler",
    content: `
        <div class="section-title">🌸 SEASONAL ALLERGY PROTOCOL</div>
        <p><strong>Pollen season + litter dust = respiratory overload. Switch to dust-free litter and add air purifier TODAY. Problem solves within 3-5 days.</strong></p>
        
        <div style="background: var(--warning-orange); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>Timeline:</strong> Changes today, improvement within 3-5 days
        </div>
        
        <div class="section-title">✅ Action Checklist</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Remove ALL clay litter from boxes immediately</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Replace with 100% dust-free litter: Yesterday's News (paper), World's Best (corn), or Naturally Fresh (walnut)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Buy HEPA air purifier TODAY ($80-200) - place 3-6 feet from boxes</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Run air purifier 24/7 during entire allergy season</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>Increase scooping to 3x daily during allergy season</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span>If symptoms severe: call vet for antihistamines (chlorpheniramine, cetirizine)</span>
        </div>
        
        <div class="section-title">🔄 Seasonal Pattern Recognition</div>
        <p><strong>Track timing:</strong> If avoidance happens same time every year = seasonal allergies confirmed</p>
        <p>🌸 Spring (March-May): Tree pollen season</p>
        <p>☀️ Summer (June-August): Grass pollen season</p>
        <p>🍂 Fall (August-October): Ragweed/weed pollen season</p>
        <p>❄️ Winter: Rarely allergy-related unless mold/dust mites</p>
        
        <div class="section-title">⚠️ Allergy Reality</div>
        <p>Seasonal allergies affect 10-15% of cats. Pollen alone = manageable. Clay litter dust alone = tolerable. Combined during allergy season = respiratory overwhelm. Dust-free litter + air filtration = immediate relief. This solves 90% of seasonal box avoidance. If pattern repeats yearly, make permanent switch to dust-free during allergy months.</p>
    `
},

"next_to_box_1_just_started_adult_anxious_seasonal_step_by_step": {
    title: "Seasonal Allergies - Respiratory Relief Plan",
    archetype: "Step-by-Step Follower",
    content: `
        <div class="section-title">📋 Immediate Respiratory Relief Protocol</div>
        
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 1:</strong> Remove ALL clay litter from all boxes - bag and discard</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 2:</strong> Go buy dust-free litter - Yesterday's News (paper pellets) or World's Best (corn-based)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 3:</strong> Refill boxes with dust-free litter 3-4 inches deep</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Hour 4:</strong> Order HEPA air purifier online (next-day delivery) OR buy from local store</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Today - Evening:</strong> Set up air purifier 3-6 feet from litter boxes, run on continuous mode</span>
        </div>
        
        <div style="background: linear-gradient(135deg, #10B981 0%, #059669 100%); color: white; padding: 0.75rem; border-radius: 8px; margin: 1rem 0;">
            <strong>🏆 Success metric:</strong> Reduced sneezing/congestion, normal box use within 3-5 days
        </div>
        
        <div class="section-title">📋 Days 1-5: Respiratory Improvement Monitoring</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 1:</strong> Watch for respiratory symptoms during/after box use - sneezing, eye watering should reduce</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 2-3:</strong> Cat should use dust-free boxes with less hesitation - easier breathing obvious</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 4-5:</strong> Accidents should stop completely with respiratory irritation eliminated</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 5:</strong> If using dust-free boxes perfectly: SUCCESS. Dust + pollen combination was the problem.</span>
        </div>
        
        <div class="section-title">📋 Enhanced Allergy Season Maintenance</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily - Morning:</strong> Scoop all boxes thoroughly</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily - Afternoon:</strong> Second scoop session (3x daily during allergy season)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Daily - Evening:</strong> Third scoop + wipe box exteriors with damp cloth</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Weekly:</strong> Complete litter change + box washing (more frequent during allergy season)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Air purifier:</strong> Change filters according to manufacturer schedule (typically every 3-6 months)</span>
        </div>
        
        <div class="section-title">📋 If Symptoms Persist (Week 2)</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 8:</strong> If still showing respiratory distress despite dust-free litter + air purifier: call vet</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Day 9:</strong> Vet appointment - request antihistamines (chlorpheniramine 2-4mg twice daily)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Days 10-14:</strong> Antihistamines take 3-5 days for full effect - monitor improvement</span>
        </div>
        
        <div class="section-title">📋 Annual Allergy Season Protocol</div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Track pattern:</strong> Note dates when box avoidance begins and ends - identifies specific allergy season</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Proactive approach:</strong> Next year, switch to dust-free litter 2 weeks BEFORE typical onset</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Duration:</strong> Maintain dust-free litter + air filtration for entire allergy season (typically 8-12 weeks)</span>
        </div>
        <div class="step-item">
            <div class="step-checkbox" onclick="toggleTask(this)"></div>
            <span><strong>Post-season:</strong> Can return to clay litter if cat prefers texture, OR maintain dust-free year-round</span>
        </div>
        
        <div class="section-title">⚠️ Warning Signs Requiring Escalation</div>
        <p><strong>Call vet immediately if cat shows:</strong></p>
        <p>❌ Open-mouth breathing or panting</p>
        <p>❌ Blue-tinged gums</p>
        <p>❌ Severe coughing or wheezing</p>
        <p>❌ Extended neck, heaving sides during breathing</p>
        <p>❌ Collapse or extreme lethargy</p>
        <p>These signs indicate acute asthma attack or severe respiratory distress = EMERGENCY requiring immediate veterinary care with oxygen therapy and injectable medications.</p>
        
        <p><strong>Long-term management:</strong> If seasonal pattern repeats multiple years with respiratory symptoms, discuss with vet: allergy testing, immunotherapy (allergy shots), long-term antihistamines, or inhaled corticosteroids for asthma prevention.</p>
    `
},

};

console.log('✅ Environmental solutions loaded:', Object.keys(ENVIRONMENTAL_SOLUTIONS).length);





