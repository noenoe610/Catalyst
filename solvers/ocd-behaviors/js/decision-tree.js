// DECISION TREE - Obsessive/Compulsive Behaviors
// 8-9 questions with medical + compulsion type focus

const DECISION_TREE = {
  phases: {
    safety: { icon: "🚨", label: "Safety Screening" },
    medical: { icon: "🏥", label: "Medical Assessment" },
    factors: { icon: "📋", label: "Contributing Factors" }
  },

  questions: [
    {
      id: "q1_emergency_screen",
      phase: "safety",
      icon: "🚨",
      title: "Is your cat showing any dangerous behaviors?",
      subtitle: "Some compulsive behaviors require immediate vet care",
      required: true,
      answerGroups: [
        {
          label: "EMERGENCY (Vet Now)",
          answers: [
            { icon: "🚨", text: "Self-mutilation - biting self until bleeding, severe wounds", value: "self_mutilation", flag: "emergency", terminal: true, solution: "emergency_self_harm", tags: ["emergency"] },
            { icon: "😱", text: "Extreme distress - constant screaming, complete dysfunction", value: "extreme_distress", flag: "emergency", terminal: true, solution: "emergency_self_harm", tags: ["emergency"] }
          ]
        },
        {
          label: "Medical Attention Needed",
          answers: [
            { icon: "⚠️", text: "Eating dangerous items - rubber bands, plastic, fabric", value: "eating_dangerous", flag: "vet-required", tags: ["dangerous_pica"] }
          ]
        },
        {
          label: "Continue Assessment",
          answers: [
            { icon: "✅", text: "Repetitive behaviors but not causing physical harm", value: "not_harmful", tags: ["assess"] }
          ]
        }
      ]
    },

    {
      id: "q2_behavior_type",
      phase: "safety",
      icon: "🔄",
      title: "What repetitive behavior is your cat showing?",
      subtitle: "Different compulsions need different approaches",
      required: true,
      answerGroups: [
        {
          label: "Grooming-Related",
          answers: [
            { icon: "😿", text: "Excessive grooming - licking to bald patches", value: "excessive_grooming", tags: ["psychogenic_alopecia"] }
          ]
        },
        {
          label: "Eating-Related",
          answers: [
            { icon: "🧶", text: "Fabric sucking/wool chewing", value: "fabric_sucking", tags: ["pica"] },
            { icon: "🍽️", text: "Pica - eating non-food items (plastic, rubber, paper)", value: "pica", tags: ["pica"] }
          ]
        },
        {
          label: "Movement-Related",
          answers: [
            { icon: "🌀", text: "Tail chasing/attacking own tail", value: "tail_chasing", tags: ["tail"] },
            { icon: "🚶", text: "Pacing/circling - repetitive walking patterns", value: "pacing", tags: ["movement"] }
          ]
        },
        {
          label: "Other Compulsions",
          answers: [
            { icon: "💡", text: "Shadow/light chasing obsessively", value: "light_chasing", tags: ["other"] },
            { icon: "😿", text: "Excessive vocalization - repetitive crying", value: "vocalization", tags: ["other"] },
            { icon: "👁️", text: "Freezing/staring - long periods motionless", value: "staring", tags: ["other"] },
            { icon: "🔄", text: "Multiple compulsive behaviors", value: "multiple", tags: ["complex"] }
          ]
        }
      ]
    },

    {
      id: "q3_frequency",
      phase: "medical",
      icon: "⏱️",
      title: "How often does this behavior occur?",
      subtitle: "Frequency indicates severity",
      required: true,
      answerGroups: [
        {
          label: "Severe (Constant)",
          answers: [
            { icon: "🔴", text: "Constantly - most of waking hours, can't be interrupted", value: "constant", tags: ["severe"] }
          ]
        },
        {
          label: "Moderate (Daily)",
          answers: [
            { icon: "🟠", text: "Multiple times daily - several episodes 10+ min each", value: "multiple_daily", tags: ["moderate"] },
            { icon: "🟡", text: "Daily - at least once per day extended period", value: "daily", tags: ["moderate"] }
          ]
        },
        {
          label: "Mild (Occasional)",
          answers: [
            { icon: "🟢", text: "Few times per week - episodic but regular", value: "weekly", tags: ["mild"] },
            { icon: "✅", text: "Occasional - sporadic, not every day", value: "occasional", tags: ["mild"] },
            { icon: "⚡", text: "Triggered by specific events only", value: "triggered", tags: ["situational"] }
          ]
        }
      ]
    },

    {
      id: "q4_interrupt_ability",
      phase: "medical",
      icon: "🛑",
      title: "Can you interrupt or distract your cat from the behavior?",
      subtitle: "Interruption ability indicates true compulsion vs habit",
      required: true,
      answerGroups: [
        {
          label: "Cannot Interrupt (Severe)",
          answers: [
            { icon: "❌", text: "Cannot interrupt at all - completely absorbed, unresponsive", value: "cannot_interrupt", tags: ["true_compulsion"] },
            { icon: "⚠️", text: "Very difficult - takes effort, cat returns immediately", value: "very_difficult", tags: ["compulsive"] }
          ]
        },
        {
          label: "Can Interrupt (Less Severe)",
          answers: [
            { icon: "🤔", text: "Sometimes - can distract briefly, cat resumes quickly", value: "sometimes", tags: ["moderate"] },
            { icon: "👍", text: "Usually - redirects to other activity if engaged", value: "usually", tags: ["manageable"] },
            { icon: "✅", text: "Easily - stops when called or offered toy/food", value: "easily", tags: ["habitual"] }
          ]
        }
      ]
    },

    {
      id: "q5_vet_status",
      phase: "medical",
      icon: "🏥",
      title: "Has your cat been examined by a vet for this behavior?",
      subtitle: "Medical causes MUST be ruled out first",
      required: true,
      note: "This is MANDATORY - medical causes must be ruled out",
      answerGroups: [
        {
          label: "Vet Cleared",
          answers: [
            { icon: "✅", text: "Yes - vet found nothing medical, confirmed behavioral", value: "vet_cleared", tags: ["cleared"] },
            { icon: "💊", text: "Yes - vet found medical issue being treated", value: "treating_medical", tags: ["medical_care"] }
          ]
        },
        {
          label: "NO VET YET (REQUIRED)",
          answers: [
            { icon: "🚨", text: "No - hasn't been to vet yet", value: "no_vet", flag: "vet-required", terminal: true, solution: "vet_required_first", tags: ["must_see_vet"] },
            { icon: "📅", text: "Scheduled - appointment booked but not completed", value: "vet_scheduled", flag: "vet-required", terminal: true, solution: "vet_required_first", tags: ["pending"] }
          ]
        }
      ]
    },

    {
      id: "q6_breed_background",
      phase: "factors",
      icon: "🐱",
      title: "What breed is your cat and what's their background?",
      subtitle: "Some breeds prone to specific compulsions",
      required: true,
      answerGroups: [
        {
          label: "High-Risk Breeds",
          answers: [
            { icon: "😺", text: "Siamese/Oriental breeds (high risk wool-sucking, pica)", value: "oriental", tags: ["genetic_risk"] },
            { icon: "😸", text: "Burmese (prone to compulsive behaviors)", value: "burmese", tags: ["genetic_risk"] }
          ]
        },
        {
          label: "Background Factors",
          answers: [
            { icon: "🍼", text: "Early weaning - separated before 8 weeks", value: "early_weaning", tags: ["risk_factor"] },
            { icon: "👶", text: "Bottle-fed/orphan kitten", value: "bottle_fed", tags: ["risk_factor"] },
            { icon: "🌾", text: "Feral background - little early socialization", value: "feral", tags: ["risk_factor"] }
          ]
        },
        {
          label: "Standard",
          answers: [
            { icon: "🐱", text: "Domestic Shorthair/mixed breed", value: "domestic", tags: ["standard"] },
            { icon: "❓", text: "Unknown - rescue with no history", value: "unknown", tags: ["unknown"] }
          ]
        }
      ]
    },

    {
      id: "q7_enrichment_level",
      phase: "factors",
      icon: "🎾",
      title: "How enriched is your cat's environment?",
      subtitle: "Understimulation worsens compulsions",
      required: true,
      answerGroups: [
        {
          label: "Poor Enrichment",
          answers: [
            { icon: "❌", text: "Minimal - no toys, no stimulation, alone most of day", value: "minimal", tags: ["major_factor"] },
            { icon: "⚠️", text: "Low - few toys, little interaction", value: "low", tags: ["contributing"] }
          ]
        },
        {
          label: "Moderate to Good",
          answers: [
            { icon: "🤔", text: "Moderate - some toys and play, inconsistent", value: "moderate", tags: ["okay"] },
            { icon: "👍", text: "Good - daily play, enrichment, interaction", value: "good", tags: ["positive"] },
            { icon: "✅", text: "Excellent - extensive enrichment, puzzles, companionship", value: "excellent", tags: ["ideal"] }
          ]
        }
      ]
    },

    {
      id: "q8_stress_changes",
      phase: "factors",
      icon: "😰",
      title: "Have there been recent stressors or changes?",
      subtitle: "Stress triggers or worsens compulsions",
      required: true,
      answerGroups: [
        {
          label: "No Major Stressors",
          answers: [
            { icon: "✅", text: "No major changes - stable environment", value: "stable", tags: ["stable"] }
          ]
        },
        {
          label: "Stressors Present",
          answers: [
            { icon: "🐕", text: "New pet added to household", value: "new_pet", tags: ["stressor"] },
            { icon: "👋", text: "Person left - moved out, college, died", value: "person_left", tags: ["stressor"] },
            { icon: "📦", text: "Moved to new home", value: "moved", tags: ["stressor"] },
            { icon: "👶", text: "New baby in home", value: "new_baby", tags: ["stressor"] },
            { icon: "😾", text: "Multi-cat conflict - tension with other cats", value: "cat_conflict", tags: ["stressor"] },
            { icon: "🌳", text: "Outdoor cats visible, causing stress", value: "outdoor_cats", tags: ["stressor"] },
            { icon: "🔄", text: "Multiple stressors at once", value: "multiple_stress", tags: ["high_stress"] }
          ]
        }
      ]
    },

    {
      id: "q9_quality_of_life",
      phase: "factors",
      icon: "💔",
      title: "How much is this affecting your cat's life?",
      subtitle: "Severity determines treatment urgency",
      required: true,
      answerGroups: [
        {
          label: "Severe Impact",
          answers: [
            { icon: "🚨", text: "Severe - not eating/drinking, weight loss, injuries", value: "severe", tags: ["urgent"] }
          ]
        },
        {
          label: "Moderate Impact",
          answers: [
            { icon: "⚠️", text: "Major - interferes with activities, sleep, visible distress", value: "major", tags: ["significant"] },
            { icon: "🤔", text: "Moderate - noticeable impact but cat still functions", value: "moderate", tags: ["manageable"] }
          ]
        },
        {
          label: "Mild Impact",
          answers: [
            { icon: "😐", text: "Mild - annoying but not significantly impacting wellbeing", value: "mild", tags: ["minor"] },
            { icon: "✅", text: "Minimal - quirky behavior but cat happy and healthy", value: "minimal", tags: ["low_concern"] }
          ]
        }
      ]
    }
  ],

  getSolution: function(answers) {
    const emergency = answers.q1_emergency_screen;
    const behaviorType = answers.q2_behavior_type;
    const vetStatus = answers.q5_vet_status;

    // PRIORITY 1: Emergency (terminal from Q1)
    if (["self_mutilation", "extreme_distress"].includes(emergency)) {
      return "emergency_self_harm";
    }

    // PRIORITY 2: No vet clearance (terminal from Q5)
    if (["no_vet", "vet_scheduled"].includes(vetStatus)) {
      return "vet_required_first";
    }

    // PRIORITY 3: Behavior-specific routing
    if (behaviorType === "excessive_grooming") {
      return "psychogenic_alopecia";
    }

    if (["fabric_sucking", "pica"].includes(behaviorType) || emergency === "eating_dangerous") {
      return "pica_fabric_sucking";
    }

    if (behaviorType === "tail_chasing") {
      return "tail_chasing";
    }

    // PRIORITY 4: General compulsive behaviors
    return "compulsive_general";
  },

  shouldShowQuestion: function(question, answers) {
    if (!question.show_if) return true;
    return question.show_if(answers);
  }
};
