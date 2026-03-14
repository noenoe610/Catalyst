// SOLUTIONS DATABASE - Moving/Relocation Stress
// Based on 14 expert cat behavior books + veterinary relocation protocols

const SOLUTIONS_DATABASE = {
  
  // ═══════════════════════════════════════════════════════════════
  // ALREADY MOVED - CAT STRUGGLING
  // ═══════════════════════════════════════════════════════════════
  
  "already_moved_struggling": {
    id: "already_moved_struggling",
    icon: "🏠",
    title: "Already Moved: Cat Struggling with New Home",
    subtitle: "You're in the new home and cat isn't adjusting — here's how to help now",
    urgency: "none",
    
    layer1_quick_action: {
      label: "DAMAGE CONTROL + RESET",
      text: "Cat didn't get preparation, so adjustment is harder. Most important now: create safe space, monitor eating/litter box, go SLOW with territory expansion. Even if cat has access to whole house, pull back and restart with safe room approach. This gets better with time — most cats adjust within 4-8 weeks."
    },
    
    immediate_assessment: {
      title: "First: Assess Current Situation",
      
      critical_health_check: {
        question: "Is cat eating and using litter box?",
        if_no: {
          not_eating_24hr: "VET IMMEDIATELY - hepatic lipidosis risk",
          not_using_box: "VET VISIT - may be stress or medical issue",
          both_problems: "URGENT VET VISIT"
        },
        if_yes: "Cat is coping at basic level, proceed with environmental management"
      },
      
      stress_level: {
        assess: "How severe is cat's distress?",
        hiding_100: "Cat won't come out even when alone",
        hiding_frequent: "Hides most of time but emerges when quiet",
        cautious: "Nervous but exploring tentatively",
        action: "Severity determines intervention intensity"
      }
    },
    
    safe_room_reset: {
      title: "Create Safe Room NOW (Even If Cat Has Full House)",
      why: "Whole house at once = overwhelming. Small space = manageable and safe.",
      
      choose_room: {
        best: "Small bedroom, bathroom, or office",
        characteristics: ["Quiet area", "Low traffic", "Can close door", "Away from front door/noise"],
        not_ideal: "Living room, kitchen (too much activity)"
      },
      
      setup: {
        title: "Set Up Safe Room Today",
        essentials: [
          {
            item: "Litter Box",
            placement: "Corner away from food",
            type: "Familiar box if possible, or new one"
          },
          {
            item: "Food and Water",
            placement: "Separate locations (not next to each other)",
            note: "Use familiar bowls"
          },
          {
            item: "Hiding Spots",
            options: ["Cardboard box with entry hole", "Cat cave", "Under bed access", "Covered bed"],
            critical: "Cat NEEDS to hide initially"
          },
          {
            item: "Familiar Items",
            bring: ["Cat's bed or blanket", "Favorite toys", "Scratching post", "Anything with familiar scent"],
            why: "Scent = comfort in unfamiliar place"
          },
          {
            item: "Vertical Space",
            add: "Cat tree or cleared shelf",
            why: "Height = safety for cats"
          }
        ]
      },
      
      feliway: {
        urgent: "Buy Feliway Classic diffuser TODAY",
        where: "Plug in safe room",
        what: "Synthetic facial pheromone promotes calm",
        cost: "$25-35, worth every penny"
      },
      
      transition: {
        title: "Moving Cat to Safe Room",
        if_hiding: "Cat already hiding somewhere → gently move to safe room (use carrier if needed)",
        if_roaming: "Lure cat to safe room with treats/food, close door",
        explain: "This feels like step backward but it's reset for proper adjustment"
      }
    },
    
    first_week_protocol: {
      title: "Week 1: Decompression in Safe Room",
      
      your_role: {
        visits: "Enter 3-4 times daily for feeding, litter cleaning",
        duration: "10-15 minutes each visit",
        behavior: ["Speak softly", "Move slowly", "Sit in room quietly (read, phone)", "Don't force interaction", "Let cat come to you"],
        dont: "Don't try to pet if cat is hiding"
      },
      
      monitor: {
        title: "Critical Monitoring",
        daily_check: ["Is food disappearing? (cat eating)", "Is litter box being used?", "Any vomiting or diarrhea?", "Is cat emerging from hiding when alone?"],
        if_not_eating: "Try high-value foods: tuna, chicken, warm wet food. If 24hr no eating → VET"
      },
      
      expect: {
        normal: "Cat hiding most/all of first 2-3 days",
        progress: "By day 4-7, emerging more when you're present",
        timeline: "Some cats ready to explore beyond room by week 2, others need 3-4 weeks"
      }
    },
    
    gradual_expansion: {
      title: "Gradual Territory Expansion (Don't Rush)",
      
      when_ready: {
        title: "Signs Cat Ready for More Space",
        indicators: ["Eating normally", "Using litter box regularly", "Coming out of hiding when you're in room", "Showing curiosity about door/sounds outside", "Playing with toys"],
        dont_expand_if: "Still hiding constantly, not eating well, showing high stress"
      },
      
      expansion_protocol: {
        week2_plus: {
          action: "Open safe room door, let cat explore when ready",
          rule: "DON'T force cat out",
          expect: "Cat may peek out, retreat back repeatedly — normal",
          keep: "Safe room setup intact (cat's sanctuary)"
        },
        week3_4: {
          progress: "Cat explores tentatively, returns to safe room often",
          provide: "Escape routes — never corner cat",
          multiple_boxes: "Add litter boxes in other areas (1 per floor minimum)"
        },
        month2: {
          status: "Most cats comfortable in main areas",
          still_uses: "Safe room when stressed or sleeping",
          healthy: "This is good — cat has retreat"
        }
      },
      
      timeline: {
        average: "2-4 weeks for full house comfort",
        anxious_cats: "6-8 weeks or longer",
        accept: "Cat's pace, not your timeline"
      }
    },
    
    maintain_routine: {
      title: "Establish Consistent Routine",
      
      why: "Everything is new and scary. Routine = predictability = security.",
      
      schedule: {
        feeding: "Same times daily (set phone alarms)",
        play: "15-20 min daily (critical for confidence building)",
        your_presence: "Consistent times you sit with cat",
        bedtime: "Same routine each night"
      },
      
      play_essential: {
        why: "Burns stress energy, builds confidence, strengthens bond",
        when: "Even if cat not interested initially, offer daily",
        how: "Wand toys, gentle play, cat's pace",
        success: "When cat starts playing = major progress sign"
      }
    },
    
    scent_work: {
      title: "Scent Familiarization",
      
      your_scent: {
        action: "Rub towel on your face/body",
        then: "Rub on furniture corners in new home",
        why: "Familiar scent = comfort"
      },
      
      cat_scent: {
        action: "Gently rub towel on cat's cheeks (scent glands)",
        then: "Rub on doorways, furniture corners",
        why: "Cat marks territory = feels like 'their' space"
      }
    },
    
    troubleshooting: {
      title: "Common Problems After Move",
      
      litter_box_accidents: {
        problem: "Cat eliminating outside box",
        causes: ["Stress response", "Doesn't like new litter/box location", "Too few boxes in new home", "Medical issue"],
        solutions: ["Add more boxes (1 per floor + 1)", "Use Cat Attract litter", "Keep boxes very clean", "Enzymatic cleaner for accidents", "Vet check if persists"]
      },
      
      excessive_hiding: {
        problem: "Cat hiding 100% of time after 2+ weeks",
        solutions: ["Ensure safe room is truly quiet", "Increase Feliway use", "Add calming supplements (Zylkene)", "More hiding options", "Consider medication (Prozac) if severe", "Vet behaviorist if no improvement"]
      },
      
      aggression: {
        problem: "Cat hissing, swatting, biting",
        why: "Fear-based aggression from stress",
        response: ["Give more space", "Don't force interaction", "Let cat approach you", "Treat anxiety (Feliway, supplements)", "Vet visit if escalating"]
      },
      
      not_eating: {
        problem: "Still not eating well after first days",
        try: ["Warm wet food (enhances smell)", "High-value foods (tuna, chicken)", "Hand feeding", "Food in hiding spot", "Multiple food locations"],
        if_24hr_nothing: "VET IMMEDIATELY"
      }
    },
    
    timeline_expectations: {
      title: "What to Expect: Recovery Timeline",
      week1: "Mostly hiding, high stress, tentative eating",
      week2: "Emerging more, eating better, exploring safe room",
      week3_4: "Venturing beyond safe room, more normal behavior",
      week6_8: "Most cats adjusted, comfortable in new home",
      month3: "Fully settled for most cats",
      anxious_cats: "May take 6+ months, but DO improve with patience"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // EMERGENCY MOVE PREP (Moving This Week)
  // ═══════════════════════════════════════════════════════════════
  
  "emergency_move_prep": {
    id: "emergency_move_prep",
    icon: "⏰",
    title: "Emergency Move Prep: Moving This Week",
    subtitle: "Minimal prep time — here's what MUST happen before move day",
    urgency: "none",
    
    layer1_quick_action: {
      label: "PRIORITIZE ESSENTIALS",
      text: "You don't have time for ideal 4-week prep. Focus on: (1) Vet visit for meds, (2) Carrier prep, (3) Travel kit, (4) Safe room plan. Accept cat will be more stressed than with long prep. Compensate with extra support during and after move."
    },
    
    this_week_checklist: {
      title: "Complete Before Move Day",
      
      day1_priorities: {
        title: "TODAY/Tomorrow: Medical & Legal",
        tasks: [
          { task: "Call vet — emergency appointment for travel meds", checked: false },
          { task: "Request gabapentin prescription (50-100mg for travel)", checked: false },
          { task: "Get Cerenia if cat prone to motion sickness", checked: false },
          { task: "Update microchip with new address", checked: false },
          { task: "Get medical records (digital or physical copy)", checked: false }
        ],
        if_airline: "Get health certificate (required within 10 days of travel)"
      },
      
      day2_3_priorities: {
        title: "Days 2-3: Supplies & Carrier",
        tasks: [
          { task: "Buy Feliway diffuser for new home", checked: false },
          { task: "Buy Feliway spray for carrier", checked: false },
          { task: "Stock calming treats (Zylkene, Composure)", checked: false },
          { task: "Get travel litter box (disposable or small box)", checked: false },
          { task: "Carrier out NOW — feed cat inside it daily", checked: false },
          { task: "Buy puppy pee pads for carrier bottom", checked: false }
        ]
      },
      
      day4_5_priorities: {
        title: "Days 4-5: Planning & Packing",
        tasks: [
          { task: "Pack cat travel bag SEPARATE from moving truck", checked: false },
          { task: "Identify safe room in new home (bathroom, small bedroom)", checked: false },
          { task: "If possible, visit new home and set up safe room", checked: false },
          { task: "Book pet-friendly hotel if multi-day drive", checked: false },
          { task: "Plan move day: who handles cat, when crated, etc.", checked: false }
        ]
      },
      
      day6_7_move_day: {
        title: "Day Before & Moving Day",
        tasks: [
          { task: "Confine cat to bathroom morning of move", checked: false },
          { task: "Sign on door: 'CAT INSIDE - DO NOT OPEN'", checked: false },
          { task: "Give gabapentin 2-3 hours before car departure", checked: false },
          { task: "Crate cat LAST (after movers loading)", checked: false },
          { task: "Cat rides in YOUR car, not moving truck", checked: false }
        ]
      }
    },
    
    travel_kit: {
      title: "Cat Travel Bag (Pack NOW, Keep Accessible)",
      essential_items: ["Food (3-5 days)", "Bottled water from old home", "Collapsible bowls", "Travel litter box + litter", "Medications", "2-3 favorite toys", "Familiar blanket", "Vet records", "Recent photo (if cat escapes)", "First aid kit"],
      why_separate: "Need overnight access if multi-day move, don't pack in truck you can't reach"
    },
    
    carrier_crash_course: {
      title: "Carrier Prep (Abbreviated — Not Ideal But Better Than Nothing)",
      
      days_before_move: {
        now: "Put carrier out, door open",
        daily: "Feed all meals inside carrier (place bowl inside)",
        treats: "Toss treats in carrier randomly",
        spray: "Spray Feliway on blanket inside carrier (15 min before cat enters)",
        goal: "Cat associates carrier with food, not just vet"
      },
      
      move_day: {
        setup: "Familiar blanket inside, puppy pad on bottom",
        dont: "Don't chase cat into carrier — lure with treats",
        cover: "Light blanket over carrier (darkness calms)"
      }
    },
    
    move_day_protocol: {
      title: "Moving Day Strategy",
      
      isolate_cat: {
        when: "Morning before movers arrive",
        where: "Bathroom or bedroom with all cat supplies",
        sign: "Make LARGE sign: 'CAT INSIDE - DO NOT OPEN'",
        inform: "Tell movers directly — cat in room",
        why: "Prevents escape through open doors"
      },
      
      medication_timing: {
        gabapentin: "Give 2-3 hours before leaving (peaks at 2 hours)",
        dont_give_too_early: "Won't last full drive if given too soon"
      },
      
      last_to_load: {
        sequence: "Load everything else → crate cat → immediate departure",
        minimize: "Minimize time cat in carrier before moving"
      }
    },
    
    arrival_protocol: {
      title: "Arrival at New Home",
      
      safe_room_first: {
        before_bringing_cat: "Set up safe room: litter box, food, water, bed, hiding spots",
        direct_to_room: "Carry cat in carrier straight to safe room, close door",
        open_carrier: "Open carrier door, leave room, let cat emerge alone"
      },
      
      first_days: "Follow 'Already Moved' protocol — safe room decompression, gradual expansion"
    },
    
    accept_limitations: {
      title: "Accept This Will Be Harder",
      reality: "Without weeks of prep, cat will be more stressed",
      compensate: ["Extra Feliway use", "Longer safe room period", "More patience with adjustment", "Consider Prozac if severe stress post-move"],
      timeline: "May take 6-8 weeks vs 4 weeks with good prep"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // STANDARD MOVE PROTOCOL (2-4 Weeks to 3+ Months Prep)
  // ═══════════════════════════════════════════════════════════════
  
  "standard_move_protocol": {
    id: "standard_move_protocol",
    icon: "📦",
    title: "Standard Move Protocol: Comprehensive Preparation",
    subtitle: "You have good prep time — follow this protocol for smoothest transition",
    urgency: "none",
    
    layer1_quick_action: {
      label: "PREPARATION PAYS OFF",
      text: "With 2+ weeks to 3+ months prep, you can significantly reduce move stress. Core strategies: carrier training, vet prep, gradual packing exposure, travel planning, safe room setup. The earlier you start, the better. Most well-prepared cats adjust within 2-4 weeks."
    },
    
    timeline_overview: {
      title: "Preparation Timeline",
      weeks_4_plus: "Carrier training, vet visit, maintain routine during packing",
      weeks_2_3: "Finalize travel plans, pack cat essentials separately, identify safe room",
      week_1: "Final prep, medications ready, carrier fully prepped",
      move_day: "Execute plan calmly",
      after_arrival: "Safe room protocol, gradual expansion"
    },
    
    pre_move_preparation: {
      title: "Pre-Move Preparation (Start ASAP)",
      
      vet_visit: {
        icon: "🏥",
        title: "Veterinary Visit (2-4 Weeks Before)",
        schedule: "Book appointment now",
        
        checklist: [
          {
            item: "Health Check",
            why: "Stress worsens illness — ensure cat healthy",
            include: "Full physical, any needed bloodwork"
          },
          {
            item: "Travel Medications",
            gabapentin: "50-100mg dose 2-3 hours before travel (calms anxiety)",
            cerenia: "If cat prone to car sickness",
            test_dose: "Try gabapentin once before move day (see how cat reacts)"
          },
          {
            item: "Health Certificate",
            when_needed: "If flying, crossing state lines (some states), or international",
            timing: "Must be within 10 days of travel usually"
          },
          {
            item: "Microchip",
            update: "Register new address before move",
            critical: "If cat escapes in new area, this is lifeline"
          },
          {
            item: "Medical Records",
            get: "Digital or physical copies for new vet",
            ask: "Vet recommendations in new area if relocating"
          }
        ]
      },
      
      carrier_training: {
        icon: "🧳",
        title: "Carrier Training (Start 3-4 Weeks Before)",
        
        if_cat_hates_carrier: "This is CRITICAL — see Carrier/Travel Anxiety solver for full protocol",
        
        abbreviated_protocol: {
          weeks_3_4_before: {
            action: "Carrier out permanently, door open",
            daily: "Feed meals inside carrier",
            treats: "Random treats tossed in carrier",
            goal: "Carrier becomes furniture, not scary vet box"
          },
          weeks_2_3_before: {
            action: "Close door briefly (30 sec) while cat inside eating",
            increase: "Gradually extend closed-door time",
            treats: "Always pair with treats"
          },
          week_1_before: {
            practice: "Short practice drives (around block)",
            reward: "Treats after each drive",
            benefit: "Car becomes less scary"
          }
        },
        
        move_day_carrier: {
          setup: "Familiar blanket inside, puppy pad, Feliway spray",
          cover: "Light blanket over carrier during transport"
        }
      },
      
      maintain_routine: {
        icon: "⏰",
        title: "Maintain Routine Despite Packing Chaos",
        critical: "Cat's schedule stays exactly same even as your life is chaos",
        
        non_negotiable: ["Feed at same times", "Play 15-20 min daily", "Same sleep schedule", "Same attention/interaction"],
        
        manage_packing: {
          strategy: "Pack one room at a time",
          cat_room_last: "Save cat's main room for last possible moment",
          confine_during: "Close cat in bedroom while packing other rooms (reduces stress)",
          items_last: "Don't pack cat's bed, toys, scratching post until moving day"
        }
      },
      
      safe_room_planning: {
        icon: "🏠",
        title: "Safe Room Strategy for New Home",
        
        before_move: {
          if_possible: "Visit new home before move",
          choose: "Small quiet room (bathroom, spare bedroom)",
          ideal_if_you_can: "Set up room before moving in (box, food, water, Feliway)"
        },
        
        characteristics: ["Small (bathroom-sized)", "Quiet, low traffic", "Away from front door", "Can close door securely", "No hiding spots you can't access"]
      },
      
      travel_kit: {
        icon: "🎒",
        title: "Pack Cat Travel Bag (Separate from Moving Truck)",
        pack_separately: "Keep with you, not in moving truck",
        
        essentials: [
          "Food (3-5 days)",
          "Bottled water from old home (familiar taste)",
          "Collapsible bowls",
          "Travel litter box + litter",
          "Medications (gabapentin, etc.)",
          "Favorite toys (2-3)",
          "Familiar blanket",
          "Vet records",
          "Recent photo of cat",
          "First aid kit",
          "Feliway spray",
          "Calming treats"
        ]
      }
    },
    
    move_day_execution: {
      title: "Moving Day Execution",
      
      morning_of: {
        early: "Confine cat to bathroom/bedroom with all supplies",
        sign: "LARGE sign on door: 'CAT INSIDE - DO NOT OPEN'",
        inform_movers: "Tell movers directly about cat in room",
        medication: "Give gabapentin 2-3 hours before leaving"
      },
      
      during_loading: {
        cat_stays: "Cat remains in closed room entire loading process",
        check_on: "Peek in periodically, calm presence",
        never_open: "Don't let movers open that room"
      },
      
      crating_and_departure: {
        last_step: "After everything else loaded, crate cat",
        minimize_time: "Minimize time in carrier before departure",
        car_setup: ["Secure carrier (seatbelt or footwell)", "NOT on lap or front seat", "Cover with light blanket"],
        immediate_leave: "Leave immediately after crating cat"
      }
    },
    
    travel_protocol: {
      title: "During Transport",
      
      car_travel: {
        dont_open: "Never open carrier while traveling",
        temperature: "Keep comfortable (not too hot)",
        music: "Soft music or silence (not loud radio)",
        drive: "Smooth driving (avoid sudden stops)",
        talk: "Speak softly to cat periodically"
      },
      
      rest_stops: {
        frequency: "Every 2-3 hours on long drives",
        park: "Park in safe spot",
        water: "Offer water via syringe or small bowl in carrier",
        dont_open_outside: "NEVER open carrier outside car (escape risk)",
        bathroom: "You can place litter box in back seat, cat accesses from carrier"
      },
      
      hotel_overnight: {
        if_multi_day: "Book pet-friendly hotels in advance",
        setup: "Bathroom setup (litter, food, water)",
        confine: "Don't let cat explore hotel room (hiding risk)",
        morning: "Back in carrier before housekeeping arrives"
      }
    },
    
    arrival_and_setup: {
      title: "Arrival at New Home",
      
      safe_room_first: {
        before_cat: "Set up safe room completely BEFORE bringing cat in",
        setup: ["Litter box", "Food and water (separate locations)", "Bed/blanket", "Hiding spots", "Toys", "Scratching post"],
        feliway: "Plug in diffuser"
      },
      
      bringing_cat_in: {
        direct: "Carry in carrier straight to safe room",
        close_door: "Close door before opening carrier",
        open_carrier: "Open carrier door and LEAVE room",
        let_emerge: "Cat emerges on own timeline (don't force)"
      },
      
      first_week: {
        visits: "3-4 times daily for feeding, litter, brief presence",
        duration: "10-15 minutes each",
        approach: "Quiet, calm, let cat set pace",
        monitor: "Eating and litter box use daily"
      }
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // INTERNATIONAL MOVE
  // ═══════════════════════════════════════════════════════════════
  
  "international_move": {
    id: "international_move",
    icon: "✈️",
    title: "International Move: Complex Logistics",
    subtitle: "Moving abroad requires months of planning — paperwork, quarantine, compliance",
    urgency: "none",
    
    layer1_quick_action: {
      label: "START 6+ MONTHS EARLY",
      text: "International moves require extensive preparation: country-specific requirements (vaccines, microchips, blood tests), health certificates, possible quarantine, airline booking. STRONGLY consider hiring pet relocation specialist — they handle complex paperwork and logistics. This is worth the cost for smooth international move."
    },
    
    timeline: {
      title: "International Move Timeline",
      months_6_plus: "Research requirements, start planning",
      months_4_6: "Vaccines, blood tests, health certificates",
      months_2_3: "Book flight, finalize logistics, quarantine planning",
      month_1: "Final health checks, paperwork verification",
      travel_day: "Execute plan",
      arrival: "Quarantine (if required) or home setup"
    },
    
    research_requirements: {
      title: "Step 1: Research Destination Country (START NOW)",
      
      every_country_different: "Requirements vary dramatically by country",
      
      key_questions: {
        quarantine: "Quarantine required? Duration? Facility or home?",
        vaccines: "Which vaccines required? Rabies timing?",
        microchip: "ISO-standard microchip required? (may need different chip)",
        blood_tests: "Rabies titer test required? (takes months for results)",
        health_certificate: "Format requirements? Timing?",
        permits: "Import permits needed?",
        banned_breeds: "Any breed restrictions?"
      },
      
      examples: {
        uk: "6-month process, rabies titer, tapeworm treatment",
        australia: "Minimum 10-day quarantine, extensive requirements",
        hawaii: "5-day or 120-day quarantine depending on prep",
        eu: "Pet passport, rabies vaccine, microchip"
      },
      
      official_sources: {
        use: ["Destination country's agriculture/customs website", "USDA APHIS (if from US)", "Embassy pet import information"],
        avoid: "Outdated blog posts — use official government sources"
      }
    },
    
    pet_relocation_specialist: {
      title: "Consider Hiring Pet Relocation Specialist",
      
      what_they_do: ["Handle all paperwork", "Ensure compliance with regulations", "Book flights", "Coordinate transport", "Arrange quarantine if needed", "Provide door-to-door service"],
      
      cost: "$1000-5000+ depending on destination",
      worth_it: "For complex moves (quarantine countries, long flights), expertise prevents costly mistakes",
      
      find: "Search 'international pet relocation' + your destination country",
      vet: "Check reviews, IPATA membership (International Pet and Animal Transportation Association)"
    },
    
    health_requirements: {
      title: "Health Requirements (Country-Specific)",
      
      common_requirements: {
        microchip: {
          what: "ISO 11784/11785 compliant microchip (15-digit)",
          when: "BEFORE rabies vaccine (or rabies doesn't count)",
          check: "Your current chip may not be compliant — may need new one"
        },
        rabies_vaccine: {
          timing: "Must be given AFTER microchip",
          age: "Cat must be minimum age (often 12 weeks)",
          waiting_period: "21-30 days before travel (country-specific)",
          current: "Must be current, not expired"
        },
        rabies_titer: {
          what: "Blood test showing rabies antibody levels",
          required: "Many countries (UK, EU, Japan, etc.)",
          timing: "Minimum 30 days after rabies vaccine",
          results: "Takes 2-4 weeks to get results",
          waiting: "Some countries require 3-6 month wait AFTER titer"
        },
        health_certificate: {
          what: "USDA-endorsed health certificate",
          vet_exam: "Within 10 days of travel",
          usda_endorsement: "May need USDA office to stamp (varies by state)",
          specific_format: "Must match destination country requirements exactly"
        }
      }
    },
    
    air_travel: {
      title: "International Flight Logistics",
      
      in_cabin_vs_cargo: {
        in_cabin: {
          preferred: "MUCH less stressful",
          requirements: "Small cat, carrier fits under seat",
          airlines: "Limited pet spots per flight — book EARLY",
          cost: "$100-200 each way"
        },
        cargo: {
          when: "Cat too large for cabin OR destination requires",
          risk: "Temperature, pressure, handling issues",
          minimize: "Choose direct flights only, climate-controlled cargo",
          season: "Avoid summer/winter extremes if possible"
        }
      },
      
      airline_requirements: {
        carrier: "IATA-approved for cargo, or airline-specific for cabin",
        booking: "Reserve pet spot when booking ticket (very limited)",
        fees: "$100-500 depending on airline and cargo vs cabin",
        documentation: "Health certificate, import permits at airport"
      },
      
      day_of_travel: {
        medication: "Gabapentin 2-3 hours before (vet-approved only)",
        sedation_warning: "Most airlines prohibit sedation (breathing risk at altitude)",
        food: "Small meal 3-4 hours before flight",
        water: "Attach water bowl to carrier",
        pee_pad: "Line carrier bottom"
      }
    },
    
    quarantine: {
      title: "If Quarantine Required",
      
      understand: "Some countries require weeks to months isolation upon arrival",
      
      types: {
        facility_quarantine: {
          what: "Government facility, cat stays there",
          duration: "10 days to 6 months (country-dependent)",
          visits: "Usually not allowed or very limited",
          stressful: "Very hard on cats"
        },
        home_quarantine: {
          what: "Cat stays at your new home, inspections occur",
          duration: "Varies by country",
          requirements: "May need escape-proof room, inspections",
          better: "Much less stressful than facility"
        }
      },
      
      research: {
        visit_if_possible: "If facility quarantine, research facility quality",
        minimize: "Some countries let you reduce quarantine time with proper prep (e.g., Hawaii)",
        prepare_cat: "Quarantine is traumatic — may need medication, post-quarantine adjustment help"
      }
    },
    
    post_arrival: {
      title: "After Arrival/Quarantine",
      follow: "Standard arrival protocol — safe room, gradual expansion",
      extended: "Cat may need LONGER adjustment after quarantine trauma",
      support: "Feliway, calming supplements, possible medication, extra patience"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // LOSING OUTDOOR ACCESS
  // ═══════════════════════════════════════════════════════════════
  
  "losing_outdoor_access": {
    id: "losing_outdoor_access",
    icon: "🚪",
    title: "Losing Outdoor Access: Indoor/Outdoor → Indoor Only",
    subtitle: "This is one of hardest transitions — cat losing freedom requires major compensation",
    urgency: "none",
    
    layer1_quick_action: {
      label: "MAJOR LIFE CHANGE FOR CAT",
      text: "Cat used to roaming → suddenly confined indoors = significant stress. Expect: door dashing, increased vocalization, possible depression. Timeline: 6-12 months to adjust, some never fully accept it. MUST compensate with: massive indoor enrichment, catio if possible, daily play, environmental stimulation. Medication may be needed."
    },
    
    why_this_is_hard: {
      title: "Understanding the Challenge",
      cat_perspective: "Lost freedom, territory, hunting, sensory stimulation, exercise",
      grieving: "Cat is grieving loss of outdoor life",
      instincts: "Fighting against natural instincts to roam and hunt",
      timeline: "This is NOT quick adjustment — takes many months"
    },
    
    compensation_required: {
      title: "Massive Compensation Required",
      
      catio_ideal: {
        icon: "🏡",
        title: "Option 1: Catio (BEST Solution)",
        what: "Enclosed outdoor space — screened porch, custom structure, window box",
        access: "Cat door or window access",
        benefit: "Cat gets outside safely — best of both worlds",
        cost: "$200-5000 depending on size/custom",
        diy: "Can build yourself (many online plans)",
        impact: "DRAMATICALLY improves adjustment"
      },
      
      leash_training: {
        icon: "🦮",
        title: "Option 2: Harness/Leash Training",
        timeline: "Takes weeks to months to train",
        how: ["Buy cat harness (not collar)", "Desensitize indoors (wear harness 5 min daily)", "Graduate to outdoor time on leash", "Supervised only, never leave cat out on leash"],
        reality: "Some cats accept, many don't",
        supplement: "Not replacement for catio but adds enrichment"
      },
      
      indoor_enrichment: {
        icon: "🎾",
        title: "Option 3: Massive Indoor Enrichment (REQUIRED)",
        
        window_access: {
          critical: "Window perches at EVERY window",
          add: "Bird feeders outside windows (Cat TV)",
          why: "Visual stimulation substitutes for outdoor observation",
          shelves: "Window-level shelves for perching"
        },
        
        vertical_territory: {
          add: "Multiple cat trees (not just one)",
          shelves: "Wall-mounted cat shelves creating highways",
          tops: "Access to tops of bookcases, cabinets",
          goal: "Cat can navigate room without touching floor"
        },
        
        play: {
          minimum: "30 minutes daily interactive play",
          reality: "Former outdoor cats need MORE exercise",
          hunt_sequence: "Wand toys mimicking prey",
          multiple_sessions: "2-3 sessions daily if possible"
        },
        
        puzzle_feeders: {
          all_meals: "Feed from puzzles instead of bowl",
          mental: "Mental stimulation + time consumption",
          hunting: "Mimics hunting for food"
        },
        
        bring_outside_in: {
          cat_grass: "Grow cat grass indoors",
          plants: "Safe plants (spider plant, cat palm)",
          nature_sounds: "Bird sounds, nature videos",
          textures: "Different surfaces (cardboard, carpet, sisal)"
        }
      }
    },
    
    door_dashing_prevention: {
      title: "Preventing Door Dashing (CRITICAL)",
      expect: "Cat will try to escape — obsessively at first",
      
      strategies: {
        barriers: {
          baby_gates: "Install baby gates inside doors",
          double_door: "Create airlock system (one door always closed)",
          awareness: "Everyone in household alert to cat at doors"
        },
        training: {
          boundary: "Train 'back' command with treats",
          distraction: "Toss treats away from door when opening",
          routine: "Same procedure every time door opens"
        },
        deterrents: {
          ssscat: "Motion-activated spray near door",
          foil: "Aluminum foil on floor near door (temporary)"
        }
      }
    },
    
    expect_behaviors: {
      title: "Expected Behaviors During Adjustment",
      
      vocalization: {
        what: "Increased meowing, crying, yowling (especially at doors/windows)",
        why: "Expressing frustration, asking to go out",
        duration: "May persist for months",
        respond: "Don't give in, but DO provide enrichment"
      },
      
      depression: {
        signs: ["Lethargy", "Decreased appetite", "Loss of interest in play", "Excessive sleeping"],
        when: "First few months",
        intervene: "Increase enrichment, play, consider medication if severe"
      },
      
      aggression: {
        redirected: "May lash out from frustration",
        play: "More rough play",
        response: "Channel into appropriate outlets (play, toys)"
      }
    },
    
    medication_consideration: {
      title: "Medication May Be Needed",
      
      when: ["Severe depression", "Not eating well", "Constant vocalization impacting quality of life", "Self-harm behaviors", "No improvement after 3-4 months"],
      
      options: {
        prozac: {
          what: "Daily SSRI for depression/anxiety",
          timeline: "4-6 weeks to work",
          duration: "6-12 months, maybe longer",
          benefit: "Helps cat adjust to new reality"
        }
      },
      
      not_giving_up: "Medication is humane support for difficult transition"
    },
    
    timeline: {
      title: "Adjustment Timeline",
      month1: "Most difficult — constant door attempts, vocalization, stress",
      months_2_3: "Slight improvement, still difficult",
      months_4_6: "Noticeable adjustment if enrichment adequate",
      months_6_12: "Most cats settled into new normal",
      some_never: "Some cats never fully accept it — chronic management needed",
      catio_changes: "Catio dramatically shortens this timeline"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // MULTI-DAY TRAVEL
  // ═══════════════════════════════════════════════════════════════
  
  "multi_day_travel": {
    id: "multi_day_travel",
    icon: "🛣️",
    title: "Multi-Day Travel: Extended Transport Protocol",
    subtitle: "Road trips with hotel stops require special planning",
    urgency: "none",
    
    layer1_quick_action: {
      label: "PLAN EVERY STOP",
      text: "Multi-day drives are stressful but manageable with preparation. Book pet-friendly hotels in advance. Each night: bathroom setup (litter, food, water). Never let cat explore hotel room (hiding/escape risk). Morning: back in carrier before housekeeping. Medication + routine + patience = success."
    },
    
    pre_trip_planning: {
      title: "Plan Route & Accommodations",
      
      route: {
        distance: "Plan 4-6 hour driving days (not 10+ hour marathons)",
        breaks: "Every 2-3 hours for you and cat",
        avoid: "Extreme weather routes if possible"
      },
      
      hotels: {
        book_advance: "Pet-friendly hotels along route",
        verify: "Call ahead — confirm cats allowed (some say pets but mean dogs only)",
        first_floor: "Request first floor room (easier access)",
        quiet: "Away from elevator/ice machine",
        cost: "Budget $20-50 pet fee per night"
      }
    },
    
    daily_routine: {
      title: "Each Day on Road",
      
      morning: {
        medication: "Gabapentin 2-3 hours before leaving hotel",
        light_meal: "Small breakfast (prevent car sickness)",
        bathroom: "Offer litter box before leaving",
        carrier: "Cat in carrier before housekeeping arrives"
      },
      
      driving: {
        breaks: "Every 2-3 hours — park, offer water",
        dont_open: "Don't open carrier outside car",
        temperature: "Climate control comfortable",
        music: "Soft or silence"
      },
      
      evening_hotel: {
        checkin: "Check in first, then bring cat",
        bathroom_setup: "Set up in bathroom before opening carrier",
        confine: "Keep cat in bathroom overnight",
        dont_explore: "Don't let cat loose in room (will hide under bed)"
      }
    },
    
    hotel_setup: {
      title: "Hotel Bathroom Setup",
      
      essentials: ["Travel litter box in corner", "Food and water bowls (separate spots)", "Cat bed or blanket", "Couple toys", "Familiar items"],
      
      opening_carrier: {
        setup_first: "Everything in bathroom BEFORE opening carrier",
        close_door: "Bathroom door closed",
        open_carrier: "Open carrier, leave bathroom, let cat emerge",
        check_later: "Return in 20 min to see if eating/using box"
      },
      
      overnight: {
        cat_stays: "Cat stays in bathroom overnight",
        bathroom_use: "You use other bathroom OR very carefully enter cat's bathroom",
        morning: "Back in carrier before you shower/get ready"
      }
    },
    
    feeding_on_road: {
      title: "Feeding Strategy",
      
      before_travel: "Small meal night before each drive day",
      during_drive: "Don't feed during driving (motion sickness)",
      at_hotel: "Normal meal in hotel bathroom",
      water: "Offer at every stop via syringe or small bowl in carrier"
    },
    
    litter_box: {
      title: "Litter Box Management",
      
      options: {
        disposable: "Disposable litter boxes (change daily)",
        regular: "Small regular box in backseat (accessible from carrier)",
        timing: "Offer every 4-6 hours during stops"
      },
      
      in_carrier_accidents: {
        if_happens: "Puppy pee pad on carrier bottom absorbs",
        normal: "Some cats will hold it all day",
        concerning: "If not using box at hotel multiple nights → vet check"
      }
    },
    
    stress_management: {
      title: "Managing Cat's Stress",
      
      medication: {
        daily_gabapentin: "Each morning of travel",
        calming_treats: "Composure, Zylkene (give at hotels)",
        feliway_spray: "Spray in carrier daily"
      },
      
      familiar_items: {
        critical: "Bring familiar blanket, toys",
        scent: "Your worn shirt in carrier",
        comfort: "Reduces stress of constant new environments"
      },
      
      routine: {
        consistency: "Same setup each hotel",
        timing: "Similar departure/arrival times daily",
        predictability: "Cat learns pattern"
      }
    }
  }

};