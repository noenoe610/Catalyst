// DECISION TREE - Carrier/Travel Anxiety
// 7-8 questions with severity + timeline focus

const DECISION_TREE = {
  phases: {
    severity: { icon: "🚨", label: "Severity Screening" },
    diagnosis: { icon: "🔍", label: "Problem Diagnosis" },
    context: { icon: "📋", label: "Context & History" }
  },

  questions: [
    // ═══════════════════════════════════════════════════════════════
    // PHASE 1: SEVERITY SCREENING
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q1_severity",
      phase: "severity",
      icon: "🚨",
      title: "How severe is your cat's carrier/travel anxiety?",
      subtitle: "Understanding the level helps us scale the solution",
      required: true,
      answerGroups: [
        {
          label: "Severe/Crisis Level",
          answers: [
            {
              icon: "❌",
              text: "Extreme panic — urinates/defecates, injures self trying to escape, screams continuously",
              value: "extreme_panic",
              flag: "emergency",
              tags: ["severe", "needs_medication"]
            }
          ]
        },
        {
          label: "Moderate to High Anxiety",
          answers: [
            {
              icon: "⚠️",
              text: "High anxiety — fights violently to avoid carrier, trembles, excessive vocalization",
              value: "high_anxiety",
              tags: ["significant"]
            },
            {
              icon: "😰",
              text: "Moderate anxiety — resists carrier but calms eventually, some meowing",
              value: "moderate_anxiety",
              tags: ["moderate"]
            }
          ]
        },
        {
          label: "Mild or Preventive",
          answers: [
            {
              icon: "✅",
              text: "Mild anxiety — nervous but tolerates carrier and travel",
              value: "mild_anxiety",
              tags: ["mild"]
            },
            {
              icon: "😊",
              text: "No anxiety — just want to make vet visits easier (prevention)",
              value: "prevention",
              tags: ["prevention"]
            }
          ]
        }
      ]
    },

    {
      id: "q2_timeline",
      phase: "severity",
      icon: "⏰",
      title: "When is your next vet appointment?",
      subtitle: "Timeline determines if we have time for gradual training",
      required: true,
      note: "This is critical — less than 4 weeks means we need crisis strategies",
      answerGroups: [
        {
          label: "Emergency/Urgent",
          answers: [
            {
              icon: "🚨",
              text: "Emergency — need to go today or this week",
              value: "emergency_now",
              flag: "emergency",
              tags: ["crisis"]
            },
            {
              icon: "⏰",
              text: "Scheduled within 2-4 weeks",
              value: "within_month",
              flag: "vet-required",
              tags: ["limited_time"]
            }
          ]
        },
        {
          label: "Some Time Available",
          answers: [
            {
              icon: "📅",
              text: "1-2 months away",
              value: "one_to_two_months",
              tags: ["abbreviated_training"]
            }
          ]
        },
        {
          label: "Plenty of Time",
          answers: [
            {
              icon: "✅",
              text: "3+ months away (ideal for full training)",
              value: "three_plus_months",
              tags: ["full_protocol"]
            },
            {
              icon: "📋",
              text: "No appointment scheduled — plenty of time",
              value: "no_appointment",
              tags: ["full_protocol"]
            }
          ]
        },
        {
          label: "Overdue",
          answers: [
            {
              icon: "⚠️",
              text: "Annual checkup overdue — need to schedule but anxious about it",
              value: "overdue",
              flag: "recommend-vet",
              tags: ["delayed"]
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 2: PROBLEM DIAGNOSIS
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q3_primary_problem",
      phase: "diagnosis",
      icon: "🎯",
      title: "What part of the process is most difficult?",
      subtitle: "Different stages need different solutions",
      required: true,
      answerGroups: [
        {
          label: "Before the Car",
          answers: [
            {
              icon: "🏃",
              text: "Getting cat INTO carrier (fighting, hiding, impossible to catch)",
              value: "getting_in_carrier",
              tags: ["carrier_refusal"]
            }
          ]
        },
        {
          label: "In Carrier & Car",
          answers: [
            {
              icon: "😱",
              text: "Cat's behavior IN carrier (panicking, crying, eliminating)",
              value: "in_carrier_panic",
              tags: ["carrier_fear"]
            },
            {
              icon: "🚗",
              text: "Car ride itself (motion sickness, extreme fear)",
              value: "car_ride",
              tags: ["car_anxiety"]
            }
          ]
        },
        {
          label: "At Destination",
          answers: [
            {
              icon: "🏥",
              text: "At the vet clinic (aggression, hiding, won't come out)",
              value: "at_vet",
              tags: ["vet_fear"]
            }
          ]
        },
        {
          label: "Multiple Stages",
          answers: [
            {
              icon: "🔄",
              text: "All of the above — entire process is traumatic",
              value: "all_stages",
              tags: ["comprehensive"]
            },
            {
              icon: "😔",
              text: "Recovery after — cat hides for days, relationship damaged",
              value: "recovery_issues",
              tags: ["aftermath"]
            }
          ]
        }
      ]
    },

    {
      id: "q4_carrier_setup",
      phase: "diagnosis",
      icon: "🧳",
      title: "Tell us about your current carrier",
      subtitle: "Carrier type and how cat sees it matters",
      required: true,
      answerGroups: [
        {
          label: "Carrier Type",
          answers: [
            {
              icon: "👍",
              text: "Top-loading carrier (opens from top — BEST for anxious cats)",
              value: "top_loading",
              tags: ["good_carrier"]
            },
            {
              icon: "🔲",
              text: "Front-loading hard-sided (traditional plastic kennel)",
              value: "front_loading",
              tags: ["standard"]
            },
            {
              icon: "🎒",
              text: "Soft-sided or backpack carrier",
              value: "soft_sided",
              tags: ["alternative"]
            },
            {
              icon: "❌",
              text: "Cardboard box or no secure carrier",
              value: "no_proper_carrier",
              flag: "vet-required",
              tags: ["unsafe"]
            }
          ]
        },
        {
          label: "Carrier Visibility",
          answers: [
            {
              icon: "👎",
              text: "Only appears before vet visits — stored away rest of time",
              value: "stored_away",
              tags: ["bad_association"]
            },
            {
              icon: "👌",
              text: "Always out and cat sometimes uses it",
              value: "always_out_used",
              tags: ["good_association"]
            },
            {
              icon: "😐",
              text: "Always out but cat avoids it",
              value: "always_out_avoided",
              tags: ["neutral"]
            }
          ]
        }
      ]
    },

    {
      id: "q5_vet_history",
      phase: "diagnosis",
      icon: "🏥",
      title: "What have vet visits been like in the past?",
      subtitle: "Trauma history affects current fear levels",
      required: true,
      answerGroups: [
        {
          label: "Traumatic History",
          answers: [
            {
              icon: "😰",
              text: "Always traumatic — restraint, painful procedures, negative experiences",
              value: "always_traumatic",
              tags: ["high_trauma"]
            },
            {
              icon: "🏥",
              text: "Recent trauma — surgery, hospitalization, painful treatment",
              value: "recent_trauma",
              tags: ["recent_negative"]
            }
          ]
        },
        {
          label: "Mixed or Neutral",
          answers: [
            {
              icon: "😐",
              text: "Mixed — some okay visits, some bad",
              value: "mixed_history",
              tags: ["variable"]
            },
            {
              icon: "😊",
              text: "Generally okay but cat still anxious",
              value: "okay_but_anxious",
              tags: ["mild_negative"]
            }
          ]
        },
        {
          label: "No History or Good Start",
          answers: [
            {
              icon: "🆕",
              text: "No vet history yet — new cat (opportunity for positive start!)",
              value: "no_history",
              tags: ["blank_slate"]
            },
            {
              icon: "🐱",
              text: "Kitten had good experiences, adult became fearful",
              value: "kitten_good_adult_fearful",
              tags: ["developed_fear"]
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 3: CONTEXT
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q6_car_reaction",
      phase: "context",
      icon: "🚗",
      title: "How does your cat react to car rides specifically?",
      subtitle: "Motion sickness vs fear need different solutions",
      required: true,
      show_if: (answers) => {
        // Show unless they only have trouble getting IN carrier
        return answers.q3_primary_problem !== "getting_in_carrier";
      },
      answerGroups: [
        {
          label: "Motion Sickness Signs",
          answers: [
            {
              icon: "🤢",
              text: "Vomits or drools during car rides",
              value: "vomits_drools",
              tags: ["motion_sickness"]
            }
          ]
        },
        {
          label: "Fear/Anxiety Signs",
          answers: [
            {
              icon: "😿",
              text: "Cries/yowls continuously",
              value: "cries_yowls",
              tags: ["anxiety"]
            },
            {
              icon: "🏃",
              text: "Tries to escape carrier frantically",
              value: "escape_attempts",
              tags: ["panic"]
            },
            {
              icon: "💦",
              text: "Eliminates in carrier (extreme fear)",
              value: "eliminates",
              tags: ["extreme_fear"]
            },
            {
              icon: "🥶",
              text: "Freezes/goes still (fear paralysis)",
              value: "freezes",
              tags: ["shutdown"]
            },
            {
              icon: "😮‍💨",
              text: "Pants or breathes rapidly (stress)",
              value: "pants",
              tags: ["stress"]
            }
          ]
        },
        {
          label: "Relatively Calm",
          answers: [
            {
              icon: "✅",
              text: "Relatively calm once car is moving",
              value: "calm_in_car",
              tags: ["manageable"]
            }
          ]
        }
      ]
    },

    {
      id: "q7_age_health",
      phase: "context",
      icon: "🐱",
      title: "Tell us about your cat's age and health",
      subtitle: "Affects training approach and medication options",
      required: true,
      answerGroups: [
        {
          label: "Young Cats",
          answers: [
            {
              icon: "🐈",
              text: "Kitten under 6 months (perfect age for positive training)",
              value: "kitten",
              tags: ["trainable", "young"]
            },
            {
              icon: "😺",
              text: "Young adult 1-3 years, healthy",
              value: "young_adult",
              tags: ["healthy"]
            }
          ]
        },
        {
          label: "Adult Cats",
          answers: [
            {
              icon: "🐱",
              text: "Adult 3-10 years, healthy",
              value: "adult_healthy",
              tags: ["healthy"]
            }
          ]
        },
        {
          label: "Senior or Health Issues",
          answers: [
            {
              icon: "👴",
              text: "Senior 10+ years, healthy",
              value: "senior_healthy",
              tags: ["senior"]
            },
            {
              icon: "💊",
              text: "Any age with health issues (heart, breathing, etc.)",
              value: "health_issues",
              flag: "vet-required",
              tags: ["medical_consideration"]
            },
            {
              icon: "🧓",
              text: "Elderly/frail (need extra gentle approach)",
              value: "elderly_frail",
              flag: "recommend-vet",
              tags: ["fragile"]
            }
          ]
        }
      ]
    },

    {
      id: "q8_current_method",
      phase: "context",
      icon: "😰",
      title: "How do you currently get your cat into the carrier?",
      subtitle: "Current method may be making things worse",
      required: false,
      show_if: (answers) => {
        // Only show if getting INTO carrier is part of the problem
        return ["getting_in_carrier", "all_stages"].includes(answers.q3_primary_problem);
      },
      answerGroups: [
        {
          label: "Stressful Methods (Making it Worse)",
          answers: [
            {
              icon: "🏃",
              text: "Chase cat around house until cornered",
              value: "chase_corner",
              tags: ["traumatic"]
            },
            {
              icon: "😡",
              text: "Scruff and force into carrier",
              value: "scruff_force",
              tags: ["outdated", "harmful"]
            },
            {
              icon: "💪",
              text: "Two people wrestling cat into carrier",
              value: "wrestling",
              tags: ["traumatic"]
            }
          ]
        },
        {
          label: "Better Methods",
          answers: [
            {
              icon: "🍖",
              text: "Lure with treats (good if cat willing)",
              value: "lure_treats",
              tags: ["positive"]
            },
            {
              icon: "👇",
              text: "Drop cat in from above (top-loading carrier)",
              value: "drop_from_top",
              tags: ["acceptable"]
            },
            {
              icon: "🌯",
              text: "Wrap in towel ('burrito' method)",
              value: "towel_wrap",
              tags: ["gentle"]
            }
          ]
        },
        {
          label: "Avoiding the Problem",
          answers: [
            {
              icon: "❌",
              text: "Give up and skip vet appointments",
              value: "skip_vet",
              flag: "emergency",
              tags: ["health_risk"]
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
    const timeline = answers.q2_timeline;

    // PRIORITY 1: Emergency timeline (< 4 weeks)
    if (["emergency_now", "within_month", "overdue"].includes(timeline)) {
      return "crisis_protocol";
    }

    // PRIORITY 2: Severe anxiety with time
    if (severity === "extreme_panic" && ["three_plus_months", "no_appointment"].includes(timeline)) {
      return "severe_desensitization";
    }

    // PRIORITY 3: Moderate to high anxiety with time
    if (["high_anxiety", "moderate_anxiety"].includes(severity) && ["three_plus_months", "no_appointment"].includes(timeline)) {
      return "standard_desensitization";
    }

    // PRIORITY 4: Some time but not 3+ months - use abbreviated training
    if (timeline === "one_to_two_months") {
      return "abbreviated_training";
    }

    // PRIORITY 5: Mild anxiety or prevention - use prevention mode
    if (["mild_anxiety", "prevention"].includes(severity)) {
      return "prevention_mode";
    }

    // Default fallback
    return "standard_desensitization";
  },

  shouldShowQuestion: function(question, answers) {
    if (!question.show_if) return true;
    return question.show_if(answers);
  }
};
