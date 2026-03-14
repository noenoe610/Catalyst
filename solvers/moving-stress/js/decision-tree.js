// DECISION TREE - Moving/Relocation Stress
// 8-9 questions with type + timeline focus

const DECISION_TREE = {
  phases: {
    move_details: { icon: "📦", label: "Move Details" },
    logistics: { icon: "🚗", label: "Logistics" },
    considerations: { icon: "📋", label: "Special Considerations" }
  },

  questions: [
    {
      id: "q1_move_type",
      phase: "move_details",
      icon: "📦",
      title: "What type of move are you making?",
      subtitle: "Different moves create different challenges",
      required: true,
      answerGroups: [
        {
          label: "Simple Moves",
          answers: [
            { icon: "🏘️", text: "Local move - same city, < 30 minutes away", value: "local", tags: ["simple"] },
            { icon: "🏙️", text: "Cross-town - 30 min to 1 hour drive", value: "cross_town", tags: ["moderate"] }
          ]
        },
        {
          label: "Complex Moves",
          answers: [
            { icon: "🛣️", text: "Long-distance - several hours drive (same day)", value: "long_distance", tags: ["challenging"] },
            { icon: "🗺️", text: "Very long distance - multi-day drive", value: "multi_day", tags: ["complex"] },
            { icon: "✈️", text: "International - flight, quarantine, customs", value: "international", tags: ["very_complex"] }
          ]
        },
        {
          label: "Special Situations",
          answers: [
            { icon: "🔄", text: "Temporary - renovation, returning later", value: "temporary", tags: ["short_term"] },
            { icon: "🏛️", text: "To shelter/foster - cat being rehomed", value: "rehoming", tags: ["different"] }
          ]
        }
      ]
    },

    {
      id: "q2_timeline",
      phase: "move_details",
      icon: "⏰",
      title: "When is the move happening?",
      subtitle: "How much prep time do we have?",
      required: true,
      answerGroups: [
        {
          label: "Already Moved",
          answers: [
            { icon: "🏠", text: "Already moved - cat struggling with new home", value: "already_moved", tags: ["damage_control"] }
          ]
        },
        {
          label: "Emergency Prep",
          answers: [
            { icon: "🚨", text: "Moving this week - emergency prep", value: "this_week", tags: ["urgent"] },
            { icon: "⏰", text: "Moving in 2-4 weeks - some prep time", value: "2_4_weeks", tags: ["limited"] }
          ]
        },
        {
          label: "Good Prep Time",
          answers: [
            { icon: "📅", text: "Moving in 1-3 months - good prep time", value: "1_3_months", tags: ["good"] },
            { icon: "✅", text: "Moving in 3+ months - ideal prep time", value: "3_plus_months", tags: ["ideal"] },
            { icon: "❓", text: "Not sure yet - planning ahead", value: "planning", tags: ["future"] }
          ]
        }
      ]
    },

    {
      id: "q3_cat_personality",
      phase: "move_details",
      icon: "🐱",
      title: "How adaptable is your cat?",
      subtitle: "Baseline personality predicts adjustment difficulty",
      required: true,
      answerGroups: [
        {
          label: "Confident",
          answers: [
            { icon: "😊", text: "Very confident/adaptable - handles change well", value: "confident", tags: ["easy"] },
            { icon: "🙂", text: "Moderately adaptable - some anxiety but adjusts", value: "moderate", tags: ["typical"] }
          ]
        },
        {
          label: "Anxious",
          answers: [
            { icon: "😰", text: "Anxious/fearful - struggles with change", value: "anxious", tags: ["challenging"] },
            { icon: "😱", text: "Extremely anxious - panics at small changes", value: "very_anxious", tags: ["difficult"] }
          ]
        },
        {
          label: "Unknown/Past Experience",
          answers: [
            { icon: "❓", text: "Never moved before - unknown reaction", value: "unknown", tags: ["unpredictable"] },
            { icon: "✅", text: "Moved before and did okay", value: "moved_ok", tags: ["good_prognosis"] },
            { icon: "💔", text: "Moved before and was traumatized", value: "moved_traumatized", tags: ["high_risk"] }
          ]
        }
      ]
    },

    {
      id: "q4_new_home",
      phase: "logistics",
      icon: "🏠",
      title: "What type of home are you moving to?",
      subtitle: "Environment affects transition",
      required: true,
      answerGroups: [
        {
          label: "Similar",
          answers: [
            { icon: "👍", text: "Similar layout to current (easier adjustment)", value: "similar", tags: ["easy"] },
            { icon: "📏", text: "About same size", value: "same_size", tags: ["okay"] }
          ]
        },
        {
          label: "Different",
          answers: [
            { icon: "📉", text: "Smaller than current (downsizing - stress)", value: "smaller", tags: ["stressful"] },
            { icon: "📈", text: "Larger than current (more overwhelming)", value: "larger", tags: ["overwhelming"] },
            { icon: "🔄", text: "Very different layout (more disorienting)", value: "very_different", tags: ["challenging"] },
            { icon: "🏢", text: "Multi-level change (single→multi or vice versa)", value: "level_change", tags: ["adjustment"] }
          ]
        },
        {
          label: "Major Change",
          answers: [
            { icon: "🏡", text: "Apartment to house or vice versa", value: "apt_house_change", tags: ["significant"] },
            { icon: "🌡️", text: "Different climate (heat/cold adaptation)", value: "climate_change", tags: ["environmental"] }
          ]
        }
      ]
    },

    {
      id: "q5_travel_method",
      phase: "logistics",
      icon: "🚗",
      title: "How will you transport your cat?",
      subtitle: "Transport affects stress level",
      required: true,
      answerGroups: [
        {
          label: "Low Stress Transport",
          answers: [
            { icon: "🚗", text: "Car - short drive (< 1 hour)", value: "car_short", tags: ["easy"] }
          ]
        },
        {
          label: "Moderate Stress",
          answers: [
            { icon: "🛣️", text: "Car - long drive (1-6 hours)", value: "car_long", tags: ["moderate"] },
            { icon: "✈️", text: "Airplane - in cabin with you", value: "plane_cabin", tags: ["stressful"] }
          ]
        },
        {
          label: "High Stress",
          answers: [
            { icon: "🗺️", text: "Car - very long (multi-day with hotels)", value: "car_multi_day", tags: ["challenging"] },
            { icon: "📦", text: "Airplane - in cargo (AVOID if possible)", value: "plane_cargo", tags: ["high_stress"] },
            { icon: "🚚", text: "Moving truck/van with you", value: "truck", tags: ["moderate"] },
            { icon: "🐾", text: "Pet transport service", value: "pet_service", tags: ["variable"] }
          ]
        }
      ]
    },

    {
      id: "q6_other_stressors",
      phase: "logistics",
      icon: "⚠️",
      title: "Are there other major changes happening?",
      subtitle: "Multiple stressors compound difficulty",
      required: true,
      answerGroups: [
        {
          label: "Just the Move",
          answers: [
            { icon: "✅", text: "Just the move - no other major changes", value: "move_only", tags: ["manageable"] }
          ]
        },
        {
          label: "Additional Stressors",
          answers: [
            { icon: "👶", text: "New baby arriving or just arrived", value: "new_baby", tags: ["compound"] },
            { icon: "🐕", text: "New pet being added", value: "new_pet", tags: ["compound"] },
            { icon: "👋", text: "Family member leaving - divorce, college, death", value: "family_leaving", tags: ["compound"] },
            { icon: "💼", text: "Major life change - new job, retirement, health crisis", value: "life_change", tags: ["compound"] },
            { icon: "🏗️", text: "Home renovation - chaos beyond moving", value: "renovation", tags: ["compound"] },
            { icon: "🔄", text: "Multiple simultaneous stressors", value: "multiple", tags: ["overwhelming"] }
          ]
        }
      ]
    },

    {
      id: "q7_carrier_experience",
      phase: "considerations",
      icon: "🧳",
      title: "How does your cat handle carriers and car rides?",
      subtitle: "Past experience affects travel stress",
      required: true,
      answerGroups: [
        {
          label: "Difficult",
          answers: [
            { icon: "😱", text: "Severe anxiety - panics, cries, eliminates", value: "severe_anxiety", tags: ["needs_medication"] },
            { icon: "🤢", text: "Motion sickness - vomits in car", value: "motion_sick", tags: ["needs_medication"] }
          ]
        },
        {
          label: "Moderate to Good",
          answers: [
            { icon: "😰", text: "Moderate anxiety - dislikes but tolerates", value: "moderate_anxiety", tags: ["manageable"] },
            { icon: "😐", text: "Mild anxiety - nervous but okay", value: "mild_anxiety", tags: ["okay"] },
            { icon: "😊", text: "Comfortable - no issues", value: "comfortable", tags: ["easy"] }
          ]
        },
        {
          label: "Unknown",
          answers: [
            { icon: "❓", text: "Unknown - hasn't traveled in years or ever", value: "unknown", tags: ["test_needed"] }
          ]
        }
      ]
    },

    {
      id: "q8_outdoor_access",
      phase: "considerations",
      icon: "🌳",
      title: "Is outdoor access changing?",
      subtitle: "This is a major adjustment",
      required: true,
      answerGroups: [
        {
          label: "Staying Same (Good)",
          answers: [
            { icon: "✅", text: "Indoor-only to indoor-only", value: "indoor_indoor", tags: ["no_change"] },
            { icon: "✅", text: "Indoor/outdoor to indoor/outdoor", value: "outdoor_outdoor", tags: ["no_change"] },
            { icon: "🏡", text: "Catio/enclosed outdoor staying same", value: "catio_same", tags: ["no_change"] }
          ]
        },
        {
          label: "Major Change",
          answers: [
            { icon: "🚪", text: "Losing outdoor access - outdoor→indoor ONLY", value: "losing_outdoor", tags: ["very_difficult"] },
            { icon: "⚠️", text: "Gaining outdoor access - indoor→outdoor (risky)", value: "gaining_outdoor", tags: ["safety_concern"] },
            { icon: "🌲", text: "Was outdoor, new territory (still outdoor)", value: "new_territory", tags: ["adjustment"] }
          ]
        }
      ]
    },

    {
      id: "q9_multi_cat",
      phase: "considerations",
      icon: "🐈",
      title: "Are you moving with multiple cats?",
      subtitle: "Group dynamics add complexity",
      required: false,
      answerGroups: [
        {
          label: "Single Cat",
          answers: [
            { icon: "🐱", text: "Single cat", value: "single", tags: ["simple"] }
          ]
        },
        {
          label: "Multiple Cats",
          answers: [
            { icon: "😊", text: "2 cats - bonded, get along well", value: "2_bonded", tags: ["mutual_comfort"] },
            { icon: "😐", text: "2 cats - tolerate each other", value: "2_tolerant", tags: ["okay"] },
            { icon: "😺", text: "3-4 cats - generally peaceful", value: "3_4_peaceful", tags: ["manageable"] },
            { icon: "😰", text: "3-4 cats - some tension", value: "3_4_tension", tags: ["challenging"] },
            { icon: "🏠", text: "5+ cats - multi-cat household", value: "5_plus", tags: ["complex"] }
          ]
        }
      ]
    }
  ],

  getSolution: function(answers) {
    const moveType = answers.q1_move_type;
    const timeline = answers.q2_timeline;
    const travelMethod = answers.q5_travel_method;
    const outdoorAccess = answers.q8_outdoor_access;

    // PRIORITY 1: Already moved
    if (timeline === "already_moved") {
      return "already_moved_struggling";
    }

    // PRIORITY 2: Losing outdoor access (major issue)
    if (outdoorAccess === "losing_outdoor") {
      return "losing_outdoor_access";
    }

    // PRIORITY 3: International move
    if (moveType === "international") {
      return "international_move";
    }

    // PRIORITY 4: Multi-day travel
    if (travelMethod === "car_multi_day") {
      return "multi_day_travel";
    }

    // PRIORITY 5: Emergency prep (this week)
    if (timeline === "this_week") {
      return "emergency_move_prep";
    }

    // PRIORITY 6: Standard move with prep time
    if (["2_4_weeks", "1_3_months", "3_plus_months", "planning"].includes(timeline)) {
      return "standard_move_protocol";
    }

    // Default
    return "standard_move_protocol";
  },

  shouldShowQuestion: function(question, answers) {
    if (!question.show_if) return true;
    return question.show_if(answers);
  }
};
