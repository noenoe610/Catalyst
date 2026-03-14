// SOLUTIONS DATABASE - Carrier/Travel Anxiety
// Based on 14 expert cat behavior books + Fear-Free veterinary practices

const SOLUTIONS_DATABASE = {
  
  // ═══════════════════════════════════════════════════════════════
  // CRISIS PROTOCOL (Vet Visit in < 2 Weeks)
  // ═══════════════════════════════════════════════════════════════
  
  "crisis_protocol": {
    id: "crisis_protocol",
    icon: "🚨",
    title: "Emergency Protocol: Vet Visit Within 2 Weeks",
    subtitle: "Not enough time for gradual training — here's how to minimize trauma",
    urgency: "vet_required",
    
    layer1_quick_action: {
      label: "YOU NEED IMMEDIATE STRATEGIES",
      text: "There isn't time for the full desensitization protocol before your appointment. The goal now is harm reduction: get cat to vet with minimum trauma, then start long-term training for next time. This combines medication, gentle handling techniques, and crisis management."
    },
    
    option_1_medication: {
      title: "Option 1: Pre-Visit Medication (RECOMMENDED)",
      why: "Anti-anxiety medication is humane and significantly reduces trauma to your cat. The Fear-Free veterinary movement recommends this for anxious cats.",
      
      gabapentin: {
        title: "Gabapentin (First Choice)",
        what: "Prescription anti-anxiety medication that reduces fear and provides mild sedation",
        dose: "Typically 50-100mg for average cat (vet will prescribe correct dose)",
        timing: "Give 2-3 hours before vet appointment",
        how_to_give: [
          "Pill pocket treats (Greenies Pill Pockets)",
          "Crush and mix with small amount of wet food",
          "Compounded liquid or transdermal gel (ask vet)",
          "Give on empty stomach for faster absorption"
        ],
        effects: "Cat will be calmer, more relaxed, slightly wobbly. This is normal and safe.",
        safety: "Very safe medication, minimal side effects. Can be used for every vet visit.",
        get_it: "Call your vet TODAY. Many vets will prescribe over phone for established patients. If not established, may need brief appointment first."
      },
      
      alternatives: {
        title: "Alternative Medications",
        options: [
          {
            med: "Trazodone",
            dose: "50mg for average cat",
            timing: "Give 1-2 hours before",
            note: "Similar to gabapentin, some cats respond better to this"
          },
          {
            med: "Alprazolam (Xanax)",
            dose: "Vet determines",
            timing: "Give 1-2 hours before",
            note: "For severe cases, controlled substance"
          }
        ]
      },
      
      for_motion_sickness: {
        title: "If Cat Vomits in Car (Motion Sickness)",
        med: "Cerenia (maropitant)",
        what: "Anti-nausea medication",
        dose: "Vet will prescribe",
        timing: "Give 2 hours before car ride",
        note: "Very effective for motion sickness, safe for cats"
      }
    },
    
    option_2_towel_method: {
      title: "Option 2: Towel Burrito Method (Getting Cat Into Carrier)",
      why: "Reduces scratching, provides containment that paradoxically calms some cats, minimizes wrestling",
      
      preparation: {
        title: "Setup (Do Before Attempting)",
        checklist: [
          { text: "Choose small room (bedroom or bathroom) where cat already is", checked: false },
          { text: "Bring carrier into room, remove top if possible", checked: false },
          { text: "Place soft towel or blanket inside carrier", checked: false },
          { text: "Have large bath towel ready for wrapping", checked: false },
          { text: "Close door so cat can't escape to rest of house", checked: false }
        ]
      },
      
      technique: {
        title: "Step-by-Step Towel Wrap",
        steps: [
          "Approach cat calmly (don't chase around room)",
          "Gently drape large towel over cat's back",
          "Wrap cat burrito-style with just head poking out",
          "Hold securely but not tightly — cat should feel contained",
          "Lift wrapped cat and lower gently into carrier from top (if top-loading)",
          "If front-loading: slide wrapped cat in bottom-first",
          "Close carrier door quickly but calmly",
          "Remove wrapping towel OR leave if it calms cat"
        ]
      },
      
      important_notes: [
        "Move slowly and deliberately — rushing increases panic",
        "Don't talk or soothe excessively (increases cat's anxiety)",
        "One smooth motion into carrier is better than multiple attempts",
        "If cat escapes first attempt, take 10-minute break before trying again"
      ]
    },
    
    option_3_mobile_vet: {
      title: "Option 3: Mobile Vet / House Call (IF AVAILABLE)",
      why: "Eliminates car ride and unfamiliar clinic environment",
      
      benefits: [
        "Cat stays in familiar home environment",
        "No car ride stress",
        "No other animals in waiting room",
        "Often calmer and more thorough exam possible"
      ],
      
      cost: "Usually $100-200 more than clinic visit, but worth it for severely anxious cats",
      
      find_one: [
        "Search 'mobile vet [your city]'",
        "Ask your regular vet for referrals",
        "Check Vetster (telemedicine + some mobile)",
        "Some mobile vets specialize in fear-free/low-stress"
      ]
    },
    
    day_of_visit: {
      title: "Day of Vet Visit: Minimize Trauma",
      
      before_leaving: [
        "Give medication 2-3 hours before appointment (if using)",
        "Don't feed cat morning of appointment (reduces car sickness)",
        "Spray Feliway in carrier 15 minutes before putting cat in",
        "Cover carrier with light blanket (darkness calms many cats)",
        "Play calming music or white noise during car ride"
      ],
      
      car_setup: [
        "Secure carrier with seatbelt or place in footwell",
        "NEVER hold carrier on lap (dangerous in accident)",
        "Face carrier forward (not sideways) to reduce motion sickness",
        "Keep car cool — cats overheat easily when stressed",
        "Drive smoothly — avoid sudden stops and sharp turns"
      ],
      
      at_clinic: [
        "Request to wait in car until exam room ready (avoid lobby)",
        "Ask if you can keep carrier covered until in exam room",
        "Request Fear-Free handling if available",
        "Ask vet to examine cat IN carrier if possible (remove top half)",
        "Stay calm yourself — cats sense your anxiety"
      ]
    },
    
    after_visit: {
      title: "After Vet Visit: Recovery",
      
      immediate: [
        "Let cat decompress in quiet room for 2-4 hours",
        "Provide food, water, litter box",
        "Don't force interaction — let cat come to you",
        "Treats and play when cat is ready"
      ],
      
      if_multi_cat: [
        "Keep returning cat separated for 2-4 hours",
        "Returning cat smells like vet clinic",
        "Other cats may hiss/attack (non-recognition aggression)",
        "Rub all cats with same towel to equalize scent",
        "Reintroduce gradually with treats"
      ]
    },
    
    start_training_now: {
      title: "After This Visit: Start Long-Term Training",
      why: "This crisis protocol gets you through THIS visit. But you need systematic desensitization for next time.",
      action: "Follow the Standard Desensitization Protocol (3-4 months). Start today by leaving carrier out permanently."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // SEVERE DESENSITIZATION (Extreme Panic + Have Time)
  // ═══════════════════════════════════════════════════════════════
  
  "severe_desensitization": {
    id: "severe_desensitization",
    icon: "⚠️",
    title: "Severe Anxiety: 4-5 Month Desensitization Protocol",
    subtitle: "Your cat has extreme carrier/travel fear — this requires patience, medication support, and very gradual steps",
    urgency: "none",
    
    layer1_quick_action: {
      label: "THIS WILL TAKE TIME",
      text: "Cats with severe anxiety (urinating, injuring themselves, extreme panic) need an extended, ultra-gradual approach. This protocol takes 4-5 months but has high success rate when followed consistently. You'll likely need medication support from your vet during training."
    },
    
    medication_support: {
      title: "Medication During Training (Recommended)",
      why: "Severe anxiety creates a state where learning is impossible. Medication reduces baseline anxiety so desensitization can work.",
      
      daily_anxiety_med: {
        title: "Daily Anti-Anxiety Medication",
        options: [
          {
            med: "Prozac (Fluoxetine)",
            how: "Daily pill or liquid",
            timeline: "Takes 4-6 weeks to reach full effect",
            benefit: "Reduces overall anxiety, makes training possible",
            note: "Stay on during entire training period, taper off slowly after success"
          },
          {
            med: "Zylkene (Supplement)",
            how: "Daily capsule with food",
            benefit: "Natural calming (milk protein), no prescription needed",
            note: "Less powerful than Prozac but good for moderate cases"
          }
        ],
        consult: "Discuss with vet which is appropriate for your cat's severity level"
      },
      
      training_day_support: {
        title: "Training Session Support",
        med: "Gabapentin",
        how: "Give 1-2 hours before training sessions involving carrier movement or car",
        dose: "Lower dose than for vet visits (vet advises)",
        why: "Reduces stress during higher-difficulty training steps"
      }
    },
    
    protocol: {
      title: "Ultra-Gradual Desensitization Protocol",
      
      phase1: {
        title: "Phase 1: Carrier Becomes Furniture (Weeks 1-6)",
        goal: "Carrier loses 'scary' association, becomes neutral/positive",
        timeline: "6 weeks (longer than standard protocol)",
        
        setup: {
          title: "Initial Setup",
          steps: [
            "Place carrier in main living area (not tucked away)",
            "Remove door completely (can't get trapped)",
            "Add ultra-soft bedding (fleece, synthetic sheepskin)",
            "Spray with Feliway 15 min before introducing",
            "Place YOUR worn t-shirt inside (familiar scent)"
          ]
        },
        
        week_1_2: {
          title: "Weeks 1-2: Ignore Carrier",
          protocol: [
            "Let carrier sit with no interaction",
            "Feed cat normal meals away from carrier",
            "Don't encourage cat to investigate",
            "Let cat approach on their own terms"
          ],
          why: "Cat needs to forget carrier = vet. Make it boring."
        },
        
        week_3_4: {
          title: "Weeks 3-4: Food Proximity",
          protocol: [
            "Day 1-3: Food bowl 6 feet from carrier",
            "Day 4-6: Move bowl to 4 feet",
            "Day 7-10: Move bowl to 2 feet",
            "Day 11-14: Bowl at carrier entrance"
          ],
          rule: "ONLY move closer if cat eating normally with no hesitation"
        },
        
        week_5_6: {
          title: "Weeks 5-6: Food Inside Carrier",
          protocol: [
            "Place food bowl just inside carrier entrance",
            "Gradually move deeper each day",
            "Eventually bowl at back of carrier",
            "Cat must go fully inside to eat"
          ],
          treats: "Also randomly toss high-value treats inside throughout day",
          toys: "Place favorite toys in carrier, let cat retrieve"
        },
        
        success_criteria: [
          "Cat voluntarily enters carrier multiple times per day",
          "Shows no fear or hesitation",
          "May choose to nap in carrier",
          "Relaxed body language near carrier"
        ]
      },
      
      phase2: {
        title: "Phase 2: Door Closing (Weeks 7-12)",
        goal: "Cat tolerates door closing without panic",
        timeline: "6 weeks (extra slow for severe cases)",
        
        week_7_8: {
          title: "Weeks 7-8: Door Touching",
          protocol: [
            "Cat eating inside carrier",
            "Gently touch door to carrier opening (don't close)",
            "Remove immediately",
            "Give extra treat",
            "Repeat 5-10 times per session, once daily"
          ]
        },
        
        week_9: {
          title: "Week 9: Close for 1 Second",
          protocol: [
            "Cat eating inside",
            "Close door, count 'one,' immediately open",
            "Jackpot treat",
            "Repeat 3-5 times per session"
          ],
          watch_for: "ANY sign of stress = you're moving too fast"
        },
        
        week_10_11: {
          title: "Weeks 10-11: Gradual Duration Increase",
          progression: "1 sec → 3 sec → 5 sec → 10 sec → 30 sec → 1 min → 3 min → 5 min",
          pace: "Spend 2-3 days at EACH duration before increasing",
          rule: "If cat shows stress at any level, stay there another week"
        },
        
        week_12: {
          title: "Week 12: Latching + Distance",
          steps: [
            "Close and latch door (but still nearby)",
            "Walk 5 feet away, return, open immediately",
            "Gradually increase distance you walk away",
            "Work up to leaving room for 30 seconds"
          ]
        }
      },
      
      phase3: {
        title: "Phase 3: Carrier Movement (Weeks 13-16)",
        goal: "Cat comfortable with carrier being lifted and moved",
        
        progression: [
          "Week 13: Lift 1 inch off ground, set down, open immediately",
          "Week 14: Lift to waist height, hold 2 seconds, set down",
          "Week 15: Walk 2 steps with carrier, set down",
          "Week 16: Carry to different rooms, gradually increase distance"
        ],
        
        important: "Each session ends with: set carrier down, open door, jackpot treats"
      },
      
      phase4: {
        title: "Phase 4: Car Desensitization (Weeks 17-20)",
        goal: "Cat comfortable in car, then short drives",
        
        stationary_car: [
          "Week 17: Carry carrier to car (not inside), treats",
          "Week 18: Place carrier in car (engine off), sit with cat 5 min",
          "Week 19: Engine on, not moving, 5 min sessions",
          "Week 20: Increase to 10 min stationary with engine"
        ],
        
        short_drives: [
          "Week 21: Reverse out driveway, pull back in (30 seconds)",
          "Week 22: Drive around block (2-3 minutes)",
          "Week 23: 5-minute drive to park, sit, return",
          "Week 24: 10-15 minute drives to various locations"
        ],
        
        critical: "NOT all drives should end at vet. Drive to happy places."
      }
    },
    
    troubleshooting_severe: {
      title: "When Progress Stalls",
      scenarios: [
        {
          problem: "Cat won't enter carrier even after weeks",
          solution: "Make carrier even more appealing: spray catnip, use puzzle feeder inside, play sessions around carrier. Consider switching carrier types (try top-loading if using front-loading)."
        },
        {
          problem: "Cat panics when door closes despite slow progression",
          solution: "Back up 2-3 steps. Consider gabapentin for door-closing sessions. Ensure you're truly at 1-second closures before progressing."
        },
        {
          problem: "Cat won't eat near carrier",
          solution: "Start with treats instead of meals. Use super high-value (tuna, chicken baby food). May need to start at 10 feet distance instead of 6."
        }
      ]
    },
    
    realistic_expectations: {
      title: "Timeline & Success Rates",
      reality: [
        "Full protocol takes 4-5 months minimum for severe cases",
        "Some cats need 6+ months",
        "Success rate is 80-90% with consistent training + medication",
        "Cat may never LOVE carrier but can learn to tolerate",
        "Medication may be needed for vet visits long-term even after training"
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // STANDARD DESENSITIZATION (Moderate Anxiety + Have Time)
  // ═══════════════════════════════════════════════════════════════
  
  "standard_desensitization": {
    id: "standard_desensitization",
    icon: "📅",
    title: "Standard 3-Month Desensitization Protocol",
    subtitle: "The gold-standard approach for carrier and travel anxiety",
    urgency: "none",
    
    layer1_quick_action: {
      label: "SYSTEMATIC APPROACH",
      text: "This is the proven method recommended by veterinary behaviorists. It takes 3-4 months but fundamentally changes your cat's relationship with the carrier and car. Consistency is key — even 10 minutes daily makes progress."
    },
    
    overview: {
      title: "Protocol Overview",
      phases: [
        "🏠 **Phase 1 (Weeks 1-4):** Carrier becomes furniture — always visible, positive associations",
        "🚪 **Phase 2 (Weeks 5-8):** Door closing desensitization — gradual tolerance",
        "📦 **Phase 3 (Weeks 9-12):** Carrier movement — lifting and carrying",
        "🚗 **Phase 4 (Weeks 13-16):** Car desensitization — stationary then short drives",
        "🏥 **Phase 5 (Optional, Weeks 17-20):** Vet clinic happy visits"
      ],
      key_principle: "Never force, never rush. If cat shows stress, back up a step."
    },
    
    phase1: {
      title: "Phase 1: Make Carrier Part of Home (Weeks 1-4)",
      goal: "Break the 'carrier only appears before vet' association",
      
      setup: {
        title: "Initial Setup",
        checklist: [
          { text: "Place carrier in main living area (living room, bedroom)", checked: false },
          { text: "Remove door or secure it open (cat can't get trapped)", checked: false },
          { text: "Add soft, cozy bedding inside", checked: false },
          { text: "Leave carrier out 24/7 — NEVER put away", checked: false }
        ]
      },
      
      feeding_protocol: {
        title: "Feeding Near and In Carrier",
        schedule: [
          "Days 1-3: Food bowl 6 feet from carrier",
          "Days 4-7: Bowl 3 feet from carrier",
          "Days 8-11: Bowl at carrier entrance",
          "Days 12-15: Bowl just inside carrier",
          "Days 16+: Bowl at back of carrier (cat must enter fully)"
        ],
        rule: "ONLY progress if cat eating normally with zero hesitation"
      },
      
      treats_and_toys: {
        title: "Additional Positive Associations",
        activities: [
          "Randomly toss treats inside carrier throughout day",
          "Place favorite toys in carrier",
          "Catnip/silvervine inside (if cat enjoys)",
          "Play wand toy games near and around carrier",
          "Let cat discover treats as surprise (builds positive association)"
        ]
      },
      
      success_markers: [
        "Cat voluntarily enters carrier to eat, play, or explore",
        "No fear or avoidance behavior",
        "May choose to nap in carrier",
        "Treats carrier as normal piece of furniture"
      ]
    },
    
    phase2: {
      title: "Phase 2: Door Closing Practice (Weeks 5-8)",
      goal: "Cat tolerates closed door without panic",
      
      progression: {
        title: "Gradual Door Closing",
        week5: "Touch door to opening (don't close), treat, remove",
        week6: "Close door 1 second, open immediately, jackpot treat. Repeat 5x daily.",
        week7: "Gradually increase: 3 sec → 5 sec → 10 sec → 30 sec. Spend 2 days at each duration.",
        week8: "Work up to 5 minutes door closed. Add latching sound, then actual latch."
      },
      
      technique: [
        "Cat should be eating treats inside during practice",
        "If cat stops eating or shows stress = you're moving too fast",
        "Always end session by opening door and giving treats",
        "Practice once or twice daily, keep sessions short"
      ],
      
      walking_away: {
        title: "Adding Distance",
        when: "Once cat tolerates 5 min with door closed",
        how: [
          "Close door, walk 5 feet away, return, open, treat",
          "Gradually increase distance",
          "Eventually: close door, leave room 30 seconds, return, treat",
          "Work up to 5 minutes out of room"
        ]
      }
    },
    
    phase3: {
      title: "Phase 3: Carrier Movement (Weeks 9-12)",
      goal: "Cat stays calm when carrier is lifted and moved",
      
      progression: [
        {
          week: "Week 9",
          action: "Lift carrier 1 inch off ground, set down immediately, open, treat",
          frequency: "5-10 times daily"
        },
        {
          week: "Week 10",
          action: "Lift to waist height, hold 2 seconds, set down gently, open, treat",
          note: "Watch cat's body language — should stay relaxed"
        },
        {
          week: "Week 11",
          action: "Walk 2-5 steps with carrier, set down, open, treats",
          progression: "Gradually increase number of steps"
        },
        {
          week: "Week 12",
          action: "Carry to different rooms (bathroom, kitchen, back to living room)",
          goal: "Cat comfortable being moved anywhere in house"
        }
      ]
    },
    
    phase4: {
      title: "Phase 4: Car Desensitization (Weeks 13-16)",
      goal: "Cat comfortable in stationary car, then short drives",
      
      stationary: {
        title: "Part A: Stationary Car Practice",
        steps: [
          "Carry carrier outside, set on porch, treats",
          "Carry to driveway, set on ground, treats",
          "Place carrier in car (back seat), door open, treats",
          "Sit in car with cat (engine off) for 2-5 minutes",
          "Start engine (still not moving), sit 5 minutes",
          "Engine + radio on, 5-10 minutes"
        ],
        frequency: "Daily or every other day"
      },
      
      movement: {
        title: "Part B: Short Drives",
        progression: [
          "Reverse out of driveway, pull back in (30 sec drive)",
          "Drive around block (2-3 min)",
          "5-minute drive to park, sit in parking lot, return",
          "10-minute drive to coffee shop drive-through (treat from barista!)",
          "15-20 minute drives to various places"
        ],
        critical: "NOT all drives should end at vet. Create positive car associations."
      },
      
      motion_sickness: {
        title: "If Cat Gets Car Sick",
        solutions: [
          "Face carrier forward (not sideways) in car",
          "Drive smoothly — avoid sudden stops",
          "Fresh air — crack window slightly",
          "Don't feed 2-3 hours before car ride",
          "Ask vet for Cerenia (anti-nausea medication)",
          "Ginger snap treats (small amounts, natural anti-nausea)"
        ]
      }
    },
    
    phase5_optional: {
      title: "Phase 5: Vet Clinic Happy Visits (Optional, Weeks 17-20)",
      goal: "Make vet clinic less scary through positive non-exam visits",
      
      how: [
        "Call vet, ask if they support 'happy visits'",
        "Visit 1: Drive to vet, sit in parking lot 5 min, go home",
        "Visit 2: Enter lobby, get treat from receptionist, leave immediately",
        "Visit 3: Enter exam room (no exam), treats from vet tech, leave",
        "Visit 4: Quick weight check only, treats, leave",
        "Visit 5: Brief exam (teeth check), lots of treats, leave"
      ],
      
      frequency: "One visit every 1-2 weeks",
      cost: "Some vets do happy visits free, others charge $20-30",
      worth_it: "Dramatically reduces fear of vet clinic itself"
    },
    
    maintenance: {
      title: "After Training: Maintenance",
      ongoing: [
        "Keep carrier out permanently forever",
        "Continue occasional treats in carrier",
        "Short car rides every few weeks to maintain comfort",
        "Use medication for actual vet visits if needed (gabapentin)",
        "If anxiety returns, go back through protocol at faster pace"
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // ABBREVIATED TRAINING (1-2 Months Available)
  // ═══════════════════════════════════════════════════════════════
  
  "abbreviated_training": {
    id: "abbreviated_training",
    icon: "⚡",
    title: "6-Week Fast-Track Carrier Training",
    subtitle: "Condensed desensitization when you have 1-2 months before vet visit",
    urgency: "none",
    
    layer1_quick_action: {
      label: "YOU HAVE SOME TIME BUT NOT MONTHS",
      text: "With 6-8 weeks, you can do abbreviated carrier training that covers the essentials. This won't be as thorough as the full 4-month protocol, but it significantly reduces anxiety and sets foundation for future improvement. Expect to still use anti-anxiety medication (gabapentin) for the actual vet visit, but the training makes everything easier."
    },
    
    realistic_expectations: {
      title: "What to Expect with Abbreviated Training",
      reality: "In 6 weeks, most cats won't be completely anxiety-free, but you will see meaningful improvement:",
      benefits: [
        "Getting cat into carrier becomes easier (less fighting/hiding)",
        "Cat tolerates being in carrier with less panic",
        "Car rides produce less stress (though medication still helps)",
        "Recovery time after vet visit is faster",
        "Foundation built for continued improvement after this appointment"
      ],
      important: "This is a starting point, not a complete solution. Plan to continue training after the vet visit for long-term success."
    },
    
    start_training_now: {
      title: "Start Immediately",
      why: "Every day of desensitization helps. Even starting 4 weeks before makes a difference.",
      checklist: [
        { text: "Schedule vet appointment if not already done (gives you target date)", checked: false },
        { text: "Buy top-loading carrier if you don't have one (makes training easier)", checked: false },
        { text: "Request gabapentin prescription from vet for visit day", checked: false },
        { text: "Ask vet if they're Fear-Free certified (better handling techniques)", checked: false },
        { text: "Clear calendar for daily 5-10 min training sessions", checked: false }
      ]
    },
    
    protocol: {
      title: "6-Week Accelerated Protocol",
      key_principle: "Each week builds on the previous. Don't skip ahead even if cat seems ready - trust the process.",
      
      week_1_2: {
        title: "Weeks 1-2: Carrier Becomes Furniture",
        goal: "Break the 'carrier = vet' association",
        protocol: [
          "Put carrier out in main living area — NEVER put away",
          "Remove door completely (cat can't get trapped)",
          "Place soft blanket inside",
          "Feed cat's meals progressively closer:",
          "  Days 1-3: Bowl 6 feet from carrier",
          "  Days 4-7: Bowl 3 feet from carrier",
          "  Days 8-10: Bowl at carrier entrance",
          "  Days 11-14: Bowl inside carrier, at back"
        ],
        rule: "NO closing door yet. NO forcing cat in. Let them explore naturally.",
        treats: "Also randomly toss high-value treats into carrier 2-3x per day"
      },
      
      week_3_4: {
        title: "Weeks 3-4: Door Closing Desensitization",
        goal: "Cat tolerates door being closed without panic",
        progression: [
          "Day 1-2: Touch door to carrier while cat eating inside (don't close)",
          "Day 3-4: Close door for 1 second, immediately open",
          "Day 5-6: Close door for 3 seconds",
          "Day 7-8: Close door for 5 seconds",
          "Day 9-10: Close door for 10 seconds",
          "Day 11-12: Close and latch for 15 seconds",
          "Day 13-14: Latched for 30 seconds, walk away 5 feet"
        ],
        critical: "If cat panics at any step, go back to previous duration. Better slow than traumatizing.",
        success_markers: [
          "Cat continues eating with door closed",
          "No crying, scratching, or escape attempts",
          "Stays calm when you walk away briefly"
        ]
      },
      
      week_5: {
        title: "Week 5: Carrier Movement",
        goal: "Cat comfortable with carrier being lifted and moved",
        steps: [
          "Day 1-2: Lift carrier 1 inch off ground, set down, open immediately, treat",
          "Day 3-4: Lift to waist height, hold 2 seconds, set down, treat",
          "Day 5: Walk 5 steps with carrier, set down, treat",
          "Day 6: Carry to different room, set down, open, treat",
          "Day 7: Carry outside to porch, set down, open, treat"
        ],
        important: "Always open carrier immediately after setting down. Cat learns 'movement = temporary, I get out soon'"
      },
      
      week_6: {
        title: "Week 6: Car Introduction",
        goal: "Reduce fear of car itself",
        stationary_car: [
          "Days 1-2: Carrier in car (engine off), you sit with cat 2 minutes",
          "Days 3-4: Engine on but not moving, 3 minutes",
          "Days 5-6: Back out of driveway and back in (30 seconds of movement)"
        ],
        short_drives: [
          "Day 7: Drive around block (2-3 minutes), return home, treats and play"
        ],
        note: "If vet visit is Week 7, this is all the car training you'll get. Gabapentin essential for actual visit."
      }
    },
    
    day_of_visit: {
      title: "Day of Vet Visit",
      medication_support: {
        title: "Use Gabapentin",
        dose: "50-100mg (vet prescribed dose) given 2-3 hours before appointment",
        why: "Training helps, but medication ensures visit goes smoothly and doesn't undo your progress",
        effects: "Cat will be calmer, slightly wobbly. This is normal and wears off in 4-6 hours."
      },
      
      preparation: [
        "Feed small meal 3-4 hours before (not on completely empty stomach)",
        "Give gabapentin 2-3 hours before departure",
        "Put favorite blanket in carrier",
        "Cover carrier with light blanket during transport (darkness calms many cats)",
        "Drive smoothly — avoid sudden stops and turns",
        "Bring high-value treats for after exam"
      ],
      
      at_clinic: [
        "Request to wait in car until room ready (avoid stressful lobby)",
        "Ask vet to examine cat in carrier bottom if possible (less restraint)",
        "Bring treats for vet tech to offer during exam",
        "Stay calm yourself — cats read your anxiety"
      ]
    },
    
    after_visit: {
      title: "After the Vet Visit",
      immediate: [
        "Give favorite treats as soon as you get home",
        "Open carrier and let cat leave on their own timeline",
        "Don't follow cat if they want to hide (normal)",
        "Offer favorite food within 1-2 hours"
      ],
      
      recovery: "Most cats recover within 2-4 hours with this training + medication (vs 24-48 hours untrained)",
      
      next_steps: [
        "KEEP carrier out permanently — don't put away",
        "Continue feeding near/in carrier",
        "Keep doing short car rides every 2-3 weeks",
        "For next vet visit in 6-12 months, you'll have more time for full protocol"
      ]
    },
    
    troubleshooting: {
      title: "If Training Isn't Going Well",
      scenarios: [
        {
          problem: "Cat won't go near carrier even for food",
          solution: "Move slower. Start with food 10 feet away. Be patient. May need 3-4 weeks for this step alone."
        },
        {
          problem: "Cat panics when door closes",
          solution: "Went too fast. Go back to just touching door. Spend full week at each duration increase."
        },
        {
          problem: "Running out of time before vet visit",
          solution: "Do what you can. Even partial training helps. Definitely use gabapentin. Carrier being 'out' alone is progress."
        },
        {
          problem: "Cat seems fine in training but panics on vet day",
          solution: "This is normal. Vet day is different context. Medication bridges the gap. Keep training after visit."
        }
      ]
    },
    
    alternatives: {
      title: "If Training Isn't Working",
      options: [
        {
          option: "Mobile/House-Call Vet",
          how: "Vet comes to your home",
          benefit: "Eliminates carrier and car entirely",
          cost: "$150-300 but worth it for severe cases"
        },
        {
          option: "Medication-Only Approach",
          how: "Use gabapentin or trazodone for every vet visit without training",
          benefit: "Gets you to vet safely while you work on training long-term",
          note: "Not ideal but better than skipping vet care"
        }
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // PREVENTION MODE (Mild Anxiety / No Current Issues)
  // ═══════════════════════════════════════════════════════════════
  
  "prevention_mode": {
    id: "prevention_mode",
    icon: "✅",
    title: "Prevention & Optimization Protocol",
    subtitle: "Making vet visits easier when your cat already tolerates them",
    urgency: "none",
    
    layer1_quick_action: {
      label: "YOUR CAT IS DOING WELL — LET'S KEEP IT THAT WAY",
      text: "Your cat handles carriers and vet visits relatively well, which is great! The goal now is to maintain this and optimize the experience so it never becomes a problem. These strategies prevent anxiety from developing and make visits even smoother."
    },
    
    overview: {
      title: "Prevention Philosophy",
      key_principle: "It's easier to prevent carrier anxiety than to fix it. Small consistent efforts keep vet visits stress-free.",
      benefits: [
        "Vet visits stay easy as cat ages",
        "Medical emergencies less traumatic (cat already comfortable with carrier/car)",
        "Can travel with cat if needed (moving, vacations)",
        "Stronger bond with cat (no trust-breaking wrestling into carrier)"
      ]
    },
    
    carrier_setup: {
      title: "Optimal Carrier Setup",
      
      best_practices: {
        title: "Keep It Positive",
        protocol: [
          "Leave carrier out permanently in living area (not stored away)",
          "Soft bedding inside that cat likes",
          "Toss treats inside randomly 2-3x per week",
          "Let carrier be a 'sometimes napping spot'",
          "Never only bring out carrier before vet (breaks association)"
        ]
      },
      
      equipment: {
        title: "Recommended Carrier Type",
        options: [
          "Top-loading hard-sided carrier (easiest for vet exams)",
          "Sleepypod (high-quality, crash-tested, top-loading)",
          "Expandable carriers for anxious cats who like more space"
        ],
        features: "Look for: removable top, good ventilation, secure latches, easy to clean"
      }
    },
    
    maintenance: {
      title: "Ongoing Maintenance Activities",
      
      frequency: "Do these regularly to keep skills sharp",
      
      activities: [
        {
          activity: "Carrier Feeding",
          how: "Feed 1-2 meals per week inside carrier with door open",
          frequency: "Weekly",
          benefit: "Maintains positive carrier association"
        },
        {
          activity: "Practice Drives",
          how: "Short 5-10 min car rides to non-vet destinations",
          frequency: "Every 2-4 weeks",
          benefit: "Prevents 'car = vet only' association"
        },
        {
          activity: "Happy Vet Visits",
          how: "Stop by vet just for weigh-in and treats (no exam)",
          frequency: "2-3 times per year between regular visits",
          benefit: "Vet clinic stays positive, not just associated with scary procedures"
        }
      ]
    },
    
    vet_visit_optimization: {
      title: "Making Vet Visits Even Better",
      
      before_leaving: [
        "Feed small meal 2-3 hours before (not completely empty stomach)",
        "Place familiar-scented blanket in carrier",
        "Speak calmly, don't show your own anxiety",
        "Consider Feliway spray in carrier 15 min before use (calming pheromones)"
      ],
      
      at_clinic: [
        "Book first appointment of day (quieter, less wait)",
        "Ask to wait in car until room ready (skip busy lobby)",
        "Bring high-value treats for during/after exam",
        "Request Fear-Free handling if available"
      ],
      
      after_visit: [
        "Immediate treats and praise when you get home",
        "Offer favorite food within an hour",
        "Play session to burn off any residual stress",
        "Keep carrier out (don't put away until next vet visit)"
      ]
    },
    
    medication_consideration: {
      title: "When to Consider Medication",
      when: "Even for cats who tolerate vet visits, medication can help in specific situations:",
      scenarios: [
        "Painful procedures (dental work, injections)",
        "Long appointments (surgery drop-off)",
        "Very stressful exams (senior wellness panels with lots of handling)",
        "Cat showing signs of increasing anxiety over time"
      ],
      
      gabapentin: {
        title: "Gabapentin for Stress Reduction",
        what: "Safe anti-anxiety medication given before vet visits",
        dose: "50-100mg, 2-3 hours before appointment",
        why: "Reduces stress even for cats who 'tolerate' visits — makes it actually pleasant vs just bearable",
        note: "Ask your vet. Many Fear-Free vets recommend this for all cats, not just anxious ones."
      }
    },
    
    special_situations: {
      title: "Handling Special Circumstances",
      
      solutions: [
        {
          situation: "Moving/Long-Distance Travel",
          preparation: [
            "Practice longer car rides in weeks before move",
            "Get gabapentin prescription for moving day",
            "Pack comfort items: favorite blanket, toys, treats",
            "Plan rest stops every 2-3 hours for water"
          ]
        },
        {
          situation: "Emergency Vet Visits",
          preparation: [
            "Keep carrier always accessible (don't need to search in crisis)",
            "Have gabapentin on hand even if you don't usually use it",
            "Know location of 24-hour emergency vet",
            "Practice 'cooperative care' at home (let cat sniff medical supplies, gentle restraint practice)"
          ]
        },
        {
          situation: "Multi-Cat Household",
          tips: [
            "Each cat gets own carrier (no sharing - scent matters)",
            "Take cats to vet on different days if possible (reduces chaos)",
            "If same-day visits needed, separate cats for 2-4 hours after return (non-recognition aggression)",
            "Feed all cats treats together after vet visit (positive association)"
          ]
        }
      ]
    },
    
    watch_for: {
      title: "Early Warning Signs",
      note: "If you notice these, switch to abbreviated training protocol before anxiety becomes severe:",
      signs: [
        "Cat starts hiding when carrier appears (even if you bring out rarely)",
        "Increased resistance getting into carrier over time",
        "Taking longer to recover after vet visits (hiding for 24+ hours)",
        "Reluctance to eat near carrier even with treats",
        "Trembling or excessive vocalization in carrier (even if tolerates overall)"
      ],
      action: "Address early! Easier to prevent escalation than to fix severe anxiety."
    },
    
    long_term_benefits: {
      title: "Why Prevention Matters",
      reality: "Cats who stay comfortable with carriers/travel throughout their life:",
      benefits: [
        "Get better veterinary care (you're not avoiding appointments)",
        "Safer in emergencies (can evacuate quickly if needed)",
        "More opportunities (can travel to cat-sitter, move houses, visit family)",
        "Less stress-related health issues (chronic stress impacts immune system)",
        "Better quality of life overall"
      ],
      worth_it: "Spending 5-10 minutes per week on maintenance = lifetime of easier vet visits"
    }
  }

};
