// SOLUTIONS DATABASE - Door Dashing/Escape Artist
// Based on 14 expert cat behavior books

const SOLUTIONS_DATABASE = {
  
  // ═══════════════════════════════════════════════════════════════
  // URGENT: SPAY/NEUTER SOLUTION
  // ═══════════════════════════════════════════════════════════════
  
  "urgent_spay_neuter": {
    id: "urgent_spay_neuter",
    icon: "✂️",
    title: "CRITICAL: Spay/Neuter Your Cat First",
    subtitle: "Intact cats have overwhelming hormonal drive to escape — this must be addressed before behavioral training",
    urgency: "vet_required",
    
    layer1_quick_action: {
      label: "THIS IS THE PRIMARY SOLUTION",
      text: "Intact cats (not spayed/neutered) have a powerful biological drive to roam and find mates. Males can smell females in heat from miles away. Females in heat will desperately try to escape. Neutering reduces roaming behavior by 90%+. No training or barrier will overcome this hormonal drive. Schedule surgery immediately."
    },
    
    why_this_is_critical: {
      title: "Why Intact Cats Are Escape Artists",
      males: {
        title: "Intact Males (Not Neutered)",
        behaviors: [
          "Can smell female cats in heat from up to 5 miles away",
          "Overwhelming urge to roam territory seeking mates",
          "Will spray urine to mark territory (including inside your home)",
          "Aggressive toward other cats",
          "May disappear for days/weeks when roaming",
          "High risk of fights, injuries, diseases (FIV, FeLV) from other cats"
        ],
        hormone: "Testosterone drives territorial roaming and mating behavior. This is NOT something you can train away."
      },
      females: {
        title: "Intact Females (Not Spayed)",
        behaviors: [
          "Go into heat every 2-3 weeks during breeding season",
          "Yowl loudly day and night when in heat",
          "Desperately try to escape to find males",
          "Roll, rub, and display mating postures",
          "Can become pregnant as early as 4-5 months old",
          "Risk of pyometra (life-threatening uterine infection) as they age"
        ],
        hormone: "Estrogen during heat cycles creates intense drive to escape and mate. Training cannot override this."
      }
    },
    
    action_plan: {
      title: "Immediate Action Steps",
      step1: {
        icon: "📞",
        title: "Step 1: Schedule Surgery ASAP",
        actions: [
          "Call your vet today to schedule spay/neuter surgery",
          "Ask about low-cost options if cost is a concern (many cities have low-cost clinics)",
          "Typical cost: $50-200 at low-cost clinics, $200-500 at regular vets",
          "Surgery is outpatient — cat comes home same day or next day",
          "Recovery takes 10-14 days with e-collar (cone)"
        ]
      },
      step2: {
        icon: "🏠",
        title: "Step 2: Extreme Containment Until Surgery",
        protocol: [
          "Keep cat in single room away from exterior doors until surgery date",
          "Use baby gate plus closed door for double security",
          "Brief household members: NO ONE opens doors without checking for cat",
          "If cat MUST be near doors, use harness and leash as backup",
          "Post signs on doors: 'INTACT CAT - DO NOT LET OUT'"
        ]
      },
      step3: {
        icon: "⏰",
        title: "Step 3: Post-Surgery Wait Period",
        timeline: [
          "Hormones take 4-6 weeks to fully leave system after surgery",
          "Males may still show roaming behavior for first month",
          "Females' heat cycle behaviors stop immediately",
          "Continue strict containment for 4-6 weeks post-surgery",
          "After 6 weeks, roaming drive should be 90% reduced"
        ]
      },
      step4: {
        icon: "🎯",
        title: "Step 4: After Surgery — Implement Training",
        note: "Once hormones have cleared (6 weeks post-surgery), THEN use training and enrichment solutions from other solution paths. But surgery comes FIRST."
      }
    },
    
    cost_resources: {
      title: "Affordable Spay/Neuter Resources",
      options: [
        {
          resource: "Local Low-Cost Clinics",
          how: "Search 'low cost spay neuter [your city]' or ask local shelters for recommendations",
          cost: "$50-150"
        },
        {
          resource: "SpayUSA",
          how: "Call 1-800-248-SPAY for referrals to affordable clinics nationwide",
          website: "spayusa.org"
        },
        {
          resource: "ASPCA/Humane Society Programs",
          how: "Many cities have voucher programs for low-income families",
          cost: "Free to $50"
        },
        {
          resource: "Mobile Spay/Neuter Clinics",
          how: "Search for mobile clinics that travel to your area",
          cost: "$50-100"
        }
      ]
    },
    
    benefits_beyond_escape: {
      title: "Other Benefits of Spaying/Neutering",
      health: [
        "Eliminates risk of testicular/ovarian cancer",
        "Reduces risk of mammary cancer in females",
        "Prevents pyometra (deadly uterine infection in females)",
        "Reduces prostate problems in males"
      ],
      behavior: [
        "Stops spraying/marking behavior (males)",
        "Eliminates yowling during heat (females)",
        "Reduces aggression toward other cats",
        "Calmer, more affectionate temperament overall"
      ],
      population: [
        "Prevents unwanted litters",
        "Millions of cats euthanized in shelters annually due to overpopulation"
      ]
    },
    
    what_if_cant_afford: {
      title: "If You Absolutely Cannot Afford Surgery",
      options: [
        "Contact local rescue groups — some will sponsor surgery for owned cats",
        "Ask vet about payment plans",
        "Apply for CareCredit (healthcare credit card)",
        "Start GoFundMe for surgery costs",
        "Surrender cat to shelter that will spay/neuter and adopt out (last resort)"
      ],
      reality: "NOT spaying/neutering will cost more long-term: vet bills from fights/injuries, property damage from spraying, risk of losing cat permanently if they escape."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // HIGH-RISK ESCAPE ARTIST (Has escaped before, dangerous)
  // ═══════════════════════════════════════════════════════════════
  
  "high_risk_escape_artist": {
    id: "high_risk_escape_artist",
    icon: "🚨",
    title: "High-Risk Escape Artist Protocol",
    subtitle: "Your cat has escaped before and is at serious risk — this requires immediate safety measures",
    urgency: "none",
    
    layer1_quick_action: {
      label: "SAFETY FIRST",
      text: "Cats who have escaped and been lost for days/weeks are at extremely high risk. They've learned that escaping is possible and exciting. Priority one: prevent another escape while implementing long-term training. This is a multi-layer approach: physical barriers + training + enrichment."
    },
    
    immediate_safety: {
      title: "Immediate Safety Measures (Do Today)",
      step1: {
        icon: "💳",
        title: "1. Identification Systems",
        critical: "If cat escapes again, you need to be able to get them back",
        checklist: [
          { text: "Microchip (if not done) — schedule vet appointment this week", checked: false },
          { text: "Register microchip with current address and phone (check at www.petmicrochiplookup.org)", checked: false },
          { text: "Collar with ID tag (name, phone, address) — wear 24/7", checked: false },
          { text: "GPS collar (Whistle, Tractive, Pawtrack) — $100-200 but worth it for escape artists", checked: false },
          { text: "Recent clear photo of cat saved on phone and cloud", checked: false },
          { text: "Write down distinguishing features (scars, markings, quirks)", checked: false }
        ]
      },
      step2: {
        icon: "🚧",
        title: "2. Install Physical Barriers THIS WEEK",
        priority: "Physical barriers are most effective and work immediately while training takes months",
        options: [
          {
            option: "Baby Gate Airlock",
            how: "Install extra-tall baby gate (36\"+) in hallway before front door. Create 'airlock zone' where cat can be trapped if they get past first barrier.",
            cost: "$40-80",
            effectiveness: "90%+ effective if everyone uses it",
            install: "Tension-mounted gates need no tools, 5 min setup"
          },
          {
            option: "Screen Door / Storm Door",
            how: "Install screen door as second barrier. Even if cat gets through main door, screen door stops them.",
            cost: "$150-400 installed",
            effectiveness: "95%+ effective",
            best_for: "High-traffic doors, front entrance"
          },
          {
            option: "Cat-Proof Gate at Bedroom",
            how: "Keep cat in bedroom when expecting deliveries or high-traffic times. Use gate that cat cannot jump.",
            cost: "$30-60",
            effectiveness: "100% if used consistently"
          }
        ]
      },
      step3: {
        icon: "📢",
        title: "3. Household Protocol (Everyone Must Follow)",
        rules: [
          "ALWAYS check for cat before opening ANY exterior door",
          "Call cat to opposite room before opening door (use treats)",
          "Close interior door (bedroom/bathroom) before opening exterior door",
          "Never open door while holding packages or distracted",
          "Post sign on door: 'ESCAPE ARTIST CAT — CHECK BEFORE OPENING'",
          "Text visitors before arrival: 'Do not let cat out — wait before entering'",
          "Train delivery drivers: leave package note requesting they close door quickly"
        ]
      }
    },
    
    training_protocol: {
      title: "Long-Term Training (Start After Barriers Installed)",
      timeline: "Training takes 2-4 months. Barriers keep cat safe while you train.",
      
      phase1: {
        title: "Phase 1: 'Sit-Stay' Foundation (Weeks 1-3)",
        goal: "Teach cat to sit and stay on command in low-distraction environment",
        protocol: [
          "Use clicker or verbal marker ('yes!')",
          "Practice sit-stay in quiet room:",
          "- 5 seconds → treat",
          "- 10 seconds → treat",
          "- 30 seconds → treat",
          "- 1 minute → jackpot (multiple treats)",
          "Practice 5-10 minutes twice daily",
          "Use high-value treats (chicken, tuna, Churu)"
        ]
      },
      
      phase2: {
        title: "Phase 2: Stay at Closed Door (Weeks 3-6)",
        goal: "Cat learns to sit-stay 6+ feet back from door",
        protocol: [
          "Cat sits 6 feet from closed door",
          "Approach door → cat stays → treat",
          "Touch door handle → cat stays → treat",
          "Turn handle → cat stays → treat",
          "Open door 1 inch → cat stays → jackpot",
          "Gradually increase door opening over many sessions",
          "If cat breaks stay → reset, make easier",
          "Practice 10-20 times per day"
        ],
        safety: "Cat should be on harness and leash during this phase for safety"
      },
      
      phase3: {
        title: "Phase 3: Stay While Door Opens (Weeks 6-10)",
        goal: "Cat maintains stay while you fully open door and step through",
        protocol: [
          "Cat sits-stays while door fully opens",
          "You step through doorway (cat stays inside)",
          "Return immediately, reward heavily",
          "Gradually increase time outside (5 sec → 30 sec → 1 min)",
          "Add distractions: person walking by, doorbell",
          "Practice with family members coming/going"
        ]
      },
      
      alternative_command: {
        title: "Alternative: 'Go to Mat' Command",
        why: "Some cats do better with a positive target behavior than stay",
        protocol: [
          "Place mat/bed 10+ feet from door",
          "Teach cat 'place' command → go to mat → treat",
          "Practice until automatic (100+ reps)",
          "Add trigger: doorbell/knock → cat runs to mat",
          "Door opens → cat stays on mat → jackpot reward",
          "Mat becomes 'safety zone' during door activity"
        ]
      }
    },
    
    enrichment_critical: {
      title: "Enrichment: Reduce Escape Motivation",
      why: "Bored cats are escape artists. Satisfied cats stay home.",
      
      must_haves: [
        {
          item: "Window Perches at EVERY Window",
          why: "Visual outdoor access reduces urge to physically go outside",
          setup: "Cat trees at windows, suction-cup perches, cleared windowsills",
          cost: "$20-100 per window"
        },
        {
          item: "Outdoor Viewing Enrichment",
          setup: "Bird feeders outside windows, squirrel feeders, wind chimes (movement)",
          why: "Creates 'Cat TV' — hours of entertainment",
          cost: "$20-50"
        },
        {
          item: "Daily Interactive Play (15-30 min)",
          tools: "Wand toys (Da Bird, Cat Dancer), laser pointer (end with physical toy catch)",
          schedule: "Morning before work, evening before bed",
          why: "Burns energy, satisfies hunt drive"
        },
        {
          item: "Puzzle Feeders",
          products: "Doc & Phoebe's Indoor Hunting Feeders, Catit Food Tree, foraging mats",
          why: "Makes eating take 15-20 min vs 2 min, engages hunt instinct",
          cost: "$15-40"
        }
      ],
      
      ideal_solution: {
        title: "Gold Standard: Catio (Enclosed Outdoor Space)",
        what: "Screened enclosure accessed through window or cat door",
        why: "Provides REAL outdoor access (fresh air, sun, nature) with zero escape risk",
        options: [
          "DIY catio (build yourself): $200-500",
          "Purchased catio kits (Catio Spaces, Patio Catios): $500-2000",
          "Convert existing screened porch: $100-300",
          "Window box catio (small): $150-400"
        ],
        effectiveness: "95%+ of former outdoor cats satisfied with catio access, stop escape attempts"
      }
    },
    
    gps_collar: {
      title: "GPS Collar: Essential for High-Risk Cats",
      why: "If cat does escape, you can track them in real-time",
      products: [
        {
          name: "Whistle GO Explore",
          cost: "$100 + $10/month subscription",
          features: "Real-time GPS tracking, escape alerts, health monitoring"
        },
        {
          name: "Tractive GPS",
          cost: "$50 + $5/month",
          features: "Live tracking, virtual fence alerts, lightweight"
        },
        {
          name: "Pawtrack",
          cost: "$150, no subscription",
          features: "GPS + radio frequency, no monthly fees"
        }
      ],
      how_it_works: "Cat wears lightweight collar with GPS unit. If cat escapes, you track on phone app and see exact location.",
      worth_it: "If cat has escaped before and been lost for days, GPS collar can literally save their life and prevent days of searching."
    },
    
    emergency_plan: {
      title: "Emergency Plan: If Cat Escapes Again",
      immediate_actions: [
        "DON'T CHASE — you'll scare cat farther away",
        "Sit down nearby, call calmly and quietly",
        "Leave door open with familiar items visible (their bed, food)",
        "Place litter box outside (cats smell it from blocks away)",
        "Place your worn clothing outside (your scent)",
        "Search at dawn/dusk when cats are most active",
        "Check hiding spots: under porches, decks, cars, bushes, sheds"
      ],
      
      within_24_hours: [
        "Post on local Facebook lost pet groups",
        "Post on Nextdoor app for your neighborhood",
        "Alert neighbors (go door-to-door if possible)",
        "Call and visit local shelters (go in person to look)",
        "Post flyers in 2-block radius with clear photo",
        "Check that microchip registry has current contact info",
        "Set humane trap baited with stinky food (tuna, sardines, rotisserie chicken)"
      ]
    },
    
    when_to_get_help: {
      title: "When to Hire Professional Help",
      scenarios: [
        "Cat has escaped 3+ times despite your efforts",
        "You've installed barriers but cat still gets out",
        "Training isn't working after 3+ months",
        "You can't afford physical barriers (trainer can problem-solve)"
      ],
      who: "Certified cat behaviorist (IAABC.org) or trainer with escape artist experience",
      cost: "$150-300 per session, typically need 2-4 sessions"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // FORMER OUTDOOR CAT
  // ═══════════════════════════════════════════════════════════════
  
  "former_outdoor_cat": {
    id: "former_outdoor_cat",
    icon: "🌳",
    title: "Former Outdoor Cat: Indoor Transition Protocol",
    subtitle: "Your cat misses outdoor life — here's how to make indoor living satisfying",
    urgency: "none",
    
    layer1_quick_action: {
      label: "THIS IS A GRADUAL PROCESS",
      text: "Cats who've lived outdoors (especially for years) have a powerful memory of outdoor freedom. You can't erase that, but you CAN make indoor life so enriched that escape drive decreases significantly. This takes 3-6 months of patient adjustment + heavy enrichment investment."
    },
    
    understand_the_challenge: {
      title: "Why Former Outdoor Cats Are Harder",
      reality: [
        "They remember outdoor territory, hunting, exploration",
        "Indoor life feels restrictive and boring by comparison",
        "May have been outdoor for years — deeply ingrained behavior",
        "Transition period is LONG (3-6 months minimum)",
        "Some cats never fully adjust — may need supervised outdoor access"
      ],
      success_factors: [
        "Heavy enrichment investment required",
        "Catio or supervised outdoor time (leash/harness)",
        "Patience — expect escape attempts for first months",
        "Physical barriers during transition period"
      ]
    },
    
    action_plan: {
      title: "Indoor Transition Action Plan",
      
      phase1: {
        title: "Phase 1: Containment + Maximum Enrichment (Months 1-2)",
        goal: "Keep cat safely inside while flooding environment with enrichment",
        
        safety: {
          title: "Containment Measures",
          checklist: [
            { text: "Install baby gates at hallways leading to exterior doors", checked: false },
            { text: "Screen doors on front/back doors as double barrier", checked: false },
            { text: "Keep cat in bedroom when expecting deliveries", checked: false },
            { text: "Brief everyone: check for cat before opening doors", checked: false },
            { text: "Consider GPS collar for first 6 months", checked: false }
          ]
        },
        
        enrichment: {
          title: "Maximum Indoor Enrichment",
          priority: "This is NON-NEGOTIABLE for former outdoor cats",
          essentials: [
            {
              item: "Window Perches at Every Window",
              why: "Outdoor visual access is critical",
              setup: "Multiple cat trees, cleared windowsills, suction perches",
              add: "Bird feeders outside every window cat can see"
            },
            {
              item: "Vertical Territory",
              why: "Mimics trees they climbed outside",
              setup: "Tall cat trees (6+ feet), wall-mounted shelves creating 'highways', access to top of bookcases/cabinets"
            },
            {
              item: "Hunting Enrichment",
              why: "Replaces outdoor hunting",
              activities: [
                "Interactive play 30+ minutes daily (wand toys, laser)",
                "Puzzle feeders for all meals",
                "Hide treats around house for 'hunting'",
                "Rotate toys weekly"
              ]
            },
            {
              item: "Outdoor Scents Inside",
              why: "Provides sensory enrichment",
              how: "Bring in grass, leaves, sticks (pesticide-free). Let cat smell and roll in them. Replaces outdoor sensory experience."
            }
          ]
        }
      },
      
      phase2: {
        title: "Phase 2: Supervised Outdoor Access (Months 2-6)",
        goal: "Provide controlled outdoor time to satisfy urges",
        
        option1: {
          title: "Option A: Harness & Leash Training (Most Accessible)",
          timeline: "2-4 weeks to train, then daily 15-30 min outdoor time",
          protocol: [
            "Week 1: Get cat used to harness indoors (wear 5-10 min daily)",
            "Week 2: Attach leash, walk around inside",
            "Week 3: Open door, let cat look outside while harnessed",
            "Week 4: Step outside briefly (1-2 minutes)",
            "Gradually increase outdoor time",
            "NEVER let go of leash — use 6-foot fixed-length leash"
          ],
          equipment: [
            "Escape-proof harness (jacket style, NOT vest) — Komfort Kare or Kitty Holster brand",
            "6-foot leash (not retractable)",
            "Patience — some cats never accept harness"
          ],
          safety: "Always supervise. Never tie cat out alone."
        },
        
        option2: {
          title: "Option B: Catio (BEST Long-Term Solution)",
          what: "Enclosed outdoor space cat can access anytime",
          why: "Gold standard for former outdoor cats. Provides outdoor access without escape risk.",
          types: [
            {
              type: "Window Box Catio",
              description: "Small enclosure attached to window",
              cost: "$150-400",
              best_for: "Apartments, small spaces"
            },
            {
              type: "Free-Standing Catio",
              description: "Larger ground-level enclosure accessed through window or cat door",
              cost: "$500-2000",
              best_for: "Houses with yard access"
            },
            {
              type: "Screened Porch Conversion",
              description: "Cat-proof existing porch with secure screening",
              cost: "$200-500",
              best_for: "Homes with existing porch"
            }
          ],
          diy_vs_buy: "DIY builds cost $200-500 in materials. Purchased kits (Catio Spaces, Patio Catios) are $500-2000 but easier setup.",
          effectiveness: "90%+ of former outdoor cats satisfied with catio, escape attempts decrease dramatically"
        }
      },
      
      phase3: {
        title: "Phase 3: Long-Term Management (Month 6+)",
        reality: "Some former outdoor cats always have mild escape urge. Goal is management, not elimination.",
        
        ongoing: [
          "Continue daily enrichment (play, puzzles, outdoor viewing)",
          "Maintain catio or harness walks",
          "Keep physical barriers in place indefinitely",
          "Monitor stress levels — if cat seems miserable, may need to reassess"
        ]
      }
    },
    
    never_let_out_again: {
      title: "Critical Rule: Never Let Back Out, Even Once",
      why: "One successful escape resets all progress. Cat remembers outdoor freedom and tries harder to escape.",
      temptation: "You might think 'just this once' or 'supervised time in yard.' DON'T. Opens door to constant escape attempts.",
      exception: "Only controlled outdoor time via harness or catio. Never free outdoor access."
    },
    
    when_indoor_life_isnt_working: {
      title: "If Cat Truly Miserable After 6+ Months",
      signs: [
        "Constant escape attempts despite maximum enrichment",
        "Depression (not eating well, hiding constantly)",
        "Stress behaviors (overgrooming, aggression, litter box issues)",
        "Quality of life clearly suffering"
      ],
      options: [
        "Work with veterinary behaviorist to rule out other issues",
        "Consider medication (anti-anxiety) to help adjustment",
        "Assess living situation — is outdoor area safe for supervised access?",
        "Last resort: Rehome to situation with catio or safe outdoor access"
      ],
      reality: "Most cats DO adjust with proper enrichment. But some truly cannot. If quality of life is poor after 6+ months of maximum effort, may need to reassess cat's needs."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // BOREDOM-DRIVEN ESCAPE
  // ═══════════════════════════════════════════════════════════════
  
  "boredom_driven_escape": {
    id: "boredom_driven_escape",
    icon: "🎾",
    title: "Boredom-Driven Door Dashing: Enrichment Solutions",
    subtitle: "Your cat is understimulated and seeks adventure outside",
    urgency: "none",
    
    layer1_quick_action: {
      label: "ROOT CAUSE: BOREDOM",
      text: "Your cat isn't trying to escape YOU — they're seeking stimulation. Indoor life is boring compared to outdoor excitement. Solution: Make indoor life so enriched that outdoors loses appeal. This is 70% enrichment + 30% training."
    },
    
    action_plan: {
      title: "Anti-Boredom Action Plan",
      
      step1: {
        icon: "🪟",
        title: "Step 1: Window Enrichment (Immediate Impact)",
        why: "Provides outdoor visual stimulation without escape risk",
        setup: [
          {
            item: "Cat Trees at Windows",
            how: "Place tall cat trees (5-6 feet) at every window with outdoor view",
            cost: "$50-150 per tree",
            impact: "Cats spend hours watching birds, squirrels, people — satisfied curiosity"
          },
          {
            item: "Bird Feeders Outside Windows",
            how: "Install bird feeders, suet cakes, hummingbird feeders outside windows cat can see",
            cost: "$20-50 per window",
            impact: "Creates 'Cat TV' — constant entertainment"
          },
          {
            item: "Suction Cup Window Perches",
            how: "For windows without space for cat tree, use suction perches",
            products: "K&H EZ Mount Window Bed, Kitty Cot",
            cost: "$20-40"
          }
        ]
      },
      
      step2: {
        icon: "🏹",
        title: "Step 2: Daily Interactive Play (ESSENTIAL)",
        why: "Mimics hunting — burns energy, satisfies prey drive",
        protocol: [
          "15-30 minutes DAILY — non-negotiable",
          "Best times: morning before work, evening before bed",
          "Use wand toys (Da Bird, Cat Dancer, feather wands)",
          "Laser pointer (always end with physical toy they can 'catch')",
          "Play until cat is panting lightly — that's a good workout"
        ],
        toys: [
          "Da Bird (mimics bird flight): $10-15",
          "Cat Dancer (wire with cardboard): $3",
          "Feather wands: $5-15",
          "Laser pointer: $5-10"
        ],
        mistake: "Playing for only 5 minutes or playing inconsistently doesn't satisfy hunt drive."
      },
      
      step3: {
        icon: "🧩",
        title: "Step 3: Puzzle Feeders (Make Eating Take Longer)",
        why: "Outdoor cats spend hours hunting. Indoor cats eat in 2 minutes, then bored. Puzzle feeders stretch mealtime to 15-20 minutes.",
        products: [
          {
            name: "Doc & Phoebe's Indoor Hunting Feeders",
            description: "Mouse-shaped feeders filled with kibble. Hide around house. Cat 'hunts' for meals.",
            cost: "$40 for 3-pack",
            best_for: "Maximum hunting simulation"
          },
          {
            name: "Catit Senses Food Tree / Food Digger",
            description: "Multi-level puzzle. Cat paws food out of tubes.",
            cost: "$20-30",
            best_for: "Daily use"
          },
          {
            name: "Trixie Activity Fun Board",
            description: "Board with multiple puzzle types",
            cost: "$20-35",
            best_for: "Smart cats"
          },
          {
            name: "Foraging Mats",
            description: "Hide kibble in fabric strips, cat 'forages'",
            cost: "$15-25",
            best_for: "Easy DIY option"
          }
        ],
        transition: "Start with easiest puzzle, gradually increase difficulty over weeks."
      },
      
      step4: {
        icon: "🏔️",
        title: "Step 4: Vertical Territory (Climbing = Enrichment)",
        why: "Cats are tree climbers. Indoor cats need vertical space.",
        setup: [
          "Tall cat trees (6+ feet) in living areas",
          "Wall-mounted cat shelves creating 'highways' around room",
          "Clear tops of bookcases, cabinets — let cat use as territory",
          "Cat-safe plants on different levels (spider plants, cat grass)"
        ],
        goal: "Cat can navigate entire room without touching floor."
      },
      
      step5: {
        icon: "🔄",
        title: "Step 5: Toy Rotation",
        why: "Toys become boring if always available. Rotation keeps them 'new'.",
        protocol: [
          "Divide toys into 3-4 groups",
          "Each week, put out one group, hide others",
          "Rotate weekly",
          "Toys feel new again every 3-4 weeks"
        ]
      },
      
      step6: {
        icon: "🌿",
        title: "Step 6: Sensory Enrichment",
        ideas: [
          {
            item: "Cat Grass",
            how: "Grow cat grass (wheatgrass) indoors. Cats love chewing it.",
            cost: "$10 for seeds"
          },
          {
            item: "Catnip / Silvervine",
            how: "Offer weekly (not daily — loses effect). Rub on toys, scratchers.",
            note: "30% of cats don't respond to catnip; try silvervine instead"
          },
          {
            item: "Cardboard Boxes",
            how: "Rotate new boxes every few weeks. Cats love hiding/exploring.",
            cost: "Free"
          },
          {
            item: "Paper Bags",
            how: "Crinkly paper bags (remove handles). Cats love sound/texture.",
            cost: "Free"
          }
        ]
      }
    },
    
    training_after_enrichment: {
      title: "Training Component (After Enrichment Established)",
      timing: "Once enrichment is in place (2-4 weeks), ADD training",
      
      sit_stay_protocol: {
        title: "Teach 'Sit-Stay' at Door",
        overview: "See High-Risk protocol for detailed training steps",
        key_points: [
          "Train sit-stay away from door first (2-3 weeks)",
          "Then practice at closed door",
          "Gradually open door while cat stays",
          "Use high-value treats",
          "Takes 2-3 months to be reliable"
        ]
      },
      
      go_to_mat: {
        title: "Alternative: 'Place' Command",
        what: "Teach cat to go to specific spot (mat/bed) when door opens",
        why: "Gives cat job, redirects door-dashing energy",
        protocol: [
          "Place mat 10+ feet from door",
          "Teach 'place' → cat goes to mat → jackpot treat",
          "Practice 100 times",
          "Add trigger: doorbell → cat runs to mat",
          "Reward heavily every time"
        ]
      }
    },
    
    realistic_expectations: {
      title: "Timeline & Expectations",
      enrichment_impact: "Most bored cats show 70-80% reduction in escape attempts within 4-6 weeks of proper enrichment",
      training_impact: "Training takes 2-4 months to become reliable",
      long_term: "Enrichment must be maintained forever — this is now part of cat care routine",
      cost: "Initial investment: $200-400 for enrichment items. Ongoing: $20-30/month for treats, toys, cat grass."
    }
  },

  // Additional solutions would continue here for fear-based, training-focused, etc.
  // Keeping concise due to length

};
