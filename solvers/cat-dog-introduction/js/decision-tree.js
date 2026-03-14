// DECISION TREE - Cat-Dog Introduction Protocol
// Includes conditional logic and progressive disclosure

const DECISION_TREE = {
  phases: {
    safety: { icon: "🛡️", label: "Safety Screening" },
    assessment: { icon: "🔍", label: "Assessment" },
    context: { icon: "📋", label: "Current Status" }
  },

  questions: [
    // ═══════════════════════════════════════════════════════════════
    // PHASE 1: SAFETY SCREENING
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q1_dog_history",
      phase: "safety",
      icon: "🚨",
      title: "What is the dog's history with cats?",
      subtitle: "Safety must be evaluated first — be completely honest",
      required: true,
      answers: [
        {
          icon: "❌",
          text: "Dog has killed or seriously injured cats before",
          flag: "emergency",
          value: "killed_cats",
          terminal: true,
          solution: "dangerous_dog_history"
        },
        {
          icon: "⚠️",
          text: "Dog has high prey drive (chases squirrels, has hurt small animals)",
          value: "high_prey_drive",
          tags: ["high_risk"]
        },
        {
          icon: "⚠️",
          text: "Dog is large/powerful breed with unknown cat history",
          value: "large_unknown",
          tags: ["caution_needed"]
        },
        {
          icon: "✅",
          text: "Dog has lived peacefully with cats before",
          value: "cat_experienced",
          tags: ["low_risk"]
        },
        {
          icon: "✅",
          text: "Dog is calm/low energy, no cat experience but gentle",
          value: "calm_gentle",
          tags: ["low_risk"]
        },
        {
          icon: "✅",
          text: "Puppy under 6 months (highly trainable)",
          value: "young_puppy",
          tags: ["low_risk", "needs_training"]
        },
        {
          icon: "❓",
          text: "Unknown history (rescue dog)",
          value: "unknown_history",
          tags: ["caution_needed"]
        }
      ]
    },

    {
      id: "q2_dog_training",
      phase: "safety",
      icon: "🎓",
      title: "How well-trained is your dog?",
      subtitle: "Basic obedience is CRITICAL for safe introduction",
      required: true,
      note: "Your dog needs to reliably obey 'sit,' 'stay,' 'leave it,' 'come,' and 'down' commands. Without these, the introduction is dangerous.",
      answers: [
        {
          icon: "⭐",
          text: "Excellent — reliably responds to sit, stay, leave it, come",
          value: "excellent_training",
          tags: ["well_trained"]
        },
        {
          icon: "👍",
          text: "Good — knows commands but not 100% reliable",
          value: "good_training",
          tags: ["needs_practice"]
        },
        {
          icon: "📚",
          text: "Basic — knows some commands, inconsistent",
          value: "basic_training",
          tags: ["needs_training"],
          terminal: true,
          solution: "train_dog_first"
        },
        {
          icon: "❌",
          text: "Poor — little to no training, doesn't respond to commands",
          value: "poor_training",
          tags: ["needs_training"],
          terminal: true,
          solution: "train_dog_first"
        },
        {
          icon: "❓",
          text: "Not sure — rescue dog, unknown training level",
          value: "unknown_training",
          tags: ["test_needed"],
          terminal: true,
          solution: "train_dog_first"
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 2: ASSESSMENT
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q3_current_situation",
      phase: "assessment",
      icon: "🏠",
      title: "What's your current situation?",
      subtitle: "Where are you in the process?",
      required: true,
      answers: [
        {
          icon: "📋",
          text: "Planning phase — haven't brought new pet home yet",
          value: "planning",
          tags: ["ideal_timing"]
        },
        {
          icon: "📅",
          text: "New pet arrives in 1-7 days — preparing now",
          value: "arriving_soon",
          tags: ["preparation_needed"]
        },
        {
          icon: "🚪",
          text: "New pet already home, kept separate, introduction hasn't started",
          value: "separated",
          tags: ["ready_to_start"]
        },
        {
          icon: "👀",
          text: "They've seen each other through barrier (gate/door)",
          value: "visual_contact",
          tags: ["phase2"]
        },
        {
          icon: "🤝",
          text: "They've had supervised face-to-face meetings",
          value: "face_to_face",
          tags: ["phase3"]
        },
        {
          icon: "🏡",
          text: "Already living together, but relationship needs improvement",
          value: "living_together",
          tags: ["optimization"]
        },
        {
          icon: "⚠️",
          text: "They had a bad encounter, now separated",
          value: "incident_occurred",
          flag: "vet-required",
          tags: ["backtrack_needed"]
        }
      ]
    },

    {
      id: "q4_who_first",
      phase: "assessment",
      icon: "🏡",
      title: "Which pet lived here first?",
      subtitle: "The resident pet has territorial advantage",
      required: true,
      show_if: (answers) => {
        const situation = answers.q3_current_situation;
        return !["living_together", "incident_occurred"].includes(situation);
      },
      answers: [
        {
          icon: "🐱",
          text: "Cat was here first — bringing dog into cat's territory",
          value: "cat_resident",
          tags: ["cat_advantage"]
        },
        {
          icon: "🐕",
          text: "Dog was here first — bringing cat into dog's territory",
          value: "dog_resident",
          tags: ["cat_needs_more_space"]
        },
        {
          icon: "🆕",
          text: "Both arriving at same time (new home for both)",
          value: "both_new",
          tags: ["neutral_territory"]
        }
      ]
    },

    {
      id: "q5_dog_age_energy",
      phase: "assessment",
      icon: "🐕",
      title: "Tell us about the dog's age and energy",
      subtitle: "This affects the approach and timeline",
      required: true,
      answers: [
        {
          icon: "🐶",
          text: "Puppy under 6 months (very excitable, but trainable)",
          value: "puppy",
          tags: ["high_energy", "trainable", "needs_supervision"]
        },
        {
          icon: "⚡",
          text: "Young dog 6 months - 2 years (high energy, needs training)",
          value: "young_high_energy",
          tags: ["high_energy", "needs_impulse_control"]
        },
        {
          icon: "🦮",
          text: "Adult dog 2-7 years (moderate energy)",
          value: "adult_moderate",
          tags: ["moderate_energy"]
        },
        {
          icon: "🐕‍🦺",
          text: "Senior dog 7+ years (lower energy, calmer)",
          value: "senior",
          tags: ["low_energy", "easier"]
        },
        {
          icon: "🏃",
          text: "High-energy breed regardless of age (herding, hunting, terrier)",
          value: "high_energy_breed",
          tags: ["high_energy", "needs_more_exercise"]
        },
        {
          icon: "😴",
          text: "Low-energy breed (bulldogs, basset hounds, etc.)",
          value: "low_energy_breed",
          tags: ["low_energy", "easier"]
        }
      ]
    },

    {
      id: "q6_cat_personality",
      phase: "assessment",
      icon: "🐱",
      title: "Tell us about your cat's personality",
      subtitle: "Cat's temperament affects the timeline significantly",
      required: true,
      answers: [
        {
          icon: "😎",
          text: "Confident/social — has lived with dogs before successfully",
          value: "confident_dog_experienced",
          tags: ["ideal", "faster_timeline"]
        },
        {
          icon: "😊",
          text: "Confident/social — never lived with dog but outgoing",
          value: "confident_no_experience",
          tags: ["good", "adaptable"]
        },
        {
          icon: "😰",
          text: "Timid/fearful — hides from strangers, easily scared",
          value: "timid",
          tags: ["slower_timeline", "needs_patience"]
        },
        {
          icon: "😾",
          text: "Aggressive/territorial — hisses, swats at new animals",
          value: "aggressive",
          tags: ["challenging", "slower_timeline"]
        },
        {
          icon: "👴",
          text: "Elderly or has health issues — needs low-stress environment",
          value: "elderly_health",
          flag: "recommend-vet",
          tags: ["extra_care", "slower_timeline"]
        },
        {
          icon: "🐈",
          text: "Kitten under 6 months (very adaptable)",
          value: "kitten",
          tags: ["ideal", "adaptable"]
        }
      ]
    },

    {
      id: "q7_available_space",
      phase: "assessment",
      icon: "🏡",
      title: "What's your living situation?",
      subtitle: "Space and setup matter for safe introduction",
      required: true,
      show_if: (answers) => {
        return answers.q3_current_situation !== "living_together";
      },
      answers: [
        {
          icon: "🏢",
          text: "Studio/1 bedroom — limited space",
          value: "small_space",
          tags: ["challenging", "creative_barriers_needed"]
        },
        {
          icon: "🏠",
          text: "2 bedroom apartment/house",
          value: "medium_space",
          tags: ["adequate"]
        },
        {
          icon: "🏘️",
          text: "3+ bedroom house with multiple floors",
          value: "large_space",
          tags: ["ideal"]
        },
        {
          icon: "🌳",
          text: "Large house with yard (outdoor space helps)",
          value: "house_with_yard",
          tags: ["ideal", "outdoor_advantage"]
        }
      ]
    },

    {
      id: "q8_cat_room",
      phase: "assessment",
      icon: "🚪",
      title: "Cat's safe room availability?",
      subtitle: "A separate room for cat is essential during introduction",
      required: true,
      show_if: (answers) => {
        return ["planning", "arriving_soon", "separated"].includes(answers.q3_current_situation);
      },
      answers: [
        {
          icon: "✅",
          text: "Yes — can dedicate entire room to cat with closing door",
          value: "has_safe_room",
          tags: ["ideal"]
        },
        {
          icon: "⚠️",
          text: "Partial — large bathroom or walk-in closet only",
          value: "small_safe_space",
          tags: ["workable"]
        },
        {
          icon: "🚧",
          text: "No separate room — will use baby gates/barriers",
          value: "no_room_gates_only",
          tags: ["challenging"]
        },
        {
          icon: "❌",
          text: "No separate space available at all",
          value: "no_safe_space",
          flag: "vet-required",
          tags: ["very_challenging"]
        }
      ]
    },

    {
      id: "q9_vertical_escape",
      phase: "assessment",
      icon: "🪜",
      title: "Does your cat have vertical escape routes?",
      subtitle: "High spaces = safety for cats around dogs",
      required: true,
      answers: [
        {
          icon: "✅",
          text: "Yes — multiple cat trees, shelves, high furniture",
          value: "excellent_vertical",
          tags: ["ideal"]
        },
        {
          icon: "👍",
          text: "Some — one cat tree or a few high spots",
          value: "some_vertical",
          tags: ["needs_more"]
        },
        {
          icon: "❌",
          text: "No — cat is at floor level with dog",
          value: "no_vertical",
          flag: "vet-required",
          tags: ["must_add"]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 3: CONTEXT & HISTORY (Conditional Questions)
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q10_prey_drive_behaviors",
      phase: "context",
      icon: "🎯",
      title: "Does the dog show any of these behaviors?",
      subtitle: "Select ALL that apply — these indicate prey drive",
      multiSelect: true,
      required: false,
      show_if: (answers) => {
        // Only show if dog hasn't killed cats (that's already terminal)
        return answers.q1_dog_history !== "killed_cats";
      },
      answers: [
        {
          icon: "🐿️",
          text: "Chases squirrels, birds, or small animals intensely",
          value: "chases_animals"
        },
        {
          icon: "👀",
          text: "Fixates/stares at small moving objects",
          value: "fixates"
        },
        {
          icon: "🦴",
          text: "Lunges at small animals on leash",
          value: "lunges"
        },
        {
          icon: "📣",
          text: "Barks/whines intensely at small animals",
          value: "barks_at_animals"
        },
        {
          icon: "⚠️",
          text: "Has killed small animals (rodents, birds)",
          value: "killed_small_animals",
          flag: "emergency"
        },
        {
          icon: "✅",
          text: "Shows no interest in small animals (GOOD)",
          value: "no_interest"
        }
      ]
    },

    {
      id: "q11_introduction_progress",
      phase: "context",
      icon: "👀",
      title: "What stage of introduction are you at?",
      subtitle: "This helps us give you the right next steps",
      required: true,
      show_if: (answers) => {
        const situation = answers.q3_current_situation;
        return ["separated", "visual_contact", "face_to_face", "living_together", "incident_occurred"].includes(situation);
      },
      answers: [
        {
          icon: "🚪",
          text: "Completely separated, no contact at all",
          value: "no_contact",
          tags: ["phase0"]
        },
        {
          icon: "👃",
          text: "Scent swapping only — exchanged bedding/towels",
          value: "scent_only",
          tags: ["phase1"]
        },
        {
          icon: "🚧",
          text: "Visual through barrier — see each other through gate/door",
          value: "visual_barrier",
          tags: ["phase2"]
        },
        {
          icon: "🤝",
          text: "Face-to-face on leash — brief supervised meetings",
          value: "leashed_meetings",
          tags: ["phase3"]
        },
        {
          icon: "🆓",
          text: "Face-to-face off leash — dog is calm and ignores cat",
          value: "off_leash_supervised",
          tags: ["phase4"]
        },
        {
          icon: "🏠",
          text: "Living together full-time — seem okay",
          value: "living_fulltime",
          tags: ["phase5"]
        },
        {
          icon: "💥",
          text: "Had aggressive encounter — dog lunged, cat terrified",
          value: "had_incident",
          flag: "emergency",
          tags: ["backtrack"]
        }
      ]
    }
  ],

  // ═══════════════════════════════════════════════════════════════
  // SOLUTION ROUTING LOGIC
  // ═══════════════════════════════════════════════════════════════
  getSolution: function(answers) {
    // Check for terminal conditions first
    if (answers.q1_dog_history === "killed_cats") {
      return "dangerous_dog_history";
    }

    if (["poor_training", "basic_training", "unknown_training"].includes(answers.q2_dog_training)) {
      return "train_dog_first";
    }

    // Check for high-risk introduction
    const preyDriveBehaviors = answers.q10_prey_drive_behaviors || [];
    const hasHighPreyDrive = 
      answers.q1_dog_history === "high_prey_drive" ||
      preyDriveBehaviors.includes("killed_small_animals") ||
      preyDriveBehaviors.length >= 3;

    if (hasHighPreyDrive) {
      return "high_risk_introduction";
    }

    // Route based on current situation
    const situation = answers.q3_current_situation;
    const progress = answers.q11_introduction_progress;

    if (situation === "incident_occurred" || progress === "had_incident") {
      return "backtrack_after_incident";
    }

    if (situation === "living_together" && progress === "living_fulltime") {
      return "already_living_together";
    }

    // Route to appropriate protocol phase
    if (["planning", "arriving_soon"].includes(situation)) {
      return "standard_planning_phase";
    }

    if (situation === "separated" || progress === "no_contact" || progress === "scent_only") {
      return "standard_separated";
    }

    if (situation === "visual_contact" || progress === "visual_barrier") {
      return "standard_visual_barrier";
    }

    if (situation === "face_to_face" || progress === "leashed_meetings" || progress === "off_leash_supervised") {
      return "standard_face_to_face";
    }

    // Default fallback
    return "standard_planning_phase";
  },

  // Helper to determine if question should show
  shouldShowQuestion: function(question, answers) {
    if (!question.show_if) return true;
    return question.show_if(answers);
  }
};
