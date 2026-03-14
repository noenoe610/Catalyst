// SOLUTIONS DATABASE - Separation Anxiety
// Based on 14 expert cat behavior books + veterinary behavioral medicine
// FINAL SOLVER #20

const SOLUTIONS_DATABASE = {
  
  // ═══════════════════════════════════════════════════════════════
  // SEVERE SEPARATION ANXIETY (Medication Essential)
  // ═══════════════════════════════════════════════════════════════
  
  "severe_separation_anxiety": {
    id: "severe_separation_anxiety",
    icon: "🚨",
    title: "Severe Separation Anxiety: Intensive Treatment Required",
    subtitle: "Your cat's distress is extreme — medication + behavioral protocol needed",
    urgency: "vet_required",
    
    layer1_quick_action: {
      label: "MEDICATION + INTENSIVE SUPPORT",
      text: "Severe separation anxiety (self-harm, not eating, extreme distress) requires: (1) Immediate vet visit for medication (Prozac), (2) Avoid absences during first 4-6 weeks if possible, (3) Very gradual desensitization (5-second increments), (4) Possibly veterinary behaviorist. Timeline: 6-12 months minimum. This is real suffering requiring comprehensive treatment."
    },
    
    understanding_severity: {
      title: "Understanding Severe Separation Anxiety",
      what_qualifies: {
        extreme_distress: "Cat cannot tolerate even minutes alone without panic",
        self_harm: "Over-grooming to wounds, tail biting, destructive to point of injury",
        not_eating: "Refuses food when you're gone (hepatic lipidosis risk)",
        elimination: "Urinating/defecating throughout house when alone",
        destruction: "Destroying doors, furniture, items in frantic attempts to find you"
      },
      this_is_suffering: "This is not 'misbehavior' — cat is experiencing genuine distress and panic. Humane treatment required."
    },
    
    immediate_interventions: {
      title: "Immediate Steps (This Week)",
      
      vet_visit_urgent: {
        icon: "🏥",
        title: "1. Veterinary Visit (THIS WEEK)",
        rule_out_medical: ["Hyperthyroidism (causes anxiety, vocalization)", "UTI/FLUTD (inappropriate elimination)", "GI issues (vomiting, diarrhea)", "Cognitive dysfunction (seniors)", "Pain (arthritis affecting litter box use)"],
        discuss_medication: {
          prozac: "Fluoxetine (Prozac) — first-line treatment for separation anxiety",
          timeline: "Takes 4-6 weeks to reach full effect",
          essential: "For severe cases, medication is NOT optional — it's humane treatment",
          vet_prescribes: "Only vet can prescribe and determine appropriate dose"
        }
      },
      
      avoid_absences: {
        icon: "🏠",
        title: "2. Minimize Absences (First 4-6 Weeks)",
        why: "Prevents repeated trauma, allows medication to take effect, prevents self-harm",
        strategies: ["Work from home if possible", "Take cat to work (if allowed)", "Friend/family stays with cat", "Pet sitter stays entire time you're gone", "Use vacation days if available"],
        reality: "This is temporary (4-6 weeks while medication starts working)",
        if_impossible: "Absolute minimum: pet sitter visits every 2-3 hours"
      },
      
      prevent_self_harm: {
        icon: "🛡️",
        title: "3. Prevent Physical Harm",
        if_over_grooming: "E-collar (cone) to prevent wounds while treating anxiety",
        if_destructive: "Remove dangerous items, pad sharp corners, block access to areas cat destroying",
        monitor: "Check cat immediately when return — look for injuries, vomit, evidence of distress"
      }
    },
    
    medication_protocol: {
      title: "Medication Protocol",
      medical_disclaimer: "This is educational information only. Only veterinarian can prescribe. Discuss options with your vet.",
      
      prozac_fluoxetine: {
        medication: "Prozac (Fluoxetine) — First-Line Treatment",
        how_works: "SSRI — increases serotonin, reduces anxiety and panic",
        typical_dose: "Vet determines (usually 5-10mg daily for average cat)",
        timeline: {
          week1_2: "Little to no effect (medication building up)",
          week3_4: "May start seeing slight improvement",
          week6_8: "Noticeable reduction in anxiety",
          week8_12: "Full therapeutic effect"
        },
        duration: "Minimum 6-12 months, often lifelong for severe cases",
        effectiveness: "60-70% of cats improve significantly",
        side_effects: "Rare — mild sedation initially, decreased appetite (usually temporary)"
      },
      
      acute_relief: {
        medication: "Gabapentin — For Immediate Relief",
        use: "While waiting for Prozac to work (first 4-6 weeks)",
        dose: "Vet prescribes (typically 50-100mg as needed)",
        timing: "Give 2-3 hours before unavoidable absences",
        benefit: "Reduces acute panic, sedates mildly",
        not_solution: "Band-aid, not cure — need Prozac for long-term"
      },
      
      critical: "Medication + Behavioral Training = Best Results. Medication reduces anxiety so training can work. Training teaches coping. Need both."
    },
    
    desensitization_severe: {
      title: "Very Gradual Desensitization (After Medication Working)",
      when_to_start: "After 6-8 weeks on Prozac (when medication taking effect)",
      
      ultra_gradual: {
        title: "Ultra-Gradual Protocol for Severe Cases",
        
        phase1: {
          weeks: "Weeks 1-2",
          goal: "Different room, door open",
          start: "30 seconds in different room (door open, cat can follow)",
          increase: "Add 10 seconds per successful trial",
          frequency: "10-20 trials daily",
          success: "Cat calm with you in different room for 10+ minutes"
        },
        
        phase2: {
          weeks: "Weeks 3-4",
          goal: "Different room, door closed",
          start: "5 seconds behind closed door",
          increase: "Add 5 seconds per successful trial",
          critical: "Return BEFORE cat shows distress",
          success: "Cat calm with closed door for 5+ minutes"
        },
        
        phase3: {
          weeks: "Weeks 5-8",
          goal: "Outside house briefly",
          start: "10 seconds outside front door",
          increase: "Very gradually: 15 sec, 20 sec, 30 sec, 1 min",
          listen: "For crying, scratching — return before this starts",
          success: "Cat calm with you outside for 10+ minutes"
        },
        
        phase4: {
          weeks: "Weeks 9-20",
          goal: "Extend duration",
          progression: "15 min → 30 min → 1 hr → 2 hr → 4 hr → 8 hr",
          pace: "May take MONTHS to build to full workday",
          setbacks: "Normal — go back to previous duration if cat regresses"
        }
      },
      
      timeline_reality: "Severe cases: 6-12 months to build to full workday tolerance. This is normal. Cannot rush."
    },
    
    environmental_support: {
      title: "Environmental Support (Essential)",
      enrichment: {
        food_puzzles: "EVERY meal from puzzle feeder — Doc & Phoebe's, hide food around house",
        interactive_toys: "Battery-operated toys, automated laser (timed)",
        cat_tv: "Window perches with bird feeders, videos for cats",
        vertical: "Cat trees, wall shelves, perches",
        sensory: "Calming music ('Through a Cat's Ear'), Feliway diffuser"
      },
      companionship: {
        consider: "Second cat IF cat is social (see Multi-Cat Introduction)",
        caution: "May not help if anxiety is human-specific",
        when: "After anxiety somewhat improved (not during acute crisis)"
      }
    },
    
    professional_help: {
      title: "Veterinary Behaviorist (Highly Recommended)",
      when: "Severe cases benefit from specialist guidance",
      who: "DACVB (Board-certified veterinary behaviorist)",
      find: "dacvb.org directory",
      cost: "$300-500 consultation, worth it for severe cases",
      what: "Customized treatment plan, medication management, intensive desensitization protocol"
    },
    
    quality_of_life: {
      title: "If Not Improving Despite Treatment",
      after: "If 6-12 months of medication + intensive work with NO improvement",
      severe_suffering: "Cat still self-harming, not eating, destroying home, constant distress",
      options: ["Try different medications (Clomipramine, Trazodone)", "Referral to specialist if haven't already", "Lifestyle changes (work from home, career change)", "Consider rehoming to appropriate home (stay-at-home owner)", "In very severe cases: behavioral euthanasia (last resort)"],
      reality: "Most cats improve with proper treatment, but some cases are very difficult. Do your best, seek professional help, assess quality of life honestly."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // MODERATE SEPARATION ANXIETY (Standard Protocol)
  // ═══════════════════════════════════════════════════════════════
  
  "moderate_separation_anxiety": {
    id: "moderate_separation_anxiety",
    icon: "😰",
    title: "Moderate Separation Anxiety: Desensitization Protocol",
    subtitle: "Systematic training can significantly reduce your cat's distress",
    urgency: "none",
    
    layer1_quick_action: {
      label: "SYSTEMATIC DESENSITIZATION",
      text: "Moderate separation anxiety responds well to: (1) Gradual desensitization (weeks-long protocol), (2) Environmental enrichment, (3) Pre-departure cue neutralization, (4) Calming aids (Feliway, supplements), (5) Possibly medication if not improving after 8-12 weeks. Timeline: 8-16 weeks for significant improvement with consistency."
    },
    
    core_protocol: {
      title: "Graduated Departures: Core Treatment",
      
      critical_rules: {
        never_trigger_full_anxiety: "Stay below cat's threshold — always return BEFORE distress",
        progress_slowly: "Weeks to months, not days",
        one_step_at_a_time: "Don't skip phases",
        consistency: "Daily practice essential",
        setbacks_normal: "Regression happens, go back a step"
      },
      
      phase1_different_room: {
        icon: "🚪",
        title: "Phase 1: Different Room Practice",
        weeks: "Days 1-7",
        
        door_open: {
          start: "Go to different room, door open, 30 seconds",
          cat_can: "See you, follow you if wants",
          return: "Before cat shows any distress",
          treat: "Give treat when calm upon return",
          increase: "1 min, 2 min, 5 min, 10 min, 15 min",
          frequency: "10-20 trials daily"
        },
        
        success: "Cat relaxed with you in different room (door open) for 15+ minutes"
      },
      
      phase2_closed_door: {
        icon: "🚪",
        title: "Phase 2: Closed Door Practice",
        weeks: "Days 8-14",
        
        start: "Go to different room, close door, 10 seconds",
        listen: "For crying, scratching at door",
        return_before: "Any distress vocalizations",
        increase: "30 sec, 1 min, 2 min, 5 min, 10 min",
        frequency: "Multiple trials daily",
        
        success: "Cat calm with closed door for 10+ minutes"
      },
      
      phase3_outside_briefly: {
        icon: "🏡",
        title: "Phase 3: Actually Leaving House",
        weeks: "Weeks 3-4",
        
        full_routine: "Do complete departure routine (keys, coat, shoes)",
        go_outside: "Actually leave house",
        start: "30 seconds outside",
        return_before_distress: "Listen from outside, return if hear crying",
        increase: "1 min, 2 min, 5 min, 10 min, 15 min, 30 min",
        
        success: "Cat calm with you outside for 30 minutes"
      },
      
      phase4_extend_duration: {
        icon: "⏰",
        title: "Phase 4: Building Duration",
        weeks: "Weeks 5-12",
        
        progression: "30 min → 1 hour → 2 hours → 4 hours → 8 hours",
        increments: "Increase gradually, not huge jumps",
        if_regression: "Go back to previous duration that worked",
        variability: "Mix up durations (sometimes 1 hr, sometimes 3 hr) — prevents anticipation",
        
        success: "Cat calm for full workday (8 hours)"
      }
    },
    
    pre_departure_cues: {
      title: "Neutralizing Pre-Departure Cues",
      problem: "Cat panics when you pick up keys, put on shoes, grab coat",
      
      desensitization: {
        week1_2: {
          action: "Do departure cues WITHOUT leaving",
          examples: ["Pick up keys → sit on couch → put down keys", "Put on coat → make coffee → take off coat", "Pick up purse → watch TV → put down purse"],
          frequency: "10-20 times daily",
          learning: "Cues don't always mean leaving"
        },
        
        week3_4: {
          action: "Do full routine, walk to door, don't leave",
          sequence: "Keys, coat, shoes, walk to door, return to normal",
          repeat: "Multiple times daily",
          learning: "Even full routine doesn't mean leaving"
        },
        
        week5_plus: {
          action: "Associate cues with positive things",
          examples: ["Put on coat → give cat treat → take off coat", "Pick up keys → toss favorite toy → put down keys"],
          learning: "Cues become neutral or positive"
        }
      }
    },
    
    return_home_protocol: {
      title: "How to Return Home",
      avoid: {
        dont: "Making big fuss, excessive attention immediately, feeding into frantic greeting"
      },
      instead: {
        do: ["Ignore cat for first 5-10 minutes", "Put away belongings calmly", "No eye contact, no talking to cat", "After cat settles → calmly greet", "Keep returns boring and predictable"],
        why: "Dramatic returns reinforce 'you being gone = huge event'. Boring returns = no big deal."
      }
    },
    
    enrichment_critical: {
      title: "Environmental Enrichment (Essential)",
      food_puzzles: "Every meal from puzzle — Doc & Phoebe's, food trees, hide kibble",
      toys: ["Battery-operated toys (move on own)", "Automated laser (timed sessions)", "Rotate toys weekly"],
      sensory: ["Window perches with bird feeders (Cat TV)", "Videos for cats", "Calming music ('Through a Cat's Ear')"],
      vertical: "Cat trees, wall shelves, multiple levels",
      pheromones: "Feliway Classic diffuser in main areas"
    },
    
    calming_aids: {
      title: "Natural Calming Aids",
      supplements: {
        zylkene: {
          what: "Alpha-casozepine (milk protein derivative)",
          dose: "75mg or 150mg daily depending on cat size",
          start: "2-3 days before absences",
          timeline: "1-2 weeks for full effect",
          duration: "Can use long-term"
        },
        solliquin: "L-theanine + magnolia — alternative to Zylkene",
        composure: "For situational anxiety"
      },
      feliway: "Diffuser in living area, continuous use",
      music: "'Through a Cat's Ear' album — leave playing when gone"
    },
    
    medication_consideration: {
      title: "When to Consider Medication",
      if_after_12_weeks: "If no improvement after 12 weeks of consistent desensitization",
      if_cat_struggling: "If cat cannot handle even brief absences despite training",
      if_quality_life: "If anxiety significantly impacting cat's wellbeing",
      discuss_vet: "Prozac often very helpful for moderate cases, allows training to progress"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // MILD SEPARATION ANXIETY (Environmental Focus)
  // ═══════════════════════════════════════════════════════════════
  
  "mild_separation_anxiety": {
    id: "mild_separation_anxiety",
    icon: "😊",
    title: "Mild Separation Anxiety: Environmental Management",
    subtitle: "Your cat's mild distress can be managed with enrichment and routine",
    urgency: "none",
    
    layer1_quick_action: {
      label: "ENRICHMENT + ROUTINE",
      text: "Mild cases (cat meows when you leave but settles, normal greeting when return) respond well to: (1) Enriching solo time with puzzles and Cat TV, (2) Consistent routine, (3) Brief desensitization practice, (4) Calming aids. Usually no medication needed. Timeline: 4-8 weeks for noticeable improvement."
    },
    
    environmental_solutions: {
      title: "Make Solo Time Engaging",
      
      food_puzzles: {
        essential: "Feed ALL meals from puzzles when you're gone",
        options: ["Doc & Phoebe's Indoor Hunting Feeders", "Catit Senses Food Tree", "Hide small portions around house", "Treat balls, puzzle toys"],
        benefit: "Cat works for food = mental stimulation, time consumption"
      },
      
      cat_tv: {
        setup: ["Window perches at every window", "Bird feeders outside (best Cat TV)", "Videos for cats (YouTube, apps)", "Squirrel/bird/fish videos"],
        benefit: "Visual entertainment distracts from your absence"
      },
      
      interactive_toys: {
        options: ["Battery-operated toys that move on own", "Automated laser pointer (timed sessions)", "Crinkle balls", "Track toys (Bergan Turbo Scratcher)"],
        rotate: "Weekly rotation maintains interest"
      },
      
      sensory_enrichment: {
        music: "'Through a Cat's Ear' — leave playing",
        scent: "Rotate catnip toys, silvervine sticks",
        textures: "Cardboard boxes, cat tunnels, scratching posts"
      }
    },
    
    routine_consistency: {
      title: "Maintain Consistent Routine",
      why: "Predictability reduces anxiety",
      
      daily_schedule: {
        feeding: "Same times every day",
        play: "15-20 min before you leave (tires cat out)",
        departures: "Same time, same routine",
        returns: "Same time, calm greeting"
      },
      
      pre_departure: {
        routine: "Morning: feed, play, leave. Becomes predictable pattern.",
        boring: "Don't make big deal of leaving — calm, matter-of-fact"
      }
    },
    
    brief_desensitization: {
      title: "Optional: Brief Desensitization Practice",
      not_essential: "For mild cases, environmental changes often sufficient",
      if_want_to: "Can do abbreviated version of graduated departures protocol",
      focus: "Practice 10-minute absences, work up to 1-2 hours",
      benefit: "Builds confidence, good for preventing worsening"
    },
    
    calming_aids_mild: {
      title: "Calming Aids",
      feliway: "Diffuser in main living area",
      zylkene: "Consider if cat showing mild stress signs",
      music: "Calming music during solo time"
    },
    
    companionship_option: {
      title: "Consider Companionship",
      second_cat: {
        if: "Cat is generally social with other cats",
        benefit: "Provides companionship during your absence",
        caution: "Must do proper introduction (8-10 weeks) — see Multi-Cat Introduction",
        reality: "Significant commitment, but often very helpful"
      }
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // POST-COVID SEPARATION ANXIETY
  // ═══════════════════════════════════════════════════════════════
  
  "post_covid_anxiety": {
    id: "post_covid_anxiety",
    icon: "🏢",
    title: "Post-COVID Separation Anxiety: Return to Work Protocol",
    subtitle: "Your cat became accustomed to constant presence — now struggling with your absence",
    urgency: "none",
    
    layer1_quick_action: {
      label: "GRADUAL TRANSITION CRITICAL",
      text: "Post-lockdown separation anxiety is very common. Cat had 1-2 years of 24/7 presence, then suddenly alone 8-10 hours. Treatment: (1) Gradual return to work schedule if possible, (2) Midday pet sitter, (3) Enrichment, (4) Medication (Prozac) often needed for this major life change. Timeline: 3-6 months with proper support."
    },
    
    understanding_post_covid: {
      title: "Understanding Post-COVID Anxiety",
      what_happened: {
        lockdown: "2020-2021: Owner home 24/7 for months or years",
        cat_adapted: "Cat became accustomed to constant companionship",
        return_to_work: "Suddenly alone 8-10 hours daily",
        shock: "Drastic, sudden change — highly stressful"
      },
      very_common: "This is one of the most common reasons for recent separation anxiety cases"
    },
    
    ideal_solution: {
      title: "Ideal: Gradual Return to Work",
      if_possible: "Best case scenario — gradual schedule transition",
      
      week1_2: "In office 1-2 days per week, home rest of week",
      week3_4: "In office 2-3 days per week",
      week5_6: "In office 3-4 days per week",
      week7_8: "In office 4-5 days per week",
      week9_plus: "Full-time in office",
      
      benefit: "Cat gradually adjusts instead of sudden shock",
      reality: "Not always possible — many employers don't allow this flexibility"
    },
    
    if_sudden_return: {
      title: "If Sudden Full-Time Return Required",
      
      midday_support: {
        essential: "Pet sitter visits midday (lunch break)",
        timing: "Break up 8-hour absence into 4-hour chunks",
        sitter_does: ["15-20 min play session", "Refresh food/water", "Clean litter box", "Provide companionship"],
        cost: "$15-25 per visit",
        worth_it: "Makes huge difference for anxious cat"
      },
      
      medication_recommended: {
        why: "This is significant life change — medication helps cat cope",
        prozac: "Start immediately when returning to work",
        timeline: "Plan for 6-12 months minimum",
        not_forever: "Many cats can taper off after adjustment period"
      },
      
      massive_enrichment: {
        food_puzzles: "Every meal from puzzles",
        cat_tv: "Window perches, bird feeders, videos",
        interactive_toys: "Battery-operated, automated laser",
        rotation: "Change setup daily to maintain novelty"
      }
    },
    
    consider_companionship: {
      title: "Consider Second Cat",
      very_effective: "For post-COVID cases, second cat often very helpful",
      if_cat_social: "If your cat generally likes or is neutral to other cats",
      proper_intro: "Must do 8-10 week introduction (see Multi-Cat Introduction)",
      benefit: "Cat has companionship during your absence",
      reality: "This is when second cat makes most sense"
    },
    
    desensitization: {
      title: "Desensitization Protocol",
      follow: "Standard graduated departures protocol (see Moderate Separation Anxiety)",
      weekends: "Practice on weekends, evenings",
      reality: "Harder when working full-time, but weekend practice helps"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // ORPHAN KITTEN ATTACHMENT (Highest Risk)
  // ═══════════════════════════════════════════════════════════════
  
  "orphan_kitten_attachment": {
    id: "orphan_kitten_attachment",
    icon: "🍼",
    title: "Orphan/Bottle-Fed Kitten: Extreme Attachment",
    subtitle: "Hand-raised kittens have highest separation anxiety risk — requires special approach",
    urgency: "none",
    
    layer1_quick_action: {
      label: "ACCEPT HIGHER ATTACHMENT",
      text: "Bottle-fed/orphan kittens bond intensely to human caregiver (you became 'mother'). They often never fully learn independence. Treatment: (1) Gradual independence training from kittenhood, (2) Enrichment, (3) Possibly second cat for companionship, (4) Accept some level of attachment as normal for these cats. Medication often needed."
    },
    
    why_highest_risk: {
      title: "Why Orphan Kittens Are Highest Risk",
      normal_development: "Kittens learn independence from cat mother at 8-12 weeks",
      orphan_difference: "Hand-raised from birth or very young age → extreme human attachment",
      you_are_mother: "You became mother figure — cat never learned cat-appropriate independence",
      instinct: "Mother cat teaches kittens to be independent. You (human) didn't do this naturally.",
      result: "Extreme attachment, difficulty being alone"
    },
    
    prevention: {
      title: "Prevention (If Currently Raising Orphan Kitten)",
      if_you_have_young_kitten: "These steps help prevent severe separation anxiety",
      
      dont_be_available_24_7: {
        tempting: "Orphan kittens are adorable, you want to hold constantly",
        resist: "Don't be available 24/7 even though tempting",
        practice: "Short separations starting at 4-5 weeks old",
        how: ["Put kitten in safe space (playpen)", "Leave for 5-10 minutes", "Gradually increase", "Kitten learns you come back"]
      },
      
      independent_play: {
        encourage: "Solo play with toys (not just interactive with you)",
        provide: "Toys kitten can bat around independently",
        dont_always_play: "Not every play session with you"
      },
      
      socialize_with_cats: {
        if_possible: "Socialize with other friendly adult cats",
        benefit: "Learns cat-cat interaction, not just human",
        kitten_class: "Some areas have kitten socialization classes"
      }
    },
    
    treatment_if_already_anxious: {
      title: "Treatment for Anxious Orphan Cats",
      
      accept_reality: {
        truth: "These cats may NEVER be fully independent",
        not_failure: "This is their personality/history, not your fault",
        goal: "Manageable anxiety, not complete independence"
      },
      
      standard_protocol: {
        use: "Graduated departures protocol (very gradual)",
        medication: "Often need Prozac — don't hesitate",
        timeline: "May take 6-12 months, lifelong management possible"
      },
      
      companionship_critical: {
        second_cat: "Often essential for orphan cats",
        benefit: "Provides attachment figure when you're gone",
        choose: "Friendly, confident adult cat (mentor figure)",
        introduction: "Careful 8-10 week introduction"
      },
      
      lifestyle: {
        ideal: "Work-from-home job, stay-at-home owner",
        reality: "If you work long hours, orphan cat may struggle lifelong",
        honest: "Consider if your lifestyle compatible when adopting orphan"
      }
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // SECOND CAT CONSIDERATION
  // ═══════════════════════════════════════════════════════════════
  
  "second_cat_solution": {
    id: "second_cat_solution",
    icon: "🐈🐈",
    title: "Adding Second Cat for Companionship",
    subtitle: "A feline companion can significantly reduce separation anxiety — if done right",
    urgency: "none",
    
    layer1_quick_action: {
      label: "COMPANIONSHIP CAN HELP",
      text: "Second cat often very effective for separation anxiety IF: (1) Your cat is social or neutral to other cats (not aggressive), (2) You do proper 8-10 week introduction, (3) You can afford two cats. This is NOT quick fix — takes months, but long-term benefits significant. See Multi-Cat Introduction solver for full protocol."
    },
    
    when_second_cat_helps: {
      title: "When Second Cat Is Good Solution",
      works_best: {
        scenarios: ["Single-person household (cat has no other attachments)", "Single cat (no other pets)", "Cat is social or neutral to other cats", "Separation anxiety moderate (not severe crisis)", "Post-COVID situation (used to constant presence)", "Orphan/bottle-fed cat (needs attachment figure)"]
      },
      can_be_very_effective: "Many separation anxiety cases resolve or significantly improve with proper companion"
    },
    
    when_second_cat_wont_help: {
      title: "When Second Cat Won't Help",
      wont_work: {
        scenarios: ["Cat is aggressive to other cats", "Cat has never lived with other cats and is elderly", "Anxiety is human-specific (cat only wants YOU)", "Severe crisis (self-harm, not eating) — stabilize first"],
        may_worsen: "Introducing second cat during crisis can ADD stress"
      }
    },
    
    choosing_companion: {
      title: "Choosing the Right Companion Cat",
      
      personality_match: {
        if_anxious_cat: "Choose confident, friendly cat (mentor/calming influence)",
        avoid: "High-energy, dominant, or aggressive cat (will stress anxious cat)",
        age: "Adult cat often better than kitten (kitten may be too energetic)",
        gender: "Generally doesn't matter much, personality more important"
      },
      
      meet_and_greet: {
        if_adopting: "Some shelters allow trial introductions",
        look_for: "Neutral or friendly response between cats",
        avoid: "Hissing, aggression, extreme fear"
      }
    },
    
    introduction_critical: {
      title: "CRITICAL: Proper Introduction",
      cannot_skip: "MUST do slow, proper introduction (8-10 weeks)",
      rushing: "Rushing introduction can cause: permanent mutual hatred, worsened anxiety, fighting, injury",
      
      full_protocol: "See Multi-Cat Introduction solver for complete 10-week protocol",
      
      abbreviated_overview: {
        week1: "New cat in separate room, no contact",
        week2_3: "Scent swapping, feeding near door",
        week4_5: "Visual contact through barrier",
        week6_7: "Supervised face-to-face meetings",
        week8_10: "Gradual integration, unsupervised time together"
      },
      
      patience: "This is slow process but essential for success"
    },
    
    realistic_timeline: {
      title: "Timeline for Separation Anxiety Improvement",
      introduction: "8-10 weeks for cats to accept each other",
      bonding: "Additional 2-3 months for cats to bond",
      benefit: "May see improvement in separation anxiety after 4-6 months",
      not_instant: "Second cat is long-term solution, not quick fix"
    },
    
    commitment: {
      title: "Commitment Consideration",
      financial: "Two cats = double food, litter, vet bills (~$100-200/month)",
      time: "Two cats = more cleaning, more attention needed",
      space: "Need adequate space for multiple cats",
      long_term: "15-20 year commitment",
      worth_it: "If successful, separation anxiety resolves AND you have two cats"
    },
    
    if_doesnt_work: {
      title: "If Cats Don't Get Along",
      reality: "Sometimes despite best efforts, cats don't bond",
      options: ["Keep separated permanently (manageable but not ideal)", "Rehome new cat (sad but sometimes necessary)", "Continue working on relationship (some cats take 6+ months)"],
      not_failure: "Cat personalities vary, not all compatible"
    }
  }

};