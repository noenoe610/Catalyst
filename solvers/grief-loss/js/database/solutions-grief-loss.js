// SOLUTIONS DATABASE - Cat Grief & Loss Recovery
// Based on 14 expert cat behavior books + veterinary grief research

const SOLUTIONS_DATABASE = {
  
  // ═══════════════════════════════════════════════════════════════
  // EMERGENCY: NOT EATING 24+ HOURS
  // ═══════════════════════════════════════════════════════════════
  
  "emergency_not_eating": {
    id: "emergency_not_eating",
    icon: "🚨",
    title: "EMERGENCY: Cat Not Eating - Immediate Vet Visit Required",
    subtitle: "Your grieving cat has stopped eating — this is a medical emergency",
    urgency: "emergency",
    
    layer1_quick_action: {
      label: "CALL VET NOW",
      text: "Cats who stop eating for 24+ hours are at risk of hepatic lipidosis (fatty liver disease), which is FATAL if untreated. This is especially dangerous in overweight cats. Grief-related appetite loss can quickly become a life-threatening medical crisis. Call your vet immediately or go to emergency animal hospital."
    },
    
    why_this_is_urgent: {
      title: "Why Cats Can't Skip Meals",
      danger: {
        condition: "Hepatic Lipidosis (Fatty Liver Disease)",
        what_happens: "When cats don't eat, their body mobilizes fat stores for energy. In cats, this fat overwhelms the liver, causing liver failure. Can develop within 2-3 days of not eating.",
        who_at_risk: "ALL cats, but especially overweight cats. Grieving cats often overweight because deceased companion was playmate.",
        fatal: "Yes, if untreated. Requires aggressive intervention."
      },
      timeline: [
        "24-48 hours without food: Early risk begins",
        "48-72 hours: Significant risk of liver damage",
        "72+ hours: Critical danger, organ failure possible"
      ]
    },
    
    what_vet_will_do: {
      title: "What to Expect at Emergency Vet",
      exam: [
        "Physical examination and temperature check",
        "Blood work: liver enzymes (ALT, AST), bilirubin, blood sugar",
        "Check for dehydration",
        "Assess overall body condition and weight loss"
      ],
      treatment: [
        "Appetite stimulant (mirtazapine) - pill or transdermal gel",
        "Anti-nausea medication if needed",
        "IV fluids if dehydrated",
        "Syringe feeding instructions (may send you home with supplies)",
        "In severe cases: feeding tube placement, hospitalization"
      ],
      cost: "Emergency visit: $200-500. Hospitalization with feeding tube: $1000-3000. Early intervention is cheaper and safer."
    },
    
    right_now_actions: {
      title: "While Waiting for Vet / Before Appointment",
      try_these: [
        {
          action: "Offer High-Value Foods",
          foods: [
            "Tuna (in water, small amount)",
            "Rotisserie chicken (plain, shredded)",
            "Chicken baby food (Gerber, no onion/garlic)",
            "Bonito flakes (most cats find irresistible)",
            "Deli turkey or ham (small pieces)"
          ],
          how: "Warm slightly, offer by hand, don't force"
        },
        {
          action: "Syringe Feed (If Vet Approves)",
          what: "Mix wet food with water to liquid consistency",
          how: "Small syringe (no needle), insert at side of mouth, tiny amounts",
          caution: "Only if vet advises — can cause aspiration if done wrong"
        },
        {
          action: "Reduce Stress",
          how: "Quiet environment, remove other pets temporarily, sit with cat calmly"
        }
      ],
      do_not: [
        "Do NOT wait another day to 'see if cat eats tomorrow'",
        "Do NOT force-feed large amounts (causes vomiting/aspiration)",
        "Do NOT assume cat will 'eat when hungry' — grieving cats often won't"
      ]
    },
    
    after_vet_treatment: {
      title: "After Vet Provides Appetite Stimulant",
      medication: {
        name: "Mirtazapine (most common)",
        how_it_works: "Stimulates appetite, also has mild anti-anxiety effect",
        timeline: "Works within 1-2 hours, lasts 24 hours",
        form: "Pill (can crush in food) or transdermal gel (rub on ear)"
      },
      feeding_protocol: [
        "Offer food 1-2 hours after medication",
        "Start with high-value foods cat loves",
        "Small frequent meals (every 2-3 hours initially)",
        "Gradually transition back to regular food",
        "Track amount eaten — should increase daily"
      ],
      continue_grief_support: "Once eating crisis resolved, follow grief support protocol below to prevent relapse."
    },
    
    prevention: {
      title: "Preventing Appetite Crisis in Grieving Cats",
      monitor: [
        "Weigh cat weekly (10% weight loss = vet visit)",
        "Track daily food intake (write down amounts)",
        "Offer meals at regular times",
        "Don't let cat go more than 24 hours without eating anything"
      ],
      early_intervention: "If cat eating very little for 2-3 days, call vet for appetite stimulant BEFORE crisis develops."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // ACUTE GRIEF - BONDED PAIR (Most Intense)
  // ═══════════════════════════════════════════════════════════════
  
  "acute_grief_bonded_pair": {
    id: "acute_grief_bonded_pair",
    icon: "💔",
    title: "Acute Grief: Bonded Pair Loss",
    subtitle: "Your cat has lost their closest companion — grief will be intense but most cats adjust with support",
    urgency: "none",
    
    layer1_quick_action: {
      label: "DEEP GRIEF IS NORMAL",
      text: "Bonded pairs who sleep together, groom each other, and are inseparable experience the deepest grief when separated. Your cat is experiencing real loss. The first 2 weeks are hardest. With proper support, most cats begin adjusting by 4-6 weeks and return to near-normal by 2-3 months."
    },
    
    understanding_bonded_grief: {
      title: "What Your Cat Is Experiencing",
      what_cats_understand: [
        "Cats recognize when companion is gone",
        "They notice absence of scent, sounds, presence",
        "They may not understand 'death' but understand absence",
        "Seeing or smelling body helps — understands companion isn't coming back",
        "Without body, cat may search indefinitely"
      ],
      grief_signs: {
        searching: "Looking in deceased's favorite spots, crying in those places",
        vocalization: "Calling for missing companion, increased meowing",
        appetite_loss: "Eating less or refusing food (DANGEROUS)",
        lethargy: "Sleeping more, less active, withdrawn",
        clinginess: "Following you constantly, needing reassurance"
      },
      timeline_normal: [
        "Days 1-7: Most intense searching and crying",
        "Weeks 2-3: Searching decreases, appetite should return",
        "Weeks 4-6: Energy returns, personality re-emerges",
        "Months 2-3: Mostly adjusted, some changes may be permanent"
      ]
    },
    
    immediate_support: {
      title: "Immediate Support (First 2 Weeks) — CRITICAL PERIOD",
      
      maintain_routine: {
        icon: "⏰",
        title: "1. Maintain Routine (MOST IMPORTANT)",
        why: "Routine = stability = comfort. Changes compound stress.",
        keep_same: [
          "Feeding times (exact same times as before)",
          "Play times (even if cat not interested initially)",
          "Your schedule (stay home if possible first few days)",
          "Sleep locations (if cat slept with you, continue this)"
        ],
        even_when_hard: "Set phone alarms for feeding/play. Stick to routine even when grieving yourself.",
        do_not: "Don't change routine to 'help' cat — consistency helps more than changes"
      },
      
      scent_items: {
        icon: "🛏️",
        title: "2. Don't Remove Deceased Pet's Items Immediately",
        why: "Scent is comforting and familiar. Abrupt removal = more disorienting.",
        leave_for_now: [
          "Deceased's bed and blankets (cat may sleep on these)",
          "Toys (especially those with strong scent)",
          "Food bowls (can remove but keep bed/blankets)",
          "Scratching posts they used together"
        ],
        timeline: "Leave items 2-4 weeks, then gradually remove one item per week",
        watch_response: "If cat becomes distressed when you remove item, slow down",
        keep_permanently: "If cat stays attached to one item (bed/blanket), keep it"
      },
      
      extra_attention: {
        icon: "💕",
        title: "3. Provide Extra Attention (Based on Cat's Preference)",
        for_clingy_cats: {
          behavior: "Following you constantly, demanding attention",
          response: [
            "Increase petting, lap time, gentle interaction",
            "Provide the comfort cat is seeking",
            "Don't push away — you're their remaining attachment",
            "Let cat sleep with you if they want (even if not usual)",
            "Talk to cat — your voice is comforting"
          ]
        },
        for_withdrawn_cats: {
          behavior: "Hiding, avoiding interaction",
          response: [
            "Don't force interaction",
            "Sit near cat quietly (calm presence)",
            "Let cat come to you",
            "Respect need for space",
            "Leave food/water near hiding spot"
          ]
        },
        balance: "Attention without overwhelming, presence without smothering"
      },
      
      encourage_eating: {
        icon: "🍽️",
        title: "4. Encourage Eating (CRITICAL)",
        why_critical: "Cats develop hepatic lipidosis (fatal liver disease) if not eating 48-72 hours. Especially dangerous in overweight cats.",
        techniques: [
          {
            method: "Warm Wet Food",
            how: "Microwave 5-10 seconds, enhances smell",
            why: "More appealing when warm"
          },
          {
            method: "High-Value Foods",
            options: [
              "Tuna (small amounts, not daily)",
              "Chicken baby food (plain, no onion/garlic)",
              "Shredded rotisserie chicken",
              "Bonito flakes (dried fish flakes)",
              "Churu treats or Delectables (lickable treats)"
            ]
          },
          {
            method: "Hand Feeding",
            how: "Some cats respond to being fed from your hand",
            creates: "Connection and comfort"
          },
          {
            method: "Multiple Small Meals",
            schedule: "Offer food 4-5 times daily instead of 2",
            why: "Small amounts less overwhelming"
          },
          {
            method: "Different Textures",
            try: "Pâté if usually chunks, or vice versa"
          }
        ],
        emergency: "If cat refuses food 24+ hours → VET IMMEDIATELY for appetite stimulant"
      },
      
      enrichment: {
        icon: "🪟",
        title: "5. Environmental Enrichment",
        why: "Distracts from grief, provides positive stimulation",
        provide: [
          "Window perches for bird watching (Cat TV)",
          "New toys — novel items spark interest",
          "Puzzle feeders — mental stimulation",
          "Catnip or silvervine (mood boost for some cats)",
          "Calming music: 'Through a Cat's Ear' album",
          "Your presence — work from home if possible first week"
        ]
      },
      
      gentle_play: {
        icon: "🎾",
        title: "6. Gentle Play Sessions",
        why: "Releases endorphins, burns stress energy, rebuilds routine",
        approach: [
          "Short sessions (5-10 min) if cat not interested",
          "Wand toys (less demanding than chasing)",
          "Don't force — if cat refuses, try tomorrow",
          "Celebrate small wins — 2 minutes of play is good"
        ],
        patience: "Cat may not be playful for weeks. Interest will return gradually."
      }
    },
    
    ongoing_support: {
      title: "Ongoing Support (Weeks 2-12)",
      
      monitor_grief: {
        icon: "📊",
        title: "Monitor for Normal vs. Prolonged Grief",
        normal_resolution: [
          "Searching behavior decreases after 1-2 weeks",
          "Appetite returns within days to 2 weeks",
          "Energy level returns within 2-4 weeks",
          "Some personality changes persist but cat is functional"
        ],
        concerning_prolonged: [
          "Still searching constantly after 3+ months",
          "Still not eating normally",
          "Severe lethargy",
          "No interest in play or interaction",
          "→ May need intervention (medication, new companion)"
        ]
      },
      
      new_routines: {
        icon: "🔄",
        title: "Create New Routines",
        why: "Old routines tied to deceased pet. New routines = new chapter.",
        examples: [
          "New play routine with different toys",
          "New feeding location or time",
          "New sleeping spot with you",
          "New enrichment activities"
        ],
        helps: "Cat transition from 'life with companion' to 'life after loss'"
      },
      
      calming_aids: {
        icon: "🌿",
        title: "Calming Aids",
        pheromones: {
          product: "Feliway Classic Diffuser",
          what: "Synthetic facial pheromone promotes calm",
          how: "Plug in cat's main area, use 4-6 weeks",
          cost: "$25-35 for diffuser + refill"
        },
        supplements: {
          title: "Natural Supplements (OTC)",
          options: [
            {
              name: "Zylkene",
              ingredient: "Alpha-casozepine from milk protein",
              dose: "Daily for 4-6 weeks",
              safety: "Very safe, no prescription needed"
            },
            {
              name: "Solliquin",
              ingredient: "L-theanine + magnolia",
              use: "Daily during grief period"
            },
            {
              name: "Composure Pro",
              use: "As needed for high-stress times"
            }
          ],
          when_to_use: "Cat showing significant distress, not eating well, excessive vocalization"
        },
        music: {
          title: "Calming Music",
          recommendations: [
            "'Through a Cat's Ear' — clinically tested for cats",
            "Classical music — low tempo",
            "White noise — masks triggering sounds"
          ],
          when: "When you're away, at night, during high-stress times"
        }
      }
    },
    
    considering_new_companion: {
      title: "When to Consider a New Companion",
      not_one_size: "Some cats thrive with new companion. Others prefer solo. Depends on individual cat.",
      
      signs_might_benefit: {
        title: "Signs Cat MIGHT Benefit from New Companion",
        indicators: [
          "✅ Was bonded with deceased — clearly misses companionship",
          "✅ Social personality — always enjoyed other cats",
          "✅ Searching behavior — actively looking for friend",
          "✅ Becomes lively around other cats (at vet, friends' homes)",
          "✅ Young/middle-aged — more adaptable",
          "✅ Grief plateaued — showing improvement but still lonely"
        ]
      },
      
      signs_wont_benefit: {
        title: "Signs Cat Probably WON'T Benefit",
        indicators: [
          "❌ Was NOT close to deceased — tolerated but not bonded",
          "❌ Seemed relieved when companion gone",
          "❌ Senior cat (10+) who prefers solitude",
          "❌ Introverted personality — always preferred alone",
          "❌ Still in acute grief (first 4-6 weeks) — too soon",
          "❌ History of aggression toward other cats"
        ]
      },
      
      timing: {
        title: "Timing is Critical",
        too_soon: {
          when: "1-4 weeks",
          why: [
            "Cat still processing loss",
            "May resent 'replacement'",
            "Not fair to new cat (grieving cat may be aggressive)"
          ]
        },
        ideal_window: {
          when: "6-12 weeks",
          why: [
            "Cat has processed loss",
            "Still open to bonding",
            "Grieving period subsiding"
          ]
        },
        okay_but_harder: {
          when: "3+ months",
          reality: [
            "Cat adjusted to solo life",
            "May be more resistant to change",
            "Introduction must be very slow"
          ]
        },
        individual: "Some cats ready at 4 weeks, others need 6+ months. Watch YOUR cat's signals."
      },
      
      choosing_companion: {
        title: "How to Choose New Companion",
        match_energy: "If deceased was playful → get playful kitten. If deceased was calm → get calm adult.",
        age_considerations: [
          "Kittens: Energetic, may annoy initially BUT often successful long-term",
          "Young adults (1-3 yrs): Good energy, still adaptable",
          "Adults (3-7 yrs): Calmer, predictable personality",
          "Avoid senior-senior pairing unless both very social"
        ],
        opposite_sex: "Often easier — less competition. Male-female pairings often smoother.",
        trial_period: "Some shelters allow 2-week trial. Can return if not working."
      },
      
      introduction_critical: {
        title: "CRITICAL: Use Slow Introduction",
        warning: "Grief does NOT mean cat will instantly accept newcomer",
        protocol: "Follow Multi-Cat Introduction Protocol (Phase 1-5)",
        timeline: "May be faster than typical (4-6 weeks vs 8-10), but CANNOT skip steps",
        watch_for: "Grieving cat may be aggressive to newcomer, OR may embrace immediately (rare)"
      }
    },
    
    timeline_expectations: {
      title: "What to Expect: Timeline",
      week1_2: "Acute grief — searching, crying, appetite loss common",
      week3_4: "Searching decreases, appetite returns, some energy back",
      week6_8: "Most cats showing improvement, personality re-emerging",
      month3: "Should be mostly adjusted. Some personality changes may be permanent (more clingy, etc.)",
      individual: "Some cats bounce back in days, others take many months. Bonded pairs take longest."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // PROLONGED GRIEF (3+ Months)
  // ═══════════════════════════════════════════════════════════════
  
  "prolonged_grief": {
    id: "prolonged_grief",
    icon: "😢",
    title: "Prolonged Grief: Cat Still Struggling After 3+ Months",
    subtitle: "Your cat's grief has lasted longer than typical — intervention may help",
    urgency: "vet_required",
    
    layer1_quick_action: {
      label: "EXTENDED GRIEF NEEDS SUPPORT",
      text: "Most cats adjust within 2-3 months. If your cat is still showing significant grief symptoms after 3+ months, they may benefit from additional intervention: new companion, medication, or environmental changes. First step: vet visit to rule out medical issues that mimic grief."
    },
    
    vet_check_first: {
      title: "Step 1: Rule Out Medical Issues",
      why: "Prolonged 'grief' symptoms can actually be illness",
      symptoms_overlap: {
        lethargy: "Could be: kidney disease, anemia, heart disease, infection",
        decreased_appetite: "Could be: dental pain, nausea, organ disease, cancer",
        hiding: "Could be: pain, illness making cat feel vulnerable",
        vocalization: "Could be: hyperthyroidism (seniors), cognitive dysfunction, pain"
      },
      vet_visit_includes: [
        "Full physical examination",
        "Blood work (kidney, liver, thyroid function)",
        "Urinalysis",
        "Blood pressure check (seniors)",
        "Dental examination",
        "Discussion of behavior changes"
      ],
      if_medical: "Treat underlying condition first. Behavior may improve once cat feels better."
    },
    
    if_truly_prolonged_grief: {
      title: "If Vet Confirms No Medical Issues",
      then: "Cat is experiencing true prolonged grief. Consider these interventions:",
      
      option1_new_companion: {
        icon: "🐱",
        title: "Option 1: New Companion (Often Most Effective)",
        when_appropriate: [
          "Cat was close to deceased — clearly missing companionship",
          "Social personality — enjoyed other cats",
          "Still showing searching behavior",
          "Becomes more lively around other cats",
          "Not aggressive toward other cats"
        ],
        why_works: "Addresses root cause — cat is lonely. New friend provides companionship, play, comfort.",
        timing_note: "At 3+ months, cat has adjusted to solo life. Introduction must be VERY slow (8-12 weeks).",
        choosing: [
          "Match energy level of deceased cat",
          "Young adult (1-3 years) often works well — playful but not kitten-crazy",
          "Opposite sex usually easier",
          "Consider shelter trial period"
        ],
        realistic: "Success rate ~70-80% if cat was bonded to deceased. Takes 2-3 months for new bond to form."
      },
      
      option2_medication: {
        icon: "💊",
        title: "Option 2: Anti-Anxiety Medication",
        when_consider: [
          "Severe anxiety or distress",
          "Not eating well despite encouragement",
          "Quality of life significantly impacted",
          "Self-harm behaviors (over-grooming to wounds)",
          "Tried other interventions without success"
        ],
        medications: {
          prozac: {
            name: "Prozac (Fluoxetine)",
            how: "Daily medication (pill or liquid)",
            timeline: "Takes 4-6 weeks to reach full effect",
            benefit: "Reduces anxiety, helps cat engage with life again",
            duration: "Use 6-12 months, then slowly taper off",
            side_effects: "Rare — decreased appetite initially (ironic), lethargy"
          },
          gabapentin: {
            name: "Gabapentin",
            how: "Daily or as-needed",
            timeline: "Works within 1-2 hours",
            benefit: "Calms anxiety, reduces stress",
            use: "Can use daily or just for high-stress times"
          }
        },
        combine: "Medication + behavior modification (enrichment, routine) = best results",
        consult: "Veterinary behaviorist (DACVB) can prescribe and monitor"
      },
      
      option3_major_enrichment: {
        icon: "🎾",
        title: "Option 3: Major Environmental Enrichment Overhaul",
        when: "If new companion not option and medication not needed yet",
        changes: [
          {
            change: "Daily Interactive Play",
            details: "30+ minutes split into 2-3 sessions. Cat NEEDS outlet for energy that used to go to companion play."
          },
          {
            change: "Outdoor Access (If Safe)",
            options: [
              "Catio (enclosed outdoor space) — BEST option",
              "Leash training for supervised outdoor time",
              "Window boxes if catio not possible"
            ],
            why: "Massive enrichment boost. Can dramatically reduce indoor grief/depression."
          },
          {
            change: "Puzzle Feeders for All Meals",
            why: "Mental stimulation, makes eating take longer, engages mind"
          },
          {
            change: "Vertical Territory",
            add: "Cat trees, wall shelves, access to high spaces"
          },
          {
            change: "Multiple Window Perches",
            setup: "Bird feeders outside every window cat can access"
          },
          {
            change: "Rotate Toys Weekly",
            why: "Novelty maintains interest"
          }
        ],
        reality: "Some cats adjust better to solo life with heavy enrichment. Others truly NEED companion."
      }
    },
    
    when_to_get_professional_help: {
      title: "When to Consult Veterinary Behaviorist",
      red_flags: [
        "Not eating for 24+ hours (EMERGENCY VET)",
        "Weight loss exceeding 10% body weight",
        "Self-harm (pulling fur out to wounds)",
        "Severe aggression that's dangerous",
        "Complete withdrawal for weeks (won't interact at all)",
        "No improvement despite trying interventions for 6+ months"
      ],
      who: "DACVB (Diplomate, American College of Veterinary Behaviorists)",
      find: "dacvb.org directory",
      cost: "$300-500 consultation, but expertise often needed for complicated grief"
    },
    
    acceptance: {
      title: "Some Cats Have Permanent Personality Changes",
      reality: [
        "Some cats become permanently more clingy after loss",
        "Some become less social/playful",
        "Some develop anxiety they didn't have before",
        "This doesn't mean cat is suffering — may just be new normal"
      ],
      quality_of_life: {
        assess: "Is cat eating, grooming, interacting some, showing moments of contentment?",
        if_yes: "Cat may have adjusted, just differently than before",
        if_no: "Cat may need more intervention (companion, medication)"
      }
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // HUMAN LOSS (Cat Grieving Person)
  // ═══════════════════════════════════════════════════════════════
  
  "human_loss_grief": {
    id: "human_loss_grief",
    icon: "👤",
    title: "Cat Grieving Human Family Member",
    subtitle: "Your cat has lost their person — they grieve differently than pet loss",
    urgency: "none",
    
    layer1_quick_action: {
      label: "CATS BOND WITH SPECIFIC PEOPLE",
      text: "Cats form deep attachments to primary caregivers. When that person dies or moves away permanently, cats grieve. They search for the person, call for them, and show distress. This grief is real, and with support, most cats transfer attachment to remaining family over 4-8 weeks."
    },
    
    understanding_human_loss: {
      title: "How Cats Grieve Humans",
      what_cat_experiences: [
        "Person's scent is everywhere but person is gone",
        "Routines disrupted (person was main feeder, player, etc.)",
        "Household emotional climate changed (everyone is sad)",
        "May not understand 'death' but knows person isn't returning"
      ],
      signs_grieving_human: [
        "Searches person's room, favorite chair",
        "Cries or meows for them",
        "Brings toys to their belongings",
        "Sleeps on their clothes",
        "More clingy to remaining humans",
        "Withdrawn or depressed"
      ]
    },
    
    support_for_cat: {
      title: "How to Help Cat Grieving Human",
      
      scent_comfort: {
        icon: "👕",
        title: "1. Maintain Deceased Person's Scent (Temporarily)",
        what_to_keep: [
          "Worn clothing (unwashed) — leave accessible",
          "Person's favorite chair or bed",
          "Items person handled regularly"
        ],
        why: "Scent provides comfort and connection",
        how_long: "Keep for 2-4 weeks, then gradually remove",
        watch: "Cat may sleep on these items — allow this"
      },
      
      transfer_attachment: {
        icon: "💕",
        title: "2. Provide Extra Attention from Remaining Humans",
        what: "Cat may transfer attachment to you or other family member",
        need: "Reassurance that you're not leaving too",
        provide: [
          "Extra petting, lap time",
          "Talk to cat — your voice is comforting",
          "Allow cat to follow you",
          "Don't push cat away even if grieving yourself"
        ]
      },
      
      maintain_routines: {
        icon: "⏰",
        title: "3. Maintain Deceased Person's Routines",
        important: [
          "Feed at same times deceased person did",
          "Play if person used to play with cat",
          "Keep structure person provided"
        ],
        why: "Familiarity provides stability in chaos"
      },
      
      reduce_loneliness: {
        icon: "🎵",
        title: "4. Reduce Silence/Loneliness",
        when: "If cat used to have person home all day and now home is empty",
        solutions: [
          "Leave radio or TV on (background voices)",
          "Calming music ('Through a Cat's Ear')",
          "Consider pet sitter for midday visits",
          "Automatic feeders with voice recording (person's voice)"
        ]
      },
      
      feliway: {
        icon: "🌿",
        title: "5. Calming Aids",
        use: [
          "Feliway diffuser in main living area",
          "Calming supplements (Zylkene, Solliquin)",
          "ThunderShirt (some cats find comforting)"
        ]
      }
    },
    
    for_remaining_humans: {
      title: "For Remaining Family Members",
      youre_grieving_too: "It's okay if you can't give cat 100% attention. Do best you can. Cat senses your grief.",
      dont_neglect_basics: [
        "Even in deep grief: feed cat, clean litter box",
        "Set phone alarms if needed",
        "Ask friends/family to help with cat care",
        "Pet sitter can fill gap if you can't function initially"
      ],
      mutual_comfort: "Many cats want to be close when you're sad. Let them. Can be mutually healing.",
      seek_support: "Friends, family, grief counselor, pet loss support groups. Don't isolate with just cat."
    },
    
    timeline: {
      title: "Timeline for Cat's Adjustment",
      week1_2: "Most acute grief. Searching, calling, confusion.",
      week3_4: "Searching decreases. May attach to new person.",
      week6_8: "Usually adjusting. Still moments of looking for person.",
      month3: "Most cats adapted to new normal. May retain some behaviors (sleeping on person's items)."
    },
    
    special_case_moved_away: {
      title: "If Person Moved Away (Not Death)",
      reality: "Cat doesn't understand why person left. May wait for return.",
      if_possible: [
        "Video call with person (some cats respond to voice/image)",
        "Send item with person's scent back for cat",
        "If local, person could visit briefly (may help or make worse — depends on cat)"
      ],
      usually: "Best to help cat form new attachments rather than maintain connection to gone person"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // OWNER GRIEF MIRROR (Cat Reacting to Your Grief)
  // ═══════════════════════════════════════════════════════════════
  
  "owner_grief_mirror": {
    id: "owner_grief_mirror",
    icon: "😔",
    title: "Cat Reacting to Your Grief",
    subtitle: "Your cat is sensing and responding to your emotional state",
    urgency: "none",
    
    layer1_quick_action: {
      label: "CATS ARE EMOTIONAL BAROMETERS",
      text: "Cats pick up on crying, sadness, routine changes, and stress. Your cat hasn't lost someone — they're reacting to YOUR grief and the changes in household. They may become clingy, anxious, or withdrawn. With support for both you and cat, behavior should normalize as you heal."
    },
    
    how_cats_sense_grief: {
      title: "How Cats Pick Up on Human Grief",
      what_they_notice: [
        "Crying and sad vocalizations",
        "Changes in your routine (sleeping more, not eating)",
        "Your scent changes (stress hormones)",
        "Less interaction/attention to cat",
        "Other family members also grieving",
        "Visitors, funeral activities, household changes"
      ],
      cat_response: [
        "May become clingy (seeking comfort or giving comfort)",
        "May become anxious (your instability makes them feel unsafe)",
        "May withdraw (mirroring your withdrawal)",
        "May act out (stress from household changes)"
      ]
    },
    
    support_for_cat: {
      title: "How to Help Cat While You're Grieving",
      
      maintain_cat_routine: {
        icon: "⏰",
        title: "1. Maintain Cat's Routine (Even When Yours is Chaos)",
        why: "Cat needs stability even when your life has fallen apart",
        critical: [
          "Set phone alarms for feeding times",
          "Ask friend/family to help if you can't manage",
          "Bare minimum: feed cat, clean litter box",
          "Don't skip these even in deep grief"
        ],
        perspective: "Cat's routine anchors them when everything else is unstable"
      },
      
      allow_comfort: {
        icon: "💕",
        title: "2. Allow Cat to Comfort You",
        many_cats_want: "Many cats want to be close when you're sad",
        benefits: [
          "Let them sit with you",
          "Petting cat can be soothing for you",
          "Can be mutually healing",
          "Cat feels useful, you feel comforted"
        ],
        dont_push_away: "Even if grieving, don't reject cat's attempts to be close"
      },
      
      talk_to_cat: {
        icon: "💬",
        title: "3. Explain to Cat (Helps YOU, Not Them)",
        sounds_silly: "But verbalizing helps you process",
        do_this: [
          "Talk to cat about the loss",
          "Explain why you're sad",
          "Your voice is comforting to cat even if they don't understand words",
          "Processing out loud helps your grief"
        ]
      },
      
      reduce_stress_for_cat: {
        icon: "🌿",
        title: "4. Reduce Additional Stressors for Cat",
        avoid: [
          "Don't make big changes right now (moving, new pet, etc.)",
          "Keep visitors calm around cat",
          "Maintain feeding location, litter box placement",
          "Use Feliway diffuser if cat showing anxiety"
        ],
        why: "Cat is already stressed by your grief — don't add more changes"
      },
      
      brief_quality_time: {
        icon: "🎾",
        title: "5. Brief Quality Time (Even 5 Minutes Helps)",
        you_may_not_feel_like_it: "But cat needs some attention",
        suggestions: [
          "5-minute play session daily",
          "10 minutes of petting",
          "Sit near cat while watching TV",
          "Small moments of normalcy help cat"
        ],
        acknowledge: "It's okay if you can't do this every day. Just try when you can."
      }
    },
    
    for_you: {
      title: "Taking Care of Yourself (So You Can Take Care of Cat)",
      
      seek_support: {
        title: "Get Support for Your Grief",
        options: [
          "Friends and family",
          "Grief counselor or therapist",
          "Grief support groups",
          "Pet loss support groups (if pet died)",
          "Online communities"
        ],
        dont_isolate: "Don't isolate with just cat — you need human support too"
      },
      
      basic_self_care: {
        title: "Maintain Basic Self-Care",
        minimum: [
          "Eat something daily (even if not hungry)",
          "Sleep (even if disrupted)",
          "Shower/basic hygiene",
          "Take medications if prescribed"
        ],
        why_matters: "Cat's wellbeing depends on your wellbeing"
      },
      
      ask_for_help: {
        title: "Ask for Help with Cat Care",
        when: "If you truly can't manage cat care",
        options: [
          "Friend/family can feed cat, clean litter",
          "Pet sitter for daily visits",
          "Temporary foster (if severe, short-term)",
          "Vet can board cat briefly if needed"
        ],
        not_failure: "Getting help is not failure — it's responsible"
      }
    },
    
    timeline: {
      title: "When Will Cat Return to Normal?",
      depends_on_you: "Cat's behavior should normalize as YOUR grief eases",
      typical: [
        "Weeks 1-2: Cat may be most reactive (your grief most acute)",
        "Weeks 3-6: As you stabilize, cat should too",
        "Months 2-3: Both of you adjusting to new normal"
      ],
      if_not_improving: "If cat still showing behavior changes after 3+ months AND you're functioning better, may need vet check (rule out medical issues)"
    },
    
    when_vet_needed: {
      title: "When to Take Cat to Vet",
      see_vet_if: [
        "Cat not eating for 24+ hours",
        "Significant weight loss",
        "Litter box accidents continuing despite stable routine",
        "Aggression that's dangerous",
        "Over-grooming to wounds",
        "Behavior not improving after your grief subsides"
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // REHOMED GRIEF (Grieving Previous Home)
  // ═══════════════════════════════════════════════════════════════
  
  "rehomed_grief": {
    id: "rehomed_grief",
    icon: "🏠",
    title: "Rehomed Cat: Grieving Previous Home",
    subtitle: "Your cat is grieving their previous family, home, and routine",
    urgency: "none",
    
    layer1_quick_action: {
      label: "TRANSITION TAKES TIME",
      text: "Rehomed cats grieve their previous people, other pets, familiar environment — everything is strange. This isn't rejection of you; it's normal adjustment. Most cats adapt within 1-3 months with patience, routine, and gentle support. Some take longer."
    },
    
    what_cat_is_experiencing: {
      title: "What Your Rehomed Cat is Going Through",
      losses: [
        "Lost familiar people (previous owners/family)",
        "Lost companion pets (if had them)",
        "Lost familiar spaces, scents, sounds",
        "Lost routine and predictability",
        "Lost sense of security and 'home'"
      ],
      cat_doesnt_understand: [
        "Why they were brought here",
        "If previous family is coming back",
        "If this is permanent or temporary",
        "Who these new people are"
      ],
      result: "Confusion, stress, grief all at once"
    },
    
    immediate_support: {
      title: "First 2 Weeks: Immediate Support",
      
      safe_small_space: {
        icon: "🚪",
        title: "1. Start in One Room (Essential)",
        why: "Whole house is overwhelming. Small space = safe, manageable.",
        setup: [
          "Set up cat in single room (bedroom or bathroom)",
          "Provide food, water, litter box, bed, hiding spot",
          "Spend time in room daily (read, work, just be present)",
          "Don't force interaction"
        ],
        duration: "Keep in one room 1-2 weeks minimum, longer if very fearful",
        when_to_expand: "Only when cat is eating normally, using litter box, showing interest in you"
      },
      
      establish_routine_quickly: {
        icon: "⏰",
        title: "2. Establish Routine Immediately",
        why: "Predictability = security",
        create: [
          "Feed at exact same times daily",
          "Play sessions at same time",
          "Your presence at same times (morning coffee with cat, etc.)",
          "Bedtime routine if cat will sleep with you"
        ],
        within_days: "Cat starts to expect and rely on routine"
      },
      
      feliway_critical: {
        icon: "🌿",
        title: "3. Feliway Diffuser (Very Helpful for Transitions)",
        what: "Synthetic facial pheromone — promotes calm and 'home' feeling",
        use: "Plug in room where cat staying, run 24/7 for 4-6 weeks",
        cost: "$25-35",
        effectiveness: "Many cats respond well to this during transitions"
      },
      
      patience_with_hiding: {
        icon: "🙈",
        title: "4. Respect Hiding (Normal for First Days/Weeks)",
        expect: "Cat may hide extensively first week",
        allow: [
          "Don't force cat out of hiding",
          "Leave food, water near hiding spot",
          "Sit in room quietly (read, work on laptop)",
          "Let cat observe you from safety"
        ],
        gradually: "Cat will emerge when ready"
      },
      
      gentle_approach: {
        icon: "🤲",
        title: "5. Let Cat Set Pace of Interaction",
        dont: [
          "Don't grab, hold, or restrain cat",
          "Don't force petting",
          "Don't stare directly at cat (threatening)",
          "Don't make sudden movements"
        ],
        do: [
          "Sit at cat's level (on floor)",
          "Extend hand slowly for sniffing",
          "Blink slowly at cat (cat 'kiss')",
          "Use soft, calm voice",
          "Let cat approach you"
        ]
      }
    },
    
    ongoing_support: {
      title: "Weeks 2-8: Ongoing Adjustment",
      
      gradual_house_expansion: {
        title: "Gradual Access to More of House",
        when: "Once cat comfortable in first room (eating, using box, seeking you out)",
        how: [
          "Open door to one additional room",
          "Supervise first explorations",
          "Keep safe room available as retreat",
          "Add rooms one at a time over weeks"
        ],
        dont_rush: "Some cats need 4-6 weeks before full house access"
      },
      
      building_trust: {
        title: "Building Trust and Bond",
        activities: [
          {
            activity: "Play Sessions",
            why: "Builds positive association with you",
            how: "10-15 min daily with wand toys",
            result: "You become fun, not just scary new person"
          },
          {
            activity: "Treat Training",
            why: "Positive reinforcement builds trust",
            how: "Hand-feed treats, teach simple tricks (sit, high-five)",
            result: "Cat learns you = good things"
          },
          {
            activity: "Calm Presence",
            why: "Your presence becomes comforting",
            how: "Sit near cat while doing quiet activities (reading, TV)",
            result: "Cat associates you with calm, safety"
          }
        ]
      },
      
      scent_comfort: {
        title: "Scent Comforting (If Possible)",
        if_you_have: "If previous owner can provide item with their scent",
        what: "Unwashed t-shirt, blanket, toy",
        use: "Leave in safe room for cat to smell",
        helps: "Familiar scent provides comfort during transition",
        reality: "Often not possible, but worth asking if you have contact with previous owner"
      }
    },
    
    special_challenges: {
      title: "Common Challenges with Rehomed Cats",
      
      not_eating: {
        challenge: "Cat not eating in new home",
        why: "Stress suppresses appetite",
        solutions: [
          "Offer variety of foods (different textures, flavors)",
          "Warm wet food (enhances smell)",
          "Hand-feeding initially",
          "Ask previous owner what they ate",
          "High-value treats (tuna, chicken baby food)"
        ],
        emergency: "If not eating 24+ hours → vet for appetite stimulant"
      },
      
      litter_box_avoidance: {
        challenge: "Not using litter box or accidents",
        causes: [
          "Different litter than used to",
          "Box in wrong location",
          "Stress/anxiety",
          "Medical issue (check with vet)"
        ],
        solutions: [
          "Ask previous owner what litter they used",
          "Try multiple litter types",
          "Add second box in different location",
          "Use Cat Attract litter",
          "Keep box in quiet, accessible spot"
        ]
      },
      
      aggression_or_fear: {
        challenge: "Hissing, swatting, or hiding constantly",
        reality: "Normal fear response to change",
        do_not: "Don't punish — this is fear, not misbehavior",
        solutions: [
          "Give more time and space",
          "Slow down approach",
          "Use Feliway",
          "Consider calming supplements (Zylkene)",
          "If severe, consult cat behaviorist"
        ]
      }
    },
    
    timeline_expectations: {
      title: "Timeline for Adjustment",
      days_1_7: "Hiding, not eating well, high stress — normal",
      weeks_2_3: "Starting to explore, eating more consistently",
      weeks_4_6: "Coming out of shell, showing personality",
      weeks_8_12: "Mostly adjusted, bonding with you",
      months_3_6: "Fully settled, considers this home",
      individual_variation: "Some cats adjust in 2 weeks, others take 6+ months. Age, personality, previous experiences all factor in."
    },
    
    signs_of_success: {
      title: "Signs Cat is Adjusting",
      positive_indicators: [
        "Eating normally",
        "Using litter box consistently",
        "Exploring house confidently",
        "Seeking you out for attention",
        "Playing (even briefly)",
        "Grooming themselves",
        "Sleeping in open (not just hiding)",
        "Purring when you pet them"
      ]
    },
    
    when_its_not_working: {
      title: "If Cat Not Adjusting After 3+ Months",
      concerning: [
        "Still hiding all day",
        "Not eating normally",
        "Aggression toward you",
        "Severe anxiety (trembling, excessive vocalization)",
        "Not using litter box"
      ],
      get_help: [
        "Vet visit (rule out medical issues)",
        "Certified cat behaviorist",
        "Consider if placement is right fit (some cats need different home environment)",
        "Medication for severe anxiety (Prozac, gabapentin)"
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // ANTICIPATORY GRIEF - Preparing for Upcoming Loss
  // ═══════════════════════════════════════════════════════════════
  
  "anticipatory_grief": {
    id: "anticipatory_grief",
    icon: "🔮",
    title: "Anticipatory Grief: Preparing Your Cat for Upcoming Loss",
    subtitle: "Your companion pet or person is dying soon — help your cat prepare",
    urgency: "none",
    
    layer1_quick_action: {
      label: "YOU CAN HELP YOUR CAT PREPARE",
      text: "When you know a companion pet is dying or a person is leaving permanently, you can take steps NOW to help your surviving cat adjust more smoothly. Gradual preparation reduces shock and helps with the grief process after loss occurs."
    },
    
    understanding_anticipatory_grief: {
      title: "What is Anticipatory Grief?",
      for_humans: "You're grieving the impending loss before it happens. Processing emotions in advance.",
      for_cats: "Cats don't grieve 'in advance' — they react to changes happening NOW (companion getting sicker, routine changes, your sadness). But you can use this time to prepare them.",
      opportunity: "This preparation period is actually a gift. You have time to help your cat transition gradually instead of sudden shock."
    },
    
    if_companion_pet_is_dying: {
      title: "Preparing Cat for Companion Pet's Death",
      
      gradual_separation: {
        title: "Step 1: Gradual Separation (If Possible)",
        when: "If companion is declining over weeks/months (not sudden)",
        why: "Reduces shock when death occurs. Cat adjusts to life without companion in small steps.",
        
        how_to_separate: [
          {
            week: "Week 1-2: Separate Feeding",
            action: "Feed cats in different rooms",
            why: "Cat learns to eat alone",
            benefit: "Won't associate companion with food routine"
          },
          {
            week: "Week 3-4: Separate Sleeping Areas",
            action: "Encourage sick cat to sleep in different room",
            how: "Move bed, use gates if needed",
            why: "Surviving cat gets used to sleeping solo"
          },
          {
            week: "Week 5+: Gradually Increase Separation Time",
            action: "Sick cat spends more time away (in quiet room, at vet, etc.)",
            result: "By time of death, cats already somewhat adjusted to being apart"
          }
        ],
        
        caution: "Only if sick cat is suffering LESS from separation. If separation causes distress, skip this. Comfort of dying pet comes first.",
        
        not_applicable_if: [
          "Death is sudden/unexpected",
          "Pet only has days left",
          "Separation would stress dying pet",
          "Cats are so bonded that separation is cruel"
        ]
      },
      
      maintain_surviving_cat_routine: {
        title: "Step 2: Keep Surviving Cat's Routine Normal",
        why: "Sick cat's routine will change (vet visits, medications, decline). Surviving cat's routine should stay STABLE.",
        
        keep_same: [
          "Feeding times - same times, same food",
          "Play schedule - maintain daily play with surviving cat",
          "Attention - don't neglect healthy cat while focused on sick one",
          "Litter box routine",
          "Sleeping arrangements (if possible)"
        ],
        
        common_mistake: "All attention goes to dying pet. Surviving cat gets neglected. Then when companion dies, EVERYTHING changes at once (companion gone + routine disrupted)."
      },
      
      prepare_for_euthanasia: {
        title: "Step 3: Euthanasia Decisions",
        
        at_home_euthanasia: {
          title: "At-Home Euthanasia (BEST for Surviving Cat)",
          why: [
            "Surviving cat can be present or nearby",
            "Can see/smell body after death",
            "Better closure - understands companion is gone",
            "Less traumatic than companion 'disappearing'"
          ],
          how: [
            "Mobile vet comes to home",
            "Euthanasia in familiar environment",
            "Allow surviving cat to approach if interested (don't force)",
            "Leave body accessible for 30 min - 2 hours after death",
            "Cat may sniff, investigate, then walk away (normal)"
          ],
          cost: "Typically $300-600 including cremation. Worth it for cat's emotional wellbeing.",
          
          what_youll_see: [
            "Some cats immediately understand and walk away",
            "Some sniff intensely then leave",
            "Some seem indifferent (doesn't mean they didn't care)",
            "Rare: cat stays with body for extended time (very bonded)"
          ]
        },
        
        vet_clinic_euthanasia: {
          title: "Vet Clinic Euthanasia",
          if_this_is_only_option: "Ask vet if you can bring body home for 1-2 hours before cremation",
          
          how: [
            "Bring deceased pet home wrapped in blanket",
            "Place in quiet room",
            "Allow surviving cat to investigate",
            "Cat will sniff, may touch with paw, then typically walks away",
            "This provides closure - cat knows companion is dead, not 'lost'"
          ],
          
          if_cant_bring_body_home: [
            "Surviving cat will search and cry more",
            "Takes longer to accept loss (no closure)",
            "Expect weeks of searching behavior",
            "Use extra support strategies (scent items, comfort, distraction)"
          ]
        }
      },
      
      after_death_immediate: {
        title: "Step 4: Immediately After Death",
        
        first_24_hours: [
          {
            action: "Maintain Normal Routine",
            critical: "Feed at exact same times. Play at same times. Sleep in same spots.",
            why: "Routine = stability = comfort during chaos"
          },
          {
            action: "Don't Remove Deceased's Items Immediately",
            what: "Leave bed, toys, bowls for 2-4 weeks",
            why: "Scent is comforting. Abrupt removal is disorienting.",
            note: "Cat may sleep on deceased's bed (seeking comfort) - this is normal and healthy"
          },
          {
            action: "Don't Over-Comfort",
            counterintuitive: "Excessive coddling can increase anxiety",
            instead: "Calm presence. Normal interactions. Let cat initiate comfort."
          },
          {
            action: "Provide Enrichment",
            why: "Distraction helps. Window access, new toy, puzzle feeder.",
            dont: "Don't isolate cat in quiet dark room 'to grieve' - cats need stimulation"
          }
        ]
      }
    },
    
    if_person_is_dying_or_leaving: {
      title: "Preparing Cat for Human Loss",
      
      when_person_terminally_ill: {
        title: "When Human Family Member is Dying",
        
        gradual_changes: [
          {
            change: "Person spending more time in bed/hospital",
            prepare: "Gradually shift cat's attachment to remaining family members",
            how: [
              "Other family members take over feeding",
              "Other family members do playtime",
              "Spread cat's bonding across multiple people"
            ]
          },
          {
            change: "Household becoming more hectic (visitors, medical equipment)",
            prepare: "Create safe quiet space for cat away from activity",
            provide: "Cat tree in quiet room, white noise machine, Feliway diffuser"
          }
        ],
        
        after_death: [
          "Leave person's scent items (worn shirt, pillow) accessible for 2-4 weeks",
          "Maintain cat's feeding/play schedule",
          "Extra gentle attention from remaining family",
          "Consider Feliway for stress reduction"
        ]
      },
      
      when_person_moving_away: {
        title: "When Primary Caregiver Moving Out (Divorce, College, etc.)",
        
        if_possible: [
          {
            ideal: "Gradual Transition",
            how: "Person gradually reduces time at home over weeks",
            why: "Cat adjusts slowly instead of sudden abandonment"
          },
          {
            transition: "New Primary Caregiver",
            how: [
              "New person takes over ALL cat care immediately",
              "Feeding, play, litter, attention",
              "Cat learns to rely on new person BEFORE old person leaves"
            ],
            timeline: "Start 2-4 weeks before departure if possible"
          }
        ],
        
        after_departure: [
          "Don't let person visit for first 2-4 weeks (confusing for cat)",
          "After that, occasional visits okay but keep brief",
          "Maintain new routine consistently"
        ]
      }
    },
    
    your_own_grief: {
      title: "Managing Your Own Anticipatory Grief",
      
      reality: "You're grieving too. This is one of the hardest experiences - watching a loved one or pet die.",
      
      for_your_cat: [
        "Cats sense your sadness and stress",
        "Try to maintain composure around cat when possible",
        "It's okay to cry, but prolonged constant crying can stress cat",
        "Maintain cat's routine even when yours is chaos"
      ],
      
      for_you: [
        "Seek support - friends, family, grief counselor, pet loss support groups",
        "Allow yourself to grieve in advance",
        "Make decisions about euthanasia/end-of-life care now, not in crisis",
        "Take care of yourself so you can care for surviving cat after loss"
      ]
    },
    
    timeline_expectations: {
      title: "What to Expect After Loss Occurs",
      
      even_with_preparation: "Surviving cat will still grieve. Preparation helps but doesn't eliminate grief.",
      
      typical_timeline: [
        "Week 1-2: Searching, some crying, possible appetite decrease (but LESS than without preparation)",
        "Week 3-4: Searching decreases, appetite returns",
        "Week 6-8: Mostly adjusted",
        "2-3 months: Back to normal personality (with some changes)"
      ],
      
      success: "Cat that was gradually prepared typically grieves for SHORTER time and LESS intensely than cat experiencing sudden loss."
    },
    
    when_to_add_new_companion: {
      title: "Getting Another Pet",
      
      not_before_death: "Don't bring new cat BEFORE companion dies. Adds stress to dying pet and confuses grieving process.",
      
      after_death: [
        "Wait minimum 6-8 weeks after loss",
        "Let surviving cat process grief first",
        "Then evaluate if cat would benefit from new companion",
        "See 'When to Consider New Companion' guidance in main grief protocol"
      ]
    }
  }

};
