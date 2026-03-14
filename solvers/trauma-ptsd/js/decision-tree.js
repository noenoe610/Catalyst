// DECISION TREE - Trauma/PTSD Recovery
// 9-10 questions with severity + triggers focus

const DECISION_TREE = {
  phases: {
    trauma: { icon: "🩹", label: "Trauma Assessment" },
    diagnosis: { icon: "🔍", label: "Problem Diagnosis" },
    context: { icon: "📋", label: "Context & Resources" }
  },

  questions: [
    // ═══════════════════════════════════════════════════════════════
    // PHASE 1: TRAUMA ASSESSMENT
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q1_trauma_type",
      phase: "trauma",
      icon: "🩹",
      title: "What traumatic experience did your cat endure?",
      subtitle: "Different traumas need different healing approaches",
      required: true,
      answerGroups: [
        {
          label: "Physical Trauma",
          answers: [
            {
              icon: "💔",
              text: "Abuse/neglect — physical abuse, starvation, cruelty",
              value: "abuse_neglect",
              tags: ["abuse", "severe"]
            },
            {
              icon: "🚗",
              text: "Severe injury/accident — hit by car, attacked by animal, fall",
              value: "injury_accident",
              tags: ["physical"]
            },
            {
              icon: "🐕",
              text: "Attack by another animal — dog attack, cat fight",
              value: "animal_attack",
              tags: ["attack"]
            }
          ]
        },
        {
          label: "Medical/Emotional Trauma",
          answers: [
            {
              icon: "🏥",
              text: "Major medical trauma — surgery, hospitalization, painful treatment",
              value: "medical_trauma",
              tags: ["medical"]
            },
            {
              icon: "🏚️",
              text: "Prolonged stress — hoarding situation, shelter trauma",
              value: "prolonged_stress",
              tags: ["chronic"]
            },
            {
              icon: "🌪️",
              text: "Natural disaster — fire, flood, earthquake",
              value: "disaster",
              tags: ["environmental"]
            }
          ]
        },
        {
          label: "Unknown or Multiple",
          answers: [
            {
              icon: "❓",
              text: "Unknown trauma — rescue cat with clear PTSD, unknown cause",
              value: "unknown",
              tags: ["mystery"]
            },
            {
              icon: "🔄",
              text: "Multiple traumas — combination of above",
              value: "multiple",
              tags: ["complex"]
            }
          ]
        },
        {
          label: "URGENT",
          answers: [
            {
              icon: "🚨",
              text: "Ongoing — cat still in traumatic situation",
              value: "ongoing",
              flag: "emergency",
              tags: ["remove_first"]
            }
          ]
        }
      ]
    },

    {
      id: "q2_time_since_trauma",
      phase: "trauma",
      icon: "📅",
      title: "When did the trauma occur?",
      subtitle: "Timeline affects recovery expectations",
      required: true,
      answerGroups: [
        {
          label: "Acute/Recent",
          answers: [
            {
              icon: "🆕",
              text: "Within last week (acute trauma response)",
              value: "within_week",
              tags: ["acute"]
            },
            {
              icon: "📆",
              text: "1-4 weeks ago (early recovery phase)",
              value: "1_4_weeks",
              tags: ["early"]
            }
          ]
        },
        {
          label: "Recovery Phase",
          answers: [
            {
              icon: "📅",
              text: "1-3 months ago (recovery should be progressing)",
              value: "1_3_months",
              tags: ["progressing"]
            },
            {
              icon: "🗓️",
              text: "3-6 months ago (some adjustment expected by now)",
              value: "3_6_months",
              tags: ["adjusting"]
            }
          ]
        },
        {
          label: "Chronic",
          answers: [
            {
              icon: "⏰",
              text: "6+ months ago (chronic PTSD — needs intervention)",
              value: "6_plus_months",
              flag: "recommend-vet",
              tags: ["chronic"]
            },
            {
              icon: "📜",
              text: "Years ago — rescue cat with lasting effects",
              value: "years_ago",
              tags: ["long_term"]
            }
          ]
        }
      ]
    },

    {
      id: "q3_fear_behaviors",
      phase: "trauma",
      icon: "😰",
      title: "What fear behaviors is your cat showing?",
      subtitle: "Select ALL that apply — multiple symptoms indicate severity",
      required: true,
      multiSelect: true,
      note: "More symptoms = more severe trauma response",
      answerGroups: [
        {
          label: "Hiding & Withdrawal",
          answers: [
            {
              icon: "🙈",
              text: "Hiding constantly — won't come out, avoids all interaction",
              value: "hiding_constant"
            },
            {
              icon: "🥶",
              text: "Freezing/shutting down — immobile when scared",
              value: "freezing"
            }
          ]
        },
        {
          label: "Panic & Aggression",
          answers: [
            {
              icon: "😱",
              text: "Extreme startle response — jumps at every sound/movement",
              value: "startle_extreme"
            },
            {
              icon: "😾",
              text: "Aggression when approached — hisses, swats, bites",
              value: "aggression"
            },
            {
              icon: "💨",
              text: "Panic attacks — hyperventilating, trying to escape frantically",
              value: "panic_attacks"
            }
          ]
        },
        {
          label: "Physical/Behavioral Symptoms",
          answers: [
            {
              icon: "👁️",
              text: "Excessive vigilance — can't relax, always alert",
              value: "hypervigilant"
            },
            {
              icon: "💦",
              text: "Urinating/defecating when frightened",
              value: "elimination_fear"
            },
            {
              icon: "😖",
              text: "Self-harm — over-grooming to wounds, tail-chasing",
              value: "self_harm"
            },
            {
              icon: "🚽",
              text: "Regression — litter box accidents, loss of socialization",
              value: "regression"
            }
          ]
        },
        {
          label: "Trigger-Specific",
          answers: [
            {
              icon: "⚡",
              text: "Avoids specific triggers — certain rooms, people, objects",
              value: "trigger_avoidance"
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 2: PROBLEM DIAGNOSIS
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q4_triggers",
      phase: "diagnosis",
      icon: "⚡",
      title: "What triggers your cat's fear response?",
      subtitle: "Identifying triggers helps desensitization",
      required: true,
      answerGroups: [
        {
          label: "Movement & Sound Triggers",
          answers: [
            {
              icon: "👋",
              text: "Sudden movements — hands, feet, objects",
              value: "sudden_movements",
              tags: ["movement"]
            },
            {
              icon: "🔊",
              text: "Loud noises — vacuum, doorbell, doors closing",
              value: "loud_noises",
              tags: ["sound"]
            }
          ]
        },
        {
          label: "People & Handling",
          answers: [
            {
              icon: "👤",
              text: "Specific people — men, children, strangers",
              value: "specific_people",
              tags: ["people"]
            },
            {
              icon: "🤲",
              text: "Being picked up or restrained",
              value: "restraint",
              tags: ["handling"]
            },
            {
              icon: "✋",
              text: "Touch — especially certain body areas",
              value: "touch",
              tags: ["physical"]
            }
          ]
        },
        {
          label: "Environmental",
          answers: [
            {
              icon: "🏠",
              text: "Certain rooms/locations in house",
              value: "locations",
              tags: ["spatial"]
            },
            {
              icon: "🐕",
              text: "Other animals — all dogs, all cats, specific pets",
              value: "other_animals",
              tags: ["animals"]
            },
            {
              icon: "🧹",
              text: "Objects — broom, carrier, leash",
              value: "objects",
              tags: ["items"]
            }
          ]
        },
        {
          label: "Generalized or Unknown",
          answers: [
            {
              icon: "🌍",
              text: "Everything — generalized fear",
              value: "everything",
              tags: ["severe"]
            },
            {
              icon: "❓",
              text: "Unknown/unpredictable — can't identify pattern",
              value: "unknown_triggers",
              tags: ["unclear"]
            }
          ]
        }
      ]
    },

    {
      id: "q5_trust_level",
      phase: "diagnosis",
      icon: "💚",
      title: "How much does your cat trust you currently?",
      subtitle: "Bond strength affects recovery speed",
      required: true,
      answerGroups: [
        {
          label: "Extreme Fear",
          answers: [
            {
              icon: "😱",
              text: "Complete terror — won't let me near, hides from me",
              value: "complete_terror",
              tags: ["zero_trust"]
            },
            {
              icon: "😰",
              text: "Extreme fear — tolerates me barely, runs if I approach",
              value: "extreme_fear",
              tags: ["minimal_trust"]
            }
          ]
        },
        {
          label: "Cautious",
          answers: [
            {
              icon: "😐",
              text: "Wary — keeps distance but doesn't flee",
              value: "wary",
              tags: ["cautious"]
            },
            {
              icon: "🤔",
              text: "Cautiously trusting — accepts food from me, some interaction",
              value: "cautiously_trusting",
              tags: ["building"]
            }
          ]
        },
        {
          label: "Trusting",
          answers: [
            {
              icon: "😊",
              text: "Trusts me somewhat — will sit near me, limited petting okay",
              value: "trusts_somewhat",
              tags: ["moderate_trust"]
            },
            {
              icon: "😌",
              text: "Trusts me well — comfortable with me, fears others/situations",
              value: "trusts_well",
              tags: ["good_trust"]
            },
            {
              icon: "💕",
              text: "Fully bonded — I'm safe person, fears external things only",
              value: "fully_bonded",
              tags: ["strong_bond"]
            }
          ]
        }
      ]
    },

    {
      id: "q6_eating_function",
      phase: "diagnosis",
      icon: "🍽️",
      title: "Is your cat eating and using litter box normally?",
      subtitle: "Basic functioning indicates coping ability",
      required: true,
      note: "Not eating 24+ hours = medical emergency",
      answerGroups: [
        {
          label: "EMERGENCY",
          answers: [
            {
              icon: "🚨",
              text: "Not eating — refusing food or eating very little",
              value: "not_eating",
              flag: "emergency",
              terminal: true,
              solution: "emergency_not_eating_trauma",
              tags: ["emergency"]
            }
          ]
        },
        {
          label: "Struggling But Functioning",
          answers: [
            {
              icon: "⚠️",
              text: "Eating only when alone — too scared if humans present",
              value: "eating_alone",
              tags: ["fearful"]
            },
            {
              icon: "📉",
              text: "Eating okay but weight loss",
              value: "weight_loss",
              flag: "vet-required",
              tags: ["monitor"]
            },
            {
              icon: "🚽",
              text: "Litter box accidents — due to fear",
              value: "litter_accidents",
              tags: ["stress"]
            },
            {
              icon: "🌙",
              text: "Using litter box only at night — too scared during day",
              value: "litter_night_only",
              tags: ["fearful"]
            }
          ]
        },
        {
          label: "Functioning Normally",
          answers: [
            {
              icon: "✅",
              text: "Eating normally",
              value: "eating_normal",
              tags: ["stable"]
            },
            {
              icon: "✅",
              text: "Using litter box normally",
              value: "litter_normal",
              tags: ["stable"]
            },
            {
              icon: "👍",
              text: "Both eating and litter box okay",
              value: "both_okay",
              tags: ["stable"]
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 3: CONTEXT & RESOURCES
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q7_medical_clearance",
      phase: "context",
      icon: "🏥",
      title: "Has your cat been examined by a vet recently?",
      subtitle: "Must rule out pain/injury causing fear behaviors",
      required: true,
      answerGroups: [
        {
          label: "Medically Cleared",
          answers: [
            {
              icon: "✅",
              text: "Yes — vet cleared for health issues (purely behavioral)",
              value: "cleared",
              tags: ["good"]
            },
            {
              icon: "💊",
              text: "Yes — treating injuries/illness from trauma",
              value: "treating_injuries",
              tags: ["medical_care"]
            }
          ]
        },
        {
          label: "Medical Issues Found",
          answers: [
            {
              icon: "⚠️",
              text: "Yes — found underlying health issues (pain contributing to fear)",
              value: "health_issues",
              flag: "vet-required",
              tags: ["pain"]
            }
          ]
        },
        {
          label: "No Vet Visit",
          answers: [
            {
              icon: "❌",
              text: "No — hasn't been to vet since trauma",
              value: "no_vet",
              flag: "vet-required",
              tags: ["needs_exam"]
            },
            {
              icon: "😰",
              text: "Can't get cat to vet — too traumatized",
              value: "cant_get_to_vet",
              flag: "vet-required",
              tags: ["mobile_vet_needed"]
            }
          ]
        }
      ]
    },

    {
      id: "q8_living_situation",
      phase: "context",
      icon: "🏡",
      title: "What's your current living environment?",
      subtitle: "Environment affects recovery",
      required: true,
      answerGroups: [
        {
          label: "Quiet & Calm (Best for Recovery)",
          answers: [
            {
              icon: "😌",
              text: "Quiet, calm home — single person or couple, peaceful",
              value: "quiet_calm",
              tags: ["ideal"]
            },
            {
              icon: "🏠",
              text: "Large space — multiple rooms, cat can avoid triggers",
              value: "large_space",
              tags: ["good"]
            }
          ]
        },
        {
          label: "Challenging Environments",
          answers: [
            {
              icon: "🏃",
              text: "Busy household — multiple people, activity, noise",
              value: "busy",
              tags: ["stressful"]
            },
            {
              icon: "👶",
              text: "Young children present (under 5 years) — unpredictable, loud",
              value: "young_children",
              tags: ["difficult"]
            },
            {
              icon: "🐕",
              text: "Other pets — cats, dogs adding stress",
              value: "other_pets",
              tags: ["complex"]
            },
            {
              icon: "🏢",
              text: "Small space — studio/1-bedroom (hard to escape triggers)",
              value: "small_space",
              tags: ["limiting"]
            }
          ]
        },
        {
          label: "Temporary Situations",
          answers: [
            {
              icon: "🤝",
              text: "Foster situation — temporary placement",
              value: "foster",
              tags: ["temporary"]
            },
            {
              icon: "🏛️",
              text: "Shelter/rescue — still in institutional setting",
              value: "shelter",
              tags: ["institutional"]
            }
          ]
        }
      ]
    },

    {
      id: "q9_previous_socialization",
      phase: "context",
      icon: "🐾",
      title: "What was your cat's life like before the trauma?",
      subtitle: "Baseline personality affects recovery potential",
      required: true,
      answerGroups: [
        {
          label: "Good Prognosis",
          answers: [
            {
              icon: "😊",
              text: "Well-socialized pet — friendly, confident before trauma",
              value: "well_socialized",
              tags: ["good_prognosis"]
            },
            {
              icon: "😐",
              text: "Somewhat social — tolerant but not outgoing before",
              value: "somewhat_social",
              tags: ["moderate_prognosis"]
            }
          ]
        },
        {
          label: "Challenging Backgrounds",
          answers: [
            {
              icon: "😰",
              text: "Always shy/fearful — trauma worsened existing fear",
              value: "always_shy",
              tags: ["baseline_fear"]
            },
            {
              icon: "🌾",
              text: "Feral or semi-feral — little human contact before trauma",
              value: "feral",
              tags: ["very_long_recovery"]
            },
            {
              icon: "🐈",
              text: "Kitten trauma — traumatized during critical socialization period (4-12 weeks)",
              value: "kitten_trauma",
              tags: ["developmental"]
            }
          ]
        },
        {
          label: "Unknown",
          answers: [
            {
              icon: "❓",
              text: "Unknown — rescue cat, no history",
              value: "unknown_history",
              tags: ["mystery"]
            }
          ]
        }
      ]
    },

    {
      id: "q10_commitment_level",
      phase: "context",
      icon: "💪",
      title: "What can you commit to for this cat's recovery?",
      subtitle: "Trauma recovery takes time and patience",
      required: true,
      note: "Severe trauma recovery = 6-24 months minimum",
      answerGroups: [
        {
          label: "Long-Term Commitment",
          answers: [
            {
              icon: "❤️",
              text: "Months to years — will do whatever it takes",
              value: "whatever_it_takes",
              tags: ["committed"]
            },
            {
              icon: "💪",
              text: "Several months — committed but have limits",
              value: "several_months",
              tags: ["realistic"]
            },
            {
              icon: "💊",
              text: "Open to medication, behaviorist — willing to invest resources",
              value: "resources_available",
              tags: ["comprehensive"]
            }
          ]
        },
        {
          label: "Limited Timeline",
          answers: [
            {
              icon: "⏰",
              text: "8-12 weeks — moderate timeline",
              value: "moderate_timeline",
              tags: ["limited"]
            },
            {
              icon: "🤝",
              text: "Foster situation — limited time before adoption",
              value: "foster_timeline",
              tags: ["temporary"]
            }
          ]
        },
        {
          label: "Concerns",
          answers: [
            {
              icon: "🚀",
              text: "Want quick fix — need faster results",
              value: "quick_fix",
              tags: ["unrealistic"]
            },
            {
              icon: "💭",
              text: "Considering behavioral euthanasia — cat's quality of life very poor",
              value: "considering_euthanasia",
              tags: ["quality_of_life"]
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
    const traumaType = answers.q1_trauma_type;
    const timeline = answers.q2_time_since_trauma;
    const eating = answers.q6_eating_function;
    const socialization = answers.q9_previous_socialization;
    const commitment = answers.q10_commitment_level;

    // PRIORITY 0: Ongoing trauma - must remove from situation first
    if (timeline === "ongoing") {
      return "ongoing_trauma_remove_first";
    }

    // PRIORITY 1: Emergency not eating (terminal from Q6)
    if (eating === "not_eating") {
      return "emergency_not_eating_trauma";
    }

    // PRIORITY 2: Considering euthanasia
    if (commitment === "considering_euthanasia") {
      return "quality_of_life_assessment";
    }

    // PRIORITY 3: Feral + trauma (hardest combination)
    if (socialization === "feral") {
      return "feral_plus_trauma";
    }

    // PRIORITY 4: Abuse survivors (specific protocol)
    if (traumaType === "abuse_neglect") {
      return "abuse_survivor_protocol";
    }

    // PRIORITY 5: Medical trauma (different approach)
    if (traumaType === "medical_trauma") {
      return "medical_trauma_recovery";
    }

    // PRIORITY 6: Chronic PTSD (6+ months or years)
    if (["6_plus_months", "years_ago"].includes(timeline)) {
      return "severe_ptsd_long_term";
    }

    // PRIORITY 7: Acute trauma (recent, stabilization needed)
    if (["within_week", "1_4_weeks"].includes(timeline)) {
      return "acute_trauma_stabilization";
    }

    // PRIORITY 8: Moderate timeline, needs long-term protocol
    if (["1_3_months", "3_6_months"].includes(timeline)) {
      return "severe_ptsd_long_term";
    }

    // Default fallback
    return "acute_trauma_stabilization";
  },

  shouldShowQuestion: function(question, answers) {
    if (!question.show_if) return true;
    return question.show_if(answers);
  }
};
