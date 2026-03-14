// DECISION TREE - Play Aggression
// 7-8 questions with age + bite inhibition focus

const DECISION_TREE = {
  phases: {
    safety: { icon: "🚨", label: "Safety Assessment" },
    diagnosis: { icon: "🔍", label: "Problem Diagnosis" },
    context: { icon: "📋", label: "Context & History" }
  },

  questions: [
    // ═══════════════════════════════════════════════════════════════
    // PHASE 1: SAFETY ASSESSMENT
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q1_severity",
      phase: "safety",
      icon: "🚨",
      title: "How severe is the play aggression?",
      subtitle: "Severity determines our approach",
      required: true,
      answerGroups: [
        {
          label: "Serious Injury",
          answers: [
            {
              icon: "❌",
              text: "Causing serious injury — deep wounds, breaking skin regularly, aggressive attacks",
              value: "serious_injury",
              flag: "emergency",
              tags: ["severe", "may_not_be_play"]
            }
          ]
        },
        {
          label: "Moderate Injury",
          answers: [
            {
              icon: "⚠️",
              text: "Breaking skin occasionally — scratches, bite marks",
              value: "breaking_skin",
              tags: ["moderate"]
            },
            {
              icon: "😰",
              text: "Painful but not breaking skin — hard bites, aggressive scratching",
              value: "painful_not_breaking",
              tags: ["moderate"]
            }
          ]
        },
        {
          label: "Mild or Prevention",
          answers: [
            {
              icon: "✅",
              text: "Mild play aggression — attacks ankles, pounces but gentle",
              value: "mild_aggression",
              tags: ["mild"]
            },
            {
              icon: "🐈",
              text: "Preventive — kitten with rough play, want to prevent escalation",
              value: "prevention",
              tags: ["prevention"]
            }
          ]
        }
      ]
    },

    {
      id: "q2_cat_age",
      phase: "safety",
      icon: "🐱",
      title: "How old is your cat?",
      subtitle: "Age dramatically affects play aggression",
      required: true,
      note: "Kittens = normal behavior needing redirect; Adults = may need enrichment; Seniors = check for medical issues",
      answerGroups: [
        {
          label: "Kittens (Easiest to Train)",
          answers: [
            {
              icon: "🐈",
              text: "Kitten under 6 months (very common, easiest to train)",
              value: "kitten_under_6mo",
              tags: ["kitten", "critical_age"]
            },
            {
              icon: "😼",
              text: "Kitten/adolescent 6-12 months (peak play aggression age)",
              value: "kitten_6_12mo",
              tags: ["kitten", "adolescent"]
            }
          ]
        },
        {
          label: "Young Adults",
          answers: [
            {
              icon: "😺",
              text: "Young adult 1-3 years (high energy)",
              value: "young_adult",
              tags: ["young", "high_energy"]
            }
          ]
        },
        {
          label: "Adults & Seniors",
          answers: [
            {
              icon: "🐱",
              text: "Adult 3-7 years (should be outgrowing this)",
              value: "adult",
              tags: ["adult"]
            },
            {
              icon: "👴",
              text: "Mature/senior 7+ years (unusual — check for medical causes)",
              value: "senior",
              flag: "recommend-vet",
              tags: ["senior", "medical_check"]
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 2: PROBLEM DIAGNOSIS
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q3_aggression_type",
      phase: "diagnosis",
      icon: "🎯",
      title: "What form does the play aggression take?",
      subtitle: "Select ALL that apply",
      required: true,
      multiSelect: true,
      answerGroups: [
        {
          label: "Ambush Attacks",
          answers: [
            {
              icon: "🦶",
              text: "Ankle/feet attacks — ambushes when walking",
              value: "ankle_attacks"
            },
            {
              icon: "🙀",
              text: "Ambush attacks — hides and pounces on you",
              value: "ambush_pounce"
            },
            {
              icon: "👁️",
              text: "Stalking behavior — follows and attacks",
              value: "stalking"
            }
          ]
        },
        {
          label: "During Interaction",
          answers: [
            {
              icon: "✋",
              text: "Hand/arm attacks — bites/scratches during petting",
              value: "hand_attacks"
            },
            {
              icon: "🎾",
              text: "Rough play — bites/kicks during play sessions",
              value: "rough_play"
            },
            {
              icon: "⚡",
              text: "Overstimulation attacks — suddenly attacks during calm interaction",
              value: "overstimulation"
            }
          ]
        },
        {
          label: "Time-Based",
          answers: [
            {
              icon: "🌙",
              text: "Nighttime attacks — pounces while you're sleeping",
              value: "nighttime"
            }
          ]
        }
      ]
    },

    {
      id: "q4_bite_inhibition",
      phase: "diagnosis",
      icon: "🦷",
      title: "What is your cat's early history?",
      subtitle: "Early experiences affect bite control",
      required: true,
      answerGroups: [
        {
          label: "Good Early Learning",
          answers: [
            {
              icon: "✅",
              text: "Stayed with mother/littermates until 12+ weeks (learned bite inhibition)",
              value: "good_early_learning",
              tags: ["good_inhibition"]
            }
          ]
        },
        {
          label: "Poor Early Learning (High Risk)",
          answers: [
            {
              icon: "⚠️",
              text: "Separated from mom/siblings before 8 weeks (poor bite inhibition likely)",
              value: "early_separation",
              tags: ["poor_inhibition"]
            },
            {
              icon: "🍼",
              text: "Bottle-fed/orphan kitten (very poor bite inhibition common)",
              value: "bottle_fed",
              tags: ["poor_inhibition", "severe"]
            },
            {
              icon: "1️⃣",
              text: "Single kitten — no siblings to teach rough play limits",
              value: "single_kitten",
              tags: ["poor_inhibition"]
            }
          ]
        },
        {
          label: "Learned Behavior",
          answers: [
            {
              icon: "🤚",
              text: "Was encouraged to play rough as kitten (learned humans are toys)",
              value: "hands_as_toys",
              tags: ["learned_behavior"]
            }
          ]
        },
        {
          label: "Unknown",
          answers: [
            {
              icon: "❓",
              text: "Unknown — rescue/stray background",
              value: "unknown",
              tags: ["unknown"]
            }
          ]
        }
      ]
    },

    {
      id: "q5_play_routine",
      phase: "diagnosis",
      icon: "🎾",
      title: "How much interactive play does your cat get daily?",
      subtitle: "Understimulation = redirected energy into aggression",
      required: true,
      answerGroups: [
        {
          label: "Inadequate Play",
          answers: [
            {
              icon: "❌",
              text: "0-5 minutes or none (severe understimulation)",
              value: "no_play",
              tags: ["severe_understimulation"]
            },
            {
              icon: "⚠️",
              text: "5-15 minutes (inadequate for high-energy cat)",
              value: "minimal_play",
              tags: ["understimulation"]
            }
          ]
        },
        {
          label: "Adequate Play",
          answers: [
            {
              icon: "👍",
              text: "15-30 minutes across multiple sessions (good)",
              value: "adequate_play",
              tags: ["good"]
            },
            {
              icon: "⭐",
              text: "30+ minutes daily (excellent)",
              value: "excellent_play",
              tags: ["excellent"]
            }
          ]
        },
        {
          label: "Special Cases",
          answers: [
            {
              icon: "🚫",
              text: "Cat refuses toys, only attacks humans",
              value: "refuses_toys",
              tags: ["special_case"]
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 3: CONTEXT & HISTORY
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q6_triggers",
      phase: "context",
      icon: "⚡",
      title: "When does the play aggression happen?",
      subtitle: "Patterns reveal the cause",
      required: true,
      answerGroups: [
        {
          label: "Movement Triggers",
          answers: [
            {
              icon: "🚶",
              text: "When you move — walking past, feet moving under blanket",
              value: "movement_trigger",
              tags: ["prey_drive"]
            },
            {
              icon: "🏃",
              text: "When excited — zoomies, high arousal states",
              value: "excitement",
              tags: ["high_arousal"]
            }
          ]
        },
        {
          label: "Interaction Triggers",
          answers: [
            {
              icon: "✋",
              text: "During petting — attacks mid-pet session",
              value: "during_petting",
              tags: ["overstimulation", "may_not_be_play"]
            },
            {
              icon: "🎾",
              text: "After play sessions — overstimulated from play",
              value: "after_play",
              tags: ["overstimulation"]
            }
          ]
        },
        {
          label: "Time-Based Patterns",
          answers: [
            {
              icon: "🌅",
              text: "Specific times — dawn, dusk, evening (natural hunting times)",
              value: "specific_times",
              tags: ["energy_peaks"]
            },
            {
              icon: "😤",
              text: "When you ignore cat — demands attention aggressively",
              value: "attention_seeking",
              tags: ["learned_behavior"]
            }
          ]
        },
        {
          label: "Unpredictable",
          answers: [
            {
              icon: "❓",
              text: "Seems random — unpredictable attacks",
              value: "random",
              tags: ["unclear_pattern"]
            }
          ]
        }
      ]
    },

    {
      id: "q7_your_response",
      phase: "context",
      icon: "📊",
      title: "How do you currently respond when your cat attacks?",
      subtitle: "Your response can reinforce or reduce behavior",
      required: true,
      answerGroups: [
        {
          label: "Reinforcing Responses (Making it Worse)",
          answers: [
            {
              icon: "😱",
              text: "Pull hand away quickly and yell",
              value: "pull_yell",
              tags: ["reinforcing"]
            },
            {
              icon: "🤼",
              text: "Push cat away or physically engage",
              value: "physical_engage",
              tags: ["reinforcing"]
            },
            {
              icon: "🍖",
              text: "Give attention/treats to calm cat",
              value: "reward",
              tags: ["accidentally_rewarding"]
            }
          ]
        },
        {
          label: "Neutral/Punishment (Not Effective)",
          answers: [
            {
              icon: "💦",
              text: "Spray with water bottle",
              value: "spray_bottle",
              tags: ["punishment"]
            }
          ]
        },
        {
          label: "Good Responses",
          answers: [
            {
              icon: "🧊",
              text: "Stand still/freeze",
              value: "freeze",
              tags: ["good"]
            },
            {
              icon: "🎯",
              text: "Redirect to toy immediately",
              value: "redirect",
              tags: ["best"]
            },
            {
              icon: "🚪",
              text: "Ignore completely and walk away",
              value: "ignore",
              tags: ["good"]
            }
          ]
        }
      ]
    },

    {
      id: "q8_hands_as_toys",
      phase: "context",
      icon: "🤚",
      title: "Have you or anyone used hands/feet as toys?",
      subtitle: "This is a major cause of play aggression",
      required: false,
      show_if: (answers) => {
        // Show for everyone except prevention mode
        return answers.q1_severity !== "prevention";
      },
      answerGroups: [
        {
          label: "Yes (Problem Created)",
          answers: [
            {
              icon: "❌",
              text: "Yes — regularly used hands/feet as toys",
              value: "regularly_hands",
              tags: ["major_cause"]
            },
            {
              icon: "⚠️",
              text: "Yes — occasionally wiggle fingers for cat to chase",
              value: "occasionally",
              tags: ["contributing"]
            },
            {
              icon: "🛏️",
              text: "Sometimes under blankets (feet/hands as prey)",
              value: "under_blankets",
              tags: ["contributing"]
            },
            {
              icon: "👶",
              text: "Kids in home play rough with cat",
              value: "kids_rough_play",
              tags: ["household_issue"]
            }
          ]
        },
        {
          label: "No (Good)",
          answers: [
            {
              icon: "✅",
              text: "No — always used toys only",
              value: "no_hands_as_toys",
              tags: ["good_habits"]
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
    const severity = answers.q1_severity;
    const age = answers.q2_cat_age;
    const aggressionTypes = answers.q3_aggression_type || []; // multi-select
    const biteInhibition = answers.q4_bite_inhibition;
    const playAmount = answers.q5_play_routine;
    const triggers = answers.q6_triggers;
    const response = answers.q7_your_response;
    const handsAsToys = answers.q8_hands_as_toys;

    // PRIORITY 1: Serious injury - may not be play aggression
    if (severity === "serious_injury") {
      return "severe_requires_behaviorist";
    }

    // PRIORITY 2: Senior cat with aggression - medical check needed
    if (age === "senior") {
      return "senior_medical_check";
    }

    // PRIORITY 3: Overstimulation/petting-induced (different from play aggression)
    if (aggressionTypes.includes("overstimulation") || 
        (aggressionTypes.includes("hand_attacks") && triggers === "during_petting")) {
      return "overstimulation_aggression";
    }

    // PRIORITY 4: Hands-as-toys history (needs reversal protocol)
    if (["yes_regularly", "yes_occasionally", "under_blankets", "kids_play_rough", "visitors_encourage"].includes(handsAsToys)) {
      return "hands_as_toys_reversal";
    }

    // PRIORITY 5: Poor bite inhibition (orphan/bottle-fed/early weaned)
    if (["bottle_fed", "early_separation", "single_kitten"].includes(biteInhibition)) {
      return "poor_bite_inhibition";
    }

    // PRIORITY 6: Nighttime attacks (specific pattern)
    if (aggressionTypes.includes("nighttime")) {
      return "nighttime_attacks";
    }

    // PRIORITY 7: Ankle/feet ambush attacks
    if (aggressionTypes.includes("ankle_attacks") || aggressionTypes.includes("ambush")) {
      return "ankle_ambush";
    }

    // PRIORITY 8: Kittens (under 1 year) - still most important age
    if (["kitten_under_6mo", "kitten_6_12mo"].includes(age)) {
      return "kitten_training";
    }

    // PRIORITY 9: Default to high_energy_adult for other cases
    return "high_energy_adult";
  },

  shouldShowQuestion: function(question, answers) {
    if (!question.show_if) return true;
    return question.show_if(answers);
  }
};
