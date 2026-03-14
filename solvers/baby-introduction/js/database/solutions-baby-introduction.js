// SOLUTIONS DATABASE - New Baby Introduction
// Based on 14 expert cat behavior books + pediatric safety guidelines

const SOLUTIONS_DATABASE = {
  
  // ═══════════════════════════════════════════════════════════════
  // CRITICAL SAFETY RULES (Included in ALL Solutions)
  // ═══════════════════════════════════════════════════════════════
  
  safety_rules_all_solutions: {
    rule1: {
      title: "NEVER Leave Baby & Cat Alone Together",
      not_even: ["One second", "Baby sleeping in crib", "Cat is gentle", "Just going to bathroom"],
      why: ["Cat could jump in crib (suffocation risk)", "Cat could scratch if startled", "Baby movement could trigger prey drive", "Accidents happen in seconds"],
      enforcement: ["Close nursery door when baby sleeping unsupervised", "Never leave baby on couch/bed where cat can access", "Use baby monitor", "Supervise 100% when in same room"]
    },
    rule2: {
      title: "No Cat in Crib/Bassinet EVER",
      risks: ["Suffocation (cat lays on baby's face)", "Scratching (cat startled by movement)", "Hygiene (litter box paws)"],
      prevention: ["Crib tent/net mesh cover", "Close nursery door always", "Motion-sensor alarm", "SSSCAT deterrent spray (when baby not present)"]
    },
    rule3: {
      title: "Trim Cat's Nails Every 2 Weeks",
      why: "Reduces injury if cat does scratch",
      how: "Just tips, avoid quick. Or use Soft Paws nail caps."
    },
    rule4: {
      title: "Hygiene Protocol",
      wash_hands_after: ["Cleaning litter box", "Petting cat", "Before handling baby"],
      keep_cat_out: ["Nursery (unsupervised)", "Changing table area", "Baby's face"],
      why: "Toxoplasmosis risk, general hygiene"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // PRE-BABY PREPARATION (3-6+ Months)
  // ═══════════════════════════════════════════════════════════════
  
  "pre_baby_preparation": {
    id: "pre_baby_preparation",
    icon: "📅",
    title: "Pre-Baby Preparation: 3-6 Month Protocol",
    subtitle: "You have ideal prep time — use it to set your cat up for success",
    urgency: "none",
    
    layer1_quick_action: {
      label: "PREPARATION IS EVERYTHING",
      text: "You have the gift of time. Cats who are gradually prepared for babies adjust MUCH better than those who experience sudden change. This protocol takes 3-6 months and covers: gradual attention reduction, sound/scent desensitization, space setup, routine changes. Start now for smoothest transition."
    },
    
    timeline_overview: {
      title: "6-Month Preparation Timeline",
      months_6_4_before: "Gradual attention reduction, sound desensitization begins",
      months_3_2_before: "Nursery setup, scent introduction, resource relocation",
      month_1_before: "Final preparations, routine establishment, safety measures",
      after_arrival: "Immediate management + ongoing coexistence"
    },
    
    step1_attention_reduction: {
      icon: "👋",
      title: "Step 1: Gradual Attention Reduction",
      why: "Sudden attention drop when baby arrives = cat feels rejected. Gradual reduction = cat adjusts before baby.",
      
      timeline: {
        months_4_6_before: {
          title: "Months 4-6 Before Baby",
          action: "Reduce petting/interaction by 25%",
          example: "If pet cat 40 min/day → reduce to 30 min",
          practice: ["Reduce play time slightly (but don't eliminate)", "Practice ignoring cat's demands", "Cat meows for attention → ignore", "Wait for quiet, THEN give attention"]
        },
        months_1_3_before: {
          title: "Months 1-3 Before Baby",
          action: "Continue gradual reduction to 'post-baby normal'",
          maintain: ["Still do 15-20 min daily play sessions", "Still provide affection, just less", "Quality over quantity"]
        }
      },
      
      important: "Cat should adjust to new normal BEFORE baby arrives, not associate baby with loss of attention."
    },
    
    step2_sound_desensitization: {
      icon: "🔊",
      title: "Step 2: Desensitize to Baby Sounds",
      why: "Baby cries are high-pitched and startling. Pre-exposure makes them less shocking.",
      
      get_sounds: {
        title: "Get Baby Sound Recordings",
        sources: ["YouTube: 'Baby crying sounds'", "Apps: Sound Sleeper, white noise apps", "Recordings from friends' babies"]
      },
      
      protocol: {
        title: "8-Week Desensitization Protocol",
        week1: {
          action: "Play sounds at VERY low volume (barely audible)",
          duration: "5-10 minutes while cat eating dinner",
          learning: "Baby sounds = food time (positive association)"
        },
        week2: {
          action: "Slightly increase volume",
          note: "Still well below real crying volume",
          continue: "Pair with meals and treats"
        },
        weeks3_4: {
          action: "Gradually increase to realistic volume",
          variety: "Crying, cooing, laughing, screaming",
          timing: "Play at different times (not just meals)"
        },
        weeks5_8: {
          action: "Random baby sounds throughout day",
          goal: "Cat ignores them (fully desensitized)"
        }
      },
      
      success_criteria: ["Cat doesn't startle at sounds", "Continues normal activities when sounds play", "No stress behaviors (hiding, ears back)"]
    },
    
    step3_scent_introduction: {
      icon: "👃",
      title: "Step 3: Introduce Baby Scents",
      why: "Babies smell different (milk, lotion, diapers). Pre-exposure reduces novelty stress.",
      
      borrow_items: {
        title: "Borrow from Friends with Babies",
        items: ["Worn onesie", "Baby blanket", "Clean or used diaper (yes, really)", "Baby lotion, powder"],
        introduction: ["Place item in living area", "Let cat investigate naturally", "Don't force cat to sniff", "Leave out for days", "Pair with treats (cat near item = treats)"]
      },
      
      use_products_yourself: {
        title: "Use Baby Products on Yourself",
        how: ["Baby lotion on your hands", "Baby powder scent", "Cat gets used to smells on YOU"]
      }
    },
    
    step4_nursery_setup: {
      icon: "🛏️",
      title: "Step 4: Set Up Nursery EARLY (2-3 Months Before)",
      why: "Let cat investigate before baby arrives. Novelty wears off. Cat won't associate furniture with baby initially.",
      
      early_setup: {
        when: "2-3 months before baby",
        actions: ["Set up crib, changing table, rocking chair", "Leave nursery door OPEN initially", "Let cat explore freely", "Cat will likely sleep in crib, sniff everything — this is GOOD"],
        learning: "Cat claims it as familiar territory, not scary new space"
      },
      
      deterrents_if_needed: {
        title: "If Cat Obsessively Sleeps in Crib",
        options: ["Aluminum foil in crib (cats dislike texture)", "SSSCAT motion detector spray (only when baby not present)", "Double-sided tape on crib edge"]
      },
      
      transition: {
        when: "1 month before baby",
        action: "Start closing nursery door periodically",
        learning: "Cat learns door closed sometimes = normal, not always accessible"
      }
    },
    
    step5_relocate_resources: {
      icon: "📦",
      title: "Step 5: Move Cat Resources (If Needed)",
      
      critical_moves: {
        title: "MUST Move These Locations",
        litter_box_in_nursery: {
          problem: "Litter box in baby's room",
          why_move: "Hygiene + cat may spray on baby items",
          how: "Move gradually (1 foot per day) to new permanent location",
          timing: "Start 2-3 months before baby"
        },
        food_in_baby_area: {
          problem: "Food/water near changing table, nursery",
          how: "Same gradual approach to new location",
          timing: "Move early so cat adjusts before baby stress"
        }
      },
      
      why_early: "Cat adjusts to new locations before baby arrives. Not 'punished' by baby (resources taken away)."
    },
    
    step6_safe_zones: {
      icon: "🏠",
      title: "Step 6: Create Cat Safe Zones",
      why: "Cat needs escape from baby chaos. Quiet zones = stress relief.",
      
      create_these: {
        cat_only_room: {
          title: "Cat-Only Room (Ideal)",
          what: "Spare bedroom, office, or large closet",
          setup: ["Cat bed, toys, scratching post", "Sometimes food/water", "Door cat can retreat behind", "Baby-free sanctuary"],
          setup_timing: "Set up months before baby, cat already comfortable using it"
        },
        vertical_territory: {
          title: "Vertical Escape Routes",
          provide: ["Cat trees in living areas", "Wall-mounted shelves", "Top of bookcases accessible"],
          benefit: "Cat observes baby from height (safe distance)"
        },
        hideouts: {
          title: "Under-Furniture Hideouts",
          examples: ["Space under bed", "Behind couch", "Cat can hide but still in family area"]
        }
      }
    },
    
    step7_routine_changes: {
      icon: "⏰",
      title: "Step 7: Establish New Routines Now",
      why: "Baby will disrupt routines. Establish 'post-baby' routine BEFORE baby so cat adjusts in advance.",
      
      feeding_schedule: {
        title: "Adjust Feeding Times",
        example: "Currently 8am/8pm → baby may disrupt → change to 7am/7pm now",
        why: "More flexible times you can maintain post-baby"
      },
      
      play_sessions: {
        title: "Schedule Play at Sustainable Times",
        best_times: ["Early morning before baby wakes (6am)", "Late evening after baby bedtime (9pm)"],
        duration: "15-20 minutes these times daily",
        learning: "Cat learns these times = playtime ALWAYS"
      },
      
      your_routine: {
        title: "Match Your Post-Baby Routine",
        if_maternity_leave: "Start being home more now if possible",
        if_partner_takeover: "Start transition of cat care to partner NOW"
      }
    },
    
    step8_practice_handling: {
      icon: "🧸",
      title: "Step 8: Practice 'Baby Simulation'",
      
      doll_practice: {
        what: "Hold baby-sized doll",
        practice: ["Interact with cat while holding doll", "Pet cat gently while holding doll"],
        learning: "Cat learns you holding something = can still get petted",
        benefit: "Won't be shocked when always holding baby"
      }
    },
    
    step9_vet_visit: {
      icon: "🏥",
      title: "Step 9: Pre-Baby Veterinary Visit",
      
      checkup: {
        title: "Full Health Check",
        includes: ["Ensure cat healthy (stress worsens illness)", "Update vaccines (especially rabies - safety)", "Fecal test (toxoplasmosis concern)", "Discuss anxiety if cat already anxious"]
      },
      
      discuss: {
        title: "Discuss with Vet",
        topics: ["Cat's personality and adjustment likelihood", "Medication options if needed (Prozac, gabapentin)", "Safety concerns", "Nail trimming schedule"]
      }
    },
    
    first_introduction: {
      title: "When Baby Arrives: First Introduction Protocol",
      
      bring_item_first: {
        step: "Before Homecoming",
        action: "Partner brings home baby's hospital blanket/hat",
        why: "Let cat smell while you still at hospital",
        benefit: "Cat investigates without 'baby is here' overwhelm"
      },
      
      homecoming_steps: {
        title: "Actual Homecoming Steps",
        step1: "You (mom) enter alone, greet cat calmly, pet briefly",
        step2: "Close cat in bedroom with treats while baby settled in nursery",
        step3: "Let cat out, baby in bassinet — cat can observe from distance",
        step4: "You hold baby on couch, let cat approach if curious, toss treats when near baby"
      },
      
      dont: ["Force cat to sniff baby", "Yell if cat gets close", "Act anxious (cat picks up stress)"]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // URGENT PREPARATION (< 1 Month)
  // ═══════════════════════════════════════════════════════════════
  
  "urgent_preparation": {
    id: "urgent_preparation",
    icon: "⏰",
    title: "Urgent Preparation: Less Than 1 Month",
    subtitle: "Limited time but you can still prepare — prioritize these critical steps",
    urgency: "none",
    
    layer1_quick_action: {
      label: "PRIORITIZE ESSENTIALS",
      text: "You don't have time for full 6-month protocol, but you CAN do the most critical prep in 2-4 weeks. Focus on: safety setup, resource relocation, sound exposure, creating safe zones. Skip gradual attention reduction (too late) — focus on immediate environment prep."
    },
    
    priority_checklist: {
      title: "Complete These In Order (Next 4 Weeks)",
      
      week1_priorities: {
        title: "Week 1: Safety & Space",
        immediate: [
          { task: "Order crib tent/net (Amazon, arrives in days)", checked: false },
          { task: "Set up nursery furniture NOW", checked: false },
          { task: "Move litter box if in nursery (move 2-3 feet daily to new spot)", checked: false },
          { task: "Create cat safe room/zone with door", checked: false },
          { task: "Install baby gates where needed", checked: false }
        ]
      },
      
      week2_priorities: {
        title: "Week 2: Desensitization (Compressed)",
        actions: [
          { task: "Play baby crying sounds daily at increasing volume", checked: false },
          { task: "Use baby lotion/powder on yourself", checked: false },
          { task: "Borrow baby blanket from friend, leave out for cat", checked: false },
          { task: "Let cat explore nursery freely while door open", checked: false }
        ]
      },
      
      week3_priorities: {
        title: "Week 3: Deterrents & Routine",
        actions: [
          { task: "Place aluminum foil or SSSCAT in crib (deter cat sleeping there)", checked: false },
          { task: "Practice closing nursery door periodically", checked: false },
          { task: "Trim cat's nails, schedule regular trims", checked: false },
          { task: "Stock up on cat supplies (food, litter) for first weeks post-baby", checked: false }
        ]
      },
      
      week4_priorities: {
        title: "Week 4: Final Prep",
        actions: [
          { task: "Vet visit: health check, discuss anxiety medication", checked: false },
          { task: "Set up baby monitor", checked: false },
          { task: "Confirm cat-sitter or support person for first weeks", checked: false },
          { task: "Stock Feliway diffuser, calming treats", checked: false },
          { task: "Practice holding doll, petting cat while holding it", checked: false }
        ]
      }
    },
    
    cannot_do: {
      title: "What You Can't Do (Not Enough Time)",
      skip_these: ["Gradual 3-month attention reduction", "8-week sound desensitization protocol", "Multiple resource relocations"],
      accept: "Cat will experience more sudden change. Compensate with extra support post-arrival."
    },
    
    compensate_post_baby: {
      title: "Compensate After Baby Arrives",
      since_less_prep: "Cat will be more stressed initially",
      extra_support: ["Consider Prozac if vet recommends", "Feliway diffusers in multiple rooms", "More treats/positive associations when baby present", "Extra patience — adjustment takes longer without prep"]
    },
    
    critical_safety_same: {
      title: "Safety Rules Still Apply 100%",
      reference: "See safety rules — never leave alone, no cat in crib, trim nails, hygiene"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // BABY ALREADY HOME (0-3 Months)
  // ═══════════════════════════════════════════════════════════════
  
  "baby_already_home": {
    id: "baby_already_home",
    icon: "👶",
    title: "Baby Already Home: Immediate Management",
    subtitle: "No prep time — focus on safety, supervision, and positive associations now",
    urgency: "none",
    
    layer1_quick_action: {
      label: "DAMAGE CONTROL + MOVING FORWARD",
      text: "Cat didn't get preparation, so adjustment is harder. But you can still create positive coexistence. Priority 1: Safety (never alone together). Priority 2: Positive associations (baby = treats). Priority 3: Cat's safe spaces. Priority 4: Maintain cat's basic needs. This gets better with time."
    },
    
    immediate_safety: {
      title: "Immediate Safety Measures (Do Today)",
      
      supervision: {
        rule: "100% supervision when cat and baby in same room",
        never: ["Leave baby on couch with cat nearby", "Leave baby in bouncer while you bathroom", "Assume 'just for a second' is okay"],
        always: "Close nursery door when baby sleeping unsupervised"
      },
      
      crib_protection: {
        urgent: "Order crib tent/net TODAY (Amazon Prime)",
        temporary: "Until it arrives: close nursery door always when baby in crib",
        install: "Crib tent when arrives — prevents cat entering crib"
      },
      
      nail_trim: {
        task: "Trim cat's nails this week",
        schedule: "Every 2 weeks ongoing",
        alternative: "Soft Paws nail caps (glue-on rubber covers)"
      }
    },
    
    positive_associations: {
      title: "Create Positive Baby Associations NOW",
      
      baby_equals_treats: {
        protocol: "Every time baby appears = treats for cat",
        examples: ["Baby crying → toss treats to cat", "Feeding baby → cat gets fed", "Changing diaper → cat gets treat", "Baby in swing → cat gets Churu"],
        learning: "Baby presence = good things happen for cat"
      },
      
      calm_near_baby: {
        reward: "Cat sitting calmly near baby → praise and treats",
        ignore: "Cat avoiding baby → respect this, don't force",
        redirect: "Cat too close to baby face → gently redirect, then treat when backs off"
      }
    },
    
    cat_safe_spaces: {
      title: "Create Safe Zones Immediately",
      
      if_no_safe_room: {
        problem: "Don't have cat-only room set up",
        solution: "Designate room NOW (spare room, large bathroom, office)",
        setup: ["Move cat bed, toys, food/water there", "Baby-free zone cat can retreat to", "Close door when cat inside, baby can't follow"]
      },
      
      vertical_escape: {
        add: "Cat trees or cleared bookcase tops",
        why: "Cat can observe baby from safe height",
        quick: "Can buy cat tree on Amazon, arrives in days"
      }
    },
    
    maintain_routine: {
      title: "Maintain Cat's Basic Needs (Non-Negotiable)",
      
      bare_minimum: {
        feeding: "Feed cat at consistent times (partner can do this)",
        litter: "Scoop litter daily (partner can do this)",
        play: "10-15 minutes daily play session (exhausted but critical)",
        attention: "Brief one-on-one time when partner holds baby"
      },
      
      schedule_play: {
        best_times: ["Early morning before baby awake", "Evening after baby asleep", "When partner home and can watch baby"],
        duration: "Even 10 min makes difference",
        why: "Prevents acting out, maintains bond"
      }
    },
    
    watch_for_stress: {
      title: "Monitor Cat for Stress Behaviors",
      
      signs: ["Hiding excessively (won't come out)", "Not eating normally", "Litter box accidents", "Over-grooming", "Aggression toward you or baby", "Constant meowing"],
      
      if_appears: {
        immediate: ["Add Feliway diffuser", "Calming treats (Zylkene)", "More hiding spaces", "More one-on-one time with cat"],
        if_severe: ["Call vet about Prozac", "Increase supervision", "Consider behaviorist"]
      }
    },
    
    first_weeks_survival: {
      title: "First 2-4 Weeks: Survival Mode",
      
      reality: "You're exhausted, overwhelmed, baby is all-consuming",
      
      cat_care_basics: {
        delegate: "Partner, family, or friend handles: feeding, litter, 10 min play",
        you: "Brief moments of affection when you can",
        accept: "Cat gets less attention right now — temporary",
        gets_better: "After 4-6 weeks, routine stabilizes, more bandwidth for cat"
      },
      
      dont_feel_guilty: {
        truth: "First weeks are survival",
        cat_will_adjust: "With basic care met, cat will be okay",
        temporary: "Attention increases as baby becomes less demanding"
      }
    },
    
    common_issues: {
      title: "Common Issues & Quick Fixes",
      
      cat_eliminating_on_baby_items: {
        issue: "Cat peed on baby clothes, blanket, etc.",
        why: "Stress response, territorial marking",
        fix: ["Enzymatic cleaner (Nature's Miracle)", "Keep nursery door closed", "Hamper with lid", "More litter boxes (scoop 2x daily)", "Feliway diffuser"]
      },
      
      cat_waking_baby: {
        issue: "Cat meowing at night wakes baby",
        fix: ["Feed cat large meal before YOUR bedtime", "Play session before bed (tire cat out)", "White noise machine in nursery", "If cat used to bedroom access → tough transition but close door"],
        accept: "First weeks are rough, gets better"
      },
      
      cat_jealous: {
        issue: "Cat meowing constantly, acting out",
        fix: ["Scheduled attention daily (10 min minimum)", "Cat sits with you during baby feeding", "Puzzle feeders when you're busy", "Partner dedicates time to cat"],
        perspective: "Cat adjusting to huge change, needs reassurance"
      }
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // MOBILE BABY MANAGEMENT (3-12 Months, Crawling)
  // ═══════════════════════════════════════════════════════════════
  
  "mobile_baby_management": {
    id: "mobile_baby_management",
    icon: "🚼",
    title: "Mobile Baby: Managing Crawling/Walking Stage",
    subtitle: "Baby is chasing cat — this is CRITICAL phase for their relationship",
    urgency: "none",
    
    layer1_quick_action: {
      label: "MOST CRITICAL PHASE",
      text: "Crawling/walking baby (6-18 months) is hardest stage for cat. Baby chases cat, pulls tail, grabs fur. Cat may feel hunted. How you manage this phase determines if cat tolerates or fears child for life. Priority: teach baby boundaries, give cat escape routes, prevent all harassment."
    },
    
    why_critical: {
      title: "Why This Stage is Make-or-Break",
      baby_perspective: "Baby sees cat as exciting moving toy to chase",
      cat_perspective: "Small human is hunting me, pulling my fur, hurting me",
      risk: "Cat learns child = pain → fear-aggression develops",
      opportunity: "Managed well, cat learns child can be gentle → bond forms"
    },
    
    prevent_chasing: {
      title: "Stop Baby from Chasing Cat (ESSENTIAL)",
      
      never_allow: {
        never: ["Baby crawling after cat", "Baby pulling tail or ears", "Baby grabbing fur", "Baby hitting or poking cat", "Baby cornering cat"],
        why: "Each incident teaches cat to fear child. Teaches baby animals are toys.",
        enforce: "100% supervision, immediate intervention every time"
      },
      
      intervention: {
        when: "Baby starts moving toward cat",
        action: "Physically redirect baby away",
        say: "'Gentle' or 'No' (consistent word)",
        distract: "Offer toy, different activity",
        never: "Yell at cat for running (cat is protecting self)"
      },
      
      teach_gentle: {
        title: "Teaching 'Gentle' (Start 8-9 Months)",
        reality: "Baby too young to truly understand",
        still_teach: "Lays foundation for later",
        how: ["Guide baby's hand softly on cat (when cat calm, supervised)", "Say 'gentle' in soft voice", "Praise when baby is calm near cat", "Remove baby if gets rough"],
        repetition: "Hundreds of repetitions over months"
      }
    },
    
    cat_escape_routes: {
      title: "Give Cat Escape Routes (CRITICAL)",
      
      baby_gates: {
        setup: "Baby gates cat can jump over (36\" tall)",
        placement: "Create cat-only zones baby can't access",
        benefit: "Cat can flee to safety instantly",
        types: "Pressure-mounted work well, easy to move"
      },
      
      vertical_territory: {
        essential: "Cat trees, shelves, cleared furniture tops",
        why: "Baby can't reach cat when cat is high",
        cat_highways: "Wall shelves connecting around room",
        benefit: "Cat can observe baby from safety"
      },
      
      cat_door: {
        install: "Cat door to safe room baby can't enter",
        locations: "Bedroom, office, laundry room",
        cat_freedom: "Cat can escape anytime, baby can't follow"
      },
      
      never_trap: {
        rule: "Cat must ALWAYS have escape route",
        never: "Corner cat, block exits",
        teach_baby: "Don't chase cat (redirect every time)"
      }
    },
    
    supervision_critical: {
      title: "Supervision is Non-Negotiable",
      
      reality: "You must watch EVERY interaction",
      
      when_you_cant: {
        scenario: "Need to use bathroom, cook, etc.",
        solution: ["Baby in playpen/high chair", "Cat in different room behind closed door", "Baby gate separating them", "Never assume 'just a minute' is okay"]
      },
      
      exhausting: {
        acknowledge: "This is exhausting",
        temporary: "Intense supervision needed until age 3-4",
        gets_easier: "Child learns, cat relaxes, becomes more independent"
      }
    },
    
    teaching_child: {
      title: "Teaching Baby/Toddler Around Cat",
      
      age_appropriate: {
        months_6_12: "Too young to understand — physical redirection only",
        months_12_18: "Starting to understand 'no' — consistent redirection",
        months_18_24: "Can learn 'gentle' with repetition",
        age_2_3: "Can learn basic rules (don't chase, gentle touch)",
        age_3_plus: "Can learn to read cat body language"
      },
      
      model_behavior: {
        title: "You Are the Example",
        demonstrate: ["Pet cat gently in front of child", "Talk softly to cat", "Give cat space when cat walks away", "Respect cat's boundaries"],
        narrate: "'Cat is walking away, that means leave her alone'",
        learning: "Child learns by watching you"
      }
    },
    
    cat_quality_of_life: {
      title: "Maintaining Cat's Quality of Life",
      
      daily_musts: {
        play: "15 minutes when baby napping or in playpen",
        quiet_time: "Cat has room to retreat, door closed",
        feeding: "Elevated location baby can't reach",
        litter: "Behind baby gate or in room baby can't access"
      },
      
      watch_for_stress: {
        signs: ["Cat hiding constantly", "Not eating well", "Over-grooming", "Litter box avoidance", "Hissing at baby/child"],
        intervene: ["More escape routes", "More cat-only time", "Consider Feliway", "Vet check if severe", "Possibly medication (Prozac)"]
      }
    },
    
    positive_interactions: {
      title: "Creating Positive Cat-Child Interactions",
      
      supervised_feeding: {
        activity: "Child helps feed cat (with supervision)",
        how: "Child pours food into bowl (you help)",
        learning: "Child = food provider (positive association for cat)"
      },
      
      gentle_play: {
        activity: "Child holds wand toy (you control it)",
        benefit: "Cat plays, child involved but not threatening",
        supervised: "You're hands-on entire time"
      },
      
      reading_to_cat: {
        activity: "Child reads book near cat (cat on perch)",
        benefit: "Calm shared time",
        cat_choice: "Cat can leave anytime"
      }
    },
    
    when_it_works: {
      title: "Signs It's Working",
      positive: ["Cat doesn't flee when child enters room", "Cat sits near child (not right next to, but in room)", "Cat shows curiosity about child", "No hissing or aggression"],
      timeline: "Takes months to years to build trust",
      age_4_plus: "Often when child 4-6 years old, real bond forms (child is gentle, cat trusts)"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // HIGH RISK CAT (Territorial/Child-Aggressive History)
  // ═══════════════════════════════════════════════════════════════
  
  "high_risk_cat": {
    id: "high_risk_cat",
    icon: "⚠️",
    title: "High-Risk Cat: Territorial or Child-Aggressive History",
    subtitle: "Your cat has shown aggression toward children — safety is paramount",
    urgency: "none",
    
    layer1_quick_action: {
      label: "SAFETY FIRST ALWAYS",
      text: "Cat with history of hissing, swatting, or biting children is HIGH RISK with baby. This requires: absolute separation until assessment, possible medication, strict management forever, potential rehoming discussion. Do NOT assume cat will be different with 'your' baby. Babies are more vulnerable than older kids."
    },
    
    risk_assessment: {
      title: "Understanding the Risk",
      
      history_matters: {
        if_cat_has: ["Hissed at children", "Swatted or scratched kids", "Bitten child (even small bite)", "Stalked or hunted children", "Shown fear-aggression around kids"],
        risk_level: "HIGH — cat has learned children = threat/prey"
      },
      
      baby_more_vulnerable: {
        truth: "Babies are smaller, more helpless than older children",
        sounds: "High-pitched cries may trigger prey drive",
        movements: "Jerky baby movements may trigger play-aggression",
        reality: "Cat who dislikes 5-year-olds often worse with infants"
      }
    },
    
    absolute_separation: {
      title: "Absolute Separation Protocol (Required)",
      
      never_same_room: {
        rule: "Cat and baby NEVER in same room unsupervised",
        even_when_supervised: "Maintain physical barrier (baby in playpen, cat on other side of baby gate)",
        why: "Cat's history shows it cannot be trusted around children"
      },
      
      physical_barriers: {
        setup: ["Baby gate creating separate zones", "Cat has own room with door", "Baby in nursery, door always closed", "Use playpen when baby in living room"],
        goal: "Zero opportunity for cat to access baby"
      },
      
      this_is_permanent: {
        reality: "This level of separation needed until child is 5-6 years old minimum",
        accept: "Cat and child may never have relationship",
        priority: "Safety over bonding"
      }
    },
    
    desensitization_attempt: {
      title: "Cautious Desensitization (Only If Willing)",
      
      only_attempt_if: ["Cat not showing active aggression anymore", "Vet or behaviorist approves", "You have help (partner to hold baby)", "Medication trial underway"],
      
      protocol: {
        distance: "Start with cat in one room, baby in another (door closed)",
        sound_exposure: "Cat hears baby cries through door",
        treats: "Cat gets treats when baby sounds occur",
        gradual: "Over MONTHS, very slowly decrease distance (baby gate between)",
        never_force: "If cat shows aggression, stop immediately, back up"
      },
      
      success_criteria: {
        minimal: "Cat can be in same room with baby behind baby gate without hissing",
        realistic: "Most high-risk cats never achieve more than this",
        accept: "May never be safe for direct contact"
      }
    },
    
    medication_essential: {
      title: "Medication Likely Necessary",
      
      consult_vet: {
        discuss: "Cat's aggression history",
        likely_prescribe: "Prozac (fluoxetine) to reduce aggression/anxiety",
        timeline: "4-6 weeks to take effect",
        duration: "May need lifelong"
      },
      
      not_cure: {
        reality: "Medication reduces aggression but doesn't eliminate risk",
        still_need: "All safety protocols even on medication",
        benefit: "Makes cat more manageable, less reactive"
      }
    },
    
    rehoming_discussion: {
      title: "Rehoming May Be Necessary",
      
      consider_if: ["Cat showing stalking behavior toward baby", "Cat lunges at baby gate trying to reach baby", "Cat's quality of life is poor (confined to one room)", "You cannot maintain constant separation", "Stress is overwhelming for family"],
      
      responsible_rehoming: {
        requirement: "Adult-only home or child-free home",
        disclose: "FULL honesty about cat's aggression history",
        work_with: "Rescue organization that screens adopters",
        never: "Free to good home' without disclosure"
      },
      
      not_failure: {
        truth: "Sometimes it's best for everyone",
        baby_safety: "Non-negotiable priority",
        cat_quality: "Cat may be happier in child-free home",
        your_wellbeing: "Constant vigilance is exhausting"
      }
    },
    
    if_keeping_cat: {
      title: "If Committed to Keeping Cat",
      
      lifelong_management: {
        accept: "This is permanent management, not temporary",
        requires: ["Absolute separation protocols", "Medication compliance", "No lapses in supervision", "Backup plan if fails"]
      },
      
      as_child_grows: {
        toddler: "Even more dangerous — toddler mobile, harder to control",
        preschool: "Still high risk — child doesn't understand boundaries",
        school_age: "Can teach child avoidance, but still supervise",
        teenage: "May finally be safe enough for careful coexistence"
      },
      
      support: {
        essential: "Veterinary behaviorist (DACVB)",
        monitoring: "Regular check-ins on cat's behavior",
        adjust: "Protocols as needed",
        emergency_plan: "What if cat gets past barrier?"
      }
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // STRESSED CAT + BABY
  // ═══════════════════════════════════════════════════════════════
  
  "stressed_cat_baby": {
    id: "stressed_cat_baby",
    icon: "😰",
    title: "Already-Stressed Cat: Baby Compounding Stress",
    subtitle: "Your cat is already struggling — adding baby requires extra support",
    urgency: "none",
    
    layer1_quick_action: {
      label: "REDUCE EXISTING STRESS FIRST",
      text: "Cat already stressed + baby = potentially severe reaction. Before baby arrives OR if baby already home, address cat's existing stressors. Identify: what's stressing cat now? (medical, environmental, other pets). Reduce what you can. Add support: medication, extra resources, more attention. Baby on top of stress = need extra intervention."
    },
    
    identify_stressors: {
      title: "Identify Current Stressors",
      
      common_stressors: {
        medical: "Pain, illness, hyperthyroidism making cat anxious",
        environmental: "Recent move, construction, loud neighbors",
        social: "Other pets causing conflict, lost companion pet recently",
        routine: "Owner schedule changed, less attention than before",
        multiple: "Several stressors at once"
      },
      
      address_what_you_can: {
        medical: "Vet visit — treat any illness/pain before baby arrives",
        environmental: "Minimize additional changes, provide quiet spaces",
        social: "Resolve pet conflicts if possible, separate if needed",
        routine: "Try to stabilize routine before baby"
      }
    },
    
    extra_support_needed: {
      title: "Extra Support Measures",
      
      medication: {
        consider: "Prozac (fluoxetine) starting BEFORE baby arrives",
        timeline: "4-6 weeks to work, so start early",
        benefit: "Reduces baseline anxiety, better able to cope with baby",
        discuss: "With vet — explain baby coming, cat already stressed"
      },
      
      environmental_enrichment: {
        increase: "More hiding spots, vertical territory, resources",
        feliway: "Diffusers in multiple rooms",
        supplements: "Zylkene or Solliquin starting now"
      },
      
      attention: {
        if_possible: "Increase attention before baby arrives",
        why: "Build up 'emotional bank account' before withdrawal",
        realistic: "May not be possible, do what you can"
      }
    },
    
    reduced_expectations: {
      title: "Adjust Your Expectations",
      
      reality: ["Stressed cat will take LONGER to adjust to baby", "May never be comfortable with baby", "Risk of behavior problems higher (litter box issues, aggression)", "May need permanent separation"],
      
      success_looks_different: {
        goal: "Cat functioning (eating, using box, not hiding 24/7)",
        not_expecting: "Cat bonding with baby, being relaxed",
        accept: "Coexistence, not friendship"
      }
    },
    
    monitor_closely: {
      title: "Monitor Cat Closely",
      
      watch_for: ["Not eating for 24+ hours", "Severe hiding (won't come out even alone)", "Litter box accidents", "Aggression toward baby or family", "Self-harm (over-grooming to wounds)"],
      
      intervene_quickly: {
        if_any_above: ["Vet visit immediately", "Increase medication if already on it", "Add more separation between cat and baby", "Consider behaviorist", "Assess if situation is sustainable"]
      }
    },
    
    quality_of_life: {
      title: "Ongoing Quality of Life Assessment",
      
      if_cat_not_coping: {
        signs: ["Constant hiding", "Stopped eating well", "No improvement after 3+ months", "Quality of life clearly poor"],
        options: ["Increase medication", "Consult veterinary behaviorist", "Consider rehoming to quiet, child-free home", "Discuss all options with vet"]
      },
      
      your_wellbeing: {
        acknowledge: "Caring for stressed cat + newborn is HARD",
        no_shame: "Asking for help or considering rehoming",
        priority: "Baby's needs, your sanity, cat's wellbeing — all matter"
      }
    }
  }

};