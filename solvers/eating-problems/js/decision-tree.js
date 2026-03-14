// DECISION TREE - Eating Problems Solver
// 8-9 questions with answer grouping

const DECISION_TREE = {
  phases: {
    emergency: { icon: "🚨", label: "Emergency Screening" },
    assessment: { icon: "🔍", label: "Problem Assessment" },
    context: { icon: "📋", label: "Details & History" }
  },

  questions: [
    // ═══════════════════════════════════════════════════════════════
    // PHASE 1: EMERGENCY/MEDICAL SCREENING
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q1_emergency_screening",
      phase: "emergency",
      icon: "🚨",
      title: "Is your cat showing any of these urgent signs?",
      subtitle: "These require immediate veterinary care",
      required: true,
      answerGroups: [
        {
          label: "EMERGENCY - VET IMMEDIATELY",
          answers: [
            {
              icon: "❌",
              text: "Not eating for 24+ hours (risk of liver failure)",
              value: "not_eating_24hr",
              flag: "emergency",
              terminal: true,
              solution: "emergency_vet_now"
            },
            {
              icon: "❌",
              text: "Vomiting repeatedly + refusing food",
              value: "vomiting_refusing",
              flag: "emergency",
              terminal: true,
              solution: "emergency_vet_now"
            },
            {
              icon: "❌",
              text: "Extreme lethargy + not eating",
              value: "lethargic_not_eating",
              flag: "emergency",
              terminal: true,
              solution: "emergency_vet_now"
            }
          ]
        },
        {
          label: "URGENT - Vet Within 24-48 Hours",
          answers: [
            {
              icon: "⚠️",
              text: "Eating but losing weight rapidly",
              value: "eating_losing_weight",
              flag: "vet-required",
              terminal: true,
              solution: "urgent_vet_soon"
            }
          ]
        },
        {
          label: "Continue Assessment (Behavioral)",
          answers: [
            {
              icon: "✅",
              text: "Picky eating but otherwise healthy",
              value: "picky_healthy",
              tags: ["behavioral"]
            },
            {
              icon: "✅",
              text: "Behavioral eating issues (fast eating, begging, food aggression)",
              value: "behavioral_issues",
              tags: ["behavioral"]
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 2: PROBLEM ASSESSMENT
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q2_primary_problem",
      phase: "assessment",
      icon: "🍽️",
      title: "What is your main eating concern?",
      subtitle: "Select the issue that bothers you most",
      required: true,
      answerGroups: [
        {
          label: "Food Refusal Issues",
          answers: [
            {
              icon: "😒",
              text: "Picky eating — refuses most foods, very selective",
              value: "picky_eating",
              tags: ["picky"]
            },
            {
              icon: "🥫",
              text: "Will only eat ONE specific brand/flavor, refuses everything else",
              value: "single_food_only",
              tags: ["single_food"]
            }
          ]
        },
        {
          label: "Eating Too Fast",
          answers: [
            {
              icon: "⚡",
              text: "Eats too fast — gulps food, vomits shortly after",
              value: "eats_too_fast",
              tags: ["fast_eating"]
            }
          ]
        },
        {
          label: "Aggression & Competition",
          answers: [
            {
              icon: "😾",
              text: "Food aggression toward people — growls, hisses when approached",
              value: "aggression_humans",
              tags: ["aggression"]
            },
            {
              icon: "🐈‍⬛",
              text: "Food aggression toward other pets — guards food, steals",
              value: "aggression_pets",
              tags: ["aggression", "multi_cat"]
            }
          ]
        },
        {
          label: "Excessive Food-Seeking",
          answers: [
            {
              icon: "🙀",
              text: "Begging constantly — meows for food all day, steals human food",
              value: "constant_begging",
              tags: ["begging"]
            },
            {
              icon: "📈",
              text: "Overeating/obesity — constantly hungry, gaining weight",
              value: "overeating_obesity",
              tags: ["overeating"]
            }
          ]
        },
        {
          label: "Other",
          answers: [
            {
              icon: "🦴",
              text: "Eating non-food items (pica — plastic, fabric, etc.)",
              value: "pica",
              note: "This requires different approach — redirect to Destructive Behavior Solver"
            }
          ]
        }
      ]
    },

    {
      id: "q3_vet_history",
      phase: "assessment",
      icon: "🏥",
      title: "When was your cat last examined by a vet?",
      subtitle: "Medical issues often cause eating changes",
      required: true,
      answerGroups: [
        {
          label: "Recent Vet Visit with Findings",
          answers: [
            {
              icon: "🦷",
              text: "Within 3 months — vet found dental disease (painful teeth/gums)",
              value: "vet_dental",
              tags: ["medical_known"]
            },
            {
              icon: "🫘",
              text: "Within 3 months — vet found digestive issues (IBD, pancreatitis, etc.)",
              value: "vet_digestive",
              tags: ["medical_known"]
            },
            {
              icon: "💉",
              text: "Within 3 months — vet found kidney/thyroid disease",
              value: "vet_kidney_thyroid",
              tags: ["medical_known"]
            },
            {
              icon: "✅",
              text: "Within 3 months — no medical issues found (healthy)",
              value: "vet_recent_healthy",
              tags: ["cleared_medical"]
            }
          ]
        },
        {
          label: "No Recent Vet Visit",
          answers: [
            {
              icon: "⚠️",
              text: "6+ months since last vet visit",
              value: "no_vet_6mo",
              flag: "recommend-vet",
              tags: ["needs_vet"]
            },
            {
              icon: "❌",
              text: "1+ year since last vet visit",
              value: "no_vet_1yr",
              flag: "vet-required",
              tags: ["needs_vet"]
            }
          ]
        }
      ]
    },

    {
      id: "q4_food_and_timing",
      phase: "assessment",
      icon: "📅",
      title: "What does your cat eat, and when did this problem start?",
      subtitle: "Current diet and timeline help determine cause",
      required: true,
      note: "Sudden changes often indicate medical issues",
      answerGroups: [
        {
          label: "Current Diet Type",
          answers: [
            {
              icon: "🥫",
              text: "Wet food only",
              value: "wet_only",
              tags: ["wet"]
            },
            {
              icon: "🌾",
              text: "Dry food only",
              value: "dry_only",
              tags: ["dry"]
            },
            {
              icon: "🍽️",
              text: "Mix of wet and dry",
              value: "mixed",
              tags: ["mixed"]
            },
            {
              icon: "🥩",
              text: "Raw or homemade diet",
              value: "raw_homemade",
              tags: ["special"]
            }
          ]
        },
        {
          label: "When Problem Started",
          answers: [
            {
              icon: "🆕",
              text: "Just started (1-7 days) — sudden change",
              value: "sudden_onset",
              tags: ["recent", "medical_concern"]
            },
            {
              icon: "📆",
              text: "1-4 weeks — recent development",
              value: "recent_weeks",
              tags: ["recent"]
            },
            {
              icon: "📅",
              text: "1-3 months — ongoing issue",
              value: "ongoing_months",
              tags: ["established"]
            },
            {
              icon: "⏰",
              text: "6+ months or always been this way",
              value: "longstanding",
              tags: ["chronic"]
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 3: CONTEXT & DETAILS
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q5_multi_cat",
      phase: "context",
      icon: "🐈🐈‍⬛",
      title: "How many cats do you have, and how do they eat?",
      subtitle: "Competition affects eating behavior",
      required: true,
      show_if: (answers) => {
        // Show for everyone except single-food cats (less relevant)
        return answers.q2_primary_problem !== "single_food_only";
      },
      answerGroups: [
        {
          label: "Single Cat",
          answers: [
            {
              icon: "1️⃣",
              text: "Single cat household — no competition",
              value: "single_cat",
              tags: ["single"]
            }
          ]
        },
        {
          label: "Multiple Cats - Peaceful",
          answers: [
            {
              icon: "😊",
              text: "2+ cats — eat peacefully from separate bowls",
              value: "multi_peaceful",
              tags: ["multi", "peaceful"]
            }
          ]
        },
        {
          label: "Multiple Cats - Competition",
          answers: [
            {
              icon: "⚔️",
              text: "2+ cats — some food guarding or stealing",
              value: "multi_competition",
              tags: ["multi", "competition"]
            },
            {
              icon: "😾",
              text: "2+ cats — one cat bullies others away from food",
              value: "multi_bullying",
              tags: ["multi", "aggression"]
            },
            {
              icon: "⚡",
              text: "2+ cats — fast eater finishes, then steals from slow eater",
              value: "multi_stealing",
              tags: ["multi", "stealing"]
            }
          ]
        },
        {
          label: "Feeding Style",
          answers: [
            {
              icon: "🆓",
              text: "Free-feeding multiple cats (food always available)",
              value: "multi_free_feeding",
              tags: ["multi", "free_feed"]
            }
          ]
        }
      ]
    },

    {
      id: "q6_feeding_schedule",
      phase: "context",
      icon: "⏰",
      title: "How do you currently feed your cat?",
      subtitle: "Schedule affects appetite and behavior",
      required: true,
      answerGroups: [
        {
          label: "Scheduled Feeding",
          answers: [
            {
              icon: "✅",
              text: "2 meals daily at set times (IDEAL)",
              value: "two_meals",
              tags: ["scheduled"]
            },
            {
              icon: "👍",
              text: "3+ small meals daily",
              value: "multiple_meals",
              tags: ["scheduled"]
            }
          ]
        },
        {
          label: "Free-Feeding",
          answers: [
            {
              icon: "🆓",
              text: "Free-feeding — food always available",
              value: "free_feeding",
              tags: ["free_feed"]
            }
          ]
        },
        {
          label: "Other Patterns",
          answers: [
            {
              icon: "1️⃣",
              text: "1 meal daily (not ideal — too long between meals)",
              value: "one_meal",
              tags: ["infrequent"]
            },
            {
              icon: "❓",
              text: "Inconsistent — no set schedule",
              value: "inconsistent",
              tags: ["irregular"]
            },
            {
              icon: "🙀",
              text: "Demand feeding — give food whenever cat begs",
              value: "demand_feeding",
              tags: ["problematic"]
            }
          ]
        }
      ]
    },

    {
      id: "q7_cat_age_weight",
      phase: "context",
      icon: "🐱",
      title: "Tell us about your cat's age and body condition",
      subtitle: "Age affects appetite and metabolism",
      required: true,
      answerGroups: [
        {
          label: "Kittens & Young Cats",
          answers: [
            {
              icon: "🐈",
              text: "Kitten under 6 months",
              value: "kitten",
              tags: ["young", "high_needs"]
            },
            {
              icon: "😺",
              text: "Young adult 6 months - 2 years",
              value: "young_adult",
              tags: ["young"]
            }
          ]
        },
        {
          label: "Adult Cats (2-7 years)",
          answers: [
            {
              icon: "😸",
              text: "Healthy weight",
              value: "adult_healthy",
              tags: ["adult", "healthy"]
            },
            {
              icon: "📈",
              text: "Overweight or obese",
              value: "adult_overweight",
              tags: ["adult", "overweight"]
            },
            {
              icon: "📉",
              text: "Underweight",
              value: "adult_underweight",
              flag: "recommend-vet",
              tags: ["adult", "underweight"]
            }
          ]
        },
        {
          label: "Senior Cats (7+ years)",
          answers: [
            {
              icon: "👴",
              text: "Senior 7-10 years, healthy weight",
              value: "senior_healthy",
              tags: ["senior"]
            },
            {
              icon: "👵",
              text: "Senior 10+ years",
              value: "senior_elderly",
              tags: ["senior", "elderly"]
            },
            {
              icon: "⚠️",
              text: "Senior with visible weight loss",
              value: "senior_weightloss",
              flag: "vet-required",
              tags: ["senior", "medical_concern"]
            }
          ]
        }
      ]
    },

    {
      id: "q8_begging_pattern",
      phase: "context",
      icon: "🙀",
      title: "When does your cat beg for food?",
      subtitle: "Pattern reveals if it's learned behavior or genuine hunger",
      required: false,
      show_if: (answers) => {
        return answers.q2_primary_problem === "constant_begging";
      },
      answerGroups: [
        {
          label: "Concerning Patterns (Possible Medical)",
          answers: [
            {
              icon: "🔄",
              text: "All day long constantly, never satisfied",
              value: "begging_constant",
              flag: "recommend-vet",
              tags: ["medical_concern"]
            },
            {
              icon: "🍽️",
              text: "Right after being fed — just ate but acts starving",
              value: "begging_after_eating",
              flag: "recommend-vet",
              tags: ["medical_concern"]
            }
          ]
        },
        {
          label: "Normal/Learned Patterns",
          answers: [
            {
              icon: "⏰",
              text: "Before scheduled meal times only (normal hunger)",
              value: "begging_mealtimes",
              tags: ["normal"]
            },
            {
              icon: "🍕",
              text: "When humans are eating (wants human food)",
              value: "begging_human_meals",
              tags: ["learned"]
            },
            {
              icon: "🌙",
              text: "Middle of the night (waking you up)",
              value: "begging_night",
              tags: ["learned"]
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
    // Emergency routes (terminal conditions)
    const emergency = answers.q1_emergency_screening;
    if (["not_eating_24hr", "vomiting_refusing", "lethargic_not_eating"].includes(emergency)) {
      return "emergency_vet_now";
    }
    if (emergency === "eating_losing_weight") {
      return "urgent_vet_soon";
    }

    // Check if vet visit needed before behavioral solutions
    const vetHistory = answers.q3_vet_history;
    if (["no_vet_6mo", "no_vet_1yr"].includes(vetHistory)) {
      // If behavioral problem + no recent vet = recommend vet first
      return "urgent_vet_soon";
    }

    // Route based on primary problem
    const primaryProblem = answers.q2_primary_problem;
    
    switch(primaryProblem) {
      case "picky_eating":
        return "picky_eating_behavioral";
      
      case "single_food_only":
        return "single_food_fixation";
      
      case "eats_too_fast":
        return "eating_too_fast";
      
      case "aggression_humans":
        return "food_aggression_humans";
      
      case "aggression_pets":
        return "food_aggression_pets";
      
      case "constant_begging":
        return "constant_begging";
      
      case "overeating_obesity":
        return "overeating_obesity"; // Not fully implemented in solutions yet
      
      case "pica":
        // Redirect to destructive behavior solver
        return "redirect_pica";
      
      default:
        // Fallback to picky eating if unclear
        return "picky_eating_behavioral";
    }
  },

  // Helper to determine if question should show
  shouldShowQuestion: function(question, answers) {
    if (!question.show_if) return true;
    return question.show_if(answers);
  }
};
