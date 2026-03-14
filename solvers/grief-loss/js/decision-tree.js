// DECISION TREE - Cat Grief & Loss Recovery
// 8-9 questions with type + timeline focus

const DECISION_TREE = {
  phases: {
    loss: { icon: "💔", label: "Loss Assessment" },
    diagnosis: { icon: "🔍", label: "Grief Diagnosis" },
    context: { icon: "📋", label: "Context & Support" }
  },

  questions: [
    // ═══════════════════════════════════════════════════════════════
    // PHASE 1: LOSS ASSESSMENT
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q1_type_of_loss",
      phase: "loss",
      icon: "💔",
      title: "What type of loss has your cat experienced?",
      subtitle: "Different losses need different approaches",
      required: true,
      answerGroups: [
        {
          label: "Pet Loss",
          answers: [
            {
              icon: "🐱",
              text: "Companion cat died — bonded pair or housemate",
              value: "cat_died",
              tags: ["pet_loss", "cat"]
            },
            {
              icon: "🐕",
              text: "Companion dog died — lived together",
              value: "dog_died",
              tags: ["pet_loss", "dog"]
            }
          ]
        },
        {
          label: "Human Loss",
          answers: [
            {
              icon: "👤",
              text: "Human family member died or moved away permanently",
              value: "human_died",
              tags: ["human_loss"]
            },
            {
              icon: "😔",
              text: "Owner's grief — I lost someone, cat reacting to MY grief",
              value: "owner_grief",
              tags: ["mirroring"]
            }
          ]
        },
        {
          label: "Complex Loss",
          answers: [
            {
              icon: "🔄",
              text: "Multiple losses at once (moved + lost companion, etc.)",
              value: "multiple_losses",
              tags: ["complex"]
            },
            {
              icon: "🏠",
              text: "Rehomed from previous family — grieving old home/people",
              value: "rehomed",
              tags: ["transition"]
            }
          ]
        }
      ]
    },

    {
      id: "q2_relationship_quality",
      phase: "loss",
      icon: "💕",
      title: "How close was your cat to the deceased pet/person?",
      subtitle: "Bond strength affects grief intensity",
      required: true,
      show_if: (answers) => {
        // Only show if loss involves specific companion (not owner grief or rehomed)
        return !["owner_grief", "rehomed"].includes(answers.q1_type_of_loss);
      },
      answerGroups: [
        {
          label: "Very Close",
          answers: [
            {
              icon: "💑",
              text: "Bonded pair — slept together, groomed each other, inseparable",
              value: "bonded_pair",
              tags: ["intense_grief"]
            },
            {
              icon: "😊",
              text: "Close companions — played together, friendly",
              value: "close",
              tags: ["significant_grief"]
            }
          ]
        },
        {
          label: "Neutral or Distant",
          answers: [
            {
              icon: "😐",
              text: "Tolerant housemates — coexisted peacefully but not close",
              value: "tolerant",
              tags: ["mild_grief"]
            },
            {
              icon: "🤷",
              text: "Neutral/indifferent — mostly ignored each other",
              value: "neutral",
              tags: ["minimal_grief"]
            },
            {
              icon: "⚡",
              text: "Conflicted relationship — some tension but familiar",
              value: "conflicted",
              tags: ["complicated"]
            }
          ]
        },
        {
          label: "Uncertain",
          answers: [
            {
              icon: "❓",
              text: "Not sure — hard to tell their relationship",
              value: "unsure",
              tags: ["unknown"]
            }
          ]
        }
      ]
    },

    {
      id: "q3_timeline",
      phase: "loss",
      icon: "📅",
      title: "When did the loss occur?",
      subtitle: "Timeline affects intervention approach",
      required: true,
      answerGroups: [
        {
          label: "Acute/Recent Loss",
          answers: [
            {
              icon: "🆕",
              text: "Within last 3 days (acute grief — immediate support needed)",
              value: "within_3_days",
              tags: ["acute", "immediate"]
            },
            {
              icon: "📆",
              text: "1-2 weeks ago (early grief phase)",
              value: "1_2_weeks",
              tags: ["early"]
            }
          ]
        },
        {
          label: "Settling Period",
          answers: [
            {
              icon: "📅",
              text: "2-4 weeks ago (grief settling in)",
              value: "2_4_weeks",
              tags: ["settling"]
            },
            {
              icon: "🗓️",
              text: "1-3 months ago (adjustment period)",
              value: "1_3_months",
              tags: ["adjusting"]
            }
          ]
        },
        {
          label: "Chronic or Anticipatory",
          answers: [
            {
              icon: "⏰",
              text: "3+ months ago (prolonged grief — may need intervention)",
              value: "3_plus_months",
              flag: "recommend-vet",
              tags: ["chronic"]
            },
            {
              icon: "🔮",
              text: "Upcoming/anticipating loss (pet/person dying soon)",
              value: "anticipatory",
              tags: ["preparatory"]
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 2: GRIEF DIAGNOSIS
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q4_grief_behaviors",
      phase: "diagnosis",
      icon: "😢",
      title: "What behaviors is your cat showing?",
      subtitle: "Select ALL that apply — multiple symptoms indicate deeper grief",
      required: true,
      multiSelect: true,
      answerGroups: [
        {
          label: "Searching & Vocalization",
          answers: [
            {
              icon: "🔍",
              text: "Searching behavior — looking for deceased, crying in their spaces",
              value: "searching"
            },
            {
              icon: "😿",
              text: "Excessive vocalization — crying, meowing more than usual",
              value: "vocalization"
            }
          ]
        },
        {
          label: "Physical Symptoms",
          answers: [
            {
              icon: "🍽️",
              text: "Decreased appetite — eating less or refusing food",
              value: "decreased_appetite"
            },
            {
              icon: "😴",
              text: "Lethargy/withdrawal — sleeping more, less active",
              value: "lethargy"
            },
            {
              icon: "🙈",
              text: "Hiding — avoiding interaction, staying secluded",
              value: "hiding"
            }
          ]
        },
        {
          label: "Emotional/Behavioral Changes",
          answers: [
            {
              icon: "🤗",
              text: "Clinginess — following you constantly, needing attention",
              value: "clingy"
            },
            {
              icon: "😾",
              text: "Aggression — irritable, swatting, uncharacteristic meanness",
              value: "aggression"
            },
            {
              icon: "🚽",
              text: "Litter box issues — accidents, avoiding box",
              value: "litter_issues"
            },
            {
              icon: "💆",
              text: "Over-grooming — stress grooming, bald patches",
              value: "overgrooming"
            }
          ]
        },
        {
          label: "No Changes",
          answers: [
            {
              icon: "😐",
              text: "No obvious changes — seems unaffected",
              value: "no_changes"
            }
          ]
        }
      ]
    },

    {
      id: "q5_body_closure",
      phase: "diagnosis",
      icon: "🏠",
      title: "Did the death happen at home or did your cat see the body?",
      subtitle: "Affects cat's understanding and closure",
      required: true,
      show_if: (answers) => {
        // Only show if actual death (not owner grief, rehomed, or anticipatory)
        return !["owner_grief", "rehomed", "anticipatory"].includes(answers.q1_type_of_loss);
      },
      answerGroups: [
        {
          label: "Cat Had Closure",
          answers: [
            {
              icon: "✅",
              text: "Death at home — cat saw/smelled body",
              value: "saw_body_home",
              tags: ["closure"]
            },
            {
              icon: "🏥",
              text: "Euthanized at home — cat present",
              value: "home_euthanasia",
              tags: ["closure"]
            },
            {
              icon: "📦",
              text: "Euthanized at vet — body brought home for cat to see",
              value: "body_brought_home",
              tags: ["closure"]
            }
          ]
        },
        {
          label: "No Closure",
          answers: [
            {
              icon: "❌",
              text: "Euthanized at vet — body NOT brought home",
              value: "no_body_shown",
              tags: ["no_closure"]
            },
            {
              icon: "🔍",
              text: "Pet disappeared/lost — cat doesn't know what happened",
              value: "disappeared",
              tags: ["no_closure", "searching"]
            },
            {
              icon: "💔",
              text: "Died suddenly at home — cat found body",
              value: "found_body",
              tags: ["closure", "trauma"]
            }
          ]
        }
      ]
    },

    {
      id: "q6_surviving_cat_age",
      phase: "diagnosis",
      icon: "🐱",
      title: "Tell us about your surviving cat",
      subtitle: "Age and health affect grief response",
      required: true,
      answerGroups: [
        {
          label: "Young Cats",
          answers: [
            {
              icon: "🐈",
              text: "Kitten/young cat under 2 years (may adjust quickly)",
              value: "young_under_2",
              tags: ["resilient"]
            },
            {
              icon: "😺",
              text: "Adult 2-7 years, healthy",
              value: "adult_healthy",
              tags: ["healthy"]
            }
          ]
        },
        {
          label: "Senior Cats",
          answers: [
            {
              icon: "👴",
              text: "Senior 7-10 years, healthy",
              value: "senior_7_10",
              tags: ["senior"]
            },
            {
              icon: "👵",
              text: "Senior 10+ years, healthy",
              value: "senior_10_plus",
              tags: ["senior"]
            }
          ]
        },
        {
          label: "Health Concerns",
          answers: [
            {
              icon: "⚠️",
              text: "Elderly/frail or has health issues",
              value: "elderly_health_issues",
              flag: "vet-required",
              tags: ["vulnerable"]
            },
            {
              icon: "💕",
              text: "Bonded since kittenhood — never lived apart",
              value: "lifelong_bond",
              tags: ["deepest_grief"]
            }
          ]
        }
      ]
    },

    // ═══════════════════════════════════════════════════════════════
    // PHASE 3: CONTEXT & SUPPORT
    // ═══════════════════════════════════════════════════════════════
    {
      id: "q7_owner_grief",
      phase: "context",
      icon: "😔",
      title: "How are YOU handling the loss?",
      subtitle: "Cats sense and mirror human emotions",
      required: true,
      answerGroups: [
        {
          label: "Deeply Grieving",
          answers: [
            {
              icon: "💔",
              text: "Devastated — crying frequently, deeply grieving",
              value: "devastated",
              tags: ["high_emotion"]
            },
            {
              icon: "😢",
              text: "Very sad but functioning",
              value: "very_sad",
              tags: ["moderate_emotion"]
            }
          ]
        },
        {
          label: "Managing",
          answers: [
            {
              icon: "😌",
              text: "Sad but managing okay",
              value: "managing",
              tags: ["stable"]
            },
            {
              icon: "🙏",
              text: "Relatively okay — the loss was expected/prepared",
              value: "prepared",
              tags: ["stable"]
            }
          ]
        },
        {
          label: "Other Situations",
          answers: [
            {
              icon: "🤝",
              text: "Not my loss — helping someone else's grieving cat",
              value: "helping_others",
              tags: ["support"]
            },
            {
              icon: "😕",
              text: "Conflicted — relief + guilt (if pet was suffering)",
              value: "conflicted",
              tags: ["complex_emotion"]
            }
          ]
        }
      ]
    },

    {
      id: "q8_appetite_status",
      phase: "context",
      icon: "🍽️",
      title: "Is your cat eating normally?",
      subtitle: "Appetite loss is DANGEROUS in cats",
      required: true,
      note: "Cats can develop fatal liver disease if not eating for 24+ hours",
      answerGroups: [
        {
          label: "Eating Normally or More",
          answers: [
            {
              icon: "✅",
              text: "Eating normally — no change",
              value: "eating_normal",
              tags: ["good"]
            },
            {
              icon: "📈",
              text: "Eating more than usual (stress eating)",
              value: "eating_more",
              tags: ["note"]
            }
          ]
        },
        {
          label: "Eating Less (Monitor Closely)",
          answers: [
            {
              icon: "⚠️",
              text: "Eating less — but still eating daily",
              value: "eating_less",
              tags: ["monitor"]
            },
            {
              icon: "😰",
              text: "Eating very little — picking at food",
              value: "eating_minimal",
              tags: ["concerning"]
            }
          ]
        },
        {
          label: "EMERGENCY",
          answers: [
            {
              icon: "🚨",
              text: "Refusing food for 24+ hours",
              value: "not_eating_24hr",
              flag: "emergency",
              terminal: true,
              solution: "emergency_not_eating",
              tags: ["emergency"]
            },
            {
              icon: "📉",
              text: "Weight loss visible",
              value: "weight_loss",
              flag: "vet-required",
              tags: ["urgent"]
            }
          ]
        }
      ]
    },

    {
      id: "q9_new_companion",
      phase: "context",
      icon: "🆕",
      title: "Are you thinking about getting another pet?",
      subtitle: "Timing matters for grieving cats",
      required: false,
      show_if: (answers) => {
        // Show if cat showing grief behaviors (not "no changes")
        const behaviors = answers.q4_grief_behaviors || [];
        return !behaviors.includes("no_changes") && behaviors.length > 0;
      },
      answerGroups: [
        {
          label: "Already Added",
          answers: [
            {
              icon: "🐱",
              text: "Yes — already got one (may have been too soon)",
              value: "already_added",
              tags: ["may_be_issue"]
            }
          ]
        },
        {
          label: "Planning Soon",
          answers: [
            {
              icon: "📅",
              text: "Yes — planning to soon (within weeks)",
              value: "planning_soon",
              tags: ["too_soon"]
            },
            {
              icon: "⏰",
              text: "Yes — but waiting a while (1-3 months)",
              value: "waiting",
              tags: ["considering"]
            }
          ]
        },
        {
          label: "Longer Term or No",
          answers: [
            {
              icon: "🤔",
              text: "Maybe eventually (6+ months)",
              value: "maybe_eventually",
              tags: ["good_timeline"]
            },
            {
              icon: "❌",
              text: "No — don't plan to replace companion",
              value: "no_plans",
              tags: ["solo"]
            },
            {
              icon: "❓",
              text: "Not sure",
              value: "unsure",
              tags: ["uncertain"]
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
    const lossType = answers.q1_type_of_loss;
    const relationship = answers.q2_relationship_quality;
    const timeline = answers.q3_timeline;
    const appetite = answers.q8_appetite_status;

    // PRIORITY 1: Emergency not eating (terminal from Q8)
    if (appetite === "not_eating_24hr") {
      return "emergency_not_eating";
    }

    // PRIORITY 2: Anticipatory grief (preparing for loss)
    if (timeline === "anticipatory") {
      return "anticipatory_grief";
    }

    // PRIORITY 3: Prolonged grief (3+ months)
    if (timeline === "3_plus_months") {
      return "prolonged_grief";
    }

    // PRIORITY 4: Human loss
    if (lossType === "human_died") {
      return "human_loss_grief";
    }

    // PRIORITY 5: Owner grief (cat mirroring)
    if (lossType === "owner_grief") {
      return "owner_grief_mirror";
    }

    // PRIORITY 6: Rehomed cat
    if (lossType === "rehomed") {
      return "rehomed_grief";
    }

    // PRIORITY 7: Bonded pair recent loss (most common)
    if (["cat_died", "dog_died"].includes(lossType) && 
        ["bonded_pair", "close"].includes(relationship) &&
        ["within_3_days", "1_2_weeks", "2_4_weeks", "1_3_months"].includes(timeline)) {
      return "acute_grief_bonded_pair";
    }

    // PRIORITY 8: Pet loss but not bonded
    if (["cat_died", "dog_died"].includes(lossType)) {
      return "acute_grief_bonded_pair"; // Same protocol, adjusted by relationship in content
    }

    // PRIORITY 9: Complex situations
    if (lossType === "multiple_losses") {
      return "acute_grief_bonded_pair"; // Multiple losses use same support + mention complexity
    }

    // Default fallback
    return "acute_grief_bonded_pair";
  },

  shouldShowQuestion: function(question, answers) {
    if (!question.show_if) return true;
    return question.show_if(answers);
  }
};
