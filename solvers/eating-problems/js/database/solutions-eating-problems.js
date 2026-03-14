// SOLUTIONS DATABASE - Eating Problems Solver
// Based on 14 expert cat behavior books

const SOLUTIONS_DATABASE = {
  // ═══════════════════════════════════════════════════════════════
  // EMERGENCY SOLUTIONS - Immediate Vet Care
  // ═══════════════════════════════════════════════════════════════
  
  "emergency_vet_now": {
    id: "emergency_vet_now",
    icon: "🚨",
    title: "EMERGENCY: Veterinary Care Required NOW",
    subtitle: "Your cat needs immediate medical attention",
    urgency: "emergency",
    
    layer1_quick_action: {
      label: "GO TO VET IMMEDIATELY",
      text: "The symptoms you described are medical emergencies. Cats can develop life-threatening liver failure (hepatic lipidosis) if they don't eat for 24+ hours. Call your vet or emergency animal hospital RIGHT NOW. This is not a behavioral issue that can wait."
    },
    
    why_urgent: {
      title: "Why This Can't Wait",
      dangers: [
        {
          icon: "🫀",
          condition: "Hepatic Lipidosis (Fatty Liver Disease)",
          description: "Cats who stop eating for 24-72 hours can develop liver failure. Fat mobilizes into the liver, overwhelming it. This is FATAL if untreated. Especially dangerous for overweight cats.",
          timeline: "Can develop within 2-3 days of not eating"
        },
        {
          icon: "🤢",
          condition: "Severe Dehydration",
          description: "Not eating + vomiting = rapid dehydration. Can cause kidney damage, shock, and death.",
          timeline: "Critical within 24-48 hours"
        },
        {
          icon: "💉",
          condition: "Underlying Disease",
          description: "Sudden appetite loss indicates serious illness: kidney disease, pancreatitis, intestinal blockage, poisoning, or infection. These conditions worsen rapidly without treatment.",
          timeline: "Every hour counts"
        }
      ]
    },
    
    what_vet_will_do: {
      title: "What to Expect at Emergency Vet",
      steps: [
        "Physical examination and temperature check",
        "Blood work (kidney function, liver enzymes, blood sugar, electrolytes)",
        "Possible X-rays or ultrasound (check for blockages, masses)",
        "IV fluids if dehydrated",
        "Anti-nausea medication",
        "Appetite stimulants (mirtazapine)",
        "Possible hospitalization with feeding tube if severe"
      ]
    },
    
    right_now_actions: {
      title: "While You're Calling the Vet",
      checklist: [
        { text: "Note exactly when cat last ate (date and time)", checked: false },
        { text: "Write down all symptoms (vomiting, lethargy, hiding, etc.)", checked: false },
        { text: "Gather any vomited material in plastic bag (vet may want to see)", checked: false },
        { text: "Check if cat has access to any toxins (plants, chemicals, medications)", checked: false },
        { text: "Bring list of all current medications and recent food changes", checked: false },
        { text: "If possible, get fresh stool sample (in case of parasites)", checked: false }
      ]
    },
    
    cost_warning: {
      title: "Cost Transparency",
      text: "Emergency vet visits typically cost $200-800+ depending on tests and treatment needed. Payment is usually required upfront. Some vets offer payment plans or accept CareCredit. Do NOT delay care due to cost — many conditions become MORE expensive and dangerous if you wait."
    },
    
    disclaimer: {
      title: "Medical Disclaimer",
      text: "This website provides educational information only and cannot diagnose medical conditions. The symptoms you described require professional veterinary evaluation. Do not attempt home treatment for a cat who has stopped eating for 24+ hours or shows signs of severe illness."
    }
  },

  "urgent_vet_soon": {
    id: "urgent_vet_soon",
    icon: "⚠️",
    title: "Urgent Vet Visit Needed (Within 24-48 Hours)",
    subtitle: "Your cat shows signs that require medical evaluation soon",
    urgency: "vet_required",
    
    layer1_quick_action: {
      label: "SCHEDULE VET APPOINTMENT TODAY",
      text: "Rapid weight loss despite eating, or not having had a vet visit in 6+ months while experiencing eating problems, indicates a medical issue that needs professional diagnosis. Schedule an appointment within the next 1-2 days."
    },
    
    why_vet_needed: {
      title: "Medical Conditions That Cause These Symptoms",
      conditions: [
        {
          icon: "🦋",
          name: "Hyperthyroidism",
          symptoms: "Eating ravenously but losing weight, hyperactive, vomiting",
          common_in: "Cats 7+ years old",
          diagnosis: "Blood test (T4 levels)",
          treatment: "Daily medication, radioactive iodine therapy, or prescription diet"
        },
        {
          icon: "💉",
          name: "Diabetes",
          symptoms: "Increased appetite + weight loss OR weight gain, increased thirst/urination",
          common_in: "Overweight cats, any age",
          diagnosis: "Blood glucose test, urine test",
          treatment: "Insulin injections twice daily, diet change"
        },
        {
          icon: "🪱",
          name: "Intestinal Parasites",
          symptoms: "Hungry but not gaining weight, pot-bellied appearance, diarrhea",
          common_in: "Outdoor cats, kittens, shelter cats",
          diagnosis: "Fecal test",
          treatment: "Deworming medication"
        },
        {
          icon: "🦷",
          name: "Dental Disease",
          symptoms: "Wants to eat but drops food, drools, pawing at mouth, prefers soft food",
          common_in: "Cats 3+ years, especially 7+",
          diagnosis: "Oral exam (may need sedation to see fully)",
          treatment: "Dental cleaning, possible extractions"
        },
        {
          icon: "🫘",
          name: "Kidney Disease",
          symptoms: "Decreased appetite, weight loss, increased drinking, vomiting",
          common_in: "Senior cats (10+), but can occur younger",
          diagnosis: "Blood work (creatinine, BUN), urinalysis",
          treatment: "Prescription diet, fluids, medications"
        },
        {
          icon: "🔥",
          name: "IBD or Pancreatitis",
          symptoms: "Vomiting, diarrhea, decreased appetite, weight loss",
          common_in: "Any age",
          diagnosis: "Blood work, ultrasound, possibly biopsy",
          treatment: "Diet change, anti-inflammatory meds, antibiotics"
        }
      ]
    },
    
    prepare_for_vet: {
      title: "Information to Bring to Your Vet Appointment",
      checklist: [
        { text: "When did eating problem start? (exact date if possible)", checked: false },
        { text: "Current weight and any weight changes (weigh cat at home if possible)", checked: false },
        { text: "List of current foods (brand, flavor, wet/dry)", checked: false },
        { text: "Feeding schedule and portion sizes", checked: false },
        { text: "Any other symptoms (vomiting, diarrhea, lethargy, behavior changes)", checked: false },
        { text: "Changes in water intake (drinking more or less?)", checked: false },
        { text: "Changes in litter box habits", checked: false },
        { text: "Recent stressors (move, new pet, construction, etc.)", checked: false },
        { text: "All current medications and supplements", checked: false }
      ]
    },
    
    while_waiting: {
      title: "What You Can Do While Waiting for Vet Appointment",
      safe_actions: [
        "Continue offering cat's preferred foods (don't force new foods right now)",
        "Try warming wet food slightly (5-10 seconds microwave) to increase aroma",
        "Offer high-value treats (tuna, chicken baby food - plain, no onion/garlic)",
        "Keep stress low - quiet environment, maintain routine",
        "Monitor water intake - make sure cat is drinking",
        "Track daily food intake - write down what and how much cat eats"
      ],
      do_not: [
        "Do not force-feed - can cause food aversion and stress",
        "Do not give over-the-counter medications without vet approval",
        "Do not make sudden diet changes",
        "Do not withhold food to 'make cat hungry' if medical issue suspected"
      ]
    },
    
    cost_note: {
      title: "Expected Costs",
      text: "Standard vet visit: $50-150. Blood work: $100-300. Additional tests (X-rays, ultrasound): $150-500. Many conditions are manageable with medication once diagnosed. Early diagnosis typically costs less than waiting until condition worsens."
    },
    
    disclaimer: {
      title: "Medical Disclaimer",
      text: "This website provides educational information only. We cannot diagnose medical conditions. The symptoms described require professional veterinary evaluation to determine the cause and appropriate treatment."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // PICKY EATING SOLUTIONS
  // ═══════════════════════════════════════════════════════════════
  
  "picky_eating_behavioral": {
    id: "picky_eating_behavioral",
    icon: "🍽️",
    title: "Picky Eating: Behavioral Solutions",
    subtitle: "Your cat is medically healthy but extremely selective about food",
    urgency: "none",
    
    layer1_quick_action: {
      label: "GOOD NEWS",
      text: "Since medical issues have been ruled out, this is a behavioral/preference issue that can be improved with patience and strategy. Cats are naturally neophobic (fear new things) and develop strong food preferences early in life. This is solvable but requires consistency."
    },
    
    understanding_picky_eating: {
      title: "Why Cats Are Picky Eaters",
      reasons: [
        {
          icon: "🧬",
          title: "Evolutionary Survival",
          explanation: "Wild cats are cautious about new foods to avoid poisoning. Neophobia (fear of new things) is a survival instinct. Your cat isn't being difficult — they're being cautious."
        },
        {
          icon: "👃",
          title: "Smell Over Taste",
          explanation: "Cats have only 470 taste buds (vs. 9,000 in humans). They rely heavily on SMELL to identify food. If they can't smell it well, they won't eat it. This is why cats with upper respiratory infections stop eating."
        },
        {
          icon: "🐱",
          title: "Early Imprinting",
          explanation: "Food preferences form during kittenhood (8-12 weeks). Kittens exposed to variety are less picky as adults. Single-food kittens often become single-food adults."
        },
        {
          icon: "🧈",
          title: "Texture Matters Most",
          explanation: "Many 'picky' cats are actually texture-selective. Some prefer smooth pâté, others want chunks in gravy, others only like shredded. Find your cat's texture preference."
        }
      ]
    },
    
    action_plan: {
      title: "Step-by-Step Solution for Picky Eating",
      
      step1: {
        icon: "🔥",
        title: "Step 1: Enhance Current Food's Appeal",
        description: "Make what they already like MORE appealing before introducing new foods",
        methods: [
          {
            method: "Warm It Up",
            how: "Microwave wet food 5-10 seconds (test temp first — should be lukewarm, not hot). Warming releases aroma, making food more appealing.",
            why: "Cats are attracted to prey body temperature (around 100°F)"
          },
          {
            method: "Add Toppers",
            how: "Sprinkle small amounts on current food:",
            options: [
              "Bonito flakes (dried fish flakes) - most cats love these",
              "Freeze-dried raw meat toppers (Stella & Chewy's, Vital Essentials)",
              "Low-sodium chicken broth (1-2 teaspoons drizzled on food)",
              "Plain tuna water from can (not oil, small amount)",
              "Nutritional yeast (cheesy flavor, cats often love it)",
              "Parmesan cheese (tiny pinch — not for lactose intolerant cats)"
            ]
          },
          {
            method: "Check Food Freshness",
            how: "Cats reject stale food. Dry food goes stale 2-3 weeks after opening bag. Store in airtight container. Wet food spoils quickly — don't leave out more than 30-60 minutes."
          }
        ]
      },
      
      step2: {
        icon: "⏰",
        title: "Step 2: Implement Scheduled Feeding",
        description: "Free-feeding reduces hunger drive. Scheduled meals increase motivation to eat.",
        protocol: [
          "Put food down for 20-30 minutes",
          "If cat doesn't eat, remove food (don't leave it out)",
          "No snacks or treats between meals",
          "Offer next meal at scheduled time (typically 12 hours later)",
          "Cat learns: 'Eat when food is offered or wait until next meal'"
        ],
        timeline: "Most cats adapt within 3-7 days. Expect some complaining initially.",
        safety: "Healthy adult cats can safely go 24-48 hours without eating (though not ideal). Kittens, seniors, and cats with medical conditions should not skip meals — consult vet first."
      },
      
      step3: {
        icon: "🏃",
        title: "Step 3: Increase Hunger Drive",
        description: "Active cats are hungrier cats",
        activities: [
          {
            activity: "Pre-Meal Play Sessions",
            how: "15 minutes of active play with wand toy before each meal. Mimics natural hunt → eat cycle.",
            result: "Cat associates play (hunting) with food, increases appetite"
          },
          {
            activity: "Food Puzzles",
            how: "Use puzzle feeders for part or all of meals. Cat 'hunts' for food.",
            examples: "Doc & Phoebe's Indoor Hunting Feeder, Catit Senses Food Tree, SlimCat Ball"
          },
          {
            activity: "Reduce Free Treats",
            how: "If giving treats throughout day, cat isn't hungry for meals. Save treats as meal toppers instead."
          }
        ]
      },
      
      step4: {
        icon: "🥣",
        title: "Step 4: Optimize Feeding Environment",
        description: "Location and equipment matter",
        checklist: [
          { text: "Use shallow, wide ceramic or stainless steel bowls (prevents whisker fatigue)", checked: false },
          { text: "Feed in quiet, low-traffic area away from litter box", checked: false },
          { text: "Clean bowls thoroughly daily (even residue can deter eating)", checked: false },
          { text: "Keep feeding area calm — no loud noises, no other pets bothering", checked: false },
          { text: "Consistent location — don't move bowls around", checked: false },
          { text: "Separate food and water by 6+ inches (cats prefer separation)", checked: false }
        ]
      },
      
      step5: {
        icon: "🔄",
        title: "Step 5: Strategic Variety Introduction (SLOW)",
        description: "Once cat is eating current food reliably, slowly add variety to prevent single-food fixation",
        protocol: [
          "Choose foods with SIMILAR texture to current favorite (if cat likes pâté, try different pâté flavors first)",
          "Mix new with old:",
          "Days 1-3: 90% old food + 10% new food (tiny amount)",
          "Days 4-7: 80% old + 20% new",
          "Days 8-11: 70% old + 30% new",
          "Continue gradual increase over 2-3 weeks",
          "If cat refuses at any stage → stay at that ratio longer (even a week)",
          "Don't rush — slow introduction prevents food aversion"
        ],
        important: "NEVER go cold turkey with new food. Cats can develop permanent aversion to foods that are forced on them."
      }
    },
    
    texture_guide: {
      title: "Finding Your Cat's Texture Preference",
      textures: [
        {
          type: "Smooth Pâté",
          description: "Uniform, mousse-like texture",
          cats_who_like: "Cats who dislike chunks, senior cats with dental issues",
          brands: "Fancy Feast Classic Pâté, Wellness Complete Health Pâté"
        },
        {
          type: "Chunks in Gravy",
          description: "Meat pieces in liquid sauce",
          cats_who_like: "Cats who like variety, enjoy licking gravy",
          brands: "Friskies, Fancy Feast Gravy Lovers"
        },
        {
          type: "Shredded/Flaked",
          description: "Pulled-apart meat texture",
          cats_who_like: "Cats who like to 'work' at food, mimics prey texture",
          brands: "Tiki Cat, Weruva"
        },
        {
          type: "Minced",
          description: "Small, ground pieces",
          cats_who_like: "Middle ground between pâté and chunks",
          brands: "Wellness Minced, Natural Balance"
        },
        {
          type: "Dry/Kibble",
          description: "Crunchy texture",
          cats_who_like: "Some cats prefer dry only (though wet is healthier)",
          note: "If dry-only, ensure cat drinks plenty of water"
        }
      ],
      tip: "Experiment within ONE texture family first, then try branching to other textures."
    },
    
    when_variety_doesnt_matter: {
      title: "Is It Okay If My Cat Only Eats One Food?",
      answer: "It depends. If the food is:",
      criteria: [
        "✅ Complete and balanced (AAFCO certified)",
        "✅ High-quality ingredients",
        "✅ Cat is healthy on it",
        "✅ Readily available (not at risk of discontinuation)"
      ],
      then: "It's okay to keep feeding the same food. Variety is nice but not essential if cat is thriving.",
      however: "Risk: If food is discontinued, cat may refuse all alternatives. Consider introducing 2-3 accepted foods as 'backups.'"
    },
    
    troubleshooting: {
      title: "Common Problems & Solutions",
      problems: [
        {
          issue: "Cat goes on hunger strike when I try new food",
          solution: "You're moving too fast. Slow down transition to 5% new food increments. Stay at each ratio 5-7 days. Some cats take 4-6 weeks to fully transition."
        },
        {
          issue: "Cat only licks gravy, leaves chunks",
          solution: "Try pâté texture OR blend chunks into smooth paste. Some cats don't like chewing."
        },
        {
          issue: "Cat was eating fine, suddenly became picky",
          solution: "Check food freshness. Cats reject stale food. Also check for new stressors. Sudden pickiness in previously good eater = vet visit to rule out medical cause."
        },
        {
          issue: "Cat begs for treats but won't eat meals",
          solution: "Stop all treats for 1 week. Cat is filling up on treats. Use treats as meal toppers only."
        }
      ]
    },
    
    layer3_detail: {
      title: "The Science of Cat Food Preferences",
      content: "Research shows that cats form strong food preferences during a critical period (8-16 weeks of age). Kittens exposed to a variety of flavors and textures during this window are significantly less picky as adults. Adult cats can learn to accept new foods, but it requires patience — studies show it can take 10-30 exposures to a new food before a cat accepts it. This isn't stubbornness; it's evolutionary caution. In the wild, a cat who eats something toxic dies. Your cat's pickiness is their brain saying 'better safe than sorry.' The key is to make new foods seem safe through gradual introduction mixed with already-accepted foods, and by ensuring the cat is genuinely hungry (scheduled meals, not free-feeding) so motivation to try new things increases."
    }
  },

  "single_food_fixation": {
    id: "single_food_fixation",
    icon: "🥫",
    title: "Single-Food Fixation: Expanding Your Cat's Diet",
    subtitle: "Your cat will only eat ONE specific brand/flavor and refuses everything else",
    urgency: "none",
    
    layer1_quick_action: {
      label: "THE CHALLENGE",
      text: "Single-food cats are common and can be difficult to transition. The good news: it's possible to expand their diet, but it requires patience (weeks to months) and a very gradual approach. Forcing change will backfire and create food aversion."
    },
    
    why_this_happens: {
      title: "Why Cats Get Stuck on One Food",
      reasons: [
        "Early imprinting: Fed only one food as a kitten (8-12 weeks is critical period)",
        "Neophobia: Evolutionary fear of new foods (protection against poisoning)",
        "Positive association: This food = safety and satisfaction",
        "Texture fixation: Cat may be locked into specific texture, not just flavor",
        "Previous bad experience: Got sick after trying new food once = permanent avoidance"
      ]
    },
    
    why_variety_matters: {
      title: "Why You Should Try to Expand Their Diet",
      reasons: [
        {
          icon: "📦",
          risk: "Food Discontinuation",
          explanation: "Pet food companies discontinue products regularly. If your cat's only food is discontinued, you'll face a crisis. Having 2-3 accepted alternatives is insurance."
        },
        {
          icon: "💊",
          risk: "Medical Needs",
          explanation: "If cat develops kidney disease, diabetes, or allergies, they may need prescription diet. A cat who only eats one food may refuse medical diets, limiting treatment options."
        },
        {
          icon: "🧪",
          risk: "Nutritional Imbalance",
          explanation: "While rare in quality foods, relying on single source means no backup if food is found deficient or recalled."
        },
        {
          icon: "🏥",
          risk: "Hospital Stays",
          explanation: "If cat needs hospitalization, vet may not have that specific food. Cat may refuse to eat, delaying recovery."
        }
      ]
    },
    
    action_plan: {
      title: "Ultra-Slow Transition Protocol for Single-Food Cats",
      
      phase1: {
        title: "Phase 1: Acceptance Enhancement (Week 1-2)",
        goal: "Make current food even MORE appealing before trying to change anything",
        steps: [
          "Add toppers to current food: bonito flakes, freeze-dried meat, low-sodium broth",
          "Cat learns: 'New things on my food = even better'",
          "Warm food slightly (releases aroma)",
          "Establish scheduled feeding (2x daily, remove after 30 min if uneaten)",
          "Increase hunger drive: play before meals, reduce random treats"
        ],
        duration: "Spend 1-2 weeks on this phase. Build food enthusiasm."
      },
      
      phase2: {
        title: "Phase 2: Microscopic Introduction (Week 3-6)",
        goal: "Introduce new food at barely-detectable levels",
        steps: [
          "Choose new food with SAME texture as current food (if pâté → try different pâté; if chunks → try different chunks in gravy)",
          "Mix ratio: 95% old food + 5% new food (TINY amount — 1/4 teaspoon)",
          "Mix thoroughly so cat can't pick out old food",
          "Stay at 5% for ENTIRE WEEK (or longer if any hesitation)",
          "Only increase if cat eating enthusiastically for 5-7 days straight"
        ],
        patience: "This phase can take 2-4 weeks. Do not rush. One rejected meal sets you back."
      },
      
      phase3: {
        title: "Phase 3: Gradual Increase (Week 7-12+)",
        goal: "Slowly increase new food percentage",
        steps: [
          "Increase by 5% every 5-7 days:",
          "Week 1-2: 5% new",
          "Week 3-4: 10% new",
          "Week 5-6: 15% new",
          "Week 7-8: 20% new",
          "Continue this pattern..."
        ],
        rules: [
          "If cat skips meal or hesitates → DROP BACK to previous ratio",
          "Stay at any ratio as long as needed (even 2-3 weeks)",
          "Better to go too slow than too fast",
          "Total transition may take 3-6 months — this is normal"
        ]
      },
      
      phase4: {
        title: "Phase 4: Establishing Multiple Accepted Foods",
        goal: "Once cat accepts 2 foods, add a third as backup",
        steps: [
          "Rotate between 2 foods for a month (cat gets used to variety)",
          "Then introduce third food using same ultra-slow protocol",
          "Goal: Cat accepts 3-4 foods that can be rotated",
          "Maintain variety by rotating weekly or monthly"
        ]
      }
    },
    
    pro_tips: {
      title: "Advanced Tips for Stubborn Single-Food Cats",
      tips: [
        {
          tip: "Use 'Gateway' Foods",
          explanation: "Find foods extremely similar to current favorite. Same brand, different flavor. Same texture from different brand. Make changes as subtle as possible."
        },
        {
          tip: "Toppers as Training",
          explanation: "Once cat accepts toppers on old food, start putting toppers on NEW food. Cat may eat new food to get to topper, then realize new food is okay."
        },
        {
          tip: "Mix Textures Gradually",
          explanation: "If trying to transition from pâté to chunks: First mix in minced texture (middle ground), THEN move to chunks. Don't jump texture families too fast."
        },
        {
          tip: "Hunger Timing",
          explanation: "Introduce new food when cat is most hungry (first meal of day, after play session). Never try new food when cat is full."
        },
        {
          tip: "Separate Bowl Test",
          explanation: "Put tiny amount of new food in separate bowl next to regular food. Let cat investigate without pressure. Some cats will try it when choice is available."
        }
      ]
    },
    
    what_not_to_do: {
      title: "Critical Mistakes to Avoid",
      mistakes: [
        {
          mistake: "Going Cold Turkey",
          why_bad: "Suddenly switching to 100% new food will cause hunger strike. Cat can develop permanent aversion to new food AND distrust of you as food provider.",
          instead: "Always use gradual mixing protocol"
        },
        {
          mistake: "Letting Cat Go Hungry Too Long",
          why_bad: "Healthy adult cats can safely go 24-48 hours without eating, BUT prolonged hunger doesn't teach them to accept new food — it teaches them that you're withholding their safe food. Can cause hepatic lipidosis (liver failure) if goes beyond 48 hours.",
          instead: "If cat refuses new mixture for 24 hours, offer pure old food, then try again later at lower percentage"
        },
        {
          mistake: "Too Much Variety Too Fast",
          why_bad: "Offering 5 different new foods overwhelms cat. They shut down and refuse everything.",
          instead: "Introduce ONE new food at a time over weeks/months"
        }
      ]
    },
    
    when_to_accept_defeat: {
      title: "When It's Okay to Stop Trying",
      scenarios: [
        {
          scenario: "Cat becomes stressed, hides, stops eating for 24+ hours",
          action: "Stop transition. Cat may have severe neophobia. Consult veterinary behaviorist if food must change for medical reasons."
        },
        {
          scenario: "Multiple attempts over 6+ months with no progress",
          action: "Some cats will never expand diet. Focus on ensuring current food is:",
          requirements: [
            "High-quality and nutritionally complete",
            "From reliable company unlikely to discontinue",
            "Stockpile 2-3 months supply to buffer against shortages",
            "Have vet's contact info for emergency prescription diet if needed medically"
          ]
        }
      ]
    },
    
    medical_diet_transition: {
      title: "Special Case: Cat Needs Prescription Diet for Medical Condition",
      situation: "Cat has kidney disease, diabetes, urinary issues, or allergies requiring specific diet, but only eats one food",
      protocol: [
        "Consult vet about transition timeline (some conditions are urgent, others allow slow transition)",
        "Ask if prescription diet comes in multiple textures — choose closest to cat's preference",
        "Use ultra-slow protocol (5% increments over months)",
        "Vet may prescribe appetite stimulant (mirtazapine) during transition",
        "In urgent cases, vet may recommend feeding tube temporarily while transitioning",
        "If cat absolutely refuses after months of trying, discuss with vet if modified version of current diet is possible"
      ]
    },
    
    layer3_detail: {
      title: "Understanding Food Neophobia in Cats",
      content: "Food neophobia (fear of new foods) is hardwired into cats as a survival mechanism. In the wild, a cat who readily eats unfamiliar food risks poisoning. This cautious approach kept their ancestors alive. Modern cats retain this instinct even though their food comes from you, not from hunting. Single-food cats typically experienced limited variety during the critical socialization period (8-16 weeks). Their brain coded that one food as 'safe' and everything else as 'potentially dangerous.' Changing this requires overriding a powerful survival instinct. The gradual mixing protocol works because it makes new food seem like part of the already-safe food. The cat's nose detects the familiar safe scent, mixed with tiny amounts of new scent. Over time, the new scent becomes associated with the safety and satisfaction of eating, and the brain recategorizes it from 'dangerous unknown' to 'acceptable food.' Patience is required because you're literally rewiring a survival instinct."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // EATING TOO FAST (Scarf & Barf)
  // ═══════════════════════════════════════════════════════════════
  
  "eating_too_fast": {
    id: "eating_too_fast",
    icon: "⚡",
    title: "Eating Too Fast (Scarf & Barf Syndrome)",
    subtitle: "Your cat gulps food quickly and often vomits afterward",
    urgency: "none",
    
    layer1_quick_action: {
      label: "THIS IS COMMON & FIXABLE",
      text: "Fast eating (and subsequent vomiting) is a behavioral issue that can be solved with the right feeding tools and techniques. This is usually not a medical problem, but we'll address when to see a vet."
    },
    
    why_cats_eat_fast: {
      title: "Why Cats Scarf Their Food",
      reasons: [
        {
          icon: "🐈🐈",
          cause: "Multi-Cat Competition",
          explanation: "In homes with multiple cats, fast eaters rush because they fear other cats will steal their food. Even if you separate them now, the habit may persist from previous competition."
        },
        {
          icon: "😰",
          cause: "Food Insecurity",
          explanation: "Cats from shelters, strays, or those who experienced starvation may eat fast due to past scarcity. Their brain still thinks food might disappear."
        },
        {
          icon: "😋",
          cause: "High Food Drive",
          explanation: "Some cats are just very enthusiastic eaters. They love food and get excited, leading to gulping."
        },
        {
          icon: "🆓",
          cause: "Free-Feeding History",
          explanation: "Cats switched from free-feeding to meals may eat too fast initially because they're not used to timed meals."
        }
      ]
    },
    
    medical_concern: {
      title: "When Fast Eating Indicates Medical Issue",
      concern: "If cat is eating fast AND:",
      red_flags: [
        "Losing weight despite eating enthusiastically (hyperthyroidism, diabetes, parasites)",
        "Vomiting blood or bile (not just undigested food)",
        "Vomiting more than 2x per week",
        "Showing signs of pain (hunched posture, hiding after eating)",
        "Diarrhea along with vomiting"
      ],
      action: "If any of these apply → See vet to rule out medical causes first. Fast eating alone (with vomiting undigested food immediately after eating) is usually behavioral."
    },
    
    action_plan: {
      title: "Solutions to Slow Down Fast Eaters",
      
      solution1: {
        icon: "🐌",
        title: "Solution 1: Slow-Feeder Bowls",
        description: "Bowls designed with ridges, mazes, or obstacles that force cat to eat around barriers",
        how_it_works: "Cat can't take large mouthfuls. Must navigate obstacles to reach food. Slows eating by 50-70%.",
        recommendations: [
          "Outward Hound Fun Feeder (available for cats)",
          "Northmate Catch Interactive Feeder",
          "Slow-feeder bowls with raised center post or maze patterns"
        ],
        cost: "$10-25",
        pros: "Simple solution, works immediately for most cats",
        cons: "Some determined cats learn to flip bowls or scoop food out with paws"
      },
      
      solution2: {
        icon: "🧩",
        title: "Solution 2: Puzzle Feeders (BEST SOLUTION)",
        description: "Cat must 'work' to get food out by pawing, rolling, or manipulating feeder",
        how_it_works: "Slows eating dramatically, provides mental stimulation, mimics natural hunting behavior",
        recommendations: [
          {
            name: "Doc & Phoebe's Indoor Hunting Feeder",
            description: "Mouse-shaped feeders that dispense kibble when batted. Mimics hunting. Can use multiple around house.",
            best_for: "Dry food, very active cats",
            cost: "$15-40"
          },
          {
            name: "Catit Senses 2.0 Food Tree / Food Digger",
            description: "Multi-level puzzle feeder. Cat paws food out of tubes or cups.",
            best_for: "Dry food or treats",
            cost: "$15-30"
          },
          {
            name: "PetSafe SlimCat Interactive Ball",
            description: "Ball with holes. Cat rolls it, food falls out.",
            best_for: "Dry food, playful cats",
            cost: "$5-10"
          },
          {
            name: "Trixie Activity Fun Board",
            description: "Board with multiple puzzle types (tubes, sliders, pegs). Advanced.",
            best_for: "Smart cats who need challenge",
            cost: "$20-35"
          }
        ],
        transition: "Start easy, gradually increase difficulty. Some cats need 1-2 weeks to learn.",
        pros: "Slows eating, burns calories, reduces boredom, mimics natural behavior",
        cons: "Doesn't work well with wet food; requires cleaning"
      },
      
      solution3: {
        icon: "🍽️",
        title: "Solution 3: Flat Surface Feeding",
        description: "Spread food on large flat surface instead of bowl",
        how_to: [
          "Use cookie sheet, large flat plate, or clean floor tile",
          "Spread food in thin layer",
          "Cat must lick food up rather than gulping"
        ],
        works_for: "Wet food especially",
        pros: "Free (use what you have), forces licking instead of gulping",
        cons: "Messier, not ideal for dry food"
      },
      
      solution4: {
        icon: "🍽️🍽️🍽️",
        title: "Solution 4: Multiple Small Meals",
        description: "Split daily food into 3-4 meals instead of 2",
        how_it_works: "Smaller portions = less to gulp, reduced vomiting risk",
        schedule_example: [
          "Morning (7am): 1/4 daily food",
          "Midday (12pm): 1/4 daily food",
          "Evening (5pm): 1/4 daily food",
          "Night (10pm): 1/4 daily food"
        ],
        use_autofeeder: "Can use automatic feeder (SureFeed, PetSafe) for scheduled meals when you're at work",
        pros: "Reduces hunger between meals, prevents gorging",
        cons: "Requires you to be home or use auto-feeder"
      },
      
      solution5: {
        icon: "🧊",
        title: "Solution 5: Add Obstacles to Bowl",
        description: "DIY slow-feeder: place large, clean objects in bowl that cat must eat around",
        safe_objects: [
          "Golf ball (too large to swallow)",
          "Clean, smooth rocks (boiled to sanitize)",
          "Ice cube (melts over time, cat eats around it)",
          "Upside-down smaller bowl in larger bowl (creates donut shape)"
        ],
        pros: "Free, uses what you have",
        cons: "Must supervise to ensure cat doesn't try to eat obstacles"
      },
      
      solution6: {
        icon: "✋",
        title: "Solution 6: Hand Feeding (Short-Term Training)",
        description: "Feed small amounts from your hand, pacing the eating",
        how_to: [
          "Hold food in hand, give cat 5-6 kibbles or small pinch of wet food",
          "Wait for cat to chew and swallow",
          "Give next small amount",
          "Repeat until meal finished"
        ],
        use_case: "Good for retraining fast eaters; not practical long-term",
        transition: "After 1-2 weeks, move to puzzle feeder or slow bowl",
        pros: "Builds bond, complete control of pace",
        cons: "Time-consuming, not sustainable"
      }
    },
    
    multi_cat_solutions: {
      title: "Special Strategies for Multi-Cat Households",
      problem: "Fast eater rushes to finish their food, then tries to steal from slower eaters",
      solutions: [
        {
          strategy: "Separate Feeding Locations",
          how: "Feed cats in completely different rooms with doors closed during meals. Eliminates competition. Remove bowls after 20-30 minutes.",
          best_for: "Most effective solution for multi-cat households"
        },
        {
          strategy: "Microchip-Activated Feeders",
          how: "SureFeed Microchip Pet Feeder — bowl opens only for specific cat (reads microchip). Each cat can only access their own food.",
          cost: "$120-150 per feeder",
          best_for: "Preventing food stealing, managing cats with different dietary needs"
        },
        {
          strategy: "Feed Fast Eater First",
          how: "Give fast eater their meal in puzzle feeder (takes longer). While they're working on puzzle, feed slow eaters in peace.",
          benefit: "Fast eater occupied, slow eaters protected"
        },
        {
          strategy: "Elevate Slow Eater's Food",
          how: "Put slow eater's bowl on counter or cat tree where fast eater can't reach (or is reluctant to jump during meals)",
          best_for: "If fast eater is less agile or older"
        }
      ]
    },
    
    preventing_vomiting: {
      title: "Immediate Steps to Reduce Vomiting",
      checklist: [
        { text: "Slow down eating with one of the methods above", checked: false },
        { text: "Smaller, more frequent meals (3-4x daily)", checked: false },
        { text: "Remove food competition (separate cats during meals)", checked: false },
        { text: "Don't allow vigorous play immediately after eating (wait 20-30 min)", checked: false },
        { text: "Ensure cat is calm before feeding (don't feed when overly excited)", checked: false },
        { text: "Check food temperature — some cats vomit if food is too cold (room temp or slightly warm is best)", checked: false },
        { text: "Clean bowls daily (bacteria buildup can cause nausea)", checked: false }
      ]
    },
    
    when_to_see_vet: {
      title: "When Vomiting Needs Veterinary Attention",
      see_vet_if: [
        "Vomiting more than 2-3 times per week despite slowing eating",
        "Vomiting blood, bile (yellow/green), or foamy liquid",
        "Weight loss",
        "Lethargy, hiding, behavior changes",
        "Diarrhea along with vomiting",
        "Not eating well between vomiting episodes"
      ],
      possible_causes: "IBD, food allergies, intestinal blockage, pancreatitis, parasites"
    },
    
    layer3_detail: {
      title: "The Biology of Fast Eating and Regurgitation",
      content: "When cats eat too quickly, they swallow food before it's properly chewed and mixed with saliva. Large chunks hit the stomach rapidly, triggering stretch receptors. The stomach responds by contracting forcefully to expel the contents — this is regurgitation, not true vomiting. Regurgitated food appears undigested (tubular shape if kibble) and comes up within minutes of eating. True vomiting involves stomach contractions and partially-digested food that comes up hours after eating. Regurgitation from fast eating is harmless but annoying; true vomiting indicates medical issues. The solution to regurgitation is always mechanical: slow down the eating so food enters stomach gradually. Puzzle feeders work by engaging the cat's natural problem-solving instincts, turning mealtime into a hunt. This slows eating naturally while providing mental enrichment. Studies show cats fed from puzzle feeders have lower stress levels and fewer behavioral problems than those fed from bowls."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // FOOD AGGRESSION
  // ═══════════════════════════════════════════════════════════════
  
  "food_aggression_humans": {
    id: "food_aggression_humans",
    icon: "😾",
    title: "Food Aggression Toward Humans",
    subtitle: "Your cat growls, hisses, or swats when people approach during eating",
    urgency: "none",
    
    layer1_quick_action: {
      label: "THIS IS RESOURCE GUARDING",
      text: "Your cat fears someone will take their food. This is fixable through positive association training. Never punish food aggression — it makes it worse. The goal: teach cat that humans approaching = good things happen to the food, not bad things."
    },
    
    understanding_food_aggression: {
      title: "Why Cats Guard Their Food",
      causes: [
        "History of food scarcity (shelter cats, strays, cats who were starved)",
        "Someone took food away as 'discipline' in the past",
        "Competition with other pets",
        "Natural resource guarding instinct (evolutionary survival)",
        "Fear-based response to perceived threat"
      ],
      important: "This is FEAR-based behavior, not dominance or 'being mean.' Your cat is protecting a vital resource."
    },
    
    what_not_to_do: {
      title: "Critical: Never Do These Things",
      mistakes: [
        "❌ Never take food away to 'show who's boss' — this confirms cat's fear",
        "❌ Never punish, yell, or spray with water — escalates aggression",
        "❌ Never force cat to 'get used to it' by hovering during meals",
        "❌ Never reach toward food bowl while cat is eating defensively",
        "❌ Never allow children to approach aggressive eater"
      ]
    },
    
    action_plan: {
      title: "Positive Counter-Conditioning Protocol",
      
      step1: {
        title: "Step 1: Establish Safety Zone (Week 1)",
        goal: "Cat learns they can eat without anyone approaching",
        protocol: [
          "Feed cat in quiet, low-traffic area",
          "Put food down and immediately LEAVE the room",
          "Don't walk past, hover, or watch cat eat",
          "Cat needs to feel completely safe during meals for at least 1 week"
        ],
        why: "Reduces defensive behavior baseline. Cat relaxes."
      },
      
      step2: {
        title: "Step 2: Distant Positive Approach (Week 2-3)",
        goal: "Cat learns humans walking near = good things, not threats",
        protocol: [
          "Put food bowl down as usual",
          "Walk past at 10-15 feet distance while cat eats (don't look directly at cat)",
          "As you pass, toss high-value treat (small piece of chicken, tuna) near bowl",
          "Keep walking, don't stop or stare",
          "Cat learns: human walking by = extra treats appear"
        ],
        frequency: "Once per meal for first few days, then 2-3 times per meal",
        progression: "After 5-7 days of no aggression, decrease distance by 2 feet"
      },
      
      step3: {
        title: "Step 3: Closer Approach with Food Additions (Week 4-6)",
        goal: "Cat learns human approaching = food gets BETTER, not taken away",
        protocol: [
          "Gradually decrease distance (2 feet every few days)",
          "When you approach, add something to bowl:",
          "Small piece of chicken",
          "Dollop of tuna",
          "Spoonful of wet food",
          "Immediately walk away after adding food",
          "Cat learns: human approaches → food quantity INCREASES"
        ],
        critical: "Always ADD food, never remove. Never touch bowl while cat is eating."
      },
      
      step4: {
        title: "Step 4: Standing Near Without Threat (Week 7-10)",
        goal: "Cat tolerates human presence near bowl without aggression",
        protocol: [
          "Approach to 3-4 feet from bowl",
          "Stand calmly (don't stare at cat, look slightly away)",
          "Toss treats toward bowl",
          "Wait 5-10 seconds, then walk away",
          "Gradually increase standing time (10 sec → 20 sec → 30 sec)",
          "Never hover directly over cat — stand to the side"
        ],
        signs_of_success: [
          "Cat continues eating when you approach",
          "No growling, hissing, or tense body language",
          "Cat may glance at you but returns to eating",
          "Tail relaxed (not puffed or swishing)"
        ]
      },
      
      step5: {
        title: "Step 5: Maintaining Trust (Ongoing)",
        goal: "Prevent regression, maintain positive association",
        protocol: [
          "Continue occasional treat tossing when walking by during meals",
          "Never surprise cat while eating",
          "Keep feeding area low-stress (no loud noises, other pets)",
          "If cat shows any regression (hissing), go back 1-2 steps in training"
        ]
      }
    },
    
    severe_cases: {
      title: "For Severe Food Aggression",
      when: "Cat attacks when humans enter room, shows aggression several feet from bowl, or has bitten someone",
      solutions: [
        "Feed in closed room with door shut — human doesn't enter at all during meals",
        "Use sliding tray to push food into room without entering",
        "Consider medication (Prozac/fluoxetine) to reduce anxiety during training — consult vet",
        "Hire certified cat behaviorist (IAABC.org)",
        "Training may take 6-12 months for severe cases",
        "Safety first — if cat has bitten, keep distance and work with professional"
      ]
    },
    
    children_and_food_aggression: {
      title: "Protecting Children",
      rules: [
        "Never allow children near food-aggressive cat during meals",
        "Feed cat in room children can't access (behind closed door)",
        "Teach children: 'Never touch cat while they're eating, ever'",
        "Supervise all interactions until cat is fully trained (months to years)",
        "If cat has ever bitten/scratched child around food → extremely cautious approach or rehoming consideration"
      ]
    }
  },

  "food_aggression_pets": {
    id: "food_aggression_pets",
    icon: "🐈‍⬛😾",
    title: "Food Aggression Toward Other Pets",
    subtitle: "Your cat guards food from other cats/dogs, steals food, or blocks access",
    urgency: "none",
    
    layer1_quick_action: {
      label: "RESOURCE COMPETITION",
      text: "In multi-pet homes, food aggression stems from competition. Solution: separate feeding so each pet eats in peace without competition pressure. This is management + training combined."
    },
    
    action_plan: {
      title: "Multi-Pet Feeding Solutions",
      
      solution1: {
        icon: "🚪",
        title: "Solution 1: Separate Rooms (BEST)",
        how: "Feed each pet in completely different room with door closed",
        protocol: [
          "Feed at same time so no pet feels left out",
          "Close doors — no visual or physical contact during meals",
          "Leave food down 20-30 minutes",
          "Remove bowls before opening doors",
          "All pets rejoin common areas after meals"
        ],
        pros: "100% eliminates competition, stress-free meals",
        cons: "Requires multiple rooms, door management"
      },
      
      solution2: {
        icon: "🎯",
        title: "Solution 2: Vertical Separation",
        how: "Feed victim cat on elevated surface (counter, cat tree) where aggressor can't reach",
        works_for: "Cat-cat aggression where victim is more agile, or cat-dog households",
        setup: [
          "Place victim's bowl on countertop, tall cat tree platform, or shelf",
          "Aggressor's bowl stays on floor",
          "Victim can eat in peace at height",
          "Supervise initially to ensure setup works"
        ],
        pros: "Uses vertical space, maintains some togetherness",
        cons: "Only works if victim can/wants to jump; doesn't work if aggressor can also jump"
      },
      
      solution3: {
        icon: "🔑",
        title: "Solution 3: Microchip Feeders (PREMIUM)",
        product: "SureFeed Microchip Pet Feeder",
        how_it_works: "Feeder lid opens only for pet with specific microchip or RFID collar tag. Each pet can ONLY access their own food.",
        setup: [
          "Program feeder to cat's existing microchip (or use included collar tag)",
          "Food inside covered until correct pet approaches",
          "Lid closes when pet walks away"
        ],
        cost: "$120-150 per feeder (need one per pet)",
        best_for: "Cats with different dietary needs, food stealing, persistent aggression",
        pros: "Allows free-feeding without stealing, works with prescription diets",
        cons: "Expensive, requires training period (1-2 weeks), doesn't work with dogs"
      },
      
      solution4: {
        icon: "⏰",
        title: "Solution 4: Supervised Timed Meals",
        how: "Feed all pets at same time in same room BUT at opposite ends, supervise entire meal",
        protocol: [
          "Place bowls 6-10 feet apart (as far as possible)",
          "Stay in room during meals — don't leave",
          "If aggressor moves toward victim's bowl → block with your body (don't yell)",
          "Redirect aggressor back to their bowl",
          "Remove all bowls after 20-30 minutes"
        ],
        pros: "Doesn't require separate rooms",
        cons: "Requires constant supervision, doesn't work for severe aggression"
      },
      
      solution5: {
        icon: "🧩",
        title: "Solution 5: Puzzle Feeders for Fast Eater",
        how: "If one cat finishes quickly then steals from slow eater, give fast eater puzzle feeder",
        setup: [
          "Fast eater gets food in challenging puzzle feeder (takes 15-20 min to eat)",
          "Slow eater gets normal bowl",
          "Fast eater occupied with puzzle, can't steal"
        ],
        works_for: "Food stealers who finish first, then raid other bowls"
      }
    },
    
    food_stealing_specific: {
      title: "If One Cat Steals Food from Another",
      strategies: [
        "Feed food thief FIRST in separate room — they're busy eating while you feed others",
        "Give food thief slightly larger portion (if not overweight) — reduces motivation to steal",
        "Never free-feed in multi-cat homes with food stealing — scheduled meals only",
        "Increase overall enrichment for stealer — boredom can drive food-seeking behavior"
      ]
    },
    
    resource_abundance: {
      title: "Increase Food Resources",
      concept: "More resources = less competition",
      implement: [
        "Follow n+1 rule: 3 cats = 4 feeding stations (even if using separate rooms)",
        "Rotate feeding locations occasionally",
        "Ensure aggressor cat isn't resource-guarding due to other stressors (see Multi-Cat Relationship Solver)"
      ]
    },
    
    when_its_bigger_problem: {
      title: "When Food Aggression Indicates Deeper Issues",
      signs: [
        "Aggression extends beyond meals (blocking hallways, hissing at other cats throughout day)",
        "Victim cat hiding constantly, not eating well, losing weight",
        "Victim cat urinating outside litter box (stress)",
        "Aggressor bullies victim away from water, litter boxes, resting spots"
      ],
      action: "This is generalized inter-cat aggression, not just food-related. May need full cat relationship assessment and intervention. Consider consulting veterinary behaviorist."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // CONSTANT BEGGING
  // ═══════════════════════════════════════════════════════════════
  
  "constant_begging": {
    id: "constant_begging",
    icon: "🙀",
    title: "Constant Begging for Food",
    subtitle: "Your cat meows persistently for food throughout the day",
    urgency: "none",
    
    layer1_quick_action: {
      label: "LEARNED BEHAVIOR",
      text: "Most begging is learned: cat begged → you gave food/attention → cat learned 'begging works.' The solution is extinction training: stop rewarding begging entirely. This requires consistency from everyone in the household."
    },
    
    medical_disclaimer: {
      title: "⚠️ Rule Out Medical Causes First",
      conditions: [
        {
          condition: "Hyperthyroidism",
          symptoms: "Ravenous appetite + weight loss + hyperactivity",
          common_in: "Cats 7+ years",
          action: "Blood test at vet (T4 levels)"
        },
        {
          condition: "Diabetes",
          symptoms: "Increased appetite + weight loss or gain + increased thirst",
          common_in: "Overweight cats, any age",
          action: "Blood glucose + urinalysis"
        },
        {
          condition: "Intestinal Parasites",
          symptoms: "Hungry but not gaining weight",
          common_in: "Outdoor cats, recent adoptions",
          action: "Fecal test"
        }
      ],
      if_medical_ruled_out: "If vet confirms cat is healthy, proceed with behavioral solutions below."
    },
    
    action_plan: {
      title: "Extinction Protocol for Begging Behavior",
      
      step1: {
        title: "Step 1: Complete Ignore Protocol",
        goal: "Remove all rewards for begging",
        protocol: [
          "When cat begs:",
          "❌ No eye contact",
          "❌ No talking to cat (even 'no' or 'stop')",
          "❌ No pushing away (that's attention)",
          "❌ No giving food or treats",
          "✅ Act like cat is invisible",
          "✅ Continue your activity as if cat isn't there"
        ],
        critical: "Every person in household MUST follow this. One person giving in = behavior continues."
      },
      
      step2: {
        title: "Step 2: Expect Extinction Burst (Days 3-7)",
        warning: "Begging will get WORSE before it gets better",
        why: "Cat escalates behavior because 'what worked before isn't working.' They try HARDER: louder meowing, pawing, jumping on counters.",
        critical_moment: "DO NOT GIVE IN during extinction burst. One reward at this stage resets all progress and teaches cat: 'I just need to be more persistent.'",
        timeline: "Extinction burst lasts 3-10 days. After this, begging decreases rapidly if you stay consistent."
      },
      
      step3: {
        title: "Step 3: Reward Quiet Behavior",
        goal: "Teach cat what DOES earn rewards",
        protocol: [
          "Only interact with cat when they're quiet and calm (not begging)",
          "Wait for 30+ seconds of silence",
          "Then: give attention, pets, or play (NOT food)",
          "Cat learns: quiet behavior = attention; begging = nothing"
        ],
        important: "Don't reward with food — use attention, play, or affection as rewards"
      },
      
      step4: {
        title: "Step 4: Structured Feeding Schedule",
        goal: "Cat learns when food comes, reducing constant anticipation",
        schedule: [
          "Feed at exact same times daily (e.g., 7am and 7pm)",
          "Set audible cue (your phone alarm) 5 min before meal time",
          "When alarm sounds, prepare food",
          "Cat learns: 'Alarm sound = food soon' (not begging = food)"
        ],
        benefit: "Predictable schedule reduces anxiety and food-seeking behavior"
      },
      
      step5: {
        title: "Step 5: Remove Food Cues from Environment",
        triggers: "Cats associate certain cues with food:",
        remove: [
          "Don't store cat food in kitchen if cat begs when you enter kitchen",
          "Close pantry/cabinet doors so cat can't see food storage",
          "Don't feed cat when you eat — breaks association between human meals and cat meals",
          "Use automatic feeder — removes YOU as direct food source"
        ]
      }
    },
    
    human_food_begging: {
      title: "Special Case: Begging for Human Food",
      solutions: [
        {
          rule: "Never Feed from Table",
          explanation: "Not even once. One bite teaches cat that begging at table works. Ruins training."
        },
        {
          rule: "Feed Cat BEFORE You Eat",
          explanation: "Full cat = less motivated to beg during human meals"
        },
        {
          rule: "Remove Cat from Kitchen During Meal Prep/Eating",
          explanation: "Close cat in another room with toys/puzzle feeder. Can't beg if not present."
        },
        {
          rule: "Make Counters Uninviting",
          explanation: "Aluminum foil (cats hate texture), SSSCAT motion-activated spray, sticky tape (Sticky Paws), or upside-down carpet runner on counters"
        }
      ]
    },
    
    enrichment_solutions: {
      title: "Increase Non-Food Enrichment",
      problem: "Bored cats beg for entertainment, not just food",
      solutions: [
        {
          activity: "Daily Play (15-30 min)",
          benefit: "Burns energy, provides stimulation, satisfies hunt drive"
        },
        {
          activity: "Puzzle Feeders for Meals",
          benefit: "Makes eating take longer (15-20 min vs 2 min), more satisfying"
        },
        {
          activity: "Window Perches (Cat TV)",
          benefit: "Mental stimulation watching birds, squirrels, people"
        },
        {
          activity: "Rotate Toys Weekly",
          benefit: "Prevents boredom, keeps toys 'new'"
        },
        {
          activity: "Clicker Training",
          benefit: "Engages mind, builds bond, gives cat 'job'"
        }
      ]
    },
    
    automatic_feeder_solution: {
      title: "Consider Automatic Feeder",
      how_it_helps: "Removes you as food source. Cat stops bothering you because YOU don't control food.",
      recommendations: [
        "PetSafe Healthy Pet Simply Feed (programmable, 12 meals, portion control)",
        "Cat Mate C500 (up to 5 meals, dry or wet)",
        "SureFeed Microchip (best for multi-cat homes)"
      ],
      setup: [
        "Program feeder for meal times",
        "Let feeder dispense food for 1-2 weeks",
        "Cat learns: feeder gives food, not you",
        "Begging toward you decreases"
      ],
      cost: "$30-150"
    },
    
    timeline_expectations: {
      title: "How Long Until Begging Stops?",
      timeline: [
        "Days 1-3: Begging continues at baseline level",
        "Days 3-10: EXTINCTION BURST — begging intensifies (this is NORMAL)",
        "Days 10-14: Begging starts decreasing",
        "Weeks 3-4: Significant reduction in begging",
        "Weeks 4-8: Near-complete elimination if consistent"
      ],
      critical: "Timeline only works if EVERYONE in home is 100% consistent. One person giving in resets entire process."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // OVEREATING & OBESITY
  // ═══════════════════════════════════════════════════════════════
  
  "overeating_obesity": {
    id: "overeating_obesity",
    icon: "📈",
    title: "Overeating and Weight Management",
    subtitle: "Your cat is constantly hungry, overeating, or gaining weight",
    urgency: "none",
    
    layer1_quick_action: {
      label: "MEDICAL CHECK REQUIRED FIRST",
      text: "Before implementing weight loss, get a vet exam. Some medical conditions (diabetes, hyperthyroidism, Cushing's disease) cause increased appetite and must be treated medically. Once cleared, obesity is managed through portion control, not free-feeding."
    },
    
    understanding_obesity: {
      title: "Understanding Feline Obesity",
      facts: [
        {
          icon: "📊",
          fact: "60% of US cats are overweight or obese",
          source: "Association for Pet Obesity Prevention"
        },
        {
          icon: "⚕️",
          fact: "Even 1-2 lbs overweight significantly increases health risks",
          impact: "Diabetes, arthritis, liver disease, urinary problems, shortened lifespan"
        },
        {
          icon: "🎯",
          fact: "Healthy weight for average cat: 8-10 lbs",
          note: "Varies by breed. Maine Coons: 15-25 lbs. Siamese: 6-10 lbs."
        }
      ],
      why_cats_overeat: [
        {
          reason: "Free-feeding dry food",
          explanation: "Dry food is calorie-dense (300-400 cal/cup) and designed to be palatable. Cats eat beyond satiety when food is always available. Source: 'Think Like a Cat' - Pam Johnson-Bennett"
        },
        {
          reason: "Boredom and lack of enrichment",
          explanation: "Indoor cats need 15-30 minutes of active play daily to mimic hunting. Without this, they eat for entertainment. Source: 'Total Cat Mojo' - Jackson Galaxy"
        },
        {
          reason: "Food is only stimulation",
          explanation: "If meals are the only exciting thing in cat's day, they fixate on food. Source: 'The Trainable Cat' - Bradshaw & Ellis"
        },
        {
          reason: "Treats and table scraps",
          explanation: "Just 1 oz of cheese = equivalent of 2 hamburgers for a human. Owners drastically underestimate treat calories."
        }
      ]
    },
    
    medical_causes: {
      title: "⚠️ Medical Conditions That Cause Overeating",
      urgent_message: "Schedule vet visit BEFORE starting weight loss program",
      conditions: [
        {
          condition: "Diabetes Mellitus",
          symptoms: "Ravenous appetite + weight loss OR weight gain, increased thirst and urination",
          why: "Cells can't use glucose for energy, so cat is constantly 'starving' despite eating",
          diagnosis: "Blood glucose test, fructosamine",
          treatment: "Insulin injections, diet change"
        },
        {
          condition: "Hyperthyroidism",
          symptoms: "Eating more but losing weight (sometimes gaining initially), hyperactivity, vomiting",
          why: "Overactive thyroid speeds metabolism - cat burns calories too fast",
          diagnosis: "Blood test (T4 levels)",
          treatment: "Medication, radioactive iodine, or prescription diet"
        },
        {
          condition: "Cushing's Disease (Hyperadrenocorticism)",
          symptoms: "Increased appetite, pot-belly appearance, excessive drinking, thin skin",
          why: "Excess cortisol increases hunger",
          diagnosis: "ACTH stimulation test, low-dose dexamethasone test",
          treatment: "Medication (uncommon in cats)"
        },
        {
          condition: "Intestinal Parasites",
          symptoms: "Eating well but not gaining weight OR constant hunger",
          why: "Parasites consume nutrients, leaving cat malnourished",
          diagnosis: "Fecal test",
          treatment: "Deworming"
        },
        {
          condition: "Steroid Medications",
          symptoms: "Increased appetite after starting prednisone or other steroids",
          why: "Side effect of medication",
          treatment: "Discuss with vet - may need dose adjustment or alternative"
        }
      ]
    },
    
    action_plan: {
      title: "Weight Loss Protocol (After Medical Clearance)",
      
      step1: {
        icon: "🎯",
        title: "Step 1: Calculate Target Weight & Daily Calories",
        protocol: [
          "Weigh your cat (use baby scale or vet scale)",
          "Determine ideal body weight with vet (should be able to feel ribs easily, see waist from above)",
          "Calculate calories for target weight: Ideal weight (lbs) × 20 = daily calories",
          "Example: 12 lb cat with 10 lb goal weight = 10 × 20 = 200 calories/day",
          "CRITICAL: Never reduce calories by more than 20% at once - gradual weight loss only (0.5-1% body weight per week)"
        ],
        warning: "Rapid weight loss in cats causes hepatic lipidosis (fatty liver disease) which is FATAL. Weight loss must be slow and steady. Source: 'Decoding Your Cat' - ACVB"
      },
      
      step2: {
        icon: "🥫",
        title: "Step 2: Switch to Portion-Controlled Meals",
        why_it_works: "Scheduled meals provide natural satiety signals that free-feeding destroys",
        protocol: [
          "Stop free-feeding immediately - no more food bowl left out 24/7",
          "Feed 2-3 measured meals per day at exact same times",
          "Use measuring cup or kitchen scale - 'eyeballing' portions leads to 25% overfeeding",
          "Remove uneaten food after 30 minutes (prevents grazing)",
          "Divide daily calories evenly across meals"
        ],
        food_recommendations: [
          {
            type: "Wet Food (Preferred for Weight Loss)",
            why: "High moisture (78%), low calorie density (70-100 cal per 3oz can), more filling",
            examples: "Wellness CORE, Tiki Cat, Weruva - check 'calories per can' on label"
          },
          {
            type: "High-Protein, Low-Carb Dry Food",
            why: "If wet food not feasible - at least 40% protein, under 10% carbs",
            examples: "Orijen, Acana, Wellness CORE Grain-Free",
            portion: "Measure carefully - dry food is 3-4x more calories than wet"
          },
          {
            type: "Prescription Weight Loss Diet",
            why: "Vet-prescribed foods (Hill's Metabolic, Royal Canin Satiety) formulated for weight loss",
            benefit: "High protein, low cal, added fiber for fullness"
          }
        ],
        source: "'Think Like a Cat' - Pam Johnson-Bennett recommends scheduled feeding as foundation of weight control"
      },
      
      step3: {
        icon: "🎮",
        title: "Step 3: Increase Activity Through Play",
        goal: "Burn calories and replace food as primary source of stimulation",
        protocol: [
          "15-30 minutes of active play DAILY (split into 2-3 sessions)",
          "Use wand toys (Da Bird, Cat Dancer) that mimic prey movement",
          "Play before meals - satisfies hunt cycle (hunt → catch → eat → groom → sleep)",
          "Rotate toys weekly to maintain novelty",
          "End play with 'catch' (let cat catch toy) for psychological satisfaction"
        ],
        environmental_enrichment: [
          "Cat trees and vertical space (encourages climbing)",
          "Window perches ('cat TV' - watching birds burns mental calories)",
          "Puzzle feeders and treat balls (work for food)",
          "Hide small portions of food around house (indoor 'hunting')",
          "Catnip, silvervine, or cat grass for stimulation"
        ],
        source: "'Total Cat Mojo' - Jackson Galaxy: 'A tired cat is a happy cat, and play is the #1 tool for weight management'"
      },
      
      step4: {
        icon: "🚫",
        title: "Step 4: Eliminate Treats & Table Scraps",
        reality_check: "1 ounce of cheddar cheese to a 10-lb cat = 2 hamburgers to a 150-lb human",
        protocol: [
          "Cut out ALL treats for first 2 weeks (establish baseline)",
          "If you must give treats: limit to 10% of daily calories (20 calories for 200 cal/day cat)",
          "Use single-ingredient freeze-dried meat treats (fewer calories than commercial treats)",
          "Never feed from table - breaks association between human meals and cat food",
          "Train family/visitors: 'We don't give Fluffy human food because it makes her sick'"
        ],
        alternatives_to_food_rewards: [
          "Praise and petting",
          "Play session",
          "Brushing (most cats love this)",
          "Catnip or silvervine"
        ]
      },
      
      step5: {
        icon: "📊",
        title: "Step 5: Weekly Weigh-Ins & Progress Tracking",
        protocol: [
          "Weigh cat every week (same day, same time)",
          "Record weight in notebook or app",
          "Target: 0.5-1% body weight loss per week (0.5-1 oz for 10-lb cat)",
          "If losing too fast (>2% per week): ADD calories - liver disease risk",
          "If not losing after 3 weeks: reduce calories by 10% OR increase activity",
          "Goal: reach target weight in 3-6 months"
        ],
        body_condition_check: [
          "Ribs: Should be able to feel easily, but not see prominently",
          "Waist: Visible from above (hourglass shape when looking down at cat)",
          "Belly: Slight tuck when viewed from side (not sagging)",
          "Photos: Take monthly photos from above and side to track visual changes"
        ]
      }
    },
    
    behavioral_strategies: {
      title: "Managing Begging During Weight Loss",
      problem: "Cat will beg more when portions are reduced - this is normal and expected",
      solutions: [
        {
          strategy: "Split Daily Food into Smaller, More Frequent Meals",
          how: "Instead of 2 large meals, feed 3-4 tiny meals. Same calories, more 'food events' to look forward to",
          benefit: "Reduces perception of deprivation"
        },
        {
          strategy: "Use Puzzle Feeders for All Meals",
          how: "Food puzzles, treat balls, foraging mats make cat work 15-20 min for food vs. 2 min gulping",
          benefit: "More mentally satisfying, slows eating, prevents boredom",
          recommended: "Doc & Phoebe's Indoor Hunting Feeder, Trixie Activity Boards, Catit Senses 2.0"
        },
        {
          strategy: "Ignore Begging Completely",
          how: "No eye contact, no talking, no interaction when cat begs. Only interact when quiet.",
          timeline: "Begging increases for 3-7 days (extinction burst), then decreases",
          source: "'Naughty No More!' - Marilyn Krieger on extinction training"
        },
        {
          strategy: "Feed from Automatic Feeder",
          how: "Program feeder to dispense meals. Cat learns YOU don't control food.",
          benefit: "Redirects begging away from you, maintains schedule even when you're away"
        },
        {
          strategy: "Increase Water Intake",
          how: "Some cats confuse thirst for hunger. Provide multiple water sources, water fountain, ice cubes in water",
          benefit: "Helps cat feel full, supports kidney health during weight loss"
        }
      ]
    },
    
    what_not_to_do: {
      title: "⚠️ Dangerous Weight Loss Mistakes",
      mistakes: [
        "❌ Fasting or skipping meals - causes hepatic lipidosis (fatal liver disease) in as little as 2-3 days",
        "❌ Rapid weight loss (>2% body weight/week) - triggers liver failure",
        "❌ Switching to 'diet' dry food only - often higher carb, less satisfying than wet food",
        "❌ Cutting portions by more than 20% at once - too drastic, medically dangerous",
        "❌ Exercising obese cat aggressively - joint damage risk. Start gentle, increase gradually.",
        "❌ Using 'light' or 'diet' treats - still calories, still sabotages weight loss",
        "❌ Giving in to begging - teaches cat that persistent meowing works"
      ],
      source: "'Feline Behavioral Health and Welfare' - Rodan & Heath on safe weight loss protocols"
    },
    
    multi_cat_households: {
      title: "Weight Loss with Multiple Cats",
      challenge: "One cat needs diet, others don't - or cats steal each other's food",
      solutions: [
        {
          method: "Separate Feeding Locations",
          how: "Feed cats in different rooms with doors closed. Allow 30 min to eat, then remove food.",
          pros: "Simple, effective, prevents food stealing",
          cons: "Requires monitoring, not feasible if you're away all day"
        },
        {
          method: "Microchip-Activated Feeders",
          how: "SureFeed feeder only opens for cat with specific microchip. Dieting cat gets measured portions, other cats get normal food.",
          pros: "Automated, works 24/7, perfect for free-feeding non-dieting cats",
          cons: "Expensive ($100-150 per feeder)",
          recommended: "SureFeed Microchip Pet Feeder"
        },
        {
          method: "Feed Overweight Cat on Counter, Others on Floor",
          how: "Overweight cat typically can't jump as high. Feed thin cats on high surfaces.",
          pros: "Free, uses natural limitations",
          cons: "Doesn't work if overweight cat can still jump, other cats may eat off counter"
        },
        {
          method: "Put All Cats on Diet Food",
          how: "Sometimes simplest to feed everyone the same measured portions of high-protein food",
          pros: "Fair, easy to manage",
          cons: "Thin cats may need more calories - monitor their weight too"
        }
      ]
    },
    
    timeline_and_expectations: {
      title: "Weight Loss Timeline",
      realistic_expectations: [
        "Week 1-2: Cat adjusts to new feeding schedule, may beg more (normal)",
        "Week 3-4: Begging decreases, cat accepts new routine",
        "Month 2-3: Visible weight loss, increased energy and playfulness",
        "Month 3-6: Reach target weight (0.5-1 lb per month loss is ideal)",
        "Maintenance: Continue portion control for life - obesity recurs if free-feeding resumes"
      ],
      maintenance: "Once at target weight, increase calories by 10% to maintain (not regain). Most cats need portion control forever - free-feeding leads to re-gaining weight."
    },
    
    success_indicators: {
      title: "Signs Your Plan Is Working",
      good_signs: [
        "Cat loses 0.5-1% body weight per week",
        "More active and playful",
        "Easier to feel ribs",
        "Visible waist when viewed from above",
        "Normal energy (not lethargic)",
        "Continues eating eagerly (not refusing food)"
      ],
      red_flags: [
        "🚨 Cat stops eating for 24+ hours - VET IMMEDIATELY (liver disease risk)",
        "🚨 Losing >2% body weight/week - TOO FAST, increase calories",
        "⚠️ Lethargic or depressed - may need more calories or medical check",
        "⚠️ Not losing weight after 4 weeks - reduce calories by 10% or increase activity"
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // PICA / NON-FOOD ITEMS
  // ═══════════════════════════════════════════════════════════════
  
  "redirect_pica": {
    id: "redirect_pica",
    icon: "🦴",
    title: "Eating Non-Food Items (Pica)",
    subtitle: "Your cat chews or eats plastic, fabric, rubber, or other non-food materials",
    urgency: "vet_required",
    
    layer1_quick_action: {
      label: "VET EXAM REQUIRED",
      text: "Pica (eating non-food items) can indicate medical problems (anemia, nutritional deficiencies, neurological issues, gastrointestinal disease) OR compulsive behavior disorder. Schedule vet visit to rule out medical causes before treating as behavioral issue."
    },
    
    what_is_pica: {
      title: "Understanding Pica in Cats",
      definition: "Pica is the persistent eating or chewing of non-nutritive substances: plastic bags, rubber bands, wool/fabric, paper, cardboard, electrical cords, plants, or litter.",
      how_common: "Affects 5-15% of cats. More common in Oriental breeds (Siamese, Burmese, Tonkinese). Can start any age but often begins in young cats.",
      danger: "Pica can cause life-threatening intestinal blockages, poisoning, choking, or dental damage. This is NOT a harmless quirk.",
      source: "'Think Like a Cat' - Pam Johnson-Bennett on pica as medical emergency risk"
    },
    
    medical_causes: {
      title: "Medical Conditions That Cause Pica",
      urgent: "Schedule vet exam BEFORE assuming this is behavioral",
      conditions: [
        {
          condition: "Anemia (Low Red Blood Cells)",
          why_causes_pica: "Anemic cats often eat litter, dirt, or cardboard seeking minerals (iron)",
          symptoms: "Pale gums, lethargy, weakness, rapid breathing",
          diagnosis: "Complete blood count (CBC)",
          treatment: "Treat underlying cause (parasites, kidney disease, cancer), iron supplements",
          common_in: "Cats with fleas, intestinal parasites, chronic kidney disease"
        },
        {
          condition: "Nutritional Deficiencies",
          why_causes_pica: "Diet lacking in fiber, fat, or specific nutrients triggers cravings",
          symptoms: "Eating specific items (wool sucking common in cats on low-fiber diets)",
          diagnosis: "Diet analysis, blood work",
          treatment: "Switch to high-quality, complete diet; add fiber if needed",
          note: "Poor-quality or vegetarian cat foods can cause deficiencies"
        },
        {
          condition: "Gastrointestinal Disease (IBD, Pancreatitis)",
          why_causes_pica: "GI pain or nausea causes abnormal eating behaviors",
          symptoms: "Vomiting, diarrhea, weight loss, eating grass or fabric",
          diagnosis: "Blood work, ultrasound, endoscopy/biopsy",
          treatment: "Prescription diet, anti-inflammatory meds, probiotics"
        },
        {
          condition: "Hyperthyroidism",
          why_causes_pica: "Overactive thyroid increases appetite and causes pica in some cats",
          symptoms: "Weight loss despite eating, hyperactivity, vomiting, eating unusual items",
          diagnosis: "Blood test (T4 levels)",
          treatment: "Medication, radioactive iodine, or prescription diet",
          common_in: "Senior cats (7+ years)"
        },
        {
          condition: "Neurological or Brain Disorders",
          why_causes_pica: "Rarely, brain tumors or neurological issues cause compulsive eating",
          symptoms: "Pica + other neurological signs (seizures, disorientation, behavior changes)",
          diagnosis: "MRI, CT scan, neurological exam",
          treatment: "Depends on cause - often limited options"
        },
        {
          condition: "Dental Disease",
          why_causes_pica: "Painful teeth/gums cause cat to chew inappropriate items for relief",
          symptoms: "Drooling, pawing at mouth, preferring soft food, chewing plastic/fabric",
          diagnosis: "Oral exam (may require sedation)",
          treatment: "Dental cleaning, extractions if needed"
        }
      ]
    },
    
    behavioral_causes: {
      title: "Behavioral Causes of Pica (After Medical Ruled Out)",
      causes: [
        {
          cause: "Early Weaning / Orphaned Kittens",
          explanation: "Kittens weaned before 8 weeks (especially orphaned, bottle-fed) often develop wool sucking or fabric chewing - seeking comfort of mother's fur/nursing",
          most_common_in: "Siamese, Burmese, Tonkinese (genetic predisposition)",
          target_items: "Wool sweaters, blankets, towels, cotton clothing",
          source: "'Cat Sense' - John Bradshaw on early weaning effects"
        },
        {
          cause: "Compulsive Disorder (Feline OCD)",
          explanation: "Similar to human OCD - cat develops repetitive, ritualistic eating/chewing behavior that becomes self-reinforcing",
          triggers: "Stress, boredom, lack of stimulation, confinement",
          target_items: "Any consistent material - plastic bags, cardboard, rubber, paper"
        },
        {
          cause: "Boredom / Under-Stimulation",
          explanation: "Indoor cats need 15-30 min of active play daily. Without enrichment, they create their own 'entertainment' by chewing",
          most_common_in: "Single cats, cats left alone all day, young cats with high energy",
          target_items: "Whatever is accessible - cords, plants, cardboard boxes"
        },
        {
          cause: "Attention-Seeking",
          explanation: "If owner reacts strongly to pica (yelling, chasing cat), cat learns: 'Chewing this = I get attention'",
          reinforcement: "Even negative attention rewards behavior",
          target_items: "Items that get biggest reaction - cords, houseplants, owner's belongings"
        },
        {
          cause: "Stress or Anxiety",
          explanation: "Stressed cats develop displacement behaviors - pica provides comfort/distraction",
          triggers: "New pet, moving, new baby, schedule changes, construction noise",
          target_items: "Often soft, comforting textures (fabric, wool)"
        }
      ]
    },
    
    emergency_risks: {
      title: "⚠️ Why Pica Is Dangerous",
      risks: [
        {
          danger: "Intestinal Blockage (Foreign Body Obstruction)",
          how_it_happens: "String, rubber bands, fabric, plastic accumulate in stomach or intestines, causing blockage",
          symptoms: "Vomiting, not eating, lethargy, straining to defecate, abdominal pain",
          treatment: "Emergency surgery ($1,500-3,000+)",
          fatality_risk: "High if not treated within 24-48 hours",
          most_dangerous_items: "String/yarn (linear foreign body - saw through intestines), rubber bands, hair ties, plastic bags"
        },
        {
          danger: "Toxicity / Poisoning",
          how_it_happens: "Many household items are toxic when ingested",
          toxic_items: "Electrical cords (electrocution), toxic plants (lilies, sago palm), cleaning products on fabric, mothballs, certain plastics",
          symptoms: "Vomiting, seizures, difficulty breathing, collapse",
          treatment: "Emergency vet, possible hospitalization"
        },
        {
          danger: "Choking",
          how_it_happens: "Large or sharp pieces lodge in throat",
          high_risk_items: "Bones, hard plastic, large chunks of fabric"
        },
        {
          danger: "Dental Fractures",
          how_it_happens: "Chewing hard items (plastic, cords) cracks teeth",
          treatment: "Tooth extraction, root canal ($500-1,500 per tooth)"
        }
      ],
      when_to_go_to_vet_immediately: [
        "Cat ate string, ribbon, yarn, or thread (LINEAR FOREIGN BODY - EMERGENCY)",
        "Vomiting repeatedly",
        "Not eating for 12+ hours",
        "Lethargic or hiding",
        "Straining to defecate or no stool for 24+ hours",
        "Abdominal pain (cries when belly touched, hunched posture)",
        "Drooling, gagging, or difficulty swallowing"
      ]
    },
    
    action_plan: {
      title: "Managing Pica (After Medical Clearance)",
      
      step1: {
        icon: "🔒",
        title: "Step 1: Environmental Management (Remove Temptation)",
        goal: "Make target items completely inaccessible - easier than training cat to resist",
        protocol: [
          "Remove ALL target items from environment (fabric, plastic bags, cords, plants)",
          "Store plastic bags in sealed container - cats hear/smell them through cabinets",
          "Cord protectors (CritterCord) or PVC tubing around electrical cords",
          "Remove houseplants or move to rooms cat can't access",
          "Put away laundry, blankets, towels immediately (don't leave on bed/floor)",
          "Close closet doors, use baby-proof cabinet locks",
          "Swap real plants for cat-safe alternatives (cat grass, catnip, spider plants)"
        ],
        reality: "You cannot train pica out while cat has 24/7 access to trigger items. Environmental control is FIRST step.",
        source: "'Total Cat Mojo' - Jackson Galaxy on catification and environmental management"
      },
      
      step2: {
        icon: "🎮",
        title: "Step 2: Increase Enrichment & Mental Stimulation",
        why: "Pica often stems from boredom, anxiety, or under-stimulation. Fulfill cat's needs through appropriate outlets.",
        protocol: [
          "Interactive play 15-30 min daily (wand toys, laser pointer + physical toy finish)",
          "Puzzle feeders for ALL meals (work for food = mental stimulation)",
          "Food foraging games (hide kibble around house for 'hunting')",
          "Clicker training - teach tricks for mental engagement",
          "Cat TV (window perch with bird feeder view)",
          "Vertical space (cat trees, wall shelves) - climbing burns energy",
          "Rotate toys weekly (prevents boredom)",
          "Cardboard boxes (FREE enrichment - cats love them for scratching, hiding)"
        ],
        for_fabric_chewers: [
          "Provide appropriate chew items: Petstages Dental Chews, silvervine sticks",
          "Freeze-dried chicken or fish treats (appropriate 'chewing' outlet)",
          "If wool sucking: give cat fleece blanket ONLY for sucking (harm-reduction approach)"
        ]
      },
      
      step3: {
        icon: "🍖",
        title: "Step 3: Optimize Diet",
        why: "Nutritional gaps or low-fiber diets can drive pica",
        recommendations: [
          "Switch to high-quality, species-appropriate diet (high protein, low carb)",
          "Add fiber: canned pumpkin (1 tsp per meal) or psyllium husk for fabric eaters",
          "Ensure adequate fat content (some cats eat plastic seeking fat)",
          "Try grain-free if eating cardboard/paper (may crave fiber missing in grain-free diets)",
          "Provide cat grass (wheatgrass kit) - safe plant to chew",
          "Consult vet about adding B vitamins or probiotics (may reduce pica in some cats)"
        ],
        source: "'The Cat Behavior Answer Book' - Arden Moore on dietary management of pica"
      },
      
      step4: {
        icon: "🚫",
        title: "Step 4: Redirect + Positive Reinforcement (Not Punishment)",
        why: "Punishment increases stress and anxiety, which worsens pica. Redirection teaches cat what TO do.",
        when_you_catch_cat_chewing: [
          "✅ Interrupt calmly (clap hands once, toss toy nearby - not AT cat)",
          "✅ Immediately offer appropriate alternative (cat grass, chew toy, play session)",
          "✅ Praise/treat when cat switches to appropriate item",
          "❌ Don't yell, spray with water, or chase cat (negative attention still reinforces)",
          "❌ Don't punish after the fact - cat won't connect punishment to earlier behavior"
        ],
        if_attention_seeking: [
          "Ignore pica behavior completely (hard but necessary)",
          "Only give attention when cat is NOT chewing inappropriate items",
          "Scheduled play/attention times (so cat doesn't need to 'earn' attention through pica)"
        ]
      },
      
      step5: {
        icon: "💊",
        title: "Step 5: Consider Anti-Anxiety Medication (For Severe Cases)",
        when_needed: "If pica continues despite environmental changes, enrichment, and dietary optimization - AND is compulsive (cat chews for hours, can't be redirected)",
        medications: [
          {
            medication: "Fluoxetine (Prozac)",
            how_it_helps: "Reduces anxiety and compulsive behaviors",
            timeline: "Takes 4-6 weeks to see effect",
            note: "Must be combined with behavior modification - medication alone doesn't fix pica"
          },
          {
            medication: "Clomipramine (Clomicalm)",
            how_it_helps: "Treats compulsive disorders in cats",
            timeline: "4-6 weeks to take effect"
          },
          {
            medication: "Gabapentin",
            how_it_helps: "Reduces anxiety, can help stress-induced pica",
            timeline: "Works within 1-2 hours (short-acting)"
          }
        ],
        consult_veterinary_behaviorist: "For severe, life-threatening pica, seek board-certified veterinary behaviorist (dacvb.org). They can prescribe medications and create comprehensive treatment plan.",
        source: "'Decoding Your Cat' - ACVB on pharmacological treatment of compulsive disorders"
      }
    },
    
    specific_pica_types: {
      title: "Solutions for Specific Types of Pica",
      
      wool_sucking: {
        type: "Wool Sucking / Fabric Chewing",
        common_in: "Siamese, Burmese, Tonkinese, early-weaned kittens",
        target_items: "Wool, cotton, fleece - soft fabrics",
        solutions: [
          "Provide designated fleece blanket ONLY for sucking (harm reduction - better than eating owner's clothes)",
          "Increase dietary fiber (canned pumpkin, psyllium)",
          "Bitter spray (Grannick's Bitter Apple) on target fabrics",
          "Swap to microfiber or silk (less appealing textures)",
          "Increase playtime before bedtime (wool sucking often happens at night)"
        ]
      },
      
      plastic_bags: {
        type: "Plastic Bag Licking/Chewing",
        why_appealing: "Plastic bags treated with animal fat (tallow) during manufacturing, also crinkly sound stimulating",
        danger: "Suffocation risk, intestinal blockage if swallowed",
        solutions: [
          "Store ALL plastic bags in sealed container cat can't access",
          "Switch to reusable cloth shopping bags (keep out of reach)",
          "If cat seeks crinkly sound: provide crinkle balls, mylar cat toys",
          "If cat seeks fat: ensure adequate fat in diet, offer freeze-dried meat treats"
        ]
      },
      
      electrical_cords: {
        type: "Electrical Cord Chewing",
        danger: "Electrocution, burns to mouth, death",
        solutions: [
          "CritterCord (cord protector infused with citrus - cats hate it) - $15-25",
          "PVC tubing split lengthwise to cover cords",
          "Tape cords to walls with cord concealers",
          "Unplug appliances when not in use",
          "Bitter spray on cords (reapply weekly)"
        ],
        emergency: "If cat chews live cord: DON'T TOUCH CAT until power is off. Check for burns in mouth - vet immediately if found."
      },
      
      litter_eating: {
        type: "Eating Litter",
        medical_causes: "Anemia (test immediately), nutritional deficiency, GI disease",
        solutions: [
          "Vet exam FIRST - almost always medical",
          "Switch to paper, wood, or walnut litter (safer if ingested than clay)",
          "Ensure cat is eating enough food",
          "Check for parasites (fecal test)"
        ]
      },
      
      plants: {
        type: "Eating Houseplants",
        why: "Cats naturally eat grass for fiber, hairball management",
        danger: "Many houseplants toxic (lilies = fatal kidney failure, sago palm = liver failure)",
        solutions: [
          "Remove ALL toxic plants - google 'ASPCA toxic plants cats'",
          "Provide cat grass (wheatgrass) as alternative",
          "Hang plants from ceiling out of reach",
          "Use motion-activated spray (SSSCAT) near plants",
          "Bitter spray on plant leaves (test won't harm plant first)"
        ]
      }
    },
    
    when_to_see_specialist: {
      title: "When to Consult Veterinary Behaviorist",
      seek_specialist_if: [
        "Pica is life-threatening (cat has had surgery for blockage, continues pica)",
        "Cat chews constantly (hours per day), can't be redirected",
        "Pica started suddenly in adult cat (medical or neurological concern)",
        "Multiple behavior modification attempts failed",
        "You need medication but general vet uncomfortable prescribing"
      ],
      how_to_find: "Search dacvb.org for board-certified veterinary behaviorists. May require travel - many do virtual consultations.",
      cost: "$300-600 for initial consultation, $150-300 for follow-ups"
    },
    
    success_timeline: {
      title: "What to Expect",
      realistic_timeline: [
        "Week 1-2: Remove all target items, increase enrichment - may see reduction",
        "Week 3-4: Cat adjusts to new routine, pica may decrease 30-50%",
        "Month 2-3: With consistency, most cats show 70-80% reduction",
        "Month 3-6: Some cats completely stop, others manage to low level (occasional, not dangerous)"
      ],
      reality_check: "Compulsive pica (especially in Oriental breeds) may never fully resolve. Goal is management to prevent injury, not 100% elimination. Environmental control is lifelong commitment."
    }
  }

};

