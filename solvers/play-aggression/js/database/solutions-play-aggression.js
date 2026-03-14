// SOLUTIONS DATABASE - Play Aggression
// Based on 14 expert cat behavior books

const SOLUTIONS_DATABASE = {
  
  // ═══════════════════════════════════════════════════════════════
  // KITTEN TRAINING (Under 1 Year - Most Important Age)
  // ═══════════════════════════════════════════════════════════════
  
  "kitten_training": {
    id: "kitten_training",
    icon: "🐈",
    title: "Kitten Play Aggression: Critical Training Period",
    subtitle: "Your kitten is at the perfect age to learn proper play behavior — this is when habits form",
    urgency: "none",
    
    layer1_quick_action: {
      label: "THIS IS THE BEST TIME TO TRAIN",
      text: "Play aggression is completely normal in kittens — they're learning to hunt. The good news: this is the easiest age to redirect behavior. What you teach now becomes lifelong habits. With consistent training over the next 2-4 months, most kittens grow out of rough play by 6-12 months."
    },
    
    why_kittens_attack: {
      title: "Why Kittens Are So Aggressive During Play",
      reasons: [
        {
          icon: "🦁",
          title: "Hunting Practice",
          explanation: "Play IS hunting practice. In the wild, kittens at this age would be learning to catch prey. Your ankles, hands, and movements trigger this instinct."
        },
        {
          icon: "⚡",
          title: "Endless Energy",
          explanation: "Kittens have extremely high energy levels. They need 30-45 minutes of active play daily to burn off energy. Without it, that energy explodes into attacks on you."
        },
        {
          icon: "🎓",
          title: "Learning Phase",
          explanation: "Kittens learn bite inhibition from siblings saying 'ouch!' If your kitten was separated early or is a solo kitten, they missed this crucial lesson."
        },
        {
          icon: "👶",
          title: "Impulse Control Developing",
          explanation: "Young kittens have poor impulse control. They see movement → they pounce. This improves with age and training."
        }
      ]
    },
    
    absolute_rules: {
      title: "Three Absolute Rules (Everyone Must Follow)",
      
      rule1: {
        icon: "🚫",
        title: "Rule #1: NEVER Use Hands/Feet as Toys",
        why: "This is THE most important rule. Teaching kitten that hands = toys creates a lifelong problem.",
        never_do: [
          "No wiggling fingers for kitten to chase",
          "No wrestling with hands",
          "No feet under blankets as 'prey'",
          "No rough-housing with hands",
          "No exceptions — not even once"
        ],
        everyone: "Everyone in household must follow this. Kids, visitors, everyone. One person breaking this rule undermines all training.",
        instead: "Always keep a toy between you and kitten. Wand toys, balls, mice — never your body."
      },
      
      rule2: {
        icon: "🧊",
        title: "Rule #2: Freeze + Redirect Protocol",
        when: "Every single time kitten attacks you",
        steps: [
          {
            step: "Step 1: FREEZE",
            actions: [
              "Stop all movement immediately",
              "Don't pull away (acts like fleeing prey)",
              "Don't yell (some kittens find this exciting)",
              "Become completely still and boring"
            ]
          },
          {
            step: "Step 2: REDIRECT",
            actions: [
              "Keep small toy in pocket at all times",
              "Toss toy away from you",
              "Kitten should chase toy instead",
              "Engage in 2-3 minutes play with toy",
              "End with kitten 'catching' toy (feels successful)"
            ]
          },
          {
            step: "Step 3: If Kitten Returns to Attack You",
            actions: [
              "Stand up calmly",
              "Walk away without engaging",
              "Leave room and close door",
              "5-minute timeout (attacking human = fun ends)",
              "Return only when kitten is calm"
            ]
          }
        ],
        why_it_works: "Freeze removes 'prey' reward. Redirect teaches appropriate outlet. Timeout teaches: attacking human = game ends."
      },
      
      rule3: {
        icon: "❌",
        title: "Rule #3: Never Punish",
        dont: [
          "No spray bottles (creates fear, doesn't teach alternative)",
          "No hitting or tapping nose (damages trust)",
          "No yelling loudly (can be arousing to kittens)",
          "No scruffing (outdated, ineffective)"
        ],
        why_fails: "Punishment doesn't teach what TO do. It damages your bond. Kittens don't understand 'punishment' — only immediate consequences.",
        instead: "Redirect to appropriate behavior, remove attention when inappropriate, reward heavily when playing appropriately."
      }
    },
    
    daily_play_protocol: {
      title: "Daily Structured Play Routine (ESSENTIAL)",
      why: "This is THE most important intervention. Kittens NEED to hunt. Give them appropriate outlet or they hunt you.",
      
      frequency: {
        title: "How Often",
        minimum: "3-4 sessions daily for kittens",
        ideal_times: [
          "Morning before breakfast",
          "Midday or after work",
          "Evening before dinner",
          "Before bedtime (prevents nighttime attacks)"
        ]
      },
      
      duration: {
        title: "How Long",
        per_session: "10-15 minutes minimum",
        stop_when: "Kitten panting lightly OR loses interest",
        young_kittens: "May need 15-20 minutes per session — they have insane energy"
      },
      
      hunt_sequence: {
        title: "Proper Play Technique (Mimics Hunting)",
        sequence: [
          {
            phase: "1. STALK",
            action: "Slow-moving toy, kitten crouches and watches",
            toy_movement: "Toy moves slowly, stops, kitten stalks"
          },
          {
            phase: "2. CHASE",
            action: "Toy moves quickly, kitten pursues",
            toy_movement: "Fast erratic movement away from kitten"
          },
          {
            phase: "3. POUNCE",
            action: "Toy stops briefly, kitten pounces",
            critical: "Let kitten catch toy periodically (not every time)"
          },
          {
            phase: "4. CAPTURE & 'KILL'",
            action: "Kitten holds toy, kicks with back feet, bites",
            important: "Allow this — it's satisfying completion of hunt"
          },
          {
            phase: "5. REPEAT",
            action: "Do hunt sequence 8-10 times per session",
            end: "Final catch at end — kitten feels accomplished"
          }
        ]
      },
      
      toy_movement_rules: {
        title: "How to Move Toys (Critical)",
        correct: [
          "✅ AWAY from kitten (prey flees) — MOST IMPORTANT",
          "✅ Erratic movement (mimics injured prey)",
          "✅ Behind furniture (kitten hunts and stalks)",
          "✅ Vertical (jump and swat)",
          "✅ Stop-start rhythm (prey pauses)"
        ],
        wrong: [
          "❌ Directly at kitten (prey doesn't approach predator)",
          "❌ Constant movement (too predictable)",
          "❌ In circles (boring, unrealistic)"
        ]
      },
      
      best_toys: {
        title: "Best Toys for Kittens",
        wand_toys: [
          {
            toy: "Da Bird",
            why: "Realistic feather movement, irresistible to kittens",
            cost: "$10-15"
          },
          {
            toy: "Cat Dancer",
            why: "Simple wire with cardboard, kittens love it",
            cost: "$3"
          },
          {
            toy: "Feather wands",
            why: "Various styles with feathers, ribbons",
            cost: "$5-15"
          }
        ],
        why_wand_toys: "Keep your hands far from kitten, allow realistic prey movement",
        safety: "PUT AWAY after play — string can be dangerous if kitten plays unsupervised"
      },
      
      ending_session: {
        title: "How to End Play Sessions",
        steps: [
          "Final successful catch — kitten 'kills' toy",
          "Transition to food — give meal immediately after",
          "Mimics natural cycle: hunt → catch → eat → groom → sleep",
          "Praise calmly (don't rile kitten up again)",
          "Put wand toys away safely"
        ]
      }
    },
    
    bite_inhibition_training: {
      title: "Teaching Bite Inhibition (If Solo or Early-Weaned Kitten)",
      why: "Kittens learn bite control from siblings. Solo/orphan kittens missed this. YOU must teach it.",
      
      ouch_method: {
        title: "'Ouch!' + Withdraw Protocol",
        when: "Every single time kitten bites, even gently",
        steps: [
          "Say 'Ouch!' in high-pitched voice (mimics kitten squeal)",
          "Immediately freeze all movement",
          "Stand up and walk away (don't look at kitten)",
          "Leave room for 30-60 seconds",
          "Return and resume activity only if kitten is calm"
        ],
        consistency: "EVERY bite = same response. Everyone in household must do this. Takes 2-4 weeks to see improvement.",
        what_kitten_learns: "Biting = fun human goes away. Gentle = human stays and plays."
      },
      
      redirect_before_bite: {
        title: "Redirect Before Bite Happens",
        watch_for: [
          "Dilated pupils",
          "Tail twitching",
          "Butt wiggle",
          "Ears forward, focused stare",
          "Stalking posture"
        ],
        action: "BEFORE bite → toss toy, redirect hunting energy",
        benefit: "Prevents bite AND teaches alternative behavior"
      },
      
      appropriate_outlets: {
        title: "Provide Appropriate Biting Outlets",
        items: [
          "Kick toys (long fabric toys kitten can bunny-kick)",
          "Thick rope toys",
          "Stuffed animals designated for kitten",
          "Crinkle toys"
        ],
        why: "Kitten NEEDS to bite something. Provide appropriate targets."
      }
    },
    
    nighttime_attacks: {
      title: "Preventing Nighttime/Bedroom Attacks",
      why: "Your moving feet under blankets = irresistible prey. Kittens have energy peaks at dawn/dusk.",
      
      solutions: [
        {
          solution: "Pre-Bedtime Play Marathon",
          how: "15-20 minutes intensive play right before bed, then feed dinner",
          result: "Kitten should sleep (hunt → eat → sleep cycle)",
          critical: "This is the single most effective solution"
        },
        {
          solution: "Increase Daytime Activity",
          how: "Prevent all-day sleeping. Midday play session. Food puzzles.",
          result: "Kitten more tired at night"
        },
        {
          solution: "Close Bedroom Door",
          when: "If attacks continue despite play",
          setup: "Provide enrichment in other room (toys, food puzzle, window access)",
          result: "You sleep, kitten entertains self"
        },
        {
          solution: "Don't React to Attacks",
          how: "Keep feet completely still when attacked. Toss toy off bed. Don't move feet = boring.",
          result: "Kitten learns feet aren't fun to attack"
        }
      ]
    },
    
    ankle_attacks: {
      title: "Stopping Ankle/Feet Ambushes",
      why: "Moving feet = perfect 'prey'. Kitten is bored and this is entertaining.",
      
      prevention: [
        {
          strategy: "Anticipate + Redirect",
          how: "Keep small toy in pocket. When passing kitten's hiding spot → toss toy ahead of you.",
          result: "Kitten chases toy instead of ankles"
        },
        {
          strategy: "Pre-emptive Play",
          how: "Play session before you need to walk through house (morning routine, etc.)",
          result: "Tired kitten less likely to ambush"
        },
        {
          strategy: "Ignore Attacks",
          how: "If kitten bites ankle → freeze completely. Don't yell or react. Walk away when kitten releases.",
          result: "Boring response = kitten stops"
        },
        {
          strategy: "Wear Shoes/Socks Indoors",
          temporary: "During training period, protect ankles",
          note: "Management, not solution, but prevents injury"
        }
      ]
    },
    
    second_kitten_consideration: {
      title: "Consider a Second Kitten (Best Solution for Solo Kittens)",
      why: "Kittens NEED a playmate. Two kittens entertain each other, teach bite inhibition, provide 24/7 play outlet.",
      
      benefits: [
        "Dramatically reduces play aggression toward humans",
        "Kittens teach each other bite control",
        "Built-in exercise partner",
        "Less lonely when you're at work",
        "Not much more work than one kitten"
      ],
      
      best_age: "Under 6 months. Similar ages work best (within 8-12 weeks of each other).",
      
      if_not_possible: "You must be kitten's playmate — 30-45 min daily play is non-negotiable.",
      
      introduction: "Follow proper kitten introduction protocol (gradual, separate at first)"
    },
    
    timeline: {
      title: "What to Expect: Timeline for Improvement",
      expectations: [
        "Week 1-2: Kitten still attacks frequently (normal — habits take time)",
        "Week 3-4: Starting to see reduction if consistent",
        "Week 6-8: Noticeable improvement, still some attacks",
        "Month 3-4: Significant reduction",
        "By 6-12 months: Should mostly outgrow rough play if trained well"
      ],
      reality: "Some kittens are naturally more energetic. High-energy kittens may always need lots of play, but attacks on humans should decrease dramatically with training."
    },
    
    if_not_improving: {
      title: "If No Improvement After 4-6 Weeks",
      check: [
        "Are you playing 3-4 times daily? (Most common issue — not enough play)",
        "Is EVERYONE following no-hands-as-toys rule? (One person breaking it ruins progress)",
        "Are you using proper hunt sequence in play? (Just dangling toy doesn't satisfy)",
        "Is kitten getting timeouts when attacking? (Consistency matters)",
        "Could kitten need second playmate? (Solo kittens struggle more)"
      ],
      consider: "Consult certified cat behaviorist if truly stuck. May need evaluation for compulsive behavior."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // HIGH-ENERGY ADULT (Inadequate Play)
  // ═══════════════════════════════════════════════════════════════
  
  "high_energy_adult": {
    id: "high_energy_adult",
    icon: "⚡",
    title: "High-Energy Adult Cat: Understimulation Protocol",
    subtitle: "Your cat is bored and redirecting hunting energy into attacks on you",
    urgency: "none",
    
    layer1_quick_action: {
      label: "ROOT CAUSE: BOREDOM",
      text: "Adult cats with play aggression are almost always understimulated. They have hunting energy with no appropriate outlet. The solution is 70% enrichment (structured play, environmental stimulation) + 30% training (redirect/freeze protocol). This takes 2-3 months of consistency."
    },
    
    core_solution: {
      title: "Structured Daily Play Routine (Non-Negotiable)",
      why: "This is THE solution. Everything else is supplemental. Your cat needs to hunt — give them appropriate prey.",
      
      minimum_requirement: "30 minutes total daily, split into 2-3 sessions",
      
      ideal_schedule: {
        morning: "10-15 min before breakfast",
        evening: "15-20 min before dinner",
        optional_third: "10 min midday or before bed if cat still attacking"
      },
      
      hunt_sequence: {
        title: "Proper Play Technique",
        phases: [
          "Stalk: Slow toy movement, cat watches",
          "Chase: Fast erratic movement AWAY from cat",
          "Pounce: Toy stops, cat catches",
          "Capture: Cat holds and 'kills' toy (bites, kicks)",
          "Repeat: 8-10 hunt cycles per session",
          "End: Final successful catch, then feed meal"
        ],
        critical: "Movement AWAY from cat (prey flees). Don't move toy at cat's face."
      },
      
      toys: {
        title: "Best Toys for Adult Cats",
        wand_toys: [
          "Da Bird (realistic bird flight)",
          "Cat Dancer (simple wire, very effective)",
          "Feather wands with various attachments"
        ],
        rotate: "Have 3-4 wand toys, rotate weekly to maintain interest",
        safety: "Put away after play — string dangerous if cat plays alone"
      },
      
      play_until: {
        title: "When to Stop",
        signs: [
          "Cat panting lightly (good workout achieved)",
          "Cat loses interest (walks away, doesn't chase)",
          "Cat lies down (satisfied)"
        ],
        dont_stop: "Don't stop just because YOU'RE tired. Cat needs full energy burn."
      }
    },
    
    freeze_redirect: {
      title: "Immediate Response to Attacks (Every Time)",
      protocol: [
        {
          step: "1. FREEZE",
          action: "Stop all movement. Don't pull away. Become still and boring.",
          why: "Removes 'prey' reward (fleeing = fun for cat)"
        },
        {
          step: "2. REDIRECT to Toy",
          action: "Keep toy in pocket always. Toss toy away from you. Engage cat in 2-3 min play.",
          why: "Teaches appropriate outlet"
        },
        {
          step: "3. TIMEOUT if Cat Returns",
          action: "Stand, walk away, leave room, close door. 5-10 min timeout.",
          why: "Attacking human = game ends"
        }
      ],
      consistency: "EVERY attack = same response. No exceptions. Takes 2-3 months to see major improvement."
    },
    
    supplemental_enrichment: {
      title: "Environmental Enrichment (Beyond Play)",
      
      solo_play: {
        title: "Solo Play Options (When You're Gone)",
        items: [
          {
            toy: "Kick Toys",
            description: "Long fabric toys cat can bunny-kick",
            benefit: "Simulates prey, satisfies kicking instinct"
          },
          {
            toy: "Track Toys",
            description: "Ball in circular track (Bergan Turbo Scratcher)",
            benefit: "Bat around, entertains self"
          },
          {
            toy: "Battery Toys",
            description: "Move on their own (supervise first use)",
            benefit: "Unpredictable movement interesting"
          },
          {
            toy: "Crinkle Balls",
            description: "Interesting sound, can carry around",
            benefit: "Solo entertainment"
          }
        ],
        rotate: "Rotate toys weekly — prevents boredom",
        note: "Solo toys DON'T replace interactive play with YOU"
      },
      
      food_puzzles: {
        title: "Food Puzzles (Mental + Physical)",
        why: "Feeding from puzzle = hunt. Takes 15-20 min vs 2 min from bowl. Mental exhaustion reduces energy.",
        products: [
          "Doc & Phoebe's Indoor Hunting Feeder (best — mimics hunting)",
          "Catit Senses Food Tree",
          "PetSafe SlimCat Ball",
          "DIY: toilet paper rolls with holes, filled with kibble"
        ],
        use: "Use for some or all meals"
      },
      
      vertical_territory: {
        title: "Vertical Territory",
        items: "Cat trees, wall-mounted shelves, access to tops of furniture",
        why: "Climbing burns energy, satisfies natural instinct",
        goal: "Cat can navigate room without touching floor"
      },
      
      window_enrichment: {
        title: "Window Access",
        setup: "Bird feeders outside windows, window perches, cat trees at windows",
        why: "Visual stimulation (Cat TV), reduces boredom",
        impact: "Significantly reduces indoor play aggression"
      },
      
      outdoor_access: {
        title: "Outdoor Access (If Safe)",
        options: [
          "Catio: Enclosed outdoor space (BEST solution)",
          "Leash training: Supervised outdoor time",
          "Secure yard: If truly escape-proof"
        ],
        impact: "Ultimate enrichment. Dramatically reduces indoor aggression."
      }
    },
    
    hands_as_toys: {
      title: "If You've Used Hands as Toys in Past",
      problem: "Cat learned hands = toys. Must completely reverse this.",
      
      reversal_protocol: {
        title: "Retraining Protocol",
        steps: [
          "STOP all hand play immediately (everyone in household)",
          "Every hand attack → freeze + redirect to toy",
          "Never engage hands in play again — not once",
          "Consistent for 2-3 months — cat slowly unlearns"
        ],
        difficulty: "Harder to reverse than prevent. Requires extreme consistency.",
        timeline: "Expect 2-4 months before significant improvement"
      }
    },
    
    triggers: {
      title: "Understanding and Managing Triggers",
      
      movement_triggers: {
        trigger: "Your movement triggers attacks",
        why: "Movement = prey. Cat can't help instinctive response.",
        solutions: [
          "Pre-emptive play before moving around house",
          "Keep toy in pocket, toss when cat stalks",
          "Tire cat out morning and evening"
        ]
      },
      
      time_triggers: {
        trigger: "Attacks at specific times (dawn/dusk/evening)",
        why: "Natural hunting times — energy peaks",
        solutions: [
          "Schedule play sessions just before these times",
          "Feed meal after play (hunt → eat → sleep)",
          "Provide solo enrichment during peak times"
        ]
      },
      
      attention_seeking: {
        trigger: "Attacks when you ignore cat",
        why: "Learned: attacking = gets attention",
        solution: "Give scheduled attention (play) proactively. Don't reward attacks with attention."
      }
    },
    
    timeline_adults: {
      title: "Timeline for Adult Cats",
      realistic_expectations: [
        "Weeks 1-2: Little improvement (frustrating but normal)",
        "Weeks 3-4: Starting to see slight reduction",
        "Weeks 6-8: Noticeable improvement if very consistent",
        "Months 2-3: Significant reduction",
        "Months 3-6: Behavior mostly controlled"
      ],
      reality: "Adult cats with ingrained habits take longer than kittens. Some high-energy cats may always need lots of play. Accept this and provide outlets."
    },
    
    if_not_working: {
      title: "If No Improvement After 3 Months",
      questions: [
        "Are you truly playing 30+ min daily? (Most common failure point)",
        "Are you using proper hunt sequence? (Just dangling toy doesn't work)",
        "Is EVERYONE following no-hands rule?",
        "Have you provided adequate enrichment? (Food puzzles, vertical space, window access)",
        "Could there be underlying stress? (New pet, move, change in household)"
      ],
      next_steps: [
        "Increase play to 45-60 min daily (some cats need this much)",
        "Consider second cat as playmate (if first cat is social)",
        "Consult certified cat behaviorist",
        "Consider medication for severe cases (Prozac, gabapentin)"
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // POOR BITE INHIBITION (Orphan/Early Weaned)
  // ═══════════════════════════════════════════════════════════════
  
  "poor_bite_inhibition": {
    id: "poor_bite_inhibition",
    icon: "🦷",
    title: "Poor Bite Inhibition: Special Training Protocol",
    subtitle: "Your cat missed the critical learning period for bite control — we need to teach it now",
    urgency: "none",
    
    layer1_quick_action: {
      label: "MISSING EARLY LEARNING",
      text: "Cats learn bite control from siblings between 4-12 weeks old. When a kitten bites too hard, siblings squeal and stop playing. Your cat was orphaned, bottle-fed, or separated too early — they never learned this. The good news: you can teach it, but it requires extreme consistency for 2-4 months."
    },
    
    understanding: {
      title: "Why Your Cat Bites Too Hard",
      normal_learning: [
        "Kittens play-fight with siblings 4-12 weeks old",
        "When kitten bites too hard → sibling squeals loudly",
        "Play stops immediately",
        "Kitten learns: bite hard = fun ends",
        "Through hundreds of repetitions, kittens develop 'soft mouth'"
      ],
      what_happened: [
        "Your cat was orphaned, bottle-fed, or separated before 8 weeks",
        "OR was a solo kitten with no siblings",
        "Missed this critical learning window",
        "Never learned to inhibit bite force",
        "Doesn't understand biting hurts"
      ],
      not_malicious: "Cat isn't trying to hurt you — they literally don't know they're biting too hard."
    },
    
    core_training: {
      title: "Teaching Bite Inhibition to Adult Cat",
      
      ouch_protocol: {
        title: "'Ouch!' + Complete Withdrawal Method",
        why: "Mimics what siblings would have done",
        
        steps: [
          {
            when: "EVERY time cat bites (even gentle bites during this training phase)",
            action: "Say 'Ouch!' in very high-pitched voice (like kitten squeal)",
            then: "Immediately freeze all movement"
          },
          {
            next: "Stand up without looking at cat",
            action: "Walk away calmly",
            go: "Leave room completely",
            duration: "Close door, wait 30-60 seconds"
          },
          {
            return: "Come back only if cat is calm",
            resume: "Resume activity",
            if_bites_again: "Repeat exact same response"
          }
        ],
        
        critical_points: {
          title: "Critical Success Factors",
          points: [
            "EVERY bite = same response (no exceptions)",
            "Everyone in household must do this identically",
            "High-pitched 'ouch' is important (low voice less effective)",
            "Complete withdrawal is key (leaving room, not just pulling hand away)",
            "Must be consistent for 2-4 months minimum"
          ]
        },
        
        what_cat_learns: {
          lesson: "Biting = fun human disappears",
          over_time: "Cat moderates bite force to keep human engaged",
          timeline: "Expect 4-8 weeks before seeing noticeable improvement"
        }
      },
      
      redirect_before_bite: {
        title: "Interrupt Before Bite Happens",
        
        watch_for: [
          "Dilated pupils (hunting mode)",
          "Tail twitching (arousal)",
          "Butt wiggle (about to pounce)",
          "Intense stare at your hand/foot",
          "Ears forward, whiskers forward (focused)"
        ],
        
        action: "The MOMENT you see these signs → toss toy away from you",
        why: "Redirects hunting energy before bite. Prevents bite AND teaches alternative.",
        keep_toys: "Have toys in every room, in pockets, accessible always"
      },
      
      appropriate_outlets: {
        title: "Provide Appropriate Biting Targets",
        why: "Cat NEEDS to bite something — redirect to these",
        
        items: [
          {
            item: "Kick Toys",
            description: "Long fabric toys (12-18 inches) cat can grab and bunny-kick",
            use: "Cat can bite, claw, and kick aggressively — this is GOOD"
          },
          {
            item: "Thick Rope Toys",
            description: "Tough enough to withstand hard biting",
            benefit: "Satisfies need to bite down hard"
          },
          {
            item: "Stuffed Animals",
            description: "Designated for cat only",
            benefit: "Cat can 'kill' these without hurting living things"
          },
          {
            item: "Heavy-Duty Chew Toys",
            description: "Some designed for dogs work well (Nylabone, etc.)",
            note: "Supervise to ensure safe for cats"
          }
        ],
        
        encourage: "When cat bites toy aggressively → praise! This is what you want."
      }
    },
    
    structured_play: {
      title: "Daily Structured Play (Still Critical)",
      note: "Even with bite inhibition training, cat still needs appropriate play outlet",
      
      requirements: [
        "30+ minutes daily interactive play",
        "Use wand toys (keeps hands far from cat)",
        "Proper hunt sequence (stalk, chase, catch)",
        "End with successful catch + meal",
        "Never use hands during play"
      ],
      
      why: "Exhausted cat less likely to attack. Play satisfies hunting drive that would otherwise target you."
    },
    
    challenges: {
      title: "Common Challenges with Bite Inhibition Training",
      
      challenge1: {
        problem: "Cat keeps biting despite training",
        reasons: [
          "Not being consistent enough (every bite must = same response)",
          "Someone in household breaking rules (using hands as toys)",
          "Not providing enough play/enrichment (pent-up energy)",
          "Expecting too fast results (takes months, not weeks)"
        ],
        solution: "Extreme consistency. Track bites in journal — should gradually decrease over weeks."
      },
      
      challenge2: {
        problem: "Cat bites harder when you say 'ouch'",
        reason: "Some cats find high-pitched sound exciting/arousing",
        solution: "Try silent withdrawal instead. Just freeze → stand → leave. No sound."
      },
      
      challenge3: {
        problem: "Can't leave room (open plan, etc.)",
        solution: "Turn your back, cross arms, completely ignore for 60 seconds. Then resume. Must be consistent."
      }
    },
    
    timeline_poor_inhibition: {
      title: "Realistic Timeline",
      expectations: [
        "Weeks 1-2: No improvement (cat doesn't understand yet)",
        "Weeks 3-4: May see very slight reduction in frequency",
        "Weeks 6-8: Starting to see cat moderate force occasionally",
        "Months 2-3: Noticeable improvement — gentler biting",
        "Months 3-6: Significant improvement — rare hard bites",
        "Months 6+: Cat has learned soft mouth (mostly)"
      ],
      reality: "Some orphan/bottle-fed cats never fully develop soft mouth. Goal: reduce frequency and intensity to tolerable level.",
      accept: "May always need management (redirect, provide bite outlets)"
    },
    
    severe_cases: {
      title: "For Very Severe Bite Inhibition Problems",
      when: "Cat causing injuries despite 3+ months consistent training",
      
      options: [
        {
          option: "Certified Cat Behaviorist",
          who: "IAABC or CCBC certified",
          why: "In-person assessment, customized protocol",
          cost: "$150-300 per session"
        },
        {
          option: "Medication",
          what: "Prozac or gabapentin to reduce impulsivity",
          note: "Must combine with behavior modification",
          consult: "Veterinary behaviorist (DACVB)"
        },
        {
          option: "Soft Paws Nail Caps",
          what: "Plastic covers glued to claws",
          benefit: "Reduces injury from scratching (doesn't solve biting)",
          temporary: "Use during training period"
        }
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // SEVERE CASES - REQUIRES PROFESSIONAL HELP
  // ═══════════════════════════════════════════════════════════════
  
  "severe_requires_behaviorist": {
    id: "severe_requires_behaviorist",
    icon: "🚨",
    title: "Severe Aggression: Professional Help Needed",
    subtitle: "This level of injury suggests this may not be play aggression",
    urgency: "emergency",
    
    layer1_quick_action: {
      label: "THIS REQUIRES PROFESSIONAL ASSESSMENT",
      text: "When a cat is causing serious, repeated injuries (deep wounds, breaking skin regularly), this often indicates something beyond normal play aggression. It could be fear aggression, redirected aggression, pain-related aggression, or territorial issues. You need a certified cat behaviorist to assess what's actually happening."
    },
    
    why_not_play: {
      title: "Why This May Not Be Play Aggression",
      reasons: [
        {
          title: "True Play Has Forward Ears",
          explanation: "Playful cats have ears forward, relaxed whiskers, soft eyes. Aggressive cats have ears back, dilated pupils, tense body. If you're seeing the latter, this isn't play."
        },
        {
          title: "Play Doesn't Draw Blood Regularly",
          explanation: "Kittens and young cats may occasionally scratch skin during rough play, but repeatedly causing deep wounds is not normal play behavior."
        },
        {
          title: "Other Forms of Aggression",
          explanation: "Fear aggression (cat feels threatened), redirected aggression (cat upset by something else, attacks you), pain-related (cat hurting, lashes out), or territorial aggression can all look like 'attacks' but require different solutions."
        }
      ]
    },
    
    immediate_steps: {
      title: "What to Do Right Now",
      
      step1: {
        title: "1. Schedule Vet Exam",
        why: "Rule out medical causes (pain, neurological issues, hyperthyroidism in adults)",
        actions: [
          "Describe the specific attacks to vet",
          "Ask about pain assessment",
          "Request blood work if cat is over 7 years old",
          "Discuss whether this is behavioral vs medical"
        ]
      },
      
      step2: {
        title: "2. Hire Certified Cat Behaviorist",
        what: "A professional who can observe cat's behavior and create customized plan",
        find_one: [
          "IAABC (International Association of Animal Behavior Consultants) - iaabc.org",
          "CCBC (Certified Cat Behavior Consultant)",
          "DACVB (Veterinary Behaviorist) - board-certified vet specializing in behavior"
        ],
        cost: "$200-500 for consultation, but worth it for severe cases",
        why: "They can distinguish between play, fear, redirected, and other aggression types"
      },
      
      step3: {
        title: "3. Safety Management Until Help Arrives",
        protocol: [
          "Avoid triggering situations if you can identify them",
          "Don't punish (makes fear/aggression worse)",
          "Give cat space - don't corner or chase",
          "Consider separating cat in safe room if attacks unpredictable",
          "Wear thick clothing/boots if attacks are frequent"
        ]
      }
    },
    
    medication_may_help: {
      title: "Medication Options (Discuss with Vet)",
      note: "Medication alone doesn't solve behavior issues but can reduce arousal while you work on training",
      
      options: [
        {
          med: "Gabapentin",
          what: "Reduces impulsivity and anxiety",
          timing: "Given 1-2 hours before high-risk situations",
          benefit: "Can make cat calmer during behavior modification"
        },
        {
          med: "Prozac (Fluoxetine)",
          what: "Daily SSRI for chronic aggression",
          timeline: "Takes 4-6 weeks to work",
          benefit: "Reduces overall arousal, makes training possible",
          note: "Must combine with behavior modification"
        },
        {
          med: "Clonidine",
          what: "For impulse control issues",
          consult: "Veterinary behaviorist prescribes this"
        }
      ]
    },
    
    what_probably_wont_work: {
      title: "What Probably Won't Work",
      dont: [
        "❌ Punishment (water spray, yelling, hitting) - makes aggression worse",
        "❌ Ignoring it and hoping it stops - severe aggression doesn't resolve on its own",
        "❌ Rehoming without addressing root cause - new home will face same issues",
        "❌ Declawing - doesn't stop biting, causes pain, worsens behavior"
      ]
    },
    
    if_you_must_manage: {
      title: "If You Can't Get Professional Help Immediately",
      note: "These are temporary measures, not solutions",
      
      strategies: [
        {
          strategy: "Environmental Enrichment",
          actions: [
            "Dramatically increase interactive play (30+ min daily)",
            "Add vertical space (cat trees, shelves)",
            "Food puzzles to mentally exhaust cat",
            "Consider catio or leash training for outdoor stimulation"
          ]
        },
        {
          strategy: "Identify and Avoid Triggers",
          how: [
            "Keep journal of when attacks happen",
            "Look for patterns (time of day, your activity, cat's state)",
            "Avoid those triggers while seeking help"
          ]
        },
        {
          strategy: "Create Safe Spaces",
          setup: [
            "Cat has room they can retreat to",
            "Multiple escape routes (cat doesn't feel cornered)",
            "High perches where cat feels secure"
          ]
        }
      ]
    },
    
    reality_check: {
      title: "Important Reality Check",
      points: [
        "Some cats have severe behavioral issues that require months of work",
        "Not all aggression can be 'cured' - some requires lifelong management",
        "Quality of life matters - for both you and cat",
        "Professional help gives you the best chance of success",
        "If cat's aggression is dangerous and unmanageable even with help, rehoming to experienced rescue or sanctuary may be most humane"
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // SENIOR CATS - MEDICAL CHECK PRIORITY
  // ═══════════════════════════════════════════════════════════════
  
  "senior_medical_check": {
    id: "senior_medical_check",
    icon: "🏥",
    title: "Senior Cat Aggression: Medical Check First",
    subtitle: "Play aggression is unusual in cats over 7 years — check for medical causes",
    urgency: "vet_required",
    
    layer1_quick_action: {
      label: "SCHEDULE VET APPOINTMENT",
      text: "While kittens and young cats commonly have play aggression, it's unusual in senior cats (7+ years). When an older cat suddenly starts 'attacking' or has always been aggressive during handling, the cause is often medical: pain from arthritis, hyperthyroidism, cognitive dysfunction, or other age-related issues. Get a thorough vet exam before assuming this is behavioral."
    },
    
    why_medical_first: {
      title: "Why Medical Issues Cause 'Aggression' in Seniors",
      
      reasons: [
        {
          condition: "Arthritis/Joint Pain",
          how_it_causes_aggression: "Cat hurts when touched, petted, or moved. Lashes out to avoid painful contact.",
          prevalence: "Over 90% of cats over age 12 have arthritis",
          signs: [
            "Doesn't like being picked up (used to tolerate it)",
            "Swats when you touch certain areas (back, hips, legs)",
            "Stiff movement, difficulty jumping",
            "Reduced grooming (can't reach painful areas)"
          ]
        },
        {
          condition: "Hyperthyroidism",
          how_it_causes_aggression: "Overactive thyroid increases metabolism, makes cat hyperactive, irritable, and jumpy",
          prevalence: "Common in cats over 10",
          signs: [
            "Weight loss despite eating more",
            "Hyperactivity, restlessness",
            "Increased vocalization",
            "Poor coat quality"
          ]
        },
        {
          condition: "Dental Disease",
          how_it_causes_aggression: "Mouth pain makes cat irritable and defensive",
          signs: [
            "Bad breath",
            "Drooling",
            "Pawing at mouth",
            "Difficulty eating"
          ]
        },
        {
          condition: "Cognitive Dysfunction (Cat Dementia)",
          how_it_causes_aggression: "Confusion and disorientation lead to fear-based reactions",
          signs: [
            "Disorientation (staring at walls, getting lost)",
            "Changed sleep-wake cycle",
            "Increased vocalization, especially at night",
            "Forgetting trained behaviors"
          ]
        },
        {
          condition: "Vision or Hearing Loss",
          how_it_causes_aggression: "Cat startles easily when you approach (didn't see/hear you coming)",
          result: "Defensive swat when surprised"
        }
      ]
    },
    
    what_vet_should_check: {
      title: "Comprehensive Senior Exam Should Include",
      
      checklist: [
        { text: "Full physical exam with pain palpation (press joints, spine, abdomen)", checked: false },
        { text: "Blood work: thyroid (T4), kidney function, liver enzymes", checked: false },
        { text: "Blood pressure check", checked: false },
        { text: "Dental examination", checked: false },
        { text: "Discussion of behavior changes with timeline", checked: false },
        { text: "X-rays if arthritis suspected", checked: false }
      ],
      
      tell_vet: [
        "When aggression started (sudden vs gradual)",
        "Specific situations that trigger it (petting, picking up, etc.)",
        "Any other behavior changes (litter box issues, appetite, activity)",
        "Whether cat seems in pain"
      ]
    },
    
    if_medical_cause_found: {
      title: "If Medical Issue Is Found",
      
      arthritis_treatment: {
        title: "For Arthritis/Pain",
        options: [
          "Pain medication (Onsior, gabapentin, buprenorphine)",
          "Joint supplements (glucosamine, Cosequin)",
          "Environmental modifications (low-sided litter box, ramps, heated beds)",
          "Weight management if overweight"
        ],
        result: "Most cats become much less 'aggressive' once pain is controlled"
      },
      
      hyperthyroid_treatment: {
        title: "For Hyperthyroidism",
        options: [
          "Medication (methimazole)",
          "Radioactive iodine treatment (curative)",
          "Prescription diet (Hill's y/d)"
        ],
        result: "Behavior often normalizes once thyroid controlled"
      },
      
      cognitive_support: {
        title: "For Cognitive Dysfunction",
        management: [
          "Medication (Selegiline/Anipryl)",
          "Environmental enrichment",
          "Routine and predictability",
          "Nightlights if disoriented at night"
        ],
        reality: "Can slow progression but not cure"
      }
    },
    
    if_no_medical_cause: {
      title: "If Vet Clears Medical Issues",
      then: "Then treat as behavioral play aggression, but recognize it's less common in seniors",
      
      senior_play_approach: {
        title: "Modified Play Approach for Seniors",
        
        gentler_play: {
          title: "Gentler Interactive Play",
          protocol: [
            "10-15 minute sessions (not 30+ like young cats)",
            "Slower-moving toys (cat may have arthritis limiting jumping)",
            "Low-to-ground play (avoid high jumping)",
            "Fishing rod toys, rolling balls",
            "Let cat set the pace"
          ]
        },
        
        mental_stimulation: {
          title: "Focus on Mental Over Physical",
          ideas: [
            "Food puzzles (slows eating, engages brain)",
            "Hide treats around house (foraging)",
            "Puzzle feeders",
            "Clicker training simple tricks"
          ]
        },
        
        address_triggers: {
          title: "Identify and Avoid Triggers",
          common: [
            "Overstimulation from petting (stop before cat reaches threshold)",
            "Being picked up (provide steps/ramps instead)",
            "Surprise approaches (make noise as you approach so cat knows you're coming)",
            "Rough handling by visitors or children"
          ]
        }
      }
    },
    
    quality_of_life: {
      title: "Quality of Life Considerations",
      
      note: "If senior cat is in pain that can't be managed, or has severe cognitive dysfunction causing constant distress, discuss quality of life with your vet. Aggression in end-stage painful conditions is a sign of suffering."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // NIGHTTIME/BEDROOM ATTACKS
  // ═══════════════════════════════════════════════════════════════
  
  "nighttime_attacks": {
    id: "nighttime_attacks",
    icon: "🌙",
    title: "Nighttime & Bedroom Attack Solution",
    subtitle: "Stop nighttime pouncing and reclaim peaceful sleep",
    urgency: "none",
    
    layer1_quick_action: {
      label: "YOUR CAT HAS PENT-UP ENERGY AT NIGHT",
      text: "Cats are naturally crepuscular (most active at dawn and dusk). When your cat attacks your feet under blankets or pounces on you at 3am, they're not being mean — they're bored, have excess energy, and your moving body parts look like irresistible prey. The solution: tire them out before bed and make nighttime boring."
    },
    
    why_this_happens: {
      title: "Why Cats Attack at Night",
      reasons: [
        "Cats sleep 12-16 hours daily but are naturally active at dawn/dusk",
        "Indoor cats often sleep ALL day while you're at work",
        "By bedtime, cat is well-rested and ready to hunt",
        "Your feet moving under blankets = perfect 'prey'",
        "You react (yell, move feet) = reinforces the behavior as a fun game"
      ]
    },
    
    immediate_protocol: {
      title: "Tonight: Emergency Bedtime Protocol",
      
      step1: {
        title: "Pre-Bedtime Play Blitz (CRITICAL)",
        timing: "30-60 minutes before you want to sleep",
        protocol: [
          "15-20 minute intensive play session with wand toy",
          "Use hunt sequence: stalk → chase → pounce → catch → kill",
          "Play until cat is panting lightly or loses interest",
          "End with successful 'kill' of toy"
        ],
        why: "Mimics hunting cycle. Exhausted cat = sleeping cat."
      },
      
      step2: {
        title: "Post-Play Feeding",
        timing: "Immediately after play",
        protocol: [
          "Give cat their evening meal right after play",
          "Natural cycle: Hunt → Catch → Eat → Groom → Sleep",
          "Full stomach + tired muscles = sleepy cat"
        ],
        meal_size: "If cat eats twice daily, give larger evening portion"
      },
      
      step3: {
        title: "Bedroom Management",
        options: [
          {
            option: "Close Bedroom Door (Easiest Solution)",
            how: "Cat sleeps outside bedroom, you sleep peacefully",
            setup: [
              "Provide cat bed, water, litter box in their space",
              "Leave light on or nightlight",
              "Ignore any crying at door (will stop after 3-7 nights)",
              "Consider white noise machine to block sounds"
            ],
            benefit: "Immediate relief, cat can't access you"
          },
          {
            option: "Keep Cat In Bedroom But Train 'Stay Off Bed'",
            how: "More difficult but possible for some cats",
            protocol: [
              "When cat jumps on bed → immediately pick up and place on floor",
              "Say 'off' calmly (no yelling)",
              "Repeat every single time, all night if needed",
              "Provide appealing cat bed next to your bed",
              "Takes 1-3 weeks of consistency"
            ],
            reality: "Requires dedication. Easier to just close door."
          }
        ]
      },
      
      step4: {
        title: "If Cat Attacks Feet Under Covers",
        freeze_protocol: [
          "FREEZE completely - don't pull feet away (acts like prey)",
          "Keep small toy on nightstand",
          "Toss toy off bed, cat should chase",
          "If cat returns to attack feet → get up, leave room for 5 min",
          "Cat learns: attacking human = human leaves"
        ],
        critical: "Never move feet under blankets playfully - teaches this is a game"
      }
    },
    
    long_term_solution: {
      title: "Long-Term: Fix the Root Cause",
      
      daytime_enrichment: {
        title: "Prevent All-Day Sleeping",
        problem: "Cat sleeps while you're gone → wide awake at night",
        solutions: [
          {
            solution: "Midday Play Session",
            how: "If possible, play with cat during lunch break or hire pet sitter",
            impact: "Breaks up sleep, burns energy"
          },
          {
            solution: "Food Puzzles During Day",
            how: "Hide kibble around house, use puzzle feeders",
            impact: "Mental + physical stimulation, takes time to eat"
          },
          {
            solution: "Automatic Toy",
            how: "Battery-powered toys that move randomly (supervise first)",
            examples: "Hexbug, robotic mouse, laser pointer on timer"
          },
          {
            solution: "Window Entertainment",
            how: "Bird feeder outside window, cat perch to watch",
            benefit: "Cat TV - keeps cat engaged for hours"
          },
          {
            solution: "Second Cat (if appropriate)",
            when: "If your cat is social and you can handle two",
            benefit: "24/7 playmate, wrestle together instead of attacking you"
          }
        ]
      },
      
      structured_play: {
        title: "Daily Play Schedule (Non-Negotiable)",
        sessions: [
          {
            time: "Morning (before you leave)",
            duration: "10 minutes",
            benefit: "Tires cat out, more likely to sleep while you're gone"
          },
          {
            time: "Evening (after work)",
            duration: "15 minutes",
            benefit: "Burns pent-up energy from daytime"
          },
          {
            time: "Before bed (MOST IMPORTANT)",
            duration: "15-20 minutes",
            benefit: "THE session that prevents nighttime attacks"
          }
        ],
        total: "40+ minutes daily for cats with nighttime aggression"
      }
    },
    
    if_cat_cries_at_door: {
      title: "When Cat Cries Outside Bedroom Door",
      expect: "First 3-7 nights will be rough. Cat will meow, scratch, cry.",
      
      extinction_burst: {
        title: "Understanding 'Extinction Burst'",
        what: "Behavior gets WORSE before it gets better",
        why: "Cat is confused - 'crying used to work, let me try HARDER'",
        timeline: [
          "Night 1-3: Loud, persistent crying",
          "Night 4-5: Crying peaks (worst night)",
          "Night 6-7: Sudden drop-off",
          "Night 8+: Occasional testing, then stops"
        ]
      },
      
      critical_rules: [
        "NEVER give in and open door - resets progress to zero",
        "Don't yell at cat (attention reinforces behavior)",
        "Use earplugs, white noise, fan",
        "Warn neighbors if in apartment",
        "Remember: temporary discomfort for permanent solution"
      ],
      
      if_you_must_respond: {
        when: "Only if cat sounds distressed (not just annoyed)",
        how: [
          "Open door silently, no eye contact",
          "Check cat is safe (not sick/injured)",
          "Close door immediately",
          "No talking, petting, or acknowledging"
        ]
      }
    },
    
    products_that_help: {
      title: "Helpful Products",
      items: [
        {
          product: "Automatic Feeder",
          benefit: "Timed food release at dawn - cat bothers feeder, not you",
          cost: "$30-80"
        },
        {
          product: "White Noise Machine",
          benefit: "Blocks cat sounds outside door",
          cost: "$20-40"
        },
        {
          product: "Puzzle Feeders",
          benefit: "Slow feeding = more time occupied",
          examples: "Doc & Phoebe's, Catit Food Tree"
        },
        {
          product: "Interactive Automatic Toys",
          benefit: "Engage cat while you sleep",
          safety: "Supervise first use, remove batteries when not home"
        }
      ]
    },
    
    timeline: {
      title: "When to Expect Improvement",
      realistic: [
        "Night 1: Still attacks (cat doesn't understand change yet)",
        "Week 1: Slight improvement if following pre-bed play protocol",
        "Week 2-3: Noticeable reduction if consistent",
        "Week 4+: Cat adjusts to new routine, sleeps through night"
      ],
      key_factor: "Consistency is everything. One night of giving in = restart from zero."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // ANKLE/FEET AMBUSH ATTACKS
  // ═══════════════════════════════════════════════════════════════
  
  "ankle_ambush": {
    id: "ankle_ambush",
    icon: "🦶",
    title: "Ankle & Feet Ambush Attack Solution",
    subtitle: "Stop surprise attacks when walking through your home",
    urgency: "none",
    
    layer1_quick_action: {
      label: "YOUR FEET = PERFECT PREY",
      text: "When your cat hides behind furniture and pounces on your ankles as you walk by, they're not being aggressive — they're hunting. Your moving feet trigger their prey drive. The solution: redirect that hunting energy to appropriate toys, make ambushing you unrewarding, and tire them out so they don't have energy for ankle attacks."
    },
    
    why_ankle_attacks: {
      title: "Why Cats Attack Ankles/Feet",
      reasons: [
        {
          reason: "Movement Triggers Prey Drive",
          explanation: "Your walking feet look exactly like scurrying prey to a cat. Fast, low to ground, unpredictable direction changes = irresistible."
        },
        {
          reason: "Boredom & Understimulation",
          explanation: "Cat has hunting energy with no outlet. Your ankles become the 'prey.'"
        },
        {
          reason: "Learned Behavior Gets Reinforced",
          explanation: "You yelp, jump, run away = cat thinks 'fun game!' Your reaction rewards the behavior."
        },
        {
          reason: "Ambush is Natural Hunting Style",
          explanation: "Cats are ambush predators. Hiding and pouncing is instinctual."
        }
      ]
    },
    
    immediate_response: {
      title: "What to Do When Attacked RIGHT NOW",
      
      step1: {
        title: "Step 1: FREEZE",
        protocol: [
          "Stop walking immediately",
          "Stand completely still",
          "Don't pull foot away (acts like fleeing prey)",
          "Don't yell or make sounds (some cats find exciting)",
          "Become boring statue"
        ],
        why: "Removes 'prey' behavior. Stillness = not fun."
      },
      
      step2: {
        title: "Step 2: REDIRECT",
        setup: "Keep small toy in pocket at ALL times",
        protocol: [
          "Toss toy away from you down hallway",
          "Cat should chase toy instead",
          "Play with cat for 2-3 minutes",
          "End with cat 'catching' toy (feels successful)"
        ],
        what_cat_learns: "Toys = fun. Human feet = boring."
      },
      
      step3: {
        title: "Step 3: If Cat Immediately Returns to Attack Feet",
        action: [
          "Walk away calmly (don't run)",
          "Leave room",
          "Close door if possible",
          "5-10 minute timeout",
          "Return only when cat calm"
        ],
        message: "Attacking human = human leaves = no fun"
      }
    },
    
    prevention_strategies: {
      title: "Prevent Ambush Attacks Before They Happen",
      
      anticipate_and_redirect: {
        title: "Anticipation Strategy",
        how: [
          "Learn cat's ambush spots (corner of hallway, behind couch, etc.)",
          "BEFORE passing ambush zone → toss toy ahead of you",
          "Cat chases toy instead of your ankles",
          "Walk past while cat distracted"
        ],
        carry: "Keep ping pong balls, small mice, crinkle balls in pockets",
        result: "Cat learns: human walking by = toy appears = chase toy"
      },
      
      change_routes: {
        title: "Pattern Breaking",
        strategy: [
          "If cat always ambushes in hallway → take different route",
          "Walk around furniture differently",
          "Vary your walking patterns",
          "Unpredictability confuses ambush instinct"
        ]
      },
      
      preemptive_play: {
        title: "Tire Cat Out First",
        timing: "Play with cat BEFORE you need to walk through house",
        examples: [
          "Morning: 10-min play before getting ready for work",
          "Evening: 15-min play immediately when home",
          "Before cooking dinner: Quick 5-min session"
        ],
        result: "Tired cat is too sleepy to ambush"
      },
      
      make_ambush_boring: {
        title: "Extinction Through Boredom",
        method: [
          "When attacked: Freeze completely (already covered)",
          "Don't react at all - no sound, no movement",
          "Wait for cat to release",
          "Walk away slowly without acknowledging cat",
          "No eye contact, no words"
        ],
        timeline: "If consistent, attacks reduce in 2-4 weeks",
        why: "Cat learns: This game isn't fun anymore"
      }
    },
    
    structured_play_protocol: {
      title: "Daily Play Requirement (THE Core Solution)",
      why: "Ankle attacks = redirected hunting energy. Give cat appropriate hunting outlet.",
      
      minimum: "30 minutes daily split into 2-3 sessions",
      
      sessions: [
        {
          time: "Morning",
          duration: "10-15 minutes",
          focus: "Tire cat out before you leave for work"
        },
        {
          time: "Evening",
          duration: "15-20 minutes",
          focus: "Burn off energy cat accumulated during day"
        },
        {
          time: "Before bed (if nighttime attacks too)",
          duration: "10 minutes"
        }
      ],
      
      proper_technique: {
        title: "How to Play (Hunt Sequence)",
        sequence: [
          "Stalk: Slow toy movement, cat crouches",
          "Chase: Fast erratic movement away from cat",
          "Pounce: Toy pauses, cat pounces",
          "Catch: Let cat capture toy periodically",
          "Kill: Cat kicks/bites toy (satisfying)"
        ],
        repeat: "8-10 hunt sequences per session",
        toys: "Wand toys (Da Bird, Cat Dancer), feather wands - NOT laser pointer only"
      }
    },
    
    environmental_enrichment: {
      title: "Beyond Play: Keep Cat Occupied",
      
      solo_activities: [
        "Food puzzles - make cat work for meals",
        "Hide treats around house - foraging behavior",
        "Cat trees with multiple levels - climbing burns energy",
        "Window perches with bird feeders outside - Cat TV",
        "Rotating toys - different toys each week prevents boredom"
      ],
      
      consider_second_cat: {
        when: "If your cat is social and playful",
        benefit: "Cats wrestle together instead of ambushing you",
        caution: "Only if first cat actually likes other cats - test first"
      }
    },
    
    deterrents: {
      title: "Deterrents (Use Sparingly)",
      note: "Not a solution - just management tool while training",
      
      options: [
        {
          option: "Motion-Activated Air Spray",
          how: "Place near ambush spot, puff of air when cat approaches",
          benefit: "Startles cat without you being involved",
          brand: "PetSafe SSSCAT"
        },
        {
          option: "Carry Compressed Air Can",
          how: "Spray ground NEAR cat (not AT cat) when see ambush coming",
          sound: "Hissing sound startles cat",
          caution: "Don't overuse - can create fearful cat"
        },
        {
          option: "Water Spray (Last Resort)",
          why_not_ideal: "Can damage trust, doesn't teach alternative",
          if_used: "Spray once silently, don't say anything, walk away"
        }
      ],
      
      better_than_deterrents: "Redirection to toys + structured play = actually solves problem"
    },
    
    timeline: {
      title: "Improvement Timeline",
      expect: [
        "Week 1: No improvement (cat doesn't understand yet)",
        "Week 2-3: Slight reduction if doing daily play + redirection",
        "Week 4-6: Noticeable improvement - fewer attacks",
        "Week 8-12: Significant reduction - occasional testing only",
        "3+ months: Rare to no ankle attacks if routine maintained"
      ],
      keys_to_success: [
        "Daily 30+ min play (non-negotiable)",
        "Consistent freeze + redirect response",
        "Everyone in household follows protocol",
        "Patience - ingrained habits take months to break"
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // HANDS-AS-TOYS REVERSAL (Q8: Used hands as toys)
  // ═══════════════════════════════════════════════════════════════
  
  "hands_as_toys_reversal": {
    id: "hands_as_toys_reversal",
    icon: "🤚",
    title: "Hands-as-Toys Reversal Protocol",
    subtitle: "Retraining your cat that hands are NOT prey",
    urgency: "none",
    
    layer1_quick_action: {
      label: "YOU TAUGHT CAT THAT HANDS = TOYS",
      text: "When you (or family members, kids, visitors) played with your cat using hands — wiggling fingers, wrestling with hands, moving hands under blankets — you taught your cat a very clear lesson: human hands are toys and hunting targets. Now you need to completely reverse this learning. It's harder than prevention, but absolutely possible with strict consistency."
    },
    
    why_this_is_a_problem: {
      title: "Why Hands-as-Toys Creates Aggression",
      reasons: [
        {
          issue: "Confusing Boundaries",
          explanation: "Cat can't distinguish 'okay to bite hands during play' vs 'not okay to bite hands when petting.' Hands = toys = always fair game."
        },
        {
          issue: "Escalating Roughness",
          explanation: "As cat matures, play bites get harder. Cute kitten nips become painful adult bites. Cat doesn't understand the problem."
        },
        {
          issue: "Unpredictable Attacks",
          explanation: "Cat sees ANY hand movement as invitation to play/hunt. Reaching for remote, typing, eating = triggers attack."
        },
        {
          issue: "Difficult to Reverse",
          explanation: "Deeply ingrained habit. Cat has practiced 'hunt hands' thousands of times. Takes months of consistency to unlearn."
        }
      ]
    },
    
    absolute_rule: {
      title: "The Non-Negotiable Rule Going Forward",
      rule: "NEVER use hands or feet as toys again. Not once. Not even a little. Not 'just this time.'",
      
      everyone_must_follow: {
        title: "Every Person in Household",
        requirements: [
          "You",
          "Partner/spouse",
          "Children (teach them proper play)",
          "Roommates",
          "Visitors (warn them in advance)",
          "Pet sitters"
        ],
        critical: "ONE person breaking this rule = ruins all progress. Cat can't learn if inconsistent."
      },
      
      what_counts_as_hands_play: [
        "❌ Wiggling fingers for cat to chase",
        "❌ Moving hands under blankets",
        "❌ Wrestling with hands",
        "❌ Rough-housing",
        "❌ Letting cat bite/kick your hand 'gently'",
        "❌ 'Just one little tap' games",
        "❌ Letting kids do any of above"
      ],
      
      correct_way: "ALWAYS keep toy between you and cat. Wand toys, balls, mice — never your body parts."
    },
    
    reversal_protocol: {
      title: "Retraining Protocol (Months-Long Process)",
      
      phase1: {
        title: "Phase 1: Immediate Changes (Week 1)",
        actions: [
          "All hand play stops TODAY",
          "Family meeting: explain new rules to everyone",
          "Buy wand toys, keep in every room",
          "Teach freeze + redirect protocol to all household members"
        ]
      },
      
      phase2: {
        title: "Phase 2: Every Hand Attack → Freeze + Redirect (Weeks 1-12)",
        protocol: [
          {
            step: "Cat attacks hand",
            response: "FREEZE immediately - become stone statue"
          },
          {
            step: "Don't pull away",
            why: "Pulling = fleeing prey = reinforces game"
          },
          {
            step: "Grab toy with other hand",
            action: "Toss toy away from you"
          },
          {
            step: "Cat should chase toy",
            action: "Engage in 2-3 min play with toy"
          },
          {
            step: "If cat returns to attack hand",
            consequence: "Stand up, walk away, leave room, close door. 5-min timeout."
          }
        ],
        consistency: "Do this EVERY SINGLE TIME. No exceptions. Everyone follows exact same protocol."
      },
      
      phase3: {
        title: "Phase 3: Intensive Structured Play (Ongoing)",
        why: "Cat needs appropriate hunting outlet. Redirect hunting energy to toys.",
        minimum: "30-40 minutes daily split into 3-4 sessions",
        
        sessions: [
          "Morning: 10 min before leaving for work",
          "Midday: 10 min if possible (or hire pet sitter)",
          "Evening: 15 min right when home",
          "Bedtime: 10 min to tire out for night"
        ],
        
        proper_play: {
          title: "How to Play",
          rules: [
            "Use wand toys ONLY (Da Bird, Cat Dancer)",
            "Move toy AWAY from cat (prey flees)",
            "Hunt sequence: stalk → chase → pounce → catch → kill",
            "Let cat catch toy periodically (satisfying)",
            "End with successful catch",
            "PUT TOYS AWAY after (dangerous if cat plays unsupervised)"
          ]
        }
      }
    },
    
    timeline: {
      title: "Realistic Timeline for Improvement",
      
      expectations: [
        "Week 1-2: No improvement (cat confused by rule change)",
        "Week 3-4: Slight reduction in frequency if everyone consistent",
        "Week 6-8: Noticeable improvement — cat starting to redirect to toys",
        "Week 10-12: Significant improvement — rare hand attacks",
        "Month 3-4: Cat mostly plays with toys, occasional testing of hands",
        "Month 5-6: Rare to no hand attacks if routine maintained"
      ],
      
      reality: {
        title: "Hard Truth About Reversal",
        facts: [
          "Takes 3-6 months of perfect consistency",
          "Longer than preventing problem in first place",
          "Some cats with deeply ingrained habit may always test occasionally",
          "Any slip-up (someone plays with hands once) = setback",
          "Worth the effort — quality of life improves dramatically"
        ]
      }
    },
    
    special_challenges: {
      title: "Special Situations",
      
      with_children: {
        challenge: "Kids don't follow rules consistently",
        solutions: [
          "Supervise ALL cat-child interactions",
          "Teach kids proper play with demonstrations",
          "Give kids their own wand toy to use",
          "Immediate correction when kid uses hands (gentle but firm)",
          "Consider separating cat when kids can't be supervised",
          "Older kids: explain WHY hands-as-toys is problem (cat safety)"
        ],
        reality: "May need to keep cat separated from young children until retrained"
      },
      
      visitors: {
        challenge: "Visitors don't know the rules",
        prevention: [
          "Warn visitors BEFORE they interact with cat",
          "Put note on door: 'Please don't play with cat using hands'",
          "Demonstrate proper play with wand toy",
          "If visitor can't follow rules → cat goes to separate room during visit"
        ]
      },
      
      if_not_improving_after_3_months: {
        title: "If No Progress After 3 Months",
        check: [
          "Is EVERYONE actually following no-hands rule? (Be honest — even once counts)",
          "Are you doing 30+ min daily structured play?",
          "Are you using hunt sequence properly in play?",
          "Is cat getting immediate timeouts when attacks hands?",
          "Could there be medical issue? (pain causing irritability)"
        ],
        
        next_steps: [
          {
            step: "Consult Certified Cat Behaviorist",
            who: "IAABC or CCBC certified",
            what: "In-person assessment of your technique",
            why: "May spot issues you're missing",
            cost: "$150-300"
          },
          {
            step: "Consider Medication Support",
            what: "Gabapentin or Prozac to reduce impulsivity",
            when: "For severe cases during retraining",
            consult: "Veterinary behaviorist (DACVB)"
          }
        ]
      }
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // OVERSTIMULATION / PETTING-INDUCED AGGRESSION
  // ═══════════════════════════════════════════════════════════════
  
  "overstimulation_aggression": {
    id: "overstimulation_aggression",
    icon: "⚡",
    title: "Overstimulation & Petting-Induced Aggression",
    subtitle: "Cat attacks suddenly during or after petting — may not be play aggression",
    urgency: "none",
    
    layer1_quick_action: {
      label: "THIS MAY NOT BE PLAY AGGRESSION",
      text: "If your cat attacks specifically during petting, or attacks your hands when you're touching them (not playing), this is likely petting-induced aggression or overstimulation, NOT play aggression. The solution is different: learn to read your cat's signals and stop BEFORE threshold, rather than redirecting hunting energy."
    },
    
    difference: {
      title: "Play Aggression vs Overstimulation Aggression",
      
      play_aggression: {
        signs: [
          "Attacks when you're moving around",
          "Stalks and pounces",
          "Attacks feet, ankles during walking",
          "Forward ears, playful body language",
          "Happens during active times (dawn/dusk)"
        ],
        cause: "Hunting instinct redirected to you"
      },
      
      overstimulation_aggression: {
        signs: [
          "Attacks DURING petting or right after",
          "Cat initiated the petting but then attacks",
          "Tail starts twitching before attack",
          "Ears go sideways or back",
          "Skin rippling on back",
          "Suddenly turns and bites hand that's petting"
        ],
        cause: "Sensory overload — too much touch"
      }
    },
    
    why_cats_get_overstimulated: {
      title: "Why Petting Triggers Aggression",
      reasons: [
        {
          reason: "Cats Have Low Petting Tolerance",
          explanation: "Unlike dogs, many cats only tolerate 3-5 strokes before reaching threshold. Not meanness — neurological sensitivity."
        },
        {
          reason: "Mixed Signals",
          explanation: "Cat purrs and seems happy, then suddenly attacks. Purring doesn't always = happy. Can = stressed or overstimulated."
        },
        {
          reason: "Trigger Areas",
          explanation: "Most cats dislike: belly, back legs, tail, back near tail. Prefer: head, chin, cheeks. Touching 'no zones' = instant reaction."
        },
        {
          reason: "Static Electricity",
          explanation: "Petting builds static, uncomfortable zap sensation, cat reacts defensively."
        }
      ]
    },
    
    warning_signs: {
      title: "Learn to Read Warning Signs (Critical Skill)",
      
      early_warnings: {
        title: "STOP Petting Immediately If You See:",
        signs: [
          "Tail starts twitching (even slight)",
          "Ears rotate sideways or flatten back",
          "Skin rippling on back/sides",
          "Cat suddenly goes very still",
          "Pupils dilate",
          "Cat turns head to look at your hand",
          "Low growl or throat sound",
          "Body tenses"
        ],
        action: "STOP petting, remove hand slowly, give cat space"
      },
      
      too_late_signals: {
        title: "These Mean Attack is Imminent:",
        signs: [
          "Tail lashing",
          "Ears pinned flat",
          "Hissing or growling",
          "Claws extending",
          "Mouth opening"
        ],
        action: "Stop petting, freeze hand, wait for cat to leave, don't chase"
      }
    },
    
    management_protocol: {
      title: "How to Pet Without Triggering Attacks",
      
      rule1: {
        title: "Rule 1: Let Cat Initiate",
        protocol: [
          "Don't pick up cat or reach for cat",
          "Wait for cat to approach you",
          "Cat rubs on you = asking for attention",
          "Extend one finger, let cat sniff/rub",
          "Only pet if cat leans into your hand"
        ],
        why: "Cat-initiated petting has higher tolerance threshold"
      },
      
      rule2: {
        title: "Rule 2: Short Sessions Only",
        technique: [
          "Start with just 3-5 strokes",
          "Watch for warning signs",
          "STOP at first tail twitch",
          "Remove hand, let cat leave if wants",
          "Wait 5-10 minutes before offering more pets"
        ],
        goal: "Always stop BEFORE threshold, never push to attack point"
      },
      
      rule3: {
        title: "Rule 3: Stick to Safe Zones",
        safe_areas: [
          "✅ Top of head between ears",
          "✅ Chin and cheeks",
          "✅ Behind ears",
          "✅ Upper back (neck to mid-back only)"
        ],
        avoid_areas: [
          "❌ Belly (major trigger for most cats)",
          "❌ Back legs",
          "❌ Tail",
          "❌ Lower back near tail",
          "❌ Paws/feet"
        ],
        test: "If cat moves away when you pet an area → that's a 'no' zone for that cat"
      },
      
      rule4: {
        title: "Rule 4: One Area at a Time",
        dont: "Don't pet head, then move to back, then belly — confusing and overstimulating",
        do: "Pet head only, or cheeks only, or back only. Consistent location per session.",
        why: "Moving between areas = unpredictable = triggers defensiveness"
      }
    },
    
    desensitization: {
      title: "Gradually Increasing Tolerance (Optional)",
      
      approach: {
        title: "Systematic Desensitization",
        steps: [
          "Week 1: Only 3 strokes on head, stop at first tail twitch",
          "Week 2: Try 4-5 strokes if cat tolerates",
          "Week 3: Gradually increase to 8-10 strokes",
          "Week 4+: Some cats never tolerate more — accept their limit"
        ],
        critical: "Never push past threshold. Progress is slow."
      },
      
      reality: "Some cats will NEVER enjoy long petting sessions. This is their personality. Accept it and enjoy brief interactions."
    },
    
    if_cat_attacks_during_petting: {
      title: "Immediate Response When Attacked",
      protocol: [
        "FREEZE hand — don't pull away (triggers chase)",
        "Wait for cat to release",
        "Slowly remove hand",
        "Stand up and walk away (no eye contact)",
        "Leave cat alone 20-30 minutes",
        "Don't punish (cat was overwhelmed, not being mean)"
      ],
      learn: "Next time, stop petting 2-3 strokes BEFORE the attack happened"
    },
    
    not_play_aggression_solution: {
      title: "Why Play Solutions Don't Work Here",
      
      wrong_approaches: [
        "❌ More play doesn't help (not about pent-up energy)",
        "❌ Redirecting to toys mid-pet doesn't work (cat isn't in hunt mode)",
        "❌ Freeze + redirect misses the point (need to prevent overstimulation)"
      ],
      
      right_approach: "Learn cat's limits, respect boundaries, stop before threshold. This is about consent and sensory tolerance, not play drive."
    },
    
    timeline: {
      title: "Improvement Timeline",
      immediate: "As soon as you start stopping BEFORE threshold, attacks stop",
      long_term: "With desensitization over months, SOME cats increase tolerance. Many don't — accept their limits.",
      key: "Success = enjoying brief, pleasant interactions without attacks. Not forcing long cuddle sessions cat doesn't want."
    }
  }

};
