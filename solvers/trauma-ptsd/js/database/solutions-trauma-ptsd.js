// SOLUTIONS DATABASE - Trauma/PTSD Recovery
// Based on 14 expert cat behavior books + veterinary behavioral medicine

const SOLUTIONS_DATABASE = {
  
  // ═══════════════════════════════════════════════════════════════
  // EMERGENCY: NOT EATING (Trauma-Related)
  // ═══════════════════════════════════════════════════════════════
  
  "emergency_not_eating_trauma": {
    id: "emergency_not_eating_trauma",
    icon: "🚨",
    title: "EMERGENCY: Traumatized Cat Not Eating",
    subtitle: "Your cat's fear has prevented eating — this is a medical emergency",
    urgency: "emergency",
    
    layer1_quick_action: {
      label: "VET IMMEDIATELY",
      text: "Cats who don't eat for 24+ hours risk hepatic lipidosis (fatal liver disease). Fear-related appetite loss can quickly become medical crisis. Call vet NOW for emergency appointment and appetite stimulant. Cat may need syringe feeding or hospitalization."
    },
    
    why_urgent: {
      title: "Why This Can't Wait",
      hepatic_lipidosis: {
        condition: "Fatty Liver Disease",
        timeline: "Can develop within 48-72 hours of not eating",
        danger: "Cat's body mobilizes fat for energy, overwhelms liver, causes liver failure",
        fatal: "Yes, if untreated. Requires immediate intervention.",
        high_risk: "Overweight cats at highest risk"
      }
    },
    
    immediate_actions: {
      title: "While Waiting for Vet",
      try_now: [
        {
          action: "Offer Ultra High-Value Foods",
          options: ["Tuna in water", "Rotisserie chicken (plain)", "Chicken baby food (Gerber, no onion/garlic)", "Bonito flakes", "Squeeze-up treats (Churu, Delectables)"],
          how: "Warm slightly, hand-feed if cat allows, don't force"
        },
        {
          action: "Reduce All Stress",
          steps: ["Move cat to quiet room alone", "Dim lights", "Soft music or white noise", "Remove other pets temporarily", "Minimal human interaction"]
        },
        {
          action: "Check for Medical Issues",
          look_for: ["Injuries from trauma", "Pain signs (reluctance to move)", "Vomiting or diarrhea", "Difficulty breathing"]
        }
      ],
      do_not: ["Wait another day hoping cat will eat", "Force-feed without vet guidance (aspiration risk)", "Assume cat will 'eat when hungry' — traumatized cats often won't"]
    },
    
    vet_treatment: {
      title: "What Vet Will Do",
      examination: ["Full physical exam", "Check for injuries, pain", "Blood work (liver enzymes, kidney function)", "Assess dehydration"],
      treatment: [
        {
          intervention: "Appetite Stimulant",
          medication: "Mirtazapine (pill or transdermal gel)",
          works: "Within 1-2 hours, increases appetite",
          duration: "Lasts 24 hours, may need several days"
        },
        {
          intervention: "Anti-Nausea Medication",
          when: "If cat showing nausea signs",
          helps: "Allows cat to eat"
        },
        {
          intervention: "Syringe Feeding",
          what: "Vet teaches you to syringe-feed at home",
          temporary: "Until cat eating voluntarily"
        },
        {
          intervention: "Hospitalization (Severe Cases)",
          when: "Liver values elevated, severe dehydration",
          includes: "IV fluids, feeding tube, intensive monitoring"
        }
      ]
    },
    
    after_crisis: {
      title: "After Eating Crisis Resolved",
      continue: "Follow trauma recovery protocol to prevent relapse",
      address_fear: "Must reduce underlying fear or appetite will drop again",
      medication: "May need long-term anti-anxiety medication (Prozac) alongside trauma work"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // ACUTE TRAUMA STABILIZATION (Recent Trauma)
  // ═══════════════════════════════════════════════════════════════
  
  "acute_trauma_stabilization": {
    id: "acute_trauma_stabilization",
    icon: "🩹",
    title: "Acute Trauma: Stabilization Phase",
    subtitle: "Your cat recently experienced trauma — first 4 weeks are critical for recovery foundation",
    urgency: "none",
    
    layer1_quick_action: {
      label: "IMMEDIATE CRISIS SUPPORT",
      text: "First month after trauma is stabilization phase. Cat is in acute stress response. Goals: ensure safety, treat medical issues, provide sanctuary, allow decompression. This is NOT the time for behavioral work — just survival and safety. Healing begins after stabilization."
    },
    
    critical_first_steps: {
      title: "Critical First Steps (Do Immediately)",
      
      ensure_safety: {
        icon: "🛡️",
        title: "1. Ensure Physical Safety",
        verify: [
          "Cat removed from trauma source (no longer in danger)",
          "Cannot be re-exposed to trigger",
          "Protected from other pets if fear-aggressive",
          "Cannot escape/hide in dangerous places"
        ],
        if_still_in_danger: "Trauma recovery cannot begin while cat still exposed to trauma. Must remove from situation first."
      },
      
      medical_care: {
        icon: "🏥",
        title: "2. Immediate Veterinary Examination",
        why_essential: [
          "Injuries need treatment before behavioral work",
          "Pain exacerbates fear responses",
          "Medical issues (UTI, internal injuries) can mimic trauma symptoms",
          "Medications may be needed for recovery"
        ],
        vet_exam_includes: ["Full physical examination", "Pain assessment", "X-rays if trauma involved impact", "Blood work if appropriate", "Discussion of anti-anxiety medication"],
        if_cat_too_fearful: {
          problem: "Cat too traumatized to get to vet",
          solutions: ["Mobile vet (home visit)", "Pre-visit sedation (gabapentin 2 hours before)", "Vet can prescribe sedation over phone if established patient", "Don't skip — exam is essential"]
        }
      },
      
      safe_space_setup: {
        icon: "🏠",
        title: "3. Create Safe Space (Cat's Sanctuary)",
        why: "Traumatized cats need total control over environment initially",
        choose_room: {
          ideal: "Quiet spare bedroom or bathroom",
          characteristics: ["Low traffic area", "Away from noise sources", "No triggers visible (if scared of dogs, not room where dog is)", "Small enough to feel secure but room to move"]
        },
        setup_checklist: [
          {
            item: "Multiple Hiding Spots",
            options: ["Cardboard boxes with entry holes", "Cat cave or covered bed", "Access under bed/furniture", "2-3 hide options (cat chooses preferred)"],
            critical: "Hiding is healthy coping mechanism — don't force cat out"
          },
          {
            item: "Vertical Escape",
            why: "Height = safety in cat psychology",
            provide: ["Cat tree or shelving", "Allows cat to feel secure", "View of room from above"]
          },
          {
            item: "Resources",
            setup: ["Litter box (away from food)", "Food and water (separate locations)", "Scratching post", "Soft bedding"]
          },
          {
            item: "Comfort Items",
            include: ["Your worn t-shirt (scent comfort)", "Blanket draped over box (den-like)", "Soft fleece bedding"]
          },
          {
            item: "Ambiance",
            create: ["Dim lighting (not pitch black)", "White noise or 'Through a Cat's Ear' music", "Feliway diffuser plugged in", "No TV (too stimulating)", "No strong scents"]
          }
        ]
      }
    },
    
    week_1_4_protocol: {
      title: "Weeks 1-4: Decompression Protocol",
      goal: "Let cat stabilize, process trauma, feel safe enough to eat and sleep",
      
      your_role: {
        title: "Your Role During Stabilization",
        mindset: "You are provider of resources, not friend yet. Cat needs space more than interaction.",
        
        do_list: [
          {
            action: "Respect Hiding",
            expect: "Cat will hide 90-100% of time initially",
            this_is_normal: "Hiding = coping mechanism, not problem",
            allow: "Cat stays hidden as long as needed",
            dont: "Never force cat out of hiding"
          },
          {
            action: "Establish Strict Routine",
            why: "Predictability = safety for traumatized cats",
            implement: ["Feed at exact same times daily", "Enter room same time for cleaning", "Spend same amount of time (5-10 min)", "Leave at same time"],
            consistency: "Cat learns to predict your behavior = reduces fear"
          },
          {
            action: "Minimal Interaction",
            when_entering: ["Move slowly and calmly", "No eye contact initially (perceived as threat)", "Speak softly or not at all", "Do task (food, litter) and leave", "Maximum 5-10 minutes in room"],
            never: "Don't try to pet, touch, or interact with cat"
          },
          {
            action: "Monitor from Distance",
            check: ["Is food being eaten? (check level)", "Is litter box being used?", "Any signs of illness?", "Any self-harm behaviors?"],
            method: "Observe evidence, don't observe cat directly"
          }
        ],
        
        dont_list: [
          "❌ Try to pet or touch cat",
          "❌ Force cat out of hiding",
          "❌ Bring visitors to 'meet' cat",
          "❌ Make loud noises in room",
          "❌ Move quickly or suddenly",
          "❌ Stare directly at cat",
          "❌ Corner or trap cat",
          "❌ Rush the process"
        ]
      },
      
      calming_aids: {
        title: "Use Calming Aids",
        feliway: {
          product: "Feliway Classic Diffuser",
          what: "Synthetic cat facial pheromone",
          how: "Plug in safe room, run 24/7",
          duration: "Entire first 4-6 weeks",
          helps: "Promotes calm, reduces stress"
        },
        music: {
          option: "'Through a Cat's Ear' album (clinically tested)",
          use: "Leave playing softly during day",
          helps: "Calming frequencies for cats"
        },
        supplements: {
          title: "Consider Natural Supplements",
          options: [
            {
              name: "Zylkene",
              what: "Milk protein extract (alpha-casozepine)",
              dose: "Daily in food",
              safety: "Very safe, no prescription needed",
              when: "Start immediately"
            },
            {
              name: "Solliquin",
              ingredients: "L-theanine + magnolia",
              helps: "Reduces anxiety"
            }
          ]
        }
      },
      
      success_markers: {
        title: "Signs Stabilization is Working",
        week1: ["Cat eating (even if only when alone)", "Using litter box", "No signs of illness"],
        week2: ["Eating more consistently", "May peek out of hiding when you're not looking", "Startle response slightly less intense"],
        week3_4: ["Emerges from hiding briefly when alone", "May watch you from hiding", "Eating normally", "Some grooming behavior returns"],
        ready_for_next_phase: "When cat eating regularly, using box, showing curiosity (even slight)"
      }
    },
    
    medication_discussion: {
      title: "Medication Considerations",
      when_to_consider: [
        "Cat not eating despite all efforts",
        "Extreme fear preventing basic function",
        "Self-harm behaviors",
        "No improvement after 2-4 weeks",
        "Quality of life severely impaired"
      ],
      
      options: {
        daily_medication: {
          name: "Prozac (Fluoxetine)",
          how: "Daily pill or liquid",
          timeline: "Takes 4-6 weeks to reach full effect",
          benefit: "Reduces baseline anxiety, allows behavioral work to progress",
          duration: "Use minimum 6-12 months for trauma",
          essential: "For severe trauma, medication often necessary for recovery"
        },
        situational: {
          name: "Gabapentin",
          how: "Give 2-3 hours before stressful events",
          benefit: "Short-term anxiety reduction",
          when: "For specific triggers, vet visits, etc."
        }
      },
      
      not_giving_up: "Using medication is TREATMENT, not giving up. It's humane and often essential for trauma recovery."
    },
    
    next_phase: {
      title: "Moving to Trust Building Phase",
      when: "After 4-8 weeks of stabilization (varies by severity)",
      indicators: ["Cat eating and functioning", "Shows moments of curiosity", "Startle response decreased somewhat", "You can be in room without cat panicking"],
      next_steps: "Begin trust building phase (see long-term protocol)"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // SEVERE PTSD LONG-TERM (6-24 Month Protocol)
  // ═══════════════════════════════════════════════════════════════
  
  "severe_ptsd_long_term": {
    id: "severe_ptsd_long_term",
    icon: "⏰",
    title: "Severe PTSD: Long-Term Recovery Protocol",
    subtitle: "Your cat has chronic trauma responses — this requires months to years of systematic rehabilitation",
    urgency: "none",
    
    layer1_quick_action: {
      label: "THIS IS A MARATHON",
      text: "Severe trauma recovery takes 6-24 months minimum. This is not quick. Progress is slow, with setbacks. But many traumatized cats DO recover with patience and systematic work. You're committing to long-term rehabilitation. Small wins matter. Celebrate every tiny improvement."
    },
    
    realistic_expectations: {
      title: "Setting Realistic Expectations",
      timeline: [
        "Months 0-3: Stabilization and early trust building",
        "Months 3-6: Trust building, beginning desensitization",
        "Months 6-12: Expanding territory, working on triggers",
        "Months 12-24: Socialization attempts, accepting limitations"
      ],
      
      understand: [
        "Progress is NOT linear — setbacks are normal",
        "Some cats never become 'normal' pets",
        "Goals may need adjustment (one-person cat, not social with visitors, etc.)",
        "Small improvements are victories",
        "Your cat may always have quirks or fearfulness"
      ],
      
      success_looks_like: [
        "Cat eating, grooming, using litter box",
        "Comfortable with you",
        "Can function in home without constant terror",
        "NOT necessarily: lap cat, social butterfly, loves everyone"
      ]
    },
    
    complete_protocol: {
      title: "Complete Long-Term Protocol",
      
      phase1: {
        icon: "🏠",
        title: "Phase 1: Safe Space & Stabilization (Months 1-3)",
        goal: "Cat feels safe enough to function normally in sanctuary room",
        detailed_steps: "See Acute Trauma Stabilization protocol for full Phase 1 details",
        summary: ["Create safe room", "Minimal interaction", "Establish routine", "Let cat decompress", "Use calming aids"],
        success: "Cat eating, sleeping, using box reliably"
      },
      
      phase2: {
        icon: "🤝",
        title: "Phase 2: Trust Building (Months 3-8)",
        goal: "Cat associates you with positive experiences, begins approaching",
        
        food_desensitization: {
          title: "Technique 1: Food-Based Trust Building",
          weeks1_2: "Place food, leave immediately. Cat eats alone.",
          weeks3_4: "Place food, sit 10 feet away, back turned. No eye contact.",
          weeks5_6: "Sit 8 feet away, side-facing. Read book (unthreatening).",
          weeks7_10: "Gradually decrease distance: 6 feet → 4 feet → 3 feet",
          weeks11_16: "Eventually: sitting 2-3 feet away while cat eats",
          rule: "If cat stops eating, you're too close. Back up.",
          success_marker: "Cat eating comfortably with you near"
        },
        
        treat_progression: {
          title: "Technique 2: Treat Tossing to Hand Feeding",
          step1: "Toss high-value treats (Churu, freeze-dried meat) 3-4 feet from cat",
          step2: "Cat approaches, takes treat, retreats",
          step3: "Gradually toss closer each session",
          step4: "Eventually toss 1 foot away",
          step5: "Place treat on ground next to your flat hand",
          step6: "Cat must take treat from your palm",
          timeline: "Weeks to months to reach hand feeding",
          milestone: "Hand feeding = HUGE trust breakthrough"
        },
        
        play_therapy: {
          title: "Technique 3: Play for Confidence",
          when_to_start: "After cat eating with you present",
          tool: "Wand toy (Da Bird, feather wand)",
          start: "Move toy gently near hiding spot, 2-3 minutes",
          build: "Make toy movements more enticing (prey-like)",
          goal: "Cat pounces, chases, plays for 5-10 minutes",
          benefit: "Play = positive interaction, builds confidence",
          end: "Always end with successful catch, then give meal"
        },
        
        clicker_training: {
          title: "Technique 4: Clicker Training (Advanced)",
          why: "Gives cat control, mental stimulation, confidence",
          teach: ["Touch target (cat touches wand with nose)", "Sit (rewarded position)", "Come (call, reward approach)"],
          how: "Pair click with treat (20 reps), then shape behaviors",
          sessions: "5 minutes daily, keep fun not stressful",
          milestone: "Cat actively participates = engaged with life again"
        }
      },
      
      phase3: {
        icon: "🚪",
        title: "Phase 3: Expanding Territory (Months 8-16)",
        goal: "Cat explores beyond safe room, gains confidence in home",
        only_start: "When cat fully comfortable in safe room AND trusting you",
        
        expansion_steps: [
          {
            step: "Open Safe Room Door",
            allow: "Cat chooses to explore, don't force",
            expect: "May take days or weeks for first venture out"
          },
          {
            step: "Create Safe Zones Throughout Home",
            setup: ["Hiding spots in each accessible room", "Food/water stations in multiple locations", "Litter boxes on each floor", "Multiple escape routes always available"]
          },
          {
            step: "Self-Paced Exploration",
            first_trips: "May be 30 seconds then retreat",
            gradual: "Each day ventures slightly farther",
            timeline: "May take weeks to explore full house"
          },
          {
            step: "Respect Retreats",
            when: "Cat goes back to safe room",
            do: "Allow it, don't follow or pressure",
            why: "Cat is self-regulating stress"
          }
        ],
        
        regression_handling: {
          if: "Cat goes back to hiding full-time in safe room",
          means: "Moved too fast, too much stimulation",
          action: "Close safe room door again, back to Phase 2 for more weeks",
          accept: "This is normal, not failure"
        },
        
        success: "Cat explores most/all of home, uses resources throughout, retreats when tired but ventures out daily"
      },
      
      phase4: {
        icon: "👥",
        title: "Phase 4: Touch & Socialization (Months 16-24+)",
        goal: "Cat tolerates/enjoys interaction with you, possibly others",
        
        touch_desensitization: {
          title: "Building Touch Tolerance with You",
          start: "When cat is engaged (eating, playing)",
          first_touch: "One gentle stroke on back/side",
          immediately: "Stop, no more touching",
          repeat: "Daily, one stroke",
          build: "One stroke → two → three (over weeks)",
          watch: "Tail twitch, ears back = stop immediately",
          advanced: "Head/chin scratches (most cats tolerate this better)",
          goal: "Cat solicits petting, enjoys touch"
        },
        
        socialization_others: {
          title: "Expanding Social Circle (If Possible)",
          only_after: "Cat fully comfortable with you",
          reality: "Many trauma cats NEVER accept others — this is okay",
          
          if_attempting: [
            {
              step: "Choose One Calm, Patient Person",
              who: "Friend, not child (too unpredictable)",
              process: "Follow all Phase 2 protocols with new person",
              timeline: "May take months for cat to accept second person"
            },
            {
              step: "Visitor Exposure (Very Gradual)",
              setup: "Visitors stay in living room, not cat's safe space",
              rule: "Cat observes from distance, no forced interaction",
              instruction: "Visitors must ignore cat completely",
              counter_condition: "New person = treats appear (tossed)"
            }
          ],
          
          accept_limitations: "Cat may NEVER be comfortable with strangers. Accept cat as one-person or family-only cat."
        }
      }
    },
    
    trigger_desensitization: {
      title: "Desensitizing Specific Triggers",
      when: "Once cat stable and trusting you",
      
      systematic_approach: {
        title: "Systematic Desensitization Protocol",
        example: "Fear of Vacuum",
        
        steps: [
          {
            level: "Step 1: Trigger Present but Inactive",
            example: "Vacuum off, sitting in corner of room",
            action: "Cat gets treats when in same room as vacuum",
            duration: "Days to weeks at this step"
          },
          {
            level: "Step 2: Trigger Moved (Still Inactive)",
            example: "Push vacuum few feet",
            action: "More treats when vacuum moves",
            learning: "Vacuum moves but nothing bad happens"
          },
          {
            level: "Step 3: Trigger On (Far Away)",
            example: "Turn on vacuum in different room, door closed",
            action: "Cat hears sound at distance, gets treats",
            gradually: "Bring vacuum closer over weeks"
          },
          {
            level: "Step 4: Trigger On (Same Room, Distance)",
            example: "Vacuum running across room",
            action: "Cat gets jackpot treats",
            goal: "Build tolerance to presence"
          },
          {
            level: "Step 5: Trigger in Normal Use",
            reality: "Cat may never LIKE it",
            success: "Cat doesn't panic, can stay in house during use"
          }
        ],
        
        timeline: "8-16 weeks per trigger",
        
        key_principles: [
          "SLOW exposure (below panic threshold)",
          "Pair with high-value rewards always",
          "Never force closer than cat can handle",
          "Regression is normal, back up if needed"
        ],
        
        applies_to: ["Specific people (men, children)", "Objects (broom, carrier, leash)", "Sounds (doorbell, blender, storms)", "Situations (car rides, visitors)"]
      }
    },
    
    medication_essential: {
      title: "Medication Often Essential for Severe PTSD",
      why: "Severe trauma creates neurological changes. Medication addresses brain chemistry to allow behavioral work to succeed.",
      
      first_line: {
        medication: "Prozac (Fluoxetine)",
        how: "Daily pill or liquid, 5-10mg depending on cat size",
        timeline: "Takes 4-6 weeks to reach full effect",
        benefit: "Reduces baseline anxiety significantly, allows cat to engage with behavioral work",
        duration: "Minimum 6-12 months, possibly lifelong for severe cases",
        not_cure: "Medication alone won't fix trauma — must do behavioral work too",
        combination: "Medication + systematic training = best results"
      },
      
      situational_help: {
        medication: "Gabapentin",
        use: "For specific stressors (vet visits, houseguests, storms)",
        timing: "Give 2-3 hours before event",
        benefit: "Lowers threshold during desensitization training"
      },
      
      discuss_with_vet: "Veterinary behaviorist (DACVB) best for trauma cases. Can prescribe and monitor medication alongside behavioral protocol."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // ABUSE SURVIVOR PROTOCOL (Specific for Abuse/Neglect)
  // ═══════════════════════════════════════════════════════════════
  
  "abuse_survivor_protocol": {
    id: "abuse_survivor_protocol",
    icon: "💔",
    title: "Abuse Survivor: Specialized Recovery Protocol",
    subtitle: "Your cat was abused or neglected — this requires specific approaches for hand/human fear",
    urgency: "none",
    
    layer1_quick_action: {
      label: "REBUILDING TRUST FROM ZERO",
      text: "Abuse survivors have learned that humans = danger. Your cat associates hands with pain, sudden movements with violence. Recovery requires proving over months that you are different. Timeline: 12-24 months typically. Some cats never fully overcome abuse trauma but can have good quality of life."
    },
    
    common_fears_abuse_survivors: {
      title: "Common Fears in Abuse Survivors",
      hands: "May have been hit, kicked, or grabbed roughly",
      sudden_movements: "Learned to anticipate violence",
      being_cornered: "Trapped and hurt previously",
      raised_voices: "Yelling accompanied abuse",
      specific_demographics: "Often terrified of men if male abuser, or children if child abused them",
      objects: "Brooms, newspapers, spray bottles may have been weapons"
    },
    
    specialized_approaches: {
      title: "Abuse-Specific Recovery Techniques",
      
      hand_rehabilitation: {
        icon: "🤲",
        title: "Hand Rehabilitation (Critical for Abuse Survivors)",
        goal: "Teach cat that hands = food, not pain",
        
        phase1: {
          title: "Phase 1: Hands Present but Not Touching (Weeks 1-4)",
          steps: [
            "Place food in bowl with your hand visible",
            "Keep hand near bowl but not moving",
            "Cat eats while seeing your hand",
            "Don't reach toward cat",
            "Repeat every meal"
          ],
          learning: "Hand presence = food appears"
        },
        
        phase2: {
          title: "Phase 2: Hand Delivers Food (Weeks 4-8)",
          steps: [
            "Lower food bowl with hand",
            "Move slowly, predictably",
            "Set bowl down, withdraw hand",
            "Cat watches hand deliver food = good",
            "Never make grabbing motions"
          ]
        },
        
        phase3: {
          title: "Phase 3: Toss Treats from Hand (Weeks 8-12)",
          steps: [
            "Toss treats from hand toward cat",
            "Hand is source of treats",
            "Gradually decrease toss distance",
            "Eventually placing treats on ground near hand"
          ]
        },
        
        phase4: {
          title: "Phase 4: Hand Feeding (Weeks 12-20)",
          steps: [
            "Place treat on flat palm",
            "Hold hand still, let cat approach",
            "Cat takes treat from palm",
            "Major breakthrough moment"
          ],
          timeline: "May take 4-6 months to reach this point"
        },
        
        phase5: {
          title: "Phase 5: Hand Approaches Cat (Months 6-12)",
          only_after: "Cat hand-feeding comfortably",
          steps: [
            "While cat eating from bowl, hand approaches slowly",
            "Stop 12 inches away",
            "Don't touch, just presence",
            "Gradually get closer over weeks",
            "Eventually: gentle one-finger touch on back while eating"
          ],
          first_touch: "Huge milestone — may be 8-12 months into recovery"
        }
      },
      
      movement_protocol: {
        icon: "🚶",
        title: "Safe Movement Around Abuse Survivors",
        rules: [
          "NEVER raise hand above cat (terrifying)",
          "Move slowly always — no sudden movements",
          "Crouch to cat's level (standing over = threatening)",
          "Approach from side, not head-on",
          "Stop if cat shows fear, don't push closer",
          "Let cat come to you — never chase or corner"
        ]
      },
      
      voice_rehabilitation: {
        icon: "💬",
        title: "Voice and Verbal Interaction",
        avoid: ["Raised voice or yelling", "Sharp tones", "Loud talking"],
        use: ["Soft, calm voice always", "Speak in low, soothing tones", "Can narrate your actions ('I'm putting down food now')", "Voice helps cat predict your behavior"],
        if_cat_fears_men: "Men should speak in higher pitch (less threatening)"
      }
    },
    
    specific_challenges: {
      title: "Common Challenges with Abuse Survivors",
      
      hand_shy: {
        challenge: "Cat cringes, flinches, or hisses at hands",
        expect: "May persist for 6-12 months",
        manage: "Never reach toward cat. All interaction via treats/food initially.",
        success: "Measured in months, not weeks"
      },
      
      touch_aversion: {
        challenge: "Cat won't tolerate any touch",
        reality: "Some abuse survivors never enjoy petting",
        accept: "Cat may be 'look but don't touch' forever",
        alternative_bonding: "Play, feeding, presence are bonding too"
      },
      
      trust_specific_person: {
        challenge: "Trusts one person only, terrified of others",
        common: "Very common in abuse survivors",
        accept: "Cat may always be one-person cat",
        manage: "Confine cat to safe room when others visit"
      }
    },
    
    timeline_abuse_recovery: {
      title: "Realistic Timeline for Abuse Recovery",
      months_0_6: "Stabilization, early trust building with primary person",
      months_6_12: "Hand feeding achieved, may tolerate brief touch",
      months_12_24: "Comfortable with primary person, may never accept others",
      beyond_24: "Some cats continue gradual improvement for years",
      reality: "Abuse survivors often retain fearfulness even after recovery. Goal is functional life, not 'normal' cat."
    },
    
    when_to_get_help: {
      title: "When to Seek Professional Help",
      scenarios: [
        "No progress after 6 months of consistent work",
        "Cat self-harming (over-grooming to wounds)",
        "Aggression escalating instead of improving",
        "Quality of life very poor despite efforts",
        "You're overwhelmed and need support"
      ],
      who: "Veterinary behaviorist (DACVB) or certified cat behaviorist (IAABC)",
      medication: "Prozac often necessary for abuse survivors — discuss with vet"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // MEDICAL TRAUMA RECOVERY
  // ═══════════════════════════════════════════════════════════════
  
  "medical_trauma_recovery": {
    id: "medical_trauma_recovery",
    icon: "🏥",
    title: "Medical Trauma: Post-Surgery/Hospitalization Recovery",
    subtitle: "Your cat was traumatized by medical procedures — this has specific triggers and usually shorter recovery",
    urgency: "none",
    
    layer1_quick_action: {
      label: "MEDICAL TRAUMA IS DIFFERENT",
      text: "Cats traumatized by surgery, hospitalization, or painful medical treatment have specific fears: being restrained, certain body parts being touched, carrier, vet clinic smells. Good news: recovery usually faster than abuse trauma (4-6 months typically). Your bond may actually strengthen through recovery."
    },
    
    common_medical_fears: {
      title: "Common Fears After Medical Trauma",
      triggers: [
        "Being restrained or held",
        "Specific body parts touched (surgery site, injured area)",
        "Carrier (associates with vet trip)",
        "Vet clinic smells/sounds",
        "Nail clippers (if traumatic nail trim)",
        "Medications or syringes"
      ]
    },
    
    recovery_approach: {
      title: "Medical Trauma Recovery Protocol",
      
      touch_desensitization: {
        icon: "👆",
        title: "Desensitizing Touch to Affected Areas",
        if_surgery: "Cat may guard surgical site or be sensitive there",
        
        protocol: [
          {
            week: "Weeks 1-2 Post-Surgery",
            action: "No touching affected area at all — healing time",
            allow: "Cat may groom area (normal) but monitor for excessive licking"
          },
          {
            week: "Weeks 3-4",
            action: "Touch areas NEAR surgical site, not site itself",
            how: "Very brief, gentle touches while cat eating or relaxed",
            stop_if: "Cat shows discomfort"
          },
          {
            week: "Weeks 5-8",
            action: "Gradually work toward affected area",
            technique: "One gentle touch, stop, treat. Repeat daily.",
            goal: "Cat tolerates brief touch without fear"
          },
          {
            week: "Months 3-6",
            action: "Normal touch and handling should be possible",
            if_not: "May need slower timeline or veterinary behaviorist"
          }
        ]
      },
      
      carrier_desensitization: {
        icon: "🧳",
        title: "Carrier Rehabilitation",
        problem: "Carrier now = vet = pain",
        
        full_protocol: "See Carrier/Travel Anxiety solver for complete carrier desensitization",
        
        summary: [
          "Leave carrier out 24/7 (not just for vet)",
          "Feed meals in/near carrier",
          "Make carrier cozy den, not prison",
          "Months-long process",
          "May need new carrier (fresh start)"
        ],
        
        short_term: "Use gabapentin pre-medication for future vet visits to reduce trauma association"
      },
      
      vet_visit_counter_conditioning: {
        icon: "🏥",
        title: "Making Vet Visits Less Traumatic",
        
        happy_visits: {
          what: "Non-exam visits to vet clinic",
          how: [
            "Drive to vet, sit in parking lot, go home (treats in car)",
            "Next visit: Enter lobby, get treat from receptionist, leave",
            "Next: Enter exam room, no exam, treats from tech, leave",
            "Next: Quick weight check only, treats, leave"
          ],
          benefit: "Rebuilds positive association with vet clinic",
          frequency: "One visit every 2-4 weeks",
          timeline: "3-6 months of happy visits helps tremendously"
        },
        
        fear_free_vet: {
          seek: "Fear-Free certified veterinary clinic",
          difference: "Trained in low-stress handling, pheromones, gentle techniques",
          worth: "Driving farther for Fear-Free vet pays off"
        },
        
        pre_visit_medication: {
          use: "Gabapentin 2-3 hours before ALL vet visits",
          dose: "Vet prescribes appropriate dose",
          benefit: "Reduces stress significantly, prevents re-traumatization",
          ongoing: "May need for all future vet visits"
        }
      },
      
      medication_administration: {
        icon: "💊",
        title: "If Cat Needs Ongoing Medication",
        problem: "Giving meds = stressful if cat traumatized",
        
        solutions: [
          {
            method: "Pill Pockets",
            how: "Hide pill in Greenies Pill Pocket treat",
            works_for: "Cats who eat treats readily"
          },
          {
            method: "Crush and Mix",
            how: "Crush pill, mix into small amount wet food",
            check: "Ask vet if pill can be crushed"
          },
          {
            method: "Compounded Flavored Liquid",
            how: "Pharmacy compounds medication into flavored liquid",
            benefit: "Easier to give, tastes better"
          },
          {
            method: "Transdermal Gel",
            how: "Rub gel on inner ear flap",
            available: "For some medications (gabapentin, mirtazapine)",
            least_stressful: "Minimal restraint needed"
          }
        ],
        
        technique: "Always give treats immediately after medication. Condition: pill → treat."
      }
    },
    
    timeline_medical_trauma: {
      title: "Recovery Timeline",
      faster_than_abuse: "Medical trauma usually resolves faster because bond with owner still strong",
      typical: [
        "Weeks 1-4: Acute fear of triggers",
        "Weeks 4-8: Starting to trust touch again",
        "Weeks 8-16: Carrier and vet desensitization progressing",
        "Months 4-6: Mostly back to normal with you",
        "Ongoing: May need medication for vet visits permanently"
      ]
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // FERAL PLUS TRAUMA (Hardest Combination)
  // ═══════════════════════════════════════════════════════════════
  
  "feral_plus_trauma": {
    id: "feral_plus_trauma",
    icon: "🌾",
    title: "Feral/Semi-Feral + Trauma: Most Challenging Recovery",
    subtitle: "Your cat has no prior human socialization AND experienced trauma — realistic goals are essential",
    urgency: "none",
    
    layer1_quick_action: {
      label: "HARDEST COMBINATION",
      text: "Feral cats with trauma have double challenge: never learned humans are safe + traumatic experience reinforced fear. Recovery timeline: 1-3 years. Many never become cuddly pets. Goal is humane quality of life, not 'normal' cat. Success = cat eating, safe, not in constant terror."
    },
    
    realistic_goals: {
      title: "Setting Realistic Goals",
      not_realistic: [
        "❌ Lap cat who loves petting",
        "❌ Social with visitors",
        "❌ Tolerates being picked up",
        "❌ Enjoys human interaction"
      ],
      realistic: [
        "✅ Eats regularly and maintains weight",
        "✅ Uses litter box",
        "✅ Doesn't live in constant terror",
        "✅ May tolerate your presence in room",
        "✅ May eat with you nearby",
        "✅ Possibly play with wand toy from distance"
      ],
      accept: "This cat may never be a typical pet. That's okay if quality of life is good."
    },
    
    protocol_modifications: {
      title: "Modified Protocol for Feral + Trauma",
      
      timeline_extended: {
        title: "Expect Very Long Timeline",
        stabilization: "6-12 months (not 1-4 weeks)",
        trust_building: "12-24 months (not 3-8 weeks)",
        total: "2-3 years for maximum progress",
        some_never: "Some cats never progress beyond tolerating your presence"
      },
      
      touch_never: {
        title: "Touch May Never Happen",
        reality: "Many feral trauma cats never accept touch",
        acceptance: "This is okay — cat can have good life without being petted",
        bond_differently: "Bond through feeding, play from distance, quiet presence"
      },
      
      safe_space_permanent: {
        title: "Safe Room May Be Permanent Territory",
        some_cats: "Never want to explore beyond one room",
        if_so: "Okay to keep cat in safe room as permanent space",
        provide: "Everything cat needs in that room",
        quality_vs_quantity: "Small, safe territory better than large, terrifying house"
      }
    },
    
    alternative_placements: {
      title: "Consider Alternative Placements",
      
      barn_cat: {
        title: "Barn Cat / Working Cat Program",
        what: "Safe outdoor structure (barn, stable, garage) with shelter, food, care",
        who: "Cat lives semi-independently, minimal human interaction",
        benefit: "Cat has freedom, doesn't need to adapt to indoor home life",
        appropriate: "For cats who remain terrified indoors despite months of work",
        placement: "Search 'working cat program' or 'barn cat placement' + your area"
      },
      
      office_cat: {
        title: "Office/Workshop Cat",
        what: "Low-traffic indoor environment, minimal human interaction",
        setup: "Cat has room to themselves, humans only enter briefly",
        appropriate: "Cat who tolerates indoor space but not close human contact"
      },
      
      sanctuary: {
        title: "Sanctuary Placement",
        what: "Specialized facilities for unadoptable cats",
        provides: "Lifetime care in environment suited to their needs",
        when: "Cat not thriving in home environment despite best efforts",
        research: "Look for reputable sanctuaries, visit if possible"
      }
    },
    
    quality_of_life: {
      title: "Assessing Quality of Life",
      good_quality: [
        "Cat eats regularly",
        "Grooms self",
        "Shows moments of relaxation (sleeping, grooming)",
        "Uses litter box",
        "May show interest in toys or windows",
        "Not in constant hiding/terror"
      ],
      poor_quality: [
        "Not eating or eating very little",
        "Constant hiding, never relaxes",
        "Self-harming behaviors",
        "Lives in obvious distress",
        "No improvement after 12-18 months intensive work"
      ],
      
      if_poor: "Consult veterinary behaviorist. Discuss medication, alternative placement, or humane euthanasia."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // QUALITY OF LIFE / BEHAVIORAL EUTHANASIA CONSIDERATION
  // ═══════════════════════════════════════════════════════════════
  
  "quality_of_life_assessment": {
    id: "quality_of_life_assessment",
    icon: "💭",
    title: "Quality of Life Assessment for Severe Trauma",
    subtitle: "For cats not responding to treatment — assessing suffering and options",
    urgency: "none",
    
    layer1_quick_action: {
      label: "DIFFICULT BUT IMPORTANT DISCUSSION",
      text: "Some cats suffer so profoundly from trauma that quality of life is very poor despite all interventions. This is heartbreaking reality. Behavioral euthanasia is humane option for cats in unending terror. This section helps assess quality of life and explore all options before this decision."
    },
    
    quality_of_life_scale: {
      title: "Quality of Life Assessment",
      assess_these: [
        {
          factor: "Eating",
          good: "Eating regularly, maintaining weight",
          concerning: "Eating very little, needs coaxing",
          poor: "Not eating, losing weight despite interventions"
        },
        {
          factor: "Fear Level",
          good: "Shows moments of calm, can relax sometimes",
          concerning: "Constant vigilance, rarely relaxes",
          poor: "Lives in constant terror, panic attacks, never rests"
        },
        {
          factor: "Hiding",
          good: "Hides but emerges when alone, uses space",
          concerning: "Hides 90%+ of time, won't emerge",
          poor: "Hiding 100% of time, won't eat unless alone at night"
        },
        {
          factor: "Self-Harm",
          good: "Normal grooming",
          concerning: "Over-grooming, stress behaviors",
          poor: "Pulling fur out to wounds, tail chasing, self-injury"
        },
        {
          factor: "Progress",
          good: "Small improvements visible over months",
          concerning: "Plateau — no worse but no better",
          poor: "No improvement or worsening after 12-18 months work"
        },
        {
          factor: "Moments of Joy",
          good: "Shows interest in toys, food, windows",
          concerning: "Very rare positive moments",
          poor: "No apparent pleasure in life ever"
        }
      ],
      
      scoring: "If most factors are 'poor' despite maximum intervention, quality of life may be too low."
    },
    
    before_this_decision: {
      title: "Exhaust All Options First",
      checklist: [
        { item: "Veterinary behaviorist consultation (DACVB) — have you seen one?", checked: false },
        { item: "Tried appropriate medication (Prozac + gabapentin) for 3+ months?", checked: false },
        { item: "Implemented full environmental modifications (safe space, routine, etc.)?", checked: false },
        { item: "Given adequate time (12-18 months minimum)?", checked: false },
        { item: "Ruled out medical issues causing/worsening fear?", checked: false },
        { item: "Considered alternative placement (barn cat, sanctuary)?", checked: false }
      ],
      
      only_after: "Only consider behavioral euthanasia after exhausting all reasonable options and time."
    },
    
    when_euthanasia_humane: {
      title: "When Behavioral Euthanasia is Humane Option",
      scenarios: [
        "Cat not eating despite medical intervention, declining health",
        "Lives in constant, unrelenting terror",
        "Self-harming severely (wounds from over-grooming, injuries from panic)",
        "Dangerous aggression that cannot be managed safely",
        "No improvement after 18-24 months of intensive, appropriate intervention",
        "Quality of life clearly very poor",
        "Cat suffering more than living"
      ],
      
      this_is: [
        "Mercy for cat in endless fear",
        "Humane choice when nothing else helps",
        "Not failure on your part",
        "Ending suffering is kind"
      ],
      
      not_your_fault: "You tried. Some trauma is too deep to heal. Euthanasia can be the kindest choice."
    },
    
    process: {
      title: "The Process of Behavioral Euthanasia",
      
      consultation: {
        step: "1. Veterinary Behaviorist Assessment",
        why: "Professional confirms this is appropriate option",
        who: "DACVB (Diplomate, American College of Veterinary Behaviorists)",
        discussion: "Review cat's history, treatments tried, current quality of life",
        outcome: "Professional opinion on whether euthanasia is humane choice"
      },
      
      at_home: {
        step: "2. At-Home Euthanasia (Recommended)",
        why: "Less stressful than vet clinic for traumatized cat",
        find: "Mobile vets who do at-home euthanasia",
        process: "Vet comes to home, cat in familiar environment",
        peaceful: "Can be very peaceful in cat's safe space"
      },
      
      sedation_first: {
        step: "3. Sedation First",
        protocol: "Vet gives sedative first (cat falls asleep)",
        then: "Once asleep, euthanasia injection given",
        cat_feels: "No pain, just falling asleep",
        peaceful: "Traumatized cat finally at peace"
      }
    },
    
    grief_support: {
      title: "Support for Your Grief",
      this_is_hard: "Losing a cat to behavioral euthanasia is devastating",
      feelings: ["Guilt (even though not your fault)", "Grief", "Relief (it's over)", "Anger", "Questioning the decision"],
      all_normal: "All these feelings are valid",
      
      support_resources: [
        "Pet loss grief counselors",
        "Online support groups for special needs pet loss",
        "Therapy if needed",
        "Friends who understand",
        "Give yourself time and compassion"
      ],
      
      you_tried: "You gave this cat a chance. You tried everything. Sometimes love means letting go."
    }
  }
,

  "ongoing_trauma_remove_first": {
    id: "ongoing_trauma_remove_first",
    icon: "⚠️",
    title: "CRITICAL: Remove Cat from Traumatic Situation First",
    subtitle: "You cannot heal trauma while it's still happening",
    urgency: "vet_required",
    
    layer1_quick_action: {
      label: "BEHAVIORAL WORK CANNOT START UNTIL CAT IS SAFE",
      text: "If your cat is currently experiencing ongoing trauma, you MUST remove the cat from that situation before any behavioral recovery can begin. Safety comes first."
    }
  }
};
  // Missing solution added above - file was already complete
