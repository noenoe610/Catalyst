// SOLUTIONS DATABASE - Obsessive/Compulsive Behaviors
// Based on 14 expert cat behavior books + veterinary behavioral medicine

// ═══════════════════════════════════════════════════════════════
// CRITICAL MEDICAL DISCLAIMER - APPLIES TO ALL SOLUTIONS
// ═══════════════════════════════════════════════════════════════
const MEDICAL_DISCLAIMER = {
  critical: "VETERINARY EXAMINATION IS MANDATORY BEFORE TREATING ANY COMPULSIVE BEHAVIOR",
  why: "Compulsive behaviors can indicate serious medical conditions including neurological disorders, pain, skin disease, hyperthyroidism, gastrointestinal issues, and toxin exposure.",
  never_skip: "Never assume behavior is purely behavioral without veterinary examination. Many compulsive behaviors have medical causes that require treatment.",
  not_veterinary_advice: "This solver provides educational information only. It is NOT a substitute for professional veterinary care. Always consult a licensed veterinarian."
};

const SOLUTIONS_DATABASE = {
  
  // ═══════════════════════════════════════════════════════════════
  // EMERGENCY: SELF-HARM / DANGEROUS BEHAVIOR
  // ═══════════════════════════════════════════════════════════════
  
  "emergency_self_harm": {
    id: "emergency_self_harm",
    icon: "🚨",
    title: "EMERGENCY: Self-Harm or Dangerous Compulsion",
    subtitle: "Your cat requires immediate veterinary care — this is a medical emergency",
    urgency: "emergency",
    
    medical_disclaimer: {
      urgent: "CALL VET OR EMERGENCY ANIMAL HOSPITAL NOW",
      not_advice: "This is NOT veterinary advice. This information cannot replace immediate professional medical care.",
      critical: "Self-mutilation, severe distress, and eating dangerous objects are medical emergencies requiring immediate veterinary intervention."
    },
    
    layer1_quick_action: {
      label: "VET IMMEDIATELY",
      text: "Self-mutilation (biting self until bleeding), severe wounds, extreme distress, or eating dangerous items (rubber bands, plastic) require IMMEDIATE veterinary care. Do not wait. Call vet now or go to emergency animal hospital. Cat may need sedation, wound care, emergency surgery (if blockage), and immediate medication."
    },
    
    immediate_actions: {
      title: "While Getting to Vet",
      
      if_self_harm: {
        problem: "Cat biting/attacking self causing wounds",
        immediate: ["Try to gently interrupt (don't force)", "E-collar if available (prevents further injury)", "Cover wounds with clean cloth if bleeding", "Do NOT restrain forcefully (increases stress)"],
        transport: "Get to vet immediately"
      },
      
      if_ate_dangerous_item: {
        problem: "Cat ate rubber band, hair tie, plastic, fabric",
        do_not: "Do NOT induce vomiting without vet instruction",
        immediate: ["Note what was eaten and approximately how much", "Check if any pieces still visible in mouth (don't reach in if cat aggressive)", "Monitor for signs of blockage (vomiting, not eating, lethargy)"],
        urgent: "These items cause intestinal blockages requiring emergency surgery"
      },
      
      if_extreme_distress: {
        problem: "Cat screaming, cannot stop behavior, complete dysfunction",
        immediate: ["Reduce all stimulation (quiet, dark room)", "Remove other pets", "Speak softly, don't chase", "Prepare carrier for transport"],
        transport: "Emergency vet visit needed"
      }
    },
    
    what_vet_will_do: {
      title: "Emergency Veterinary Care",
      
      for_self_harm: {
        examination: ["Assess wounds and severity", "Check for underlying pain or neurological issues", "Sedation if needed to safely examine"],
        treatment: ["Wound cleaning and treatment", "Pain medication", "E-collar to prevent further injury", "Immediate anti-anxiety medication (gabapentin, trazodone)", "Possible hospitalization if severe"]
      },
      
      for_ingestion: {
        examination: ["X-rays to locate object", "Assess if blockage present or likely", "Blood work if cat showing illness"],
        treatment: ["Endoscopy to remove object (if possible)", "Surgery if blockage (emergency)", "IV fluids", "Hospitalization", "Anti-nausea medication"]
      },
      
      for_extreme_distress: {
        examination: ["Neurological exam", "Check for pain", "Blood work (hyperthyroidism, other metabolic issues)"],
        treatment: ["Sedation to stop immediate distress", "Anti-anxiety medication", "Hospitalization for observation", "Diagnostic workup for underlying cause"]
      }
    },
    
    after_emergency: {
      title: "After Emergency Treatment",
      follow_up: "Long-term compulsive behavior management will be needed",
      likely_need: ["Daily medication (Prozac, clomipramine)", "Environmental management", "Stress reduction", "Follow-up with veterinary behaviorist (DACVB)"],
      not_one_time: "Emergency care stabilizes cat, but underlying compulsive disorder requires ongoing treatment"
    },
    
    prevention: {
      title: "Preventing Future Crises",
      if_pica: "100% prevention — lock up ALL rubber bands, hair ties, plastic bags, fabric items. Cat-proof home obsessively.",
      if_self_harm: "E-collar may be needed long-term (until medication effective). Physical barriers prevent injury while behavior is addressed.",
      medication_essential: "Severe compulsive behaviors almost always require medication. This is treatment, not giving up.",
      supervision: "Never leave cat unsupervised until behavior controlled with medication"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // VET REQUIRED FIRST (No Medical Clearance)
  // ═══════════════════════════════════════════════════════════════
  
  "vet_required_first": {
    id: "vet_required_first",
    icon: "🏥",
    title: "Veterinary Examination Required First",
    subtitle: "Medical causes MUST be ruled out before treating compulsive behavior",
    urgency: "vet_required",
    
    medical_disclaimer: {
      cannot_skip: "VETERINARY EXAMINATION IS MANDATORY - This is not optional",
      why: "Compulsive behaviors can indicate serious medical conditions. Treating as behavioral without ruling out medical causes can allow serious illness to progress untreated.",
      not_substitute: "This information does NOT substitute for veterinary examination. Schedule vet appointment before proceeding with behavioral interventions."
    },
    
    layer1_quick_action: {
      label: "SCHEDULE VET APPOINTMENT NOW",
      text: "Compulsive behaviors can be caused by pain, neurological disorders, skin disease, hyperthyroidism, nutritional deficiencies, parasites, and other medical conditions. Your vet MUST examine your cat and rule out medical causes before you can safely treat this as a behavioral issue. Call your vet today."
    },
    
    why_vet_exam_essential: {
      title: "Why You Cannot Skip This Step",
      
      medical_causes_common: {
        explanation: "Many compulsive behaviors have medical causes that require treatment",
        examples: [
          "Excessive grooming → flea allergy, skin infection, pain, hyperthyroidism",
          "Tail chasing → tail injury, spinal arthritis, nerve damage, seizures",
          "Pica → anemia, nutritional deficiency, gastrointestinal disease, diabetes",
          "Pacing → cognitive dysfunction, brain tumor, vestibular disease",
          "Staring → partial seizures, neurological disorder, toxin exposure"
        ]
      },
      
      treating_wrong_thing: {
        risk: "If you treat as behavioral when cause is medical:",
        consequences: ["Underlying disease progresses untreated", "Cat continues to suffer", "Behavioral interventions fail (because not addressing real cause)", "Condition may worsen or become life-threatening"]
      },
      
      even_if_seems_behavioral: {
        truth: "Even if behavior seems 'obviously' stress-related, medical exam still required",
        why: "Stress can worsen medical conditions. Cat may have BOTH medical and behavioral components.",
        both: "Need to address both medical AND behavioral for successful treatment"
      }
    },
    
    what_to_tell_vet: {
      title: "Information to Provide at Vet Visit",
      
      describe_behavior: [
        "Exactly what cat is doing (be specific)",
        "How often it happens (frequency, duration)",
        "When it started (sudden vs gradual onset)",
        "Any triggers you've noticed",
        "Whether you can interrupt it",
        "Any changes in eating, drinking, litter box use",
        "Any other symptoms (even if seem unrelated)"
      ],
      
      video: "Take video of behavior if possible — very helpful for vet to see",
      
      request_thorough_exam: "Ask for complete examination, not just quick check. Mention you want to rule out medical causes before treating behaviorally."
    },
    
    what_vet_should_check: {
      title: "Comprehensive Veterinary Workup",
      
      physical_exam: {
        includes: ["Full body examination", "Skin examination (if grooming/scratching)", "Dental examination", "Pain assessment", "Neurological examination"],
        looking_for: "Signs of pain, skin disease, neurological issues, dental disease"
      },
      
      blood_work: {
        tests: ["Thyroid level (T4) — hyperthyroidism causes anxiety", "Complete blood count — anemia causes pica", "Chemistry panel — organ function, nutritional status", "If pica: check for iron, thiamine, taurine levels"],
        why: "Internal issues not visible on physical exam"
      },
      
      other_diagnostics: {
        may_include: ["Fecal exam (parasites)", "Urinalysis (if litter box component)", "X-rays (if pica — check for foreign objects)", "Skin scraping/culture (if skin involvement)", "Ultrasound (if gastrointestinal symptoms)"],
        specialist: "May refer to veterinary neurologist or dermatologist if indicated"
      }
    },
    
    two_outcomes: {
      title: "Two Possible Outcomes",
      
      outcome1_medical: {
        result: "Vet finds medical cause",
        action: "Treat underlying condition",
        important: "Behavioral component may persist even after medical treatment",
        then: "Address both medical AND behavioral with vet's guidance"
      },
      
      outcome2_behavioral: {
        result: "Vet rules out medical causes",
        diagnosis: "Confirmed behavioral compulsive disorder",
        then: "Proceed with behavioral protocol + medication (prescribed by vet)",
        discussion: "Discuss medication options with vet during same visit"
      }
    },
    
    medication_discussion: {
      title: "Medication Discussion at Vet Visit",
      if_behavioral: "Ask vet about anti-anxiety medication (Prozac, clomipramine)",
      when_needed: "Moderate to severe compulsions almost always need medication",
      vet_prescribes: "Only vet can prescribe these medications",
      combination: "Medication + behavior modification = best results"
    },
    
    after_vet_visit: {
      title: "After Veterinary Examination",
      if_cleared: "Return to this solver with vet's diagnosis and proceed with appropriate behavioral protocol",
      if_medical: "Follow vet's treatment plan, then reassess if behavior persists",
      ongoing: "Continue working with vet — compulsive disorders often need ongoing veterinary monitoring"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // PSYCHOGENIC ALOPECIA (Excessive Grooming)
  // ═══════════════════════════════════════════════════════════════
  
  "psychogenic_alopecia": {
    id: "psychogenic_alopecia",
    icon: "😿",
    title: "Psychogenic Alopecia: Excessive Grooming Protocol",
    subtitle: "Your cat is over-grooming due to anxiety — comprehensive treatment needed",
    urgency: "none",
    
    medical_disclaimer: {
      reminder: "Vet has ruled out medical causes (fleas, allergies, skin infection, pain, hyperthyroidism)",
      if_not: "If vet has NOT examined cat yet, STOP and schedule vet visit first",
      ongoing: "Continue vet monitoring — behavior can indicate new medical issues if worsens"
    },
    
    layer1_quick_action: {
      label: "COMBINATION THERAPY NEEDED",
      text: "Psychogenic alopecia (anxiety-driven over-grooming) requires: (1) Identify and remove stressors, (2) Environmental enrichment, (3) Interrupt grooming cycle, (4) Medication for moderate-severe cases. Timeline: 6-12 weeks to see improvement with medication, 3-6 months for full resolution. Some cats need lifelong management."
    },
    
    understanding: {
      title: "Understanding Psychogenic Alopecia",
      what_it_is: "Cat licks excessively, creating bald patches (usually belly, legs, flanks)",
      why_happens: "Anxiety-driven coping mechanism. Grooming releases endorphins (feels good), so cat does it more. Becomes compulsive.",
      vicious_cycle: "Stress → groom for relief → temporary relief → behavior reinforced → becomes compulsive → stress from bald patches → more grooming",
      common: "Most common feline compulsive disorder"
    },

    understanding: {
      title: "Understanding Psychogenic Alopecia",
      what_it_is: "Cat licks excessively, creating bald patches (usually belly, legs, flanks)",
      why_happens: "Anxiety-driven coping mechanism. Grooming releases endorphins (feels good), so cat does it more. Becomes compulsive.",
      vicious_cycle: "Stress → groom for relief → temporary relief → behavior reinforced → becomes compulsive → stress from bald patches → more grooming",
      common: "Most common feline compulsive disorder"
    },
    
    identify_stressors: {
      title: "Step 1: Identify and Remove Stressors",
      common_triggers: ["Multi-cat conflict (territory disputes, bullying)", "Outdoor cats visible through windows", "Household changes (move, new baby, person left)", "Boredom/understimulation", "Owner's stress (cats sense and mirror)", "Loud noises, construction"],
      
      solutions_by_stressor: {
        multi_cat: "See Multi-Cat Introduction solver — may need separation, reintroduction, more resources",
        outdoor_cats: "Block windows with curtains, visual barriers. Deter outdoor cats from yard.",
        changes: "Restore routine as much as possible. Gradual transitions.",
        boredom: "Massive enrichment increase (see below)",
        owner_stress: "Your anxiety affects cat — manage your stress, maintain calm environment"
      }
    },
    
    interrupt_cycle: {
      title: "Step 2: Interrupt Grooming Cycle",
      redirect: {
        when: "Catch grooming EARLY (before fully absorbed)",
        action: ["Toss toy across room", "Initiate play session", "Offer food puzzle", "Call cat to you for petting"],
        never: "Never punish (increases anxiety, worsens behavior)"
      },
      alternatives: {
        provide: ["Soft blanket to knead (satisfies grooming urge)", "Brush cat gently daily (you groom cat)", "Cat grass to lick/chew"]
      }
    },
    
    enrichment: {
      title: "Step 3: Environmental Enrichment (CRITICAL)",
      daily_play: "20-30 minutes minimum, wand toys, hunt sequence",
      food_puzzles: "Every meal from puzzle feeder",
      vertical_territory: "Cat trees, shelves, perches",
      window_access: "Perches at windows, bird feeders outside",
      rotate_toys: "Weekly rotation maintains novelty"
    },
    
    physical_barriers: {
      title: "Step 4: Physical Barriers (Short-Term if Severe)",
      e_collar: {
        when: "If cat creating wounds, infections",
        purpose: "Allows skin to heal, breaks habit loop",
        duration: "2-4 weeks while medication takes effect",
        wean: "Gradually reduce wear time"
      },
      clothing: "Suitical or pet shirt covers affected areas",
      nail_caps: "Soft Paws reduces damage from scratching"
    },
    
    medication: {
      title: "Step 5: Medication (Moderate-Severe Cases)",
      medical_disclaimer: "Only veterinarian can prescribe. This is educational information only.",
      
      prozac: {
        medication: "Prozac (Fluoxetine) — First-line treatment",
        dose: "Vet determines appropriate dose (typically 0.5-1 mg/kg daily)",
        timeline: "4-6 weeks to see effect, full effect 8-12 weeks",
        duration: "Minimum 2-3 months, often 6-12 months",
        effectiveness: "60-80% cats improve significantly",
        tapering: "Must taper slowly when discontinuing",
        not_advice: "Discuss with vet — only vet can prescribe and monitor"
      },
      
      alternative: "Clomipramine if Prozac ineffective or side effects",
      
      important: "Medication + environmental management = best results. Medication alone often insufficient."
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // PICA & FABRIC SUCKING
  // ═══════════════════════════════════════════════════════════════
  
  "pica_fabric_sucking": {
    id: "pica_fabric_sucking",
    icon: "🧶",
    title: "Pica & Fabric Sucking Protocol",
    subtitle: "Your cat is eating non-food items — requires medical monitoring and management",
    urgency: "none",
    
    medical_disclaimer: {
      critical: "Vet must rule out: anemia, nutritional deficiencies, diabetes, hyperthyroidism, GI disease",
      dangerous: "Eating rubber bands, hair ties, plastic can cause FATAL intestinal blockages",
      emergency: "If cat vomiting, not eating, lethargic after eating non-food → EMERGENCY VET",
      ongoing: "Requires ongoing veterinary monitoring"
    },
    
    layer1_quick_action: {
      label: "PREVENTION + MANAGEMENT",
      text: "Pica (eating non-food) is dangerous and often compulsive. Priority: 100% prevention (remove all access), provide safe alternatives, increase enrichment, medication for severe cases. Fabric sucking (wool-sucking) less dangerous but can progress to eating fabric. Both require comprehensive approach."
    },
    
    types_of_pica: {
      title: "Types of Pica",
      fabric: "Wool, cotton, clothes, blankets — common in Oriental breeds",
      plastic: "Bags, packaging — dangerous",
      rubber: "Rubber bands, hair ties — VERY dangerous (blockages)",
      paper: "Cardboard, paper — usually less dangerous",
      litter: "Eating cat litter — nutritional deficiency or GI issue"
    },
    
    dangerous_pica_management: {
      title: "For Dangerous Pica (Rubber Bands, Plastic)",
      prevention_100: {
        essential: "100% prevention required — these cause blockages",
        actions: ["Lock up ALL rubber bands, hair ties, plastic bags", "Cat-proof home obsessively", "Check floors daily for any items", "Educate household members", "Visitors must be warned"],
        supervision: "Supervise constantly when cat has access to home",
        confine: "When unsupervised, confine to safe room with no temptations"
      },
      medication_needed: "Almost always requires Prozac to reduce compulsion",
      emergency_plan: "Know signs of blockage (vomiting, not eating). Know nearest emergency vet."
    },
    
    fabric_sucking: {
      title: "Fabric Sucking / Wool-Sucking Syndrome",
      understanding: "Oral fixation, often early-weaned kittens, comfort behavior",
      breeds: "Very common in Siamese, Burmese, Oriental breeds",
      
      management: {
        remove_access: "Lock up fabric items cat targets",
        safe_alternative: {
          provide: "Fleece blanket designated for sucking",
          allow: "Let cat suck on THIS blanket only",
          some_cats: "Satisfies urge without danger"
        },
        dietary: {
          high_fiber: "Add canned pumpkin (1 tsp per meal) or high-fiber diet",
          chewing: "Raw chicken necks (supervised) — satisfies oral urge",
          dental_treats: "Provides texture satisfaction"
        }
      }
    },
    
    general_pica_protocol: {
      title: "General Pica Management",
      enrichment_critical: ["Puzzle feeders every meal", "Hunting games (hide treats)", "Clicker training (mental stimulation)", "30+ min daily play"],
      stress_reduction: "Identify and remove stressors",
      medication: "Prozac for compulsive eating — vet prescribed"
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // TAIL CHASING/ATTACKING
  // ═══════════════════════════════════════════════════════════════
  
  "tail_chasing": {
    id: "tail_chasing",
    icon: "🌀",
    title: "Tail Chasing/Attacking Protocol",
    subtitle: "Cat attacking own tail — can cause severe injury, requires medical evaluation",
    urgency: "vet_required",
    
    medical_disclaimer: {
      must_rule_out: "Vet MUST rule out: tail injury, spinal arthritis, nerve damage, seizures, hyperesthesia syndrome",
      neurological: "Tail chasing often has neurological component — vet exam essential",
      injury_risk: "Can cause severe tail injury, nerve damage, amputation if untreated"
    },
    
    layer1_quick_action: {
      label: "VET EXAM FIRST, THEN MANAGEMENT",
      text: "Tail chasing/attacking requires vet evaluation. If cleared medically: redirect when starts, avoid triggers, increase appropriate outlets, medication often needed (Gabapentin for hyperesthesia, Prozac for compulsive component). E-collar if self-harming to prevent injury while treating."
    },
    
    medical_causes: {
      title: "Medical Causes Vet Must Rule Out",
      tail_injury: "Pain from injury causes attacking tail",
      spinal_arthritis: "Pain in spine → tail feels 'wrong'",
      nerve_damage: "Causes abnormal sensations in tail",
      seizures: "Partial seizures can look like tail chasing",
      hyperesthesia: "Feline hyperesthesia syndrome — skin rippling, tail twitching, compulsive"
    },
    
    if_behavioral: {
      title: "If Medically Cleared: Behavioral Protocol",
      interrupt: {
        when: "Tail chasing starts",
        action: "Immediately redirect with toy tossed in opposite direction",
        engage: "Interactive play session",
        never: "Never punish (increases arousal)"
      },
      avoid_triggers: {
        common: ["Overstimulation during play", "Certain times of day", "Stressful events"],
        identify: "Watch for pattern, avoid triggers when possible"
      },
      outlets: {
        increase: ["Daily vigorous play (burn energy)", "Puzzle feeders", "Environmental enrichment"],
        calming: ["Feliway diffuser", "Calming supplements", "Quiet environment"]
      },
      medication_often_needed: {
        gabapentin: "Reduces arousal, helps with hyperesthesia (vet prescribed)",
        prozac: "For compulsive component (vet prescribed)",
        anti_seizure: "If seizures suspected (vet prescribed)"
      },
      e_collar: {
        if_injury: "Prevents further tail damage while treating",
        allows_healing: "Tail heals, breaks behavior cycle"
      }
    }
  },

  // ═══════════════════════════════════════════════════════════════
  // GENERAL COMPULSIVE BEHAVIORS
  // ═══════════════════════════════════════════════════════════════
  
  "compulsive_general": {
    id: "compulsive_general",
    icon: "🔄",
    title: "General Compulsive Behavior Management",
    subtitle: "Comprehensive protocol for various compulsive behaviors",
    urgency: "none",
    
    medical_disclaimer: {
      applies_to: "Pacing, circling, shadow chasing, excessive vocalization, staring",
      vet_required: "Medical causes must be ruled out for ALL compulsive behaviors",
      not_advice: "Educational information only — vet must evaluate and prescribe treatment"
    },
    
    layer1_quick_action: {
      label: "MULTI-FACETED APPROACH",
      text: "All compulsive behaviors require: (1) Maximize enrichment, (2) Reduce stress, (3) Redirect compulsive behavior, (4) Break habit loops, (5) Medication for moderate-severe cases. Combination therapy (environmental + medication) most effective. Timeline: 8-12 weeks minimum, often requires long-term management."
    },
    
    universal_protocol: {
      title: "Universal Compulsive Behavior Protocol",
      
      maximize_enrichment: {
        play: "30+ minutes daily, multiple sessions, hunt-sequence play",
        food_puzzles: "EVERY meal from puzzle, hide food around house",
        vertical: "Cat trees, shelves, multiple levels",
        sensory: "Window perches with bird feeders, Cat TV, catnip/silvervine, cardboard boxes"
      },
      
      reduce_stress: {
        identify: "Multi-cat conflict, outdoor cats, loud noises, changes",
        minimize: "Remove or reduce stressors when possible",
        feliway: "Diffusers in main areas",
        routine: "Calm, predictable daily routine",
        safe_spaces: "Retreat areas for cat"
      },
      
      redirect_behavior: {
        catch_early: "Before cat fully engaged in compulsion",
        redirect_to: ["Play session", "Food puzzle", "Grooming/petting if cat enjoys"],
        never_punish: "Increases anxiety, worsens behavior"
      },
      
      break_habit_loop: {
        environmental_change: "Rearrange furniture, new cat tree location, different feeding area",
        disrupts: "Automatic behavior patterns"
      }
    },
    
    medication_guidelines: {
      title: "Medication for Compulsive Disorders",
      medical_disclaimer: "Only veterinarian can prescribe and monitor. This is information only, not medical advice.",
      
      when_needed: ["Environmental changes insufficient", "Behavior causing harm", "Severe quality of life impact", "Cannot interrupt behavior", "Present for months/years"],
      
      first_line: {
        prozac: "Most common — 4-6 weeks to work, 60-80% effective, vet prescribed",
        clomipramine: "Alternative tricyclic antidepressant, vet prescribed",
        gabapentin: "For arousal-based compulsions, vet prescribed"
      },
      
      critical: "Medication + Behavior Modification = best results. Neither alone is usually sufficient.",
      
      realistic: "Medication often needed 6-12 months minimum, some cats lifelong"
    },
    
    breed_specific: {
      title: "Breed-Specific Considerations",
      oriental_breeds: {
        breeds: "Siamese, Burmese, Oriental Shorthair",
        higher_risk: "Genetic predisposition to compulsive behaviors",
        common: "Wool-sucking, pica, excessive vocalization, compulsive grooming",
        need: ["MORE enrichment than other breeds (45-60 min daily play)", "Mental stimulation critical", "May need medication sooner", "Accept some quirky behavior (breed characteristic)"]
      }
    },
    
    timeline_expectations: {
      title: "Realistic Timeline",
      mild: "May resolve with environmental changes in 2-3 months",
      moderate: "Significant improvement with medication + environment in 3-6 months",
      severe: "Manageable but may never fully resolve, 6-12 months to stabilize",
      chronic: "Long-standing cases (years) harder to treat, often lifelong management"
    }
  }

};