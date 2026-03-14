// DECISION TREE - New Baby Introduction
// 9-10 questions with preparation + personality focus

const DECISION_TREE = {
  phases: {
    timeline: { icon: "📅", label: "Timeline & Baseline" },
    situation: { icon: "🏠", label: "Current Situation" },
    resources: { icon: "📋", label: "Resources & Concerns" }
  },

  questions: [
    {
      id: "q1_timeline",
      phase: "timeline",
      icon: "📅",
      title: "When is the baby arriving or when did baby arrive?",
      subtitle: "Timing determines preparation vs. damage control",
      required: true,
      answerGroups: [
        {
          label: "Plenty of Prep Time (Ideal)",
          answers: [
            { icon: "✅", text: "Baby arrives in 6+ months (IDEAL - plenty of prep time)", value: "6_plus_months", tags: ["ideal_prep"] },
            { icon: "👍", text: "Baby arrives in 3-6 months (good prep time)", value: "3_6_months", tags: ["good_prep"] }
          ]
        },
        {
          label: "Limited Prep Time",
          answers: [
            { icon: "⏰", text: "Baby arrives in 1-3 months (limited but doable)", value: "1_3_months", tags: ["limited_prep"] },
            { icon: "🚨", text: "Baby arrives in less than 1 month (urgent)", value: "under_1_month", tags: ["urgent_prep"] }
          ]
        },
        {
          label: "Baby Already Home",
          answers: [
            { icon: "👶", text: "Baby already home (0-3 months old) - immediate management", value: "baby_home_infant", tags: ["no_prep"] },
            { icon: "🚼", text: "Baby is older (3-12 months) - mobile, different challenges", value: "baby_mobile", tags: ["crawling"] },
            { icon: "🧒", text: "Toddler stage (1-3 years) - very active", value: "toddler", tags: ["walking"] }
          ]
        }
      ]
    },

    {
      id: "q2_cat_personality",
      phase: "timeline",
      icon: "🐱",
      title: "Describe your cat's current personality",
      subtitle: "Baseline temperament predicts adjustment",
      required: true,
      answerGroups: [
        {
          label: "Confident/Social",
          answers: [
            { icon: "😊", text: "Very confident & social - greets visitors, loves everyone", value: "very_confident", tags: ["easy"] },
            { icon: "🙂", text: "Friendly but cautious - warms up eventually", value: "friendly_cautious", tags: ["moderate"] }
          ]
        },
        {
          label: "Anxious/Fearful",
          answers: [
            { icon: "😰", text: "Anxious/fearful - hides from strangers, skittish", value: "anxious", tags: ["challenging"] }
          ]
        },
        {
          label: "High Risk",
          answers: [
            { icon: "⚠️", text: "Territorial/aggressive - doesn't like change", value: "territorial", tags: ["high_risk"] },
            { icon: "👶", text: "Tolerant of children - positive interactions before", value: "child_tolerant", tags: ["good"] },
            { icon: "❓", text: "Never around children - unknown reaction", value: "no_exposure", tags: ["unknown"] },
            { icon: "❌", text: "Dislikes children - hissed, avoided, swatted kids", value: "child_aggressive", tags: ["very_high_risk"] }
          ]
        }
      ]
    },

    {
      id: "q3_baby_exposure",
      phase: "timeline",
      icon: "👶",
      title: "Has your cat been exposed to baby-related stimuli?",
      subtitle: "Prior exposure helps adjustment",
      required: true,
      answerGroups: [
        {
          label: "No or Minimal Exposure",
          answers: [
            { icon: "❌", text: "No exposure - never around babies", value: "no_exposure", tags: ["needs_desens"] },
            { icon: "🤏", text: "Minimal - brief encounters at friends' homes", value: "minimal", tags: ["some"] }
          ]
        },
        {
          label: "Some Exposure",
          answers: [
            { icon: "👍", text: "Some - visited homes with babies occasionally", value: "some_exposure", tags: ["moderate"] },
            { icon: "🎵", text: "Started desensitization - playing sounds, brought items", value: "desensitization_started", tags: ["prepared"] }
          ]
        },
        {
          label: "Good Exposure",
          answers: [
            { icon: "👨‍👩‍👧", text: "Lives with children already - has siblings/kids in home", value: "lives_with_kids", tags: ["experienced"] },
            { icon: "✅", text: "Raised around children - comfortable with kids", value: "raised_with_kids", tags: ["ideal"] }
          ]
        }
      ]
    },

    {
      id: "q4_stress_level",
      phase: "situation",
      icon: "😰",
      title: "How stressed is your cat currently?",
      subtitle: "Adding baby to stressed cat = harder",
      required: true,
      answerGroups: [
        {
          label: "Calm",
          answers: [
            { icon: "😌", text: "Very relaxed - no stressors, happy cat", value: "relaxed", tags: ["good"] }
          ]
        },
        {
          label: "Some Stress",
          answers: [
            { icon: "😐", text: "Some stress - normal life stress", value: "some_stress", tags: ["okay"] },
            { icon: "😰", text: "Moderately stressed - recent changes, some anxiety", value: "moderately_stressed", tags: ["concerning"] }
          ]
        },
        {
          label: "High Stress",
          answers: [
            { icon: "😖", text: "Highly stressed - multiple stressors, anxiety behaviors", value: "highly_stressed", tags: ["challenging"] },
            { icon: "🏥", text: "Medical issues - illness, pain adding to stress", value: "medical_issues", flag: "vet-required", tags: ["medical"] },
            { icon: "🔄", text: "Recent major change - moved, lost companion, new pet", value: "recent_change", tags: ["compounding"] }
          ]
        }
      ]
    },

    {
      id: "q5_living_space",
      phase: "situation",
      icon: "🏠",
      title: "What's your living situation?",
      subtitle: "Space affects ability to give cat refuge",
      required: true,
      answerGroups: [
        {
          label: "Limited Space (Harder)",
          answers: [
            { icon: "🏢", text: "Studio/1 bedroom - limited space", value: "studio", tags: ["challenging"] },
            { icon: "📐", text: "Small apartment with open floor plan", value: "small_open", tags: ["difficult"] }
          ]
        },
        {
          label: "Good Space",
          answers: [
            { icon: "🏠", text: "2 bedroom - baby in one room, cat can have space", value: "2_bedroom", tags: ["okay"] },
            { icon: "🏡", text: "3+ bedrooms - plenty of space for cat retreat", value: "3_plus_bedroom", tags: ["ideal"] },
            { icon: "🏢", text: "Multi-level home - can dedicate floor/area to cat", value: "multi_level", tags: ["great"] }
          ]
        }
      ]
    },

    {
      id: "q6_cat_sleep_location",
      phase: "situation",
      icon: "😴",
      title: "Where does your cat sleep currently?",
      subtitle: "May need to change before baby",
      required: true,
      answerGroups: [
        {
          label: "In Your Bedroom",
          answers: [
            { icon: "🛏️", text: "In your bedroom - on your bed", value: "on_bed", tags: ["needs_change"] },
            { icon: "🐱", text: "In your bedroom - own bed/cat tree", value: "bedroom_not_bed", tags: ["may_need_change"] },
            { icon: "🚪", text: "With you in bed and won't tolerate closed door", value: "bed_no_door", tags: ["difficult_change"] }
          ]
        },
        {
          label: "Separate/Flexible",
          answers: [
            { icon: "🏠", text: "In another room - already separate", value: "separate_room", tags: ["good"] },
            { icon: "🌙", text: "Free to roam - sleeps in various spots", value: "free_roam", tags: ["flexible"] }
          ]
        }
      ]
    },

    {
      id: "q7_resources_location",
      phase: "resources",
      icon: "📦",
      title: "Where are cat's litter box & food located?",
      subtitle: "May need to move before baby",
      required: true,
      answerGroups: [
        {
          label: "MUST Relocate",
          answers: [
            { icon: "🚨", text: "In nursery/baby's room", value: "in_nursery", flag: "emergency", tags: ["urgent_move"] },
            { icon: "⚠️", text: "Near where baby items will be", value: "near_baby_area", tags: ["should_move"] }
          ]
        },
        {
          label: "Good Locations",
          answers: [
            { icon: "✅", text: "In separate area from baby zones", value: "separate_area", tags: ["good"] },
            { icon: "👍", text: "Multiple locations throughout home", value: "multiple_locations", tags: ["ideal"] }
          ]
        },
        {
          label: "May Need Change",
          answers: [
            { icon: "🛏️", text: "In parents' bedroom (if baby co-sleeping)", value: "parents_bedroom", tags: ["evaluate"] }
          ]
        }
      ]
    },

    {
      id: "q8_support_system",
      phase: "resources",
      icon: "👥",
      title: "What support do you have?",
      subtitle: "Newborn + cat management needs help",
      required: true,
      answerGroups: [
        {
          label: "Good Support",
          answers: [
            { icon: "👫", text: "Partner/spouse - sharing baby + cat care", value: "partner", tags: ["ideal"] },
            { icon: "👨‍👩‍👧", text: "Family nearby - can help with cat", value: "family_nearby", tags: ["helpful"] },
            { icon: "💼", text: "Hired help - baby nurse, postpartum doula", value: "hired_help", tags: ["support"] },
            { icon: "🤝", text: "Friends willing to help", value: "friends", tags: ["some_support"] }
          ]
        },
        {
          label: "Limited Support",
          answers: [
            { icon: "👤", text: "Single parent - managing alone", value: "single_parent", tags: ["challenging"] },
            { icon: "😔", text: "No support - just me", value: "no_support", tags: ["very_challenging"] }
          ]
        }
      ]
    },

    {
      id: "q9_biggest_concern",
      phase: "resources",
      icon: "⚠️",
      title: "What are you most worried about?",
      subtitle: "Helps prioritize interventions",
      required: true,
      answerGroups: [
        {
          label: "Safety Concerns",
          answers: [
            { icon: "😾", text: "Cat will hurt baby - scratching, biting, aggression", value: "hurt_baby", tags: ["safety"] }
          ]
        },
        {
          label: "Cat Wellbeing Concerns",
          answers: [
            { icon: "😰", text: "Cat will be traumatized/stressed", value: "cat_stressed", tags: ["wellbeing"] },
            { icon: "😔", text: "Won't have time for cat - guilt", value: "no_time", tags: ["attention"] },
            { icon: "😤", text: "Cat will be jealous - acting out", value: "jealousy", tags: ["behavior"] }
          ]
        },
        {
          label: "Logistics",
          answers: [
            { icon: "💦", text: "Cat will eliminate on baby items", value: "elimination", tags: ["logistics"] },
            { icon: "🔄", text: "Multiple concerns - all of the above", value: "multiple", tags: ["comprehensive"] },
            { icon: "😊", text: "Not too worried - want to do it right", value: "not_worried", tags: ["preventive"] }
          ]
        }
      ]
    }
  ],

  getSolution: function(answers) {
    const timeline = answers.q1_timeline;
    const personality = answers.q2_cat_personality;
    const stress = answers.q4_stress_level;

    // PRIORITY 1: Child-aggressive cat (HIGH RISK)
    if (personality === "child_aggressive") {
      return "high_risk_cat";
    }

    // PRIORITY 2: Already highly stressed cat
    if (["highly_stressed", "medical_issues", "recent_change"].includes(stress)) {
      return "stressed_cat_baby";
    }

    // PRIORITY 3: Mobile baby/toddler
    if (["baby_mobile", "toddler"].includes(timeline)) {
      return "mobile_baby_management";
    }

    // PRIORITY 4: Baby already home
    if (timeline === "baby_home_infant") {
      return "baby_already_home";
    }

    // PRIORITY 5: Urgent prep (< 1 month)
    if (timeline === "under_1_month") {
      return "urgent_preparation";
    }

    // PRIORITY 6: Good prep time (1+ months)
    if (["1_3_months", "3_6_months", "6_plus_months"].includes(timeline)) {
      return "pre_baby_preparation";
    }

    // Default
    return "pre_baby_preparation";
  },

  shouldShowQuestion: function(question, answers) {
    if (!question.show_if) return true;
    return question.show_if(answers);
  }
};
