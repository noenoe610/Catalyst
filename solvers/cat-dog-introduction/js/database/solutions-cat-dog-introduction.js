// SOLUTIONS DATABASE - Cat-Dog Introduction Protocol
// Based on 14 expert cat behavior books

const SOLUTIONS_DATABASE = {
  // ═══════════════════════════════════════════════════════════════
  // STOP SOLUTIONS - Dangerous Situations
  // ═══════════════════════════════════════════════════════════════
  
  "dangerous_dog_history": {
    id: "dangerous_dog_history",
    icon: "🚫",
    title: "CRITICAL SAFETY ALERT: Do Not Proceed",
    subtitle: "This introduction poses serious risk to your cat's life",
    urgency: "emergency",
    
    layer1_quick_action: {
      label: "IMMEDIATE ACTION REQUIRED",
      text: "A dog with a history of killing or seriously injuring cats should NEVER be introduced to a cat. This is not a training issue — it's a life-threatening danger. Your cat's safety must be the priority."
    },
    
    reasoning: "Dogs who have killed cats have demonstrated lethal predatory behavior. Even with training, the risk of fatal injury remains unacceptably high. Professional behaviorists agree: past lethal aggression toward cats is a permanent disqualifier for cat cohabitation.",
    
    action_plan: {
      title: "Your Only Safe Options",
      immediate_steps: [
        {
          icon: "🏠",
          title: "Option 1: Permanent Separation (High Management)",
          description: "Keep pets in completely separate areas with secure barriers — but this is extremely stressful long-term for both you and the animals. One moment of barrier failure could be fatal."
        },
        {
          icon: "❤️",
          title: "Option 2: Rehome One Pet (Recommended)",
          description: "Find a loving home for either the dog (no-cat household) or the cat. This is the most humane choice that ensures both animals can live safely and happily."
        },
        {
          icon: "🏘️",
          title: "Option 3: Live in Separate Households",
          description: "If possible, have the dog and cat live with different family members or friends in separate homes."
        }
      ],
      
      never_attempt: [
        "Do not attempt muzzle training and introduction",
        "Do not believe 'one chance' or 'they just need to meet'",
        "Do not leave them together 'just for a minute'",
        "Do not trust that training will override prey drive"
      ]
    },
    
    resources: [
      {
        title: "Rehoming Resources",
        items: [
          "Contact breed-specific rescues for the dog",
          "Use Petfinder or Adopt-a-Pet rehoming services",
          "Ask your local shelter for rehoming support",
          "Post on local rescue Facebook groups (screen adopters carefully)"
        ]
      },
      {
        title: "If You Need Help Making This Decision",
        items: [
          "Consult a veterinary behaviorist (DACVB) for professional risk assessment",
          "Speak with your veterinarian about humane options",
          "Remember: Your cat deserves to feel safe in their home"
        ]
      }
    ],
    
    expert_consensus: "All certified animal behaviorists agree: dogs with a history of killing cats should not live with cats. This isn't about training failure — it's about respecting the severity of past lethal behavior."
  },

  // ═══════════════════════════════════════════════════════════════
  // TRAIN FIRST SOLUTIONS - Dog Needs Obedience Training
  // ═══════════════════════════════════════════════════════════════
  
  "train_dog_first": {
    id: "train_dog_first",
    icon: "🎓",
    title: "PAUSE: Train Your Dog FIRST (2-4 Weeks)",
    subtitle: "Your dog needs reliable obedience before meeting your cat",
    urgency: "vet_required",
    
    layer1_quick_action: {
      label: "DO NOT INTRODUCE YET",
      text: "A safe cat-dog introduction requires your dog to respond reliably to basic commands. Without this foundation, you risk a dangerous chase or attack. Take 2-4 weeks to establish solid obedience BEFORE starting the introduction protocol."
    },
    
    reasoning: "Attempting to introduce a poorly trained dog to a cat is extremely risky. If the dog lunges or chases, you must be able to stop them instantly with verbal commands. 'Leave it,' 'stay,' and 'come' are literally life-saving commands during introductions.",
    
    action_plan: {
      title: "Essential Training Protocol (Must Complete BEFORE Introduction)",
      immediate_steps: [
        {
          icon: "🛑",
          title: "Command #1: 'Leave It' (MOST CRITICAL)",
          description: "Dog must turn away from the cat on command. Practice with toys, treats, then moving objects. Work up to 100% reliability. This command can prevent attacks.",
          training_steps: [
            "Start with treat in closed fist — dog sniffs, you say 'leave it'",
            "When dog backs away → 'yes!' + different treat as reward",
            "Progress to treat on floor, then moving toy",
            "Practice until dog turns head away instantly on command"
          ]
        },
        {
          icon: "✋",
          title: "Command #2: 'Stay' (Hold Position)",
          description: "Dog must hold stay for 30+ seconds while distractions happen. Essential for controlled first meetings.",
          training_steps: [
            "Start with 5-second stays, gradually increase duration",
            "Add distractions: walk around dog, drop toy nearby",
            "Practice in different locations (not just at home)",
            "Goal: 60-second stay with movement around them"
          ]
        },
        {
          icon: "🎯",
          title: "Command #3: 'Come' (Reliable Recall)",
          description: "Dog must come immediately when called, even when distracted. Critical if dog starts to chase.",
          training_steps: [
            "Use high-value treats (chicken, cheese)",
            "Practice indoors first, then with mild distractions",
            "Never call dog to do something unpleasant (ruins recall)",
            "Goal: instant response even when excited"
          ]
        },
        {
          icon: "💺",
          title: "Commands #4-5: 'Sit' and 'Down'",
          description: "Basic impulse control. Dog should sit/down on first command and hold position.",
          training_steps: [
            "Practice both commands daily in various contexts",
            "Dog should sit automatically when greeting people",
            "Work on 'down-stay' for extended periods",
            "Goal: first-command compliance 90%+ of the time"
          ]
        }
      ],
      
      training_timeline: [
        "Week 1: 'Leave it' and 'sit' foundation (15 min daily)",
        "Week 2: Add 'stay' and 'come' (20 min daily)",
        "Week 3: Add distractions, practice 'down' (20 min daily)",
        "Week 4: Test all commands with high distractions (toys, people moving)"
      ]
    },
    
    training_resources: {
      title: "Training Help",
      options: [
        {
          icon: "👤",
          title: "Hire a Professional Trainer",
          description: "Fastest option. Look for CPDT-KA certified trainers. Cost: $50-150 per session. Usually 4-6 sessions needed.",
          when_to_choose: "If you've never trained a dog before or need faster results"
        },
        {
          icon: "📱",
          title: "Online Training Programs",
          description: "Self-paced video courses. Examples: Zak George's YouTube, Kikopup, or paid platforms like GoodPup.",
          when_to_choose: "If you're comfortable training on your own and want to save money"
        },
        {
          icon: "📚",
          title: "Group Training Classes",
          description: "Obedience classes at pet stores (Petco, PetSmart) or local training facilities. Usually 6-8 weeks.",
          when_to_choose: "Good for socialization + training, but slower timeline"
        }
      ]
    },
    
    testing_readiness: {
      title: "Is Your Dog Ready? Complete This Test",
      tests: [
        "✓ Dog sits on first command 9/10 times",
        "✓ Dog stays for 30+ seconds with you walking away",
        "✓ Dog comes immediately when called from across the room",
        "✓ Dog 'leaves it' when toy is thrown near them",
        "✓ Dog downs on command and holds position for 20+ seconds"
      ],
      pass_criteria: "Your dog must pass ALL five tests reliably before starting cat introduction. If any fail, continue training for another 1-2 weeks."
    },
    
    while_training: {
      title: "What To Do During This Training Period",
      steps: [
        "Keep dog and cat completely separated (different rooms/areas)",
        "Start scent swapping: rub towel on cat, let dog sniff (reward calm behavior)",
        "Feed dog on opposite side of door from cat's room",
        "Prepare environment: install baby gates, add cat vertical spaces",
        "Practice commands in every room where dog-cat meetings will happen"
      ]
    },
    
    layer3_detail: {
      title: "Why This Training Is Non-Negotiable",
      content: "Professional animal behaviorists agree: a dog who cannot obey basic commands poses an unacceptable risk to cats. During introductions, split-second responses matter. A dog who ignores 'leave it' or 'come' can injure or kill a cat in seconds. This isn't about being a 'perfect' dog — it's about having the minimum safety controls in place. The 2-4 weeks you invest in training could save your cat's life and prevent a traumatic incident that ends the relationship before it begins."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // HIGH-RISK INTRODUCTION (High Prey Drive)
  // ═══════════════════════════════════════════════════════════════
  
  "high_risk_introduction": {
    id: "high_risk_introduction",
    icon: "⚠️",
    title: "High-Risk Introduction Protocol",
    subtitle: "Your dog's prey drive requires intensive management — this will take 3-6 months",
    urgency: "recommend_vet",
    
    layer1_quick_action: {
      label: "CRITICAL SAFETY WARNING",
      text: "Your dog shows strong predatory instincts toward small animals. This makes cat introduction high-risk. Success requires intensive training, professional help, and possibly permanent management. Some high prey drive dogs can NEVER safely live with cats unsupervised."
    },
    
    reality_check: {
      title: "Important: Set Realistic Expectations",
      points: [
        "⏰ Timeline: 3-6 months minimum (vs 4-8 weeks for normal dogs)",
        "💰 Cost: Likely need professional trainer ($500-2000 total)",
        "👁️ Supervision: May need permanent supervision even after months of training",
        "🎯 Success Rate: Lower than average — some dogs never become fully trustworthy",
        "🏃 Your Commitment: Daily training sessions, constant vigilance, never let your guard down"
      ],
      honest_question: "Are you prepared for this level of commitment? If not, consider whether this is the right situation for both animals."
    },
    
    action_plan: {
      title: "Intensive Training Protocol for High Prey Drive Dogs",
      phase1: {
        title: "Phase 1: Impulse Control Boot Camp (4-6 weeks)",
        description: "Build foundation BEFORE cat ever sees dog",
        steps: [
          {
            icon: "🧠",
            title: "Step 1: Impulse Control Exercises (Daily)",
            activities: [
              "'It's Your Choice' game: Treats in open palm → dog must resist grabbing",
              "'Leave it' with moving objects: Roll ball past dog, reward for ignoring",
              "Door threshold training: Dog must sit-wait before going through doorways",
              "Food bowl patience: Dog must sit-stay while you place food bowl, then release",
              "Duration: 15-20 minutes daily, split into 2-3 sessions"
            ]
          },
          {
            icon: "🎾",
            title: "Step 2: Movement Desensitization",
            activities: [
              "Remote control toy cars/balls moving past dog",
              "Feather wand toys moving at dog's eye level",
              "Videos of cats playing (on tablet/TV)",
              "Goal: Dog can watch movement calmly without lunging/fixating",
              "Reward heavily for looking then looking AWAY"
            ]
          },
          {
            icon: "👀",
            title: "Step 3: 'Look at That' (LAT) Training",
            activities: [
              "When dog notices moving object → 'yes!' + treat",
              "Teaches: Seeing prey = rewards come from YOU, not from chasing",
              "Graduate to: Dog looks at trigger, then looks back at you for treat",
              "This is THE most important exercise for prey drive"
            ]
          }
        ]
      },
      
      phase2: {
        title: "Phase 2: Scent Introduction + Barrier Work (3-4 weeks)",
        description: "Cat and dog learn about each other safely",
        steps: [
          {
            icon: "👃",
            title: "Advanced Scent Work",
            activities: [
              "Cat's bedding placed near dog's food bowl during meals",
              "Rub cat's scent on dog's toys (associate cat smell with positive things)",
              "Walk dog past cat's room multiple times daily (reward calm behavior)",
              "Feed both pets on opposite sides of closed door"
            ]
          },
          {
            icon: "🚧",
            title: "Visual Contact Through Barriers",
            activities: [
              "Use extra-tall baby gates (36\"+ or stacked)",
              "First sessions: 15+ feet apart, 30 seconds only",
              "Dog on leash with professional-grade harness (not collar)",
              "Any sign of prey drive (staring, lunging, whining) → increase distance",
              "Goal: Dog can see cat and remain in 'down-stay' calmly"
            ],
            timeline: "Stay in this phase until dog shows ZERO interest in cat for multiple sessions"
          }
        ]
      },
      
      phase3: {
        title: "Phase 3: Controlled Face-to-Face (8-12 weeks)",
        description: "Direct interaction under maximum control",
        critical_setup: [
          "Dog MUST wear basket muzzle (Baskerville Ultra recommended)",
          "Two handlers required: one for dog, one to help cat escape if needed",
          "Drag leash on dog (allows quick grab if needed)",
          "Cat has multiple escape routes + vertical spaces",
          "Sessions in large, neutral space"
        ],
        steps: [
          {
            icon: "🥇",
            title: "First 10 Meetings: Muzzled Dog + Distance",
            protocol: [
              "Dog in basket muzzle, 12+ feet from cat",
              "Duration: 2-5 minutes maximum",
              "Heavy rewards for calm behavior (special treats through muzzle)",
              "If dog shows any predatory signals → end session immediately",
              "Gradually reduce distance ONLY if dog stays relaxed for multiple sessions"
            ]
          },
          {
            icon: "🎯",
            title: "Weeks 8-12: Supervised, Leashed Interaction",
            protocol: [
              "Still muzzled initially",
              "Eventually test without muzzle BUT dog on leash",
              "Never allow dog to follow/chase cat",
              "Practice obedience commands (sit, down, stay) with cat present",
              "End sessions while both animals are calm (don't wait for excitement)"
            ]
          }
        ]
      }
    },
    
    professional_help: {
      title: "When to Hire a Professional (Strongly Recommended)",
      scenarios: [
        "If dog has already lunged at cat during initial meetings",
        "If you've never trained a dog before",
        "If dog is over 50 lbs (larger dogs = higher injury risk)",
        "If dog is a breed with extreme prey drive (terriers, sighthounds, huskies)",
        "If you feel uncertain or overwhelmed at any point"
      ],
      who_to_hire: "Certified Professional Dog Trainer (CPDT-KA) with prey drive experience OR Veterinary Behaviorist (DACVB). Cost: $150-300 per session, typically need 6-10 sessions.",
      where_to_find: "IAABC.org (behaviorist directory), CCPDT.org (trainer directory)"
    },
    
    permanent_management: {
      title: "Reality: Some Dogs Never Become Fully Trustworthy",
      content: "Even with months of training, high prey drive dogs may always need supervision around cats. This means:",
      requirements: [
        "Baby gates remain permanent fixtures in your home",
        "Cat has dog-free 'safe wing' of house always",
        "You can NEVER leave them alone together — not even for 5 minutes",
        "When you leave house, they must be separated",
        "One mistake could be fatal for the cat"
      ],
      question: "Can you commit to this level of management for the dog's lifetime (10-15 years)? If this sounds exhausting, it's okay to acknowledge this may not be the right fit."
    },
    
    alternative_solutions: {
      title: "If This Feels Overwhelming",
      options: [
        {
          icon: "🏠",
          title: "Permanent Separation in Home",
          description: "Dog and cat live in separate areas with baby gates. Cat has upstairs, dog has downstairs. Less stress than constant supervision."
        },
        {
          icon: "❤️",
          title: "Consider Rehoming One Pet",
          description: "Sometimes the most loving decision is to find one pet a better-suited home. Dog goes to no-cat household, or cat goes to dog-free home."
        },
        {
          icon: "⏸️",
          title: "Wait and Train More",
          description: "If dog is young, consider waiting 6-12 months while working with trainer to reduce prey drive before adding a cat."
        }
      ]
    },
    
    layer3_detail: {
      title: "Breed-Specific Considerations",
      breeds: {
        highest_risk: {
          title: "Highest Risk Breeds (Extremely Strong Prey Drive)",
          list: [
            "Terriers (Jack Russell, Rat Terrier, Cairn) - bred to kill small animals",
            "Sighthounds (Greyhounds, Whippets, Italian Greyhounds) - chase instinct",
            "Huskies and Malamutes - high prey drive, independent",
            "Cattle Dogs and Heelers - intense herding/chase behavior"
          ],
          note: "These breeds often cannot be fully trusted with cats even after extensive training"
        },
        moderate_risk: {
          title: "Moderate Risk (Manageable with Training)",
          list: [
            "Herding breeds (Border Collies, Aussies) - controllable with training",
            "Sporting breeds (Pointers, Setters) - biddable but have chase instinct",
            "Beagles and Hounds - prey drive varies by individual"
          ]
        },
        lower_risk: {
          title: "Lower Risk (Better Success Rate)",
          list: [
            "Golden Retrievers, Labrador Retrievers - gentle, trainable",
            "Cavalier King Charles Spaniels - low prey drive",
            "Bichon Frise, Maltese - small, low prey drive",
            "Bulldogs, Basset Hounds - low energy, low prey drive"
          ]
        }
      }
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // STANDARD INTRODUCTION PROTOCOL - Planning Phase
  // ═══════════════════════════════════════════════════════════════
  
  "standard_planning_phase": {
    id: "standard_planning_phase",
    icon: "📋",
    title: "Perfect! Pre-Introduction Setup Protocol",
    subtitle: "You're in the ideal position — prepare BEFORE bringing the new pet home",
    urgency: "none",
    
    layer1_quick_action: {
      label: "YOUR ADVANTAGE",
      text: "Starting before the pets meet gives you maximum control. Use the next 1-2 weeks to set up your environment correctly. Proper preparation makes the introduction 3x more likely to succeed."
    },
    
    timeline_overview: {
      title: "Your Complete Timeline (4-8 Weeks Total)",
      phases: [
        "🛠️ **NOW - Before Pet Arrives:** Environment prep (1-2 weeks)",
        "👃 **Weeks 1-2:** Scent swapping + complete separation",
        "👀 **Weeks 2-3:** Visual contact through barriers",
        "🤝 **Weeks 3-5:** Controlled face-to-face meetings (leashed dog)",
        "🆓 **Weeks 5-8:** Supervised off-leash time",
        "✅ **Week 8+:** Gradually increase unsupervised time"
      ]
    },
    
    action_plan: {
      title: "Pre-Arrival Setup Checklist (Complete Before New Pet Arrives)",
      
      section1: {
        title: "🏠 Step 1: Create Cat Safe Room (ESSENTIAL)",
        description: "Cat needs a room where dog CANNOT enter — this is non-negotiable for the first 2-4 weeks",
        requirements: [
          {
            icon: "🚪",
            title: "Choose the Right Room",
            checklist: [
              "Bedroom, office, or spare room that can be fully closed",
              "Not a bathroom (cat needs more space)",
              "Not a high-traffic area",
              "Room should be quiet and calm"
            ]
          },
          {
            icon: "📦",
            title: "Set Up Cat's Safe Room",
            items: [
              "Litter box in corner (far from food)",
              "Food and water bowls (elevated or on furniture)",
              "Multiple hiding spots (cardboard boxes, cat cave, under bed)",
              "Vertical spaces: cat tree OR shelves OR cleared tall dresser",
              "Toys and enrichment",
              "Comfortable bedding",
              "Window access if possible (mental stimulation)"
            ]
          },
          {
            icon: "🔒",
            title: "Make It Secure",
            checklist: [
              "Door must latch securely (not just pushed closed)",
              "Check for gaps under door (dog should not be able to push paws under)",
              "Consider door sweep if gap is large",
              "If door doesn't latch well, install a hook-and-eye latch"
            ]
          }
        ]
      },
      
      section2: {
        title: "🪜 Step 2: Add Vertical Territory Throughout Home",
        description: "Cats need to get UP HIGH away from dogs — this is critical for safety and stress reduction",
        why: "Cats feel safest when they can observe from above. Vertical escape routes prevent cat from feeling trapped and reduce dog's ability to corner cat.",
        shopping_list: [
          {
            icon: "🌳",
            title: "Cat Trees",
            details: "Need at least 2-3 throughout home. Must be TALL (5-6 feet minimum) and STABLE. Place in living room, dog's main area, and any room where they'll interact.",
            budget: "$50-150 each"
          },
          {
            icon: "📚",
            title: "Wall-Mounted Shelves",
            details: "Install cat shelves at 5-6 feet high. Create 'cat highways' along walls so cat can move around without touching floor.",
            budget: "$30-80 for set"
          },
          {
            icon: "🪑",
            title: "Rearrange Furniture",
            details: "Push tall bookcases, dressers near walls so cat can jump up. Create clear jumping paths from furniture to furniture.",
            budget: "Free"
          }
        ]
      },
      
      section3: {
        title: "🚧 Step 3: Install Baby Gates (Critical Safety Tool)",
        description: "Baby gates allow visual contact while maintaining physical separation",
        requirements: [
          {
            icon: "📏",
            title: "Buy the Right Gates",
            specs: [
              "Height: 36 inches MINIMUM (dogs can jump lower gates)",
              "Or stack two standard 29\" gates",
              "Pressure-mounted OR hardware-mounted (hardware is more secure)",
              "Wide enough for your doorways",
              "Openings small enough dog can't squeeze through"
            ],
            where_to_buy: "Amazon, pet stores, or hardware stores. Budget: $40-100 per gate."
          },
          {
            icon: "📍",
            title: "Where to Install",
            locations: [
              "Cat's safe room doorway (primary gate)",
              "Hallway to create cat-only zones",
              "Stairway (if multi-level home) to give cat dog-free upstairs",
              "Any doorway you want to use for barrier training"
            ]
          }
        ],
        pro_tip: "Some cats can jump baby gates. If your cat is athletic, you may need ceiling-height barriers or keep using closed doors during initial phases."
      },
      
      section4: {
        title: "🍽️ Step 4: Separate Resource Zones",
        description: "Cat and dog must have separate areas for eating, drinking, and bathroom",
        setup: [
          {
            icon: "🥣",
            title: "Feeding Stations",
            cat: "Feed cat on elevated surfaces (counter, cat tree platform) OR in cat's safe room. Dog should never have access to cat food.",
            dog: "Feed dog in their own area, away from cat's spaces.",
            why: "Resource guarding can trigger aggression. Keep food completely separate."
          },
          {
            icon: "🚽",
            title: "Litter Boxes",
            requirements: [
              "Place in dog-free zones (behind baby gate or in cat's room)",
              "Never let dog access litter box (health risk + stresses cat)",
              "Have 2+ litter boxes in different locations",
              "Consider covered boxes if dog is nosy (but some cats won't use them)"
            ]
          },
          {
            icon: "💧",
            title: "Water Bowls",
            tip: "Elevate cat's water or place in cat-only areas. Dogs often contaminate shared water bowls."
          }
        ]
      },
      
      section5: {
        title: "🛒 Step 5: Gather Supplies",
        description: "Shopping list for successful introduction",
        essential_supplies: [
          "✓ Baby gates (2-3 minimum)",
          "✓ Cat tree (5+ feet tall, stable)",
          "✓ Wall shelves or cat furniture",
          "✓ High-value dog treats (for training)",
          "✓ Cat treats (for positive associations)",
          "✓ 6-foot dog leash (for controlled meetings)",
          "✓ Dog harness (more control than collar)",
          "✓ Feliway diffuser (calming pheromone for cat - optional but helpful)",
          "✓ Adaptil diffuser (calming pheromone for dog - optional)",
          "✓ Clicker for dog training (optional but useful)",
          "✓ Puzzle feeders for both pets (mental stimulation during separation)"
        ],
        total_budget: "Expect to spend $200-500 on setup, depending on what you already have."
      }
    },
    
    mental_preparation: {
      title: "Mental Prep: What to Expect",
      realistic_expectations: [
        "⏰ **Timeline:** 4-8 weeks for safe cohabitation, sometimes longer",
        "📉 **Setbacks:** You may need to backtrack phases if things move too fast",
        "👁️ **Supervision:** Expect to supervise 100% for first 2-3 months",
        "😰 **Stress:** Both pets will be stressed initially — this is normal",
        "🎯 **Goal:** They don't need to be friends — peaceful coexistence is success"
      ]
    },
    
    day_of_arrival: {
      title: "When New Pet Arrives Home",
      if_bringing_cat: [
        "Bring cat directly to their safe room",
        "Don't let dog see/meet cat yet",
        "Keep cat in safe room for 2-4 days to settle",
        "Dog stays in rest of house",
        "Start scent swapping after 24-48 hours"
      ],
      if_bringing_dog: [
        "Cat should already be secured in safe room before dog enters home",
        "Let dog explore house on leash first",
        "Keep dog away from cat's room door initially",
        "After dog settles (a few hours), begin scent swapping protocol"
      ]
    },
    
    next_steps: {
      title: "After Setup Is Complete",
      instructions: "Once your environment is fully prepared and the new pet is home, follow Phase 1: Scent Swapping protocol (detailed below)."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // STANDARD INTRODUCTION - Currently Separated
  // ═══════════════════════════════════════════════════════════════
  
  "standard_separated": {
    id: "standard_separated",
    icon: "👃",
    title: "Phase 1: Scent Swapping Protocol",
    subtitle: "Both pets are home and separated — now build positive associations",
    urgency: "none",
    
    layer1_quick_action: {
      label: "WHERE YOU ARE NOW",
      text: "Perfect setup! Both pets are safely separated. This phase typically lasts 1-2 weeks. Your goal: help them learn each other's scent and associate it with positive experiences (food!) before they ever see each other."
    },
    
    timeline: {
      current_phase: "Phase 1: Scent Swapping (Duration: 1-2 weeks)",
      next_phase: "Phase 2: Visual contact through barriers (Weeks 2-3)"
    },
    
    action_plan: {
      title: "Daily Scent Swapping Routine (Do ALL of These)",
      
      activity1: {
        icon: "🧦",
        title: "1. Bedding Exchange (Do Daily)",
        protocol: [
          "Rub a small towel or sock on cat (especially cheeks and body)",
          "Place cat-scented towel in dog's bed or near their food bowl",
          "Let dog sniff freely — reward calm investigation with treats",
          "Repeat in reverse: rub towel on dog, place in cat's room",
          "Cat will sniff and investigate — normal behavior"
        ],
        why: "This teaches both animals that the other's scent = good things (treats/food). Builds positive association before visual contact."
      },
      
      activity2: {
        icon: "🍽️",
        title: "2. Feeding on Opposite Sides of Door (TWICE DAILY)",
        protocol: [
          "Place cat's food bowl inside safe room, close to door",
          "Place dog's food bowl outside safe room, close to door (3-4 feet away initially)",
          "Feed both pets at same time",
          "They'll hear/smell each other while eating (positive experience)",
          "Gradually move bowls closer to door over days"
        ],
        goal: "Strongest possible positive association. Each pet learns: other pet's presence = mealtime (best thing ever).",
        progression: "Start 4-5 feet from door, gradually move to 1 foot from door by end of week."
      },
      
      activity3: {
        icon: "🔄",
        title: "3. Room Swapping (Do 1-2x Daily for 20-30 min)",
        protocol: [
          "Put dog in secured area (crate, outside, or different room)",
          "Let cat out to explore house and investigate dog's spaces",
          "Cat will sniff dog's bed, toys, areas — this is scent investigation",
          "After 20-30 minutes, return cat to safe room",
          "Immediately let dog out to investigate house",
          "Dog will smell cat's scent in areas they just explored"
        ],
        why: "They learn about each other without stress of face-to-face. Builds confidence. Cat gets mental stimulation outside safe room."
      },
      
      activity4: {
        icon: "🎾",
        title: "4. Toy Exchange (Optional but Helpful)",
        protocol: [
          "Give cat a toy to play with",
          "After cat plays with it, give toy to dog (has cat's scent)",
          "Reward dog for calm sniffing",
          "Do reverse with dog's toys"
        ]
      }
    },
    
    what_to_watch_for: {
      title: "Monitoring Progress: What's Normal vs. Concerning",
      good_signs: [
        "✅ Both pets eating normally near the door",
        "✅ Showing curiosity about other pet's scent (sniffing, investigating)",
        "✅ Relaxed body language when smelling scent",
        "✅ Dog can be near cat's door without whining/fixating",
        "✅ Cat is confident exploring during room swaps (not hiding entire time)"
      ],
      concerning_signs: [
        "⚠️ Either pet refusing to eat near door (too stressed)",
        "⚠️ Dog barking, whining, or scratching at cat's door obsessively",
        "⚠️ Cat hiding constantly, not eating, or showing extreme fear",
        "⚠️ Dog showing intense prey drive signals (intense staring, trying to break through door)"
      ],
      if_concerning: "Slow down. Increase distance between feeding bowls. Spend more time in this phase (2-3 weeks instead of 1-2). Don't rush to next phase."
    },
    
    dog_training_during_phase: {
      title: "Continue Dog Training (ESSENTIAL)",
      commands_to_practice: [
        "Practice 'leave it' command daily with toys",
        "Practice 'stay' for increasing durations (work up to 60 seconds)",
        "Practice 'come' recall from different rooms",
        "Practice all commands in different locations",
        "Reward heavily for calmness near cat's door"
      ],
      goal: "Dog must be 100% reliable with commands before Phase 3 (face-to-face meetings)."
    },
    
    environment_check: {
      title: "Confirm Environment Setup",
      checklist: [
        "☑ Cat safe room is fully stocked (food, water, litter, toys, hiding spots)",
        "☑ Vertical escape routes installed in main living areas",
        "☑ Baby gates purchased and ready to install",
        "☑ Cat's resources (food, litter) are in dog-free zones",
        "☑ Dog harness and 6-foot leash ready for next phase"
      ]
    },
    
    when_to_advance: {
      title: "Ready for Phase 2? Check These Criteria",
      requirements: [
        "✓ Both pets eating confidently near door for 3+ days",
        "✓ Dog shows calm interest (no obsessive barking or scratching)",
        "✓ Cat is relaxed during room swaps (not hiding entire time)",
        "✓ Both pets investigate other's scent calmly",
        "✓ At least 7-10 days have passed in this phase",
        "✓ Dog responds reliably to 'sit,' 'stay,' 'leave it' commands"
      ],
      if_not_ready: "Don't rush! Stay in Phase 1 for another week. Gradual progression = long-term success."
    },
    
    next_phase_preview: {
      title: "What's Next: Phase 2 (Visual Contact)",
      description: "Once both pets are comfortable with scent, you'll install a baby gate and allow them to SEE each other for the first time through the barrier. This adds a new level of stimulation, so preparation is key."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // STANDARD INTRODUCTION - Visual Through Barrier
  // ═══════════════════════════════════════════════════════════════
  
  "standard_visual_barrier": {
    id: "standard_visual_barrier",
    icon: "👀",
    title: "Phase 2: Visual Contact Through Barrier",
    subtitle: "They've seen each other through a gate — now build calm coexistence",
    urgency: "none",
    
    layer1_quick_action: {
      label: "WHERE YOU ARE NOW",
      text: "Great progress! Scent swapping is complete. Now it's time for visual introductions. Duration: 1-2 weeks. Goal: Both animals can see each other through a barrier and remain calm. This is a critical phase — don't rush it."
    },
    
    timeline: {
      current_phase: "Phase 2: Visual Through Barrier (Duration: 1-2 weeks)",
      next_phase: "Phase 3: Face-to-face on leash (Weeks 3-5)"
    },
    
    action_plan: {
      title: "Barrier Introduction Protocol",
      
      setup: {
        icon: "🚧",
        title: "Initial Setup (Do This Before First Visual)",
        requirements: [
          "Install baby gate in cat's safe room doorway",
          "Gate must be 36\"+ tall (or two stacked gates)",
          "Gate must be secure (cat cannot squeeze through, dog cannot knock down)",
          "Have dog's leash and harness ready",
          "Have high-value treats for both pets ready",
          "Ensure cat has vertical escape route in safe room (cat tree)"
        ]
      },
      
      session1: {
        icon: "1️⃣",
        title: "First Visual Session (Start Here)",
        protocol: [
          "Dog on leash, held by handler 10-15 feet away from gate",
          "Open door so gate is visible (cat can see dog through bars)",
          "Duration: 30 seconds to 1 minute ONLY",
          "Watch body language intensely (see below)",
          "Reward both pets with treats for calm behavior",
          "End session, close door, remove dog"
        ],
        key_rule: "Keep sessions SHORT. Better to end while both are calm than wait until excitement/fear escalates.",
        frequency: "2-3 sessions per day, spaced several hours apart"
      },
      
      body_language_guide: {
        title: "Critical: Reading Body Language",
        dog_signals: {
          good: [
            "✅ Sitting or lying down",
            "✅ Relaxed body, soft eyes",
            "✅ Looking at cat briefly, then looking away",
            "✅ Accepting treats easily",
            "✅ Responding to your commands"
          ],
          concerning: [
            "⚠️ Intense staring (fixating on cat without looking away)",
            "⚠️ Tense body, leaning forward",
            "⚠️ Whining, crying, or barking",
            "⚠️ Pulling toward gate",
            "⚠️ Ignoring treats (too aroused)"
          ],
          dangerous: [
            "❌ Lunging or trying to get through gate",
            "❌ Growling or aggressive barking",
            "❌ 'Prey stare' (locked eyes, completely focused)",
            "❌ Trying to jump over/knock down gate"
          ]
        },
        cat_signals: {
          good: [
            "✅ Watching dog calmly from distance",
            "✅ Sitting or lying in relaxed position",
            "✅ Ears forward (curious)",
            "✅ Eating treats",
            "✅ May hiss once or twice (normal boundary-setting)"
          ],
          concerning: [
            "⚠️ Puffed tail or arched back",
            "⚠️ Ears flat against head",
            "⚠️ Hiding immediately when dog appears",
            "⚠️ Refusing to come near gate",
            "⚠️ Continuous hissing or growling"
          ],
          fearful: [
            "❌ Cowering in corner, won't move",
            "❌ Pupils fully dilated, terrified expression",
            "❌ Trying to escape room (jumping at door)",
            "❌ Not eating or using litter box"
          ]
        },
        if_concerning_or_dangerous: "STOP. Increase distance. Backtrack to scent swapping for another week. Consider professional help if behavior doesn't improve."
      },
      
      progression: {
        icon: "📈",
        title: "How to Progress Over Days/Weeks",
        week1: {
          title: "Days 1-3: Building Tolerance",
          protocol: [
            "Keep distance at 10-15 feet",
            "Sessions stay 30 seconds - 1 minute",
            "3-4 sessions per day",
            "Reward heavily for ANY calm behavior"
          ]
        },
        week2: {
          title: "Days 4-7: Decreasing Distance",
          protocol: [
            "If both animals calm, gradually move dog closer to gate",
            "Reduce distance by 2-3 feet every 2 days",
            "Goal: Dog can sit 3-5 feet from gate calmly",
            "Extend session length to 2-5 minutes"
          ]
        },
        week3: {
          title: "Days 8-14: Extended Visual Contact",
          protocol: [
            "Dog can be right at gate (but still on leash)",
            "Sessions last 5-10 minutes",
            "Practice obedience: dog sits, downs, stays with cat visible",
            "Feed both pets on opposite sides of gate during some sessions"
          ]
        }
      },
      
      feeding_through_barrier: {
        icon: "🍽️",
        title: "Feeding Sessions (Powerful Tool)",
        how_to: [
          "Place cat's food bowl 3-4 feet inside room (visible through gate)",
          "Place dog's food bowl 3-4 feet outside gate",
          "Feed both at same time",
          "They eat while seeing each other = strongest positive association"
        ],
        progression: "Gradually move bowls closer to gate over days. Goal: Both eating 1-2 feet from gate by end of Phase 2."
      },
      
      training_exercises: {
        icon: "🎓",
        title: "Obedience Practice with Cat Visible",
        exercises: [
          "'Sit' and 'stay' while cat is visible through gate",
          "'Down' position while cat walks around room",
          "'Leave it' when cat approaches gate",
          "'Look at that' (LAT): Dog looks at cat → 'yes!' + treat → dog looks back at you",
          "Practice recall: Call dog away from gate, reward heavily"
        ],
        goal: "Dog learns: being near cat = training time, not play/chase time."
      }
    },
    
    troubleshooting: {
      title: "Common Problems & Solutions",
      problem1: {
        issue: "Dog barks or whines at gate constantly",
        solution: [
          "Increase distance — you moved too close too fast",
          "Shorten session length",
          "Reward only quiet behavior (ignore whining)",
          "Practice 'quiet' command away from cat first",
          "May need another week of scent swapping"
        ]
      },
      problem2: {
        issue: "Cat hides and won't come out when dog is at gate",
        solution: [
          "Let cat set the pace — don't force interaction",
          "Use high-value treats to lure cat closer (tuna, chicken)",
          "Increase distance — dog might be too close",
          "Consider Feliway diffuser for cat's room",
          "Cat needs more time; this is normal for shy cats"
        ]
      },
      problem3: {
        issue: "Dog fixates on cat (intense staring, won't respond to commands)",
        solution: [
          "This is prey drive — concerning sign",
          "Immediately increase distance",
          "Work on 'leave it' and 'look at that' training separately",
          "Do NOT advance to next phase until dog can look away calmly",
          "Consider professional trainer if fixation continues"
        ]
      },
      problem4: {
        issue: "Cat tries to swat at dog through gate",
        solution: [
          "This is normal boundary-setting IF cat is not terrified",
          "Continue as long as cat seems confident (not fearful)",
          "Keep dog out of swatting range",
          "Reward cat for calm observation (not swatting)"
        ]
      }
    },
    
    when_to_advance: {
      title: "Ready for Phase 3? (Face-to-Face Meetings) Check These",
      requirements: [
        "✓ Dog can sit/stay calmly within 3-5 feet of gate for 5+ minutes",
        "✓ Dog responds to commands ('sit,' 'leave it,' 'come') with cat visible",
        "✓ Cat approaches gate voluntarily (not hiding constantly)",
        "✓ Both pets eating comfortably near gate",
        "✓ No aggressive displays from either pet for 3-5 consecutive days",
        "✓ At least 1-2 weeks spent in this phase"
      ],
      if_not_ready: "Stay in Phase 2 longer! This phase can take 2-3 weeks for some pairs. Patience now = success later."
    },
    
    next_phase_preview: {
      title: "What's Next: Phase 3 (Face-to-Face on Leash)",
      description: "Once both animals are comfortable with visual contact through the barrier, you'll remove the gate and allow direct interaction — but dog stays on leash with you controlling all movement. This is where training really matters."
    }
  },

  // Add more solution scenarios as needed (face-to-face meetings, living together, backtracking, etc.)
  // For brevity, I'll add a few more key scenarios:

  "standard_face_to_face": {
    id: "standard_face_to_face",
    icon: "🤝",
    title: "Phase 3: Controlled Face-to-Face Meetings",
    subtitle: "Direct interaction with dog on leash — this is the critical trust-building phase",
    urgency: "none",
    
    layer1_quick_action: {
      label: "WHERE YOU ARE NOW",
      text: "Excellent progress! Both pets are calm through barriers. Now for direct meetings. Duration: 2-4 weeks. Dog MUST stay on leash. Goal: Dog learns to ignore cat, cat builds confidence moving around dog."
    },
    
    timeline: {
      current_phase: "Phase 3: Face-to-Face Leashed (Duration: 2-4 weeks)",
      next_phase: "Phase 4: Off-leash supervised (Weeks 5-8)"
    },
    
    action_plan: {
      title: "Leashed Meeting Protocol",
      
      critical_setup: {
        icon: "⚙️",
        title: "Before First Meeting - Essential Setup",
        requirements: [
          "Dog on 6-foot leash + harness (harness gives you better control)",
          "Helper to handle dog (NOT you) — you need to be free to help cat if needed",
          "Meet in neutral space (NOT cat's safe room) — living room or large bedroom",
          "Cat free to move, vertical escapes available (cat tree, furniture)",
          "High-value treats for both pets",
          "Plan session for when dog is slightly tired (after walk is ideal)"
        ],
        never: [
          "Never force cat to approach",
          "Never let leash go slack (always maintain control)",
          "Never trap cat in corner",
          "Never let dog chase, even if it seems 'playful'"
        ]
      },
      
      session1: {
        icon: "1️⃣",
        title: "First Face-to-Face Meeting",
        protocol: [
          "Cat already in room before dog enters",
          "Handler brings dog in calmly on leash",
          "Dog sits 10+ feet away from cat",
          "Let both animals see each other freely",
          "Duration: 2-5 minutes maximum",
          "Reward dog for calm behavior (looking at cat then looking away)",
          "Reward cat for staying in room (even if just watching)",
          "End session BEFORE either animal gets too excited/stressed",
          "Remove dog, return to separate areas"
        ],
        success: "Neither animal panics, both accept treats, session ends calmly"
      },
      
      body_language: {
        title: "What to Watch For",
        stop_immediately: [
          "❌ Dog lunges toward cat",
          "❌ Dog pulls hard on leash trying to reach cat",
          "❌ Dog barks aggressively or growls",
          "❌ Cat shows extreme fear (hiding, cowering, trying to escape)",
          "❌ Cat attacks dog (more than warning swipe)"
        ],
        proceed_carefully: [
          "⚠️ Dog is overly excited (jumping, whining)",
          "⚠️ Dog stares intensely at cat",
          "⚠️ Cat hisses or swats but holds ground",
          "⚠️ Cat stays on high perch entire time (won't come down)"
        ],
        good_progress: [
          "✅ Dog can sit/lie down while cat is in room",
          "✅ Dog glances at cat but doesn't fixate",
          "✅ Cat explores room (doesn't just hide)",
          "✅ Both pets accept treats",
          "✅ Cat might approach slowly to investigate"
        ]
      },
      
      progression_weeks: {
        week1: {
          title: "Week 1: Building Basic Tolerance",
          sessions: "2-3 per day, 2-5 minutes each",
          goals: [
            "Dog can be in same room without reacting strongly",
            "Cat doesn't immediately flee or hide",
            "Both remain calm enough to accept treats"
          ],
          distance: "Maintain 8-10 feet distance",
          training: "Practice 'sit,' 'down,' 'stay' with cat present"
        },
        week2: {
          title: "Week 2: Closer Proximity",
          sessions: "2-3 per day, 5-10 minutes each",
          goals: [
            "Gradually decrease distance to 4-6 feet (if both calm)",
            "Dog can hold 'down-stay' while cat walks around",
            "Cat comfortable moving around room (not glued to one spot)"
          ],
          training: "'Leave it' when cat approaches, 'look at that' (reward for glancing at cat calmly)"
        },
        week3: {
          title: "Week 3: Extended Interaction",
          sessions: "2-3 per day, 10-20 minutes each",
          goals: [
            "Dog can be 2-3 feet from cat without reacting",
            "Cat may approach dog to sniff (allow if dog stays calm)",
            "Both animals can be relaxed (dog lying down, cat grooming)"
          ],
          training: "Practice all commands with cat moving nearby"
        }
      },
      
      key_training: {
        icon: "🎯",
        title: "'Look at That' (LAT) - Most Important Exercise",
        protocol: [
          "When dog notices cat → immediately say 'yes!' + give treat",
          "Dog learns: seeing cat = treat comes from YOU",
          "Repeat every time dog looks at cat calmly",
          "Goal: dog looks at cat, then immediately looks back at you for treat",
          "This redirects attention from cat to you"
        ],
        why: "This is THE technique that teaches dogs to ignore cats. It breaks the instinct to chase by making YOU more interesting than the cat."
      },
      
      feeding_together: {
        icon: "🍽️",
        title: "Feeding in Same Room (Powerful Tool)",
        protocol: [
          "Start with bowls 8-10 feet apart",
          "Cat's bowl on elevated surface or cat tree",
          "Dog's bowl on floor, dog on leash during meal",
          "Both eat at same time",
          "Gradually decrease distance over days (as comfortable)"
        ],
        goal: "Both eating within 3-4 feet of each other by end of Phase 3"
      }
    },
    
    red_flags: {
      title: "When to Backtrack",
      scenarios: [
        "Dog lunged at cat during session → Go back to barrier training for 1-2 weeks",
        "Cat is terrified, won't come out of hiding after multiple sessions → Slow down progression",
        "Dog won't respond to commands when cat is present → More training needed",
        "Any injury occurs → Separate immediately, possibly seek professional help"
      ]
    },
    
    when_to_advance: {
      title: "Ready for Phase 4? (Off-Leash Supervised)",
      requirements: [
        "✓ Dog consistently ignores cat (doesn't stare, follow, or fixate)",
        "✓ Dog reliably responds to all commands with cat present",
        "✓ Cat is confident, moves freely around dog",
        "✓ Both can be in same room for 20+ minutes calmly",
        "✓ No concerning incidents for 1+ week",
        "✓ Both eating comfortably near each other",
        "✓ At least 2-3 weeks spent in this phase"
      ]
    }
  },

  "already_living_together": {
    id: "already_living_together",
    icon: "🏠",
    title: "Improving Existing Dog-Cat Relationship",
    subtitle: "They're already together, but you want a better dynamic",
    urgency: "none",
    
    layer1_quick_action: {
      label: "ASSESSMENT NEEDED",
      text: "Since they're already living together, first we need to assess if the current relationship is safe or if intervention is needed. Answer: Are there signs of stress, bullying, or fear?"
    },
    
    assessment: {
      title: "Current Relationship Assessment",
      healthy_coexistence: [
        "✅ Both pets eating and using litter box normally",
        "✅ Cat moves freely throughout home (not hiding constantly)",
        "✅ Dog ignores cat most of the time",
        "✅ Cat has vertical escape routes and uses them",
        "✅ No injuries or aggressive incidents",
        "✅ Both pets seem relaxed in each other's presence"
      ],
      concerning_signs: [
        "⚠️ Dog follows cat constantly or stares intensely",
        "⚠️ Cat is hiding more than usual",
        "⚠️ Dog blocks cat's access to food, water, or litter box",
        "⚠️ Cat has stopped eating or using litter box reliably",
        "⚠️ Dog barks at or chases cat frequently",
        "⚠️ Cat seems stressed (overgrooming, dilated pupils)"
      ],
      dangerous_situation: [
        "❌ Dog has injured cat (even minor scratches)",
        "❌ Dog chases cat aggressively",
        "❌ Cat is terrified, won't come out of hiding",
        "❌ Dog shows predatory behavior (stalking, intense fixation)",
        "❌ Fights or near-misses happening regularly"
      ]
    },
    
    if_dangerous: {
      title: "If Dangerous Signs Present: SEPARATE IMMEDIATELY",
      protocol: "You need to completely separate them and restart the introduction protocol from Phase 1. This isn't a failure — it means they were introduced too quickly initially. Follow the full 8-week protocol starting with scent swapping."
    },
    
    if_concerning: {
      title: "If Concerning Signs Present: Intervention Needed",
      action_plan: [
        {
          icon: "🚧",
          title: "Add More Structure",
          steps: [
            "Install baby gates to create cat-safe zones",
            "Add more vertical territory (cat trees, shelves)",
            "Separate during high-stress times (feeding, when you leave)",
            "Supervise all interactions for next 2-4 weeks"
          ]
        },
        {
          icon: "🎓",
          title: "Train Dog's Impulse Control",
          steps: [
            "Practice 'leave it' daily",
            "Reward dog heavily for ignoring cat",
            "Interrupt any chasing or stalking immediately",
            "Create 'go to your bed' command for when dog gets too interested"
          ]
        },
        {
          icon: "🍽️",
          title: "Protect Cat's Resources",
          steps: [
            "Feed cat on elevated surfaces or separate room",
            "Move litter boxes to dog-free zones",
            "Ensure cat has water sources dog can't access",
            "Never let dog eat cat's food or bother litter box"
          ]
        }
      ]
    },
    
    if_healthy: {
      title: "If Relationship Is Already Healthy: Optimization Tips",
      improvements: [
        {
          icon: "🏃",
          title: "Increase Cat's Confidence",
          tips: [
            "Add more vertical territory",
            "Play with cat daily (wand toys) to build confidence",
            "Create 'cat highways' along walls using shelves",
            "Reward cat for being in same room as dog"
          ]
        },
        {
          icon: "🐕",
          title: "Improve Dog's Manners",
          tips: [
            "Continue obedience training",
            "Reward dog for calm behavior around cat",
            "Teach 'leave it' if not already reliable",
            "Ensure dog gets enough exercise (tired dog = calmer dog)"
          ]
        },
        {
          icon: "❤️",
          title: "Build Positive Associations",
          tips: [
            "Feed both pets in same room (separate bowls)",
            "Give both treats when they're near each other",
            "Play with both simultaneously (if possible)",
            "Create positive shared experiences"
          ]
        }
      ]
    }
  },

  "backtrack_after_incident": {
    id: "backtrack_after_incident",
    icon: "⏮️",
    title: "Recovery Protocol After Bad Encounter",
    subtitle: "They had a fight or scary incident — here's how to rebuild trust",
    urgency: "vet_required",
    
    layer1_quick_action: {
      label: "SEPARATE IMMEDIATELY",
      text: "After any aggressive incident, separate pets completely. Check both for injuries. Now you need to backtrack to earlier phases and rebuild their relationship more slowly. Don't feel discouraged — this is recoverable."
    },
    
    immediate_steps: {
      title: "First 24-48 Hours After Incident",
      actions: [
        {
          icon: "🏥",
          title: "Check for Injuries",
          protocol: [
            "Examine both pets carefully for scratches, bites, or punctures",
            "Even small wounds can become infected",
            "If ANY injury present → vet visit within 24 hours",
            "Watch for limping, hiding, or behavior changes (can indicate hidden injury)"
          ]
        },
        {
          icon: "🚪",
          title: "Complete Separation",
          protocol: [
            "Put cat in safe room with all resources",
            "Dog stays in rest of house",
            "No visual or physical contact for at least 3-7 days",
            "Both pets need time to decompress and forget the incident"
          ]
        },
        {
          icon: "🧠",
          title: "Assess What Went Wrong",
          questions: [
            "What triggered the incident? (chase, resource guarding, surprise encounter?)",
            "Was dog off-leash when shouldn't have been?",
            "Did you skip phases or rush the introduction?",
            "Does dog have poor impulse control?",
            "Was cat cornered with no escape route?"
          ]
        }
      ]
    },
    
    restart_protocol: {
      title: "Restarting Introduction Protocol",
      phase: "Go back to Phase 1 (Scent Swapping) regardless of where you were",
      timeline: "Expect this restart to take 6-10 weeks minimum — longer than first attempt",
      
      why_start_over: "The incident created a negative association. Cat is now afraid; dog may have learned chasing is fun. You need to rebuild positive associations from scratch.",
      
      steps: [
        {
          phase: "Week 1-2: Scent Swapping Only",
          protocol: "No visual contact. Focus on rebuilding positive associations through feeding near door, bedding swaps, room rotations."
        },
        {
          phase: "Week 3-4: Visual Through Barrier",
          protocol: "Install baby gate. Start with 15+ feet distance. Even shorter sessions than first time (30 seconds). Progress VERY slowly."
        },
        {
          phase: "Week 5-8: Controlled Face-to-Face",
          protocol: "Dog on leash with professional trainer if possible. Extra vigilance. Stop at first sign of arousal."
        },
        {
          phase: "Week 8-12: Supervised Off-Leash",
          protocol: "Only after WEEKS of perfect leashed meetings. Supervise 100% of time."
        }
      ]
    },
    
    extra_precautions: {
      title: "Additional Safety Measures After Incident",
      measures: [
        "Consider muzzle training dog (basket muzzle) for early face-to-face sessions",
        "Hire professional trainer or behaviorist (strongly recommended after incident)",
        "Install multiple baby gates throughout home",
        "Never leave them together unsupervised for first 3-6 months",
        "Have 'emergency separation' plan (know how to quickly separate if needed)",
        "Keep slip leash or drag leash on dog during supervised time"
      ]
    },
    
    when_to_give_up: {
      title: "When to Consider This Isn't Working",
      signs: [
        "Multiple aggressive incidents even with professional help",
        "Dog shows intense predatory behavior that can't be trained away",
        "Cat is chronically stressed (not eating, hiding constantly, health declining)",
        "You feel constant anxiety about their safety",
        "After 6+ months of effort, no improvement"
      ],
      options: "In these cases, permanent separation or rehoming one pet may be the kindest choice for everyone's wellbeing."
    }
  }

};
