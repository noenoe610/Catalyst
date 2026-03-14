// DECISION TREE - Door Dashing/Escape Artist
// 6-7 questions with answer grouping

const DECISION_TREE = {
  phases: {
    safety: { icon: "🚨", label: "Safety Screening" },
    diagnosis: { icon: "🔍", label: "Problem Diagnosis" },
    context: { icon: "📋", label: "Context & Setup" }
  },

  questions: [
    // ═══════════════════════════════════════════════════════════════
    // PHASE 1: SAFETY SCREENING
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q1_escape_history",
      phase: "safety",
      icon: "🚨",
      title: "Has your cat escaped before, and what happened?",
      subtitle: "Understanding risk level",
      required: true,
      answerGroups: [
        {
          label: "High Risk — Serious Danger",
          answers: [
            {
              icon: "❌",
              text: "Yes — cat was lost for days/weeks (very dangerous)",
              value: "lost_days_weeks",
              tags: ["high_risk"]
            }
          ]
        },
        {
          label: "Moderate Risk",
          answers: [
            {
              icon: "⚠️",
              text: "Yes — cat escaped but returned within hours",
              value: "escaped_returned_hours",
              tags: ["moderate_risk"]
            },
            {
              icon: "⚠️",
              text: "Never escaped but constantly tries (prevention mode)",
              value: "constant_attempts",
              tags: ["prevention"]
            }
          ]
        },
        {
          label: "Lower Risk",
          answers: [
            {
              icon: "✅",
              text: "Occasionally darts toward door but easily caught",
              value: "occasional_darts",
              tags: ["low_risk"]
            },
            {
              icon: "✅",
              text: "Shows interest in door but hasn't attempted escape",
              value: "interest_only",
              tags: ["low_risk"]
            }
          ]
        }
      ]
    },

    {
      id: "q2_spay_neuter",
      phase: "safety",
      icon: "✂️",
      title: "Is your cat spayed or neutered?",
      subtitle: "Intact cats have overwhelming hormonal drive to escape",
      required: true,
      note: "This is CRITICAL — intact cats will escape to find mates regardless of training",
      answerGroups: [
        {
          label: "Intact (Not Fixed)",
          answers: [
            {
              icon: "❌",
              text: "No — intact male (not neutered)",
              value: "intact_male",
              flag: "emergency",
              terminal: true,
              solution: "urgent_spay_neuter",
              tags: ["urgent"]
            },
            {
              icon: "❌",
              text: "No — intact female (not spayed)",
              value: "intact_female",
              flag: "emergency",
              terminal: true,
              solution: "urgent_spay_neuter",
              tags: ["urgent"]
            }
          ]
        },
        {
          label: "Recently Fixed",
          answers: [
            {
              icon: "⚠️",
              text: "Recently spayed/neutered (within 6 weeks — hormones still settling)",
              value: "recently_fixed",
              tags: ["hormones_settling"]
            }
          ]
        },
        {
          label: "Spayed/Neutered",
          answers: [
            {
              icon: "✅",
              text: "Yes — spayed/neutered",
              value: "fixed",
              tags: ["behavioral"]
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 2: PROBLEM DIAGNOSIS
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q3_door_type",
      phase: "diagnosis",
      icon: "🏃",
      title: "Which door(s) does your cat target?",
      subtitle: "Different exits indicate different motivations",
      required: true,
      answerGroups: [
        {
          label: "Main Entry/Exit Doors",
          answers: [
            {
              icon: "🚪",
              text: "Front door when people entering/leaving",
              value: "front_door",
              tags: ["high_traffic"]
            },
            {
              icon: "🏡",
              text: "Back door/patio door to backyard",
              value: "back_door",
              tags: ["prey_drive"]
            },
            {
              icon: "🚗",
              text: "Garage door when opening/closing",
              value: "garage",
              tags: ["timing"]
            }
          ]
        },
        {
          label: "Multiple or Obsessive",
          answers: [
            {
              icon: "🔄",
              text: "Any door to outside — obsessively watches all exits",
              value: "any_door_obsessive",
              tags: ["severe", "boredom"]
            },
            {
              icon: "📦",
              text: "Only at specific times (deliveries, when specific person leaves)",
              value: "specific_times",
              tags: ["learned_pattern"]
            }
          ]
        },
        {
          label: "Other Exit Points",
          answers: [
            {
              icon: "🪟",
              text: "Windows — trying to push through screens",
              value: "windows",
              tags: ["prey_drive", "screens"]
            }
          ]
        }
      ]
    },

    {
      id: "q4_motivation",
      phase: "diagnosis",
      icon: "🎯",
      title: "Why do you think your cat wants to escape?",
      subtitle: "Select what seems most likely",
      required: true,
      answerGroups: [
        {
          label: "Environmental Factors",
          answers: [
            {
              icon: "😴",
              text: "Boredom — understimulated, few toys/activities",
              value: "boredom",
              tags: ["enrichment_needed"]
            },
            {
              icon: "🐦",
              text: "Prey drive — sees birds, squirrels, wants to hunt",
              value: "prey_drive",
              tags: ["hunting_instinct"]
            },
            {
              icon: "🤔",
              text: "Curiosity — wants to explore new territory",
              value: "curiosity",
              tags: ["exploration"]
            }
          ]
        },
        {
          label: "Background/History",
          answers: [
            {
              icon: "🌳",
              text: "Former outdoor cat — misses outdoor life",
              value: "former_outdoor",
              tags: ["outdoor_memory"]
            }
          ]
        },
        {
          label: "Stress/Fear",
          answers: [
            {
              icon: "😰",
              text: "Fear/stress — trying to escape household stressor",
              value: "fear_stress",
              tags: ["stress_driven"]
            }
          ]
        },
        {
          label: "Uncertain",
          answers: [
            {
              icon: "❓",
              text: "Not sure — seems random",
              value: "unsure",
              tags: ["unclear"]
            }
          ]
        }
      ]
    },

    {
      id: "q5_cat_background",
      phase: "diagnosis",
      icon: "📋",
      title: "What is your cat's background?",
      subtitle: "History affects escape behavior",
      required: true,
      answerGroups: [
        {
          label: "Always Indoor",
          answers: [
            {
              icon: "🏠",
              text: "Always been indoor-only from kitten",
              value: "always_indoor",
              tags: ["indoor_cat"]
            },
            {
              icon: "🆕",
              text: "Recently moved to new home (exploring behavior)",
              value: "recently_moved",
              tags: ["settling_in"]
            }
          ]
        },
        {
          label: "Outdoor Experience",
          answers: [
            {
              icon: "🌲",
              text: "Former stray/outdoor cat now kept inside",
              value: "former_stray",
              tags: ["outdoor_history", "challenging"]
            },
            {
              icon: "🔄",
              text: "Was indoor/outdoor, now indoor-only (hardest to adjust)",
              value: "former_indoor_outdoor",
              tags: ["outdoor_history", "most_challenging"]
            },
            {
              icon: "⚠️",
              text: "Was indoor, escaped once, now obsessed with getting out",
              value: "escaped_once_obsessed",
              tags: ["learned_escape"]
            }
          ]
        },
        {
          label: "Unknown",
          answers: [
            {
              icon: "❓",
              text: "Not sure — rescue with unknown background",
              value: "unknown_rescue",
              tags: ["unknown"]
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 3: CONTEXT & SETUP
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q6_enrichment_level",
      phase: "context",
      icon: "🎾",
      title: "How enriched is your cat's indoor environment?",
      subtitle: "Boredom is a major driver of escape behavior",
      required: true,
      show_if: (answers) => {
        // Show for everyone except if clearly fear-driven
        return answers.q4_motivation !== "fear_stress";
      },
      answerGroups: [
        {
          label: "Current Enrichment Level",
          answers: [
            {
              icon: "❌",
              text: "Minimal — basic setup, little stimulation",
              value: "minimal_enrichment",
              tags: ["needs_improvement"]
            },
            {
              icon: "🤏",
              text: "Some — few toys, occasional play",
              value: "some_enrichment",
              tags: ["needs_improvement"]
            },
            {
              icon: "👍",
              text: "Good — regular play, cat tree, window access",
              value: "good_enrichment",
              tags: ["adequate"]
            },
            {
              icon: "⭐",
              text: "Excellent — catio, puzzle feeders, daily interactive play",
              value: "excellent_enrichment",
              tags: ["optimal"]
            }
          ]
        }
      ]
    },

    {
      id: "q7_physical_setup",
      phase: "context",
      icon: "🏗️",
      title: "What's the physical setup around the target door?",
      subtitle: "Environment affects how easy it is to manage escapes",
      required: true,
      multiSelect: true,
      note: "Select ALL that apply",
      answerGroups: [
        {
          label: "Door Area Layout",
          answers: [
            {
              icon: "🏃",
              text: "Open area — cat has clear run at door",
              value: "open_area"
            },
            {
              icon: "🪑",
              text: "Furniture near door — can create barrier",
              value: "furniture_near"
            },
            {
              icon: "🚪",
              text: "Hallway/narrow space leading to door",
              value: "hallway"
            }
          ]
        },
        {
          label: "Safety Features",
          answers: [
            {
              icon: "🚧",
              text: "Screen door/storm door as secondary barrier",
              value: "screen_door"
            },
            {
              icon: "🔒",
              text: "Mudroom/airlock entry (two doors — ideal)",
              value: "mudroom"
            },
            {
              icon: "❌",
              text: "No barriers — single door only",
              value: "no_barriers"
            }
          ]
        }
      ]
    }
  ],

  // ═══════════════════════════════════════════════════════════════
  // SOLUTION ROUTING LOGIC
  // ═══════════════════════════════════════════════════════════════
  getSolution: function(answers) {
    // PRIORITY 1: Intact cats MUST be spayed/neutered first
    if (["intact_male", "intact_female"].includes(answers.q2_spay_neuter)) {
      return "urgent_spay_neuter";
    }

    // PRIORITY 2: High-risk escape artists (lost for days)
    if (answers.q1_escape_history === "lost_days_weeks") {
      return "high_risk_escape_artist";
    }

    // PRIORITY 3: Former outdoor cats
    const background = answers.q5_cat_background;
    if (["former_stray", "former_indoor_outdoor"].includes(background)) {
      return "former_outdoor_cat";
    }

    // PRIORITY 4: Boredom-driven
    const motivation = answers.q4_motivation;
    const enrichment = answers.q6_enrichment_level;
    
    if (motivation === "boredom" || ["minimal_enrichment", "some_enrichment"].includes(enrichment)) {
      return "boredom_driven_escape";
    }

    // PRIORITY 5: Fear/stress-based
    if (motivation === "fear_stress") {
      return "fear_based_escape";
    }

    // PRIORITY 6: Prey drive / curiosity
    if (["prey_drive", "curiosity"].includes(motivation)) {
      return "boredom_driven_escape"; // Same solution - enrichment focus
    }

    // Default fallback
    return "boredom_driven_escape";
  },

  // Helper to determine if question should show
  shouldShowQuestion: function(question, answers) {
    if (!question.show_if) return true;
    return question.show_if(answers);
  }
};
