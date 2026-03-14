// DECISION TREE - Separation Anxiety
// 7-8 questions with severity + household focus
// FINAL SOLVER #20

const DECISION_TREE = {
  phases: {
    severity: { icon: "😰", label: "Severity Assessment" },
    causes: { icon: "📋", label: "Causes & Context" },
    situational: { icon: "🏠", label: "Situational Factors" }
  },

  questions: [
    {
      id: "q1_severity",
      phase: "severity",
      icon: "😰",
      title: "How severe is your cat's reaction when you leave?",
      subtitle: "Severity determines treatment approach",
      required: true,
      answerGroups: [
        {
          label: "Severe (Needs Medication)",
          answers: [
            { icon: "🚨", text: "Extreme distress - self-harm, not eating for days, medical issues", value: "extreme", tags: ["severe", "medication_essential"] },
            { icon: "⚠️", text: "Severe distress - destructive, excessive vocalization, elimination", value: "severe", tags: ["severe", "medication_likely"] }
          ]
        },
        {
          label: "Moderate",
          answers: [
            { icon: "😰", text: "Moderate distress - follows constantly, cries when leaving, some destruction", value: "moderate", tags: ["moderate"] }
          ]
        },
        {
          label: "Mild/Normal",
          answers: [
            { icon: "😊", text: "Mild distress - meows when leaving but settles down", value: "mild", tags: ["mild"] },
            { icon: "✅", text: "Normal attachment - greets happily but fine when alone", value: "normal", tags: ["not_separation_anxiety"] }
          ]
        }
      ]
    },

    {
      id: "q2_symptoms",
      phase: "severity",
      icon: "📋",
      title: "What behaviors does your cat show?",
      subtitle: "Select ALL that apply — multiple symptoms indicate true separation anxiety",
      required: true,
      multiSelect: true,
      note: "True separation anxiety has multiple symptoms",
      answerGroups: [
        {
          label: "Distress Behaviors",
          answers: [
            { icon: "😿", text: "Excessive vocalization - crying, yowling when alone", value: "vocalization" },
            { icon: "💥", text: "Destructive behavior - scratching doors, destroying items", value: "destructive" },
            { icon: "💦", text: "Inappropriate elimination - only when you're gone", value: "elimination" }
          ]
        },
        {
          label: "Physical Symptoms",
          answers: [
            { icon: "😿", text: "Over-grooming - licks excessively when alone", value: "over_grooming" },
            { icon: "🍽️", text: "Not eating - refuses food when away", value: "not_eating" },
            { icon: "🤮", text: "Vomiting/diarrhea from stress when alone", value: "gi_stress" }
          ]
        },
        {
          label: "Attachment Behaviors",
          answers: [
            { icon: "👣", text: "Follows you obsessively - room to room, can't stand closed doors", value: "follows" },
            { icon: "🤗", text: "Hyper-attachment - must be touching you when home", value: "hyper_attached" }
          ]
        }
      ]
    },

    {
      id: "q3_time_tolerance",
      phase: "severity",
      icon: "⏰",
      title: "How long can your cat tolerate being alone?",
      subtitle: "Threshold helps determine severity",
      required: true,
      answerGroups: [
        {
          label: "Extreme (Minutes)",
          answers: [
            { icon: "🚨", text: "Cannot tolerate at all - distress in different room", value: "no_tolerance", tags: ["extreme"] },
            { icon: "⏱️", text: "Minutes only - can't handle 5-10 min", value: "minutes_only", tags: ["severe"] }
          ]
        },
        {
          label: "Severe (Hours)",
          answers: [
            { icon: "⏰", text: "30 min to 1 hour - okay briefly, then distress", value: "30_60_min", tags: ["severe"] },
            { icon: "🕐", text: "2-4 hours - manages short trips, struggles full day", value: "2_4_hours", tags: ["moderate"] }
          ]
        },
        {
          label: "Moderate (Workday Okay)",
          answers: [
            { icon: "🕓", text: "4-8 hours - tolerates workday, struggles longer", value: "4_8_hours", tags: ["manageable"] },
            { icon: "✅", text: "8+ hours - fine with full day, issues only overnight", value: "8_plus_hours", tags: ["mild"] }
          ]
        }
      ]
    },

    {
      id: "q4_timeline",
      phase: "causes",
      icon: "📅",
      title: "How long has your cat had separation anxiety?",
      subtitle: "Duration affects treatment timeline",
      required: true,
      answerGroups: [
        {
          label: "Chronic",
          answers: [
            { icon: "👶", text: "Always - since adoption/kittenhood", value: "always", tags: ["chronic"] },
            { icon: "📆", text: "Long-standing (6+ months to years)", value: "long_standing", tags: ["chronic"] }
          ]
        },
        {
          label: "Recent Onset",
          answers: [
            { icon: "🆕", text: "Recent (1-4 weeks) - sudden onset", value: "recent", tags: ["trigger_likely"] },
            { icon: "📈", text: "Gradual (1-3 months) - slowly worsening", value: "gradual", tags: ["progressive"] }
          ]
        },
        {
          label: "Event-Related",
          answers: [
            { icon: "🏢", text: "After COVID lockdown ending - return to work", value: "post_covid", tags: ["post_covid"] },
            { icon: "⚡", text: "After specific event - move, loss, schedule change", value: "after_event", tags: ["triggered"] }
          ]
        }
      ]
    },

    {
      id: "q5_background",
      phase: "causes",
      icon: "🐾",
      title: "What is your cat's history?",
      subtitle: "Background affects predisposition",
      required: true,
      answerGroups: [
        {
          label: "Higher Risk",
          answers: [
            { icon: "🍼", text: "Bottle-fed/orphan - hand-raised, extreme attachment", value: "bottle_fed", tags: ["highest_risk"] },
            { icon: "🏠", text: "Rehomed - lost previous family (abandonment trauma)", value: "rehomed", tags: ["high_risk"] },
            { icon: "💔", text: "Lost previous companion (pet or human)", value: "lost_companion", tags: ["grief_related"] }
          ]
        },
        {
          label: "Standard Risk",
          answers: [
            { icon: "🏛️", text: "Shelter rescue - institutional environment", value: "shelter", tags: ["moderate_risk"] },
            { icon: "🐱", text: "Adopted as adult - unknown background", value: "adopted_adult", tags: ["unknown"] },
            { icon: "🌾", text: "Stray - found as stray, unknown history", value: "stray", tags: ["unknown"] }
          ]
        },
        {
          label: "Lower Risk",
          answers: [
            { icon: "👶", text: "Raised with you from kitten - no known trauma", value: "raised_with_you", tags: ["low_risk"] }
          ]
        }
      ]
    },

    {
      id: "q6_household",
      phase: "causes",
      icon: "🏠",
      title: "Who lives in your home?",
      subtitle: "Household dynamics affect separation anxiety",
      required: true,
      answerGroups: [
        {
          label: "High Risk (Solo)",
          answers: [
            { icon: "👤", text: "Single person - cat alone when I'm gone", value: "single_person", tags: ["highest_risk"] }
          ]
        },
        {
          label: "Moderate Risk",
          answers: [
            { icon: "👥", text: "Two people - someone usually home", value: "couple", tags: ["lower_risk"] },
            { icon: "👨‍👩‍👧", text: "Family - multiple people, varied schedules", value: "family", tags: ["lower_risk"] }
          ]
        },
        {
          label: "Lower Risk (Companionship)",
          answers: [
            { icon: "🐈", text: "Other cats - has feline companionship", value: "other_cats", tags: ["companionship"] },
            { icon: "🐕", text: "Dog - has canine companionship", value: "dog", tags: ["companionship"] }
          ]
        },
        {
          label: "Recent Change",
          answers: [
            { icon: "💔", text: "Recently changed - someone moved out/died", value: "household_change", tags: ["trigger"] }
          ]
        }
      ]
    },

    {
      id: "q7_schedule",
      phase: "situational",
      icon: "📆",
      title: "What's your typical schedule?",
      subtitle: "Routine affects cat's adjustment",
      required: true,
      answerGroups: [
        {
          label: "Consistent (Good for Training)",
          answers: [
            { icon: "✅", text: "Consistent schedule - leave/return same times daily", value: "consistent", tags: ["predictable"] }
          ]
        },
        {
          label: "Variable or Changed",
          answers: [
            { icon: "🔄", text: "Variable schedule - different hours daily", value: "variable", tags: ["unpredictable"] },
            { icon: "🏡", text: "Mostly home - work from home, rarely gone", value: "mostly_home", tags: ["low_exposure"] },
            { icon: "⚡", text: "Recently changed - used to be home more, now gone more", value: "schedule_change", tags: ["trigger"] }
          ]
        },
        {
          label: "Challenging",
          answers: [
            { icon: "⏰", text: "Work long hours - gone 10+ hours daily", value: "long_hours", tags: ["challenging"] },
            { icon: "✈️", text: "Frequent travel - gone overnight often", value: "frequent_travel", tags: ["very_challenging"] }
          ]
        }
      ]
    },

    {
      id: "q8_interventions",
      phase: "situational",
      icon: "🛠️",
      title: "What have you already tried?",
      subtitle: "Helps determine next steps",
      required: false,
      answerGroups: [
        {
          label: "Nothing Yet",
          answers: [
            { icon: "🆕", text: "Nothing yet - just noticed issue", value: "nothing", tags: ["starting"] }
          ]
        },
        {
          label: "Tried Some Things",
          answers: [
            { icon: "🐈", text: "Getting second cat - didn't help or made worse", value: "second_cat_failed", tags: ["tried"] },
            { icon: "📺", text: "Leaving TV/radio on - no improvement", value: "tv_radio", tags: ["tried"] },
            { icon: "🎾", text: "Interactive toys/puzzles - cat ignores when alone", value: "toys", tags: ["tried"] },
            { icon: "🌸", text: "Calming aids (Feliway, supplements) - minimal effect", value: "calming_aids", tags: ["tried"] }
          ]
        },
        {
          label: "Tried Medication or Many Things",
          answers: [
            { icon: "💊", text: "Medication - currently on or tried medication", value: "medication", tags: ["medicated"] },
            { icon: "🔄", text: "Multiple things - tried many, nothing worked", value: "multiple_failed", tags: ["needs_professional"] }
          ]
        }
      ]
    }
  ],

  getSolution: function(answers) {
    const severity = answers.q1_severity;
    const timeline = answers.q4_timeline;
    const background = answers.q5_background;
    const household = answers.q6_household;

    // PRIORITY 1: Extreme/severe cases
    if (["extreme", "severe"].includes(severity)) {
      return "severe_separation_anxiety";
    }

    // PRIORITY 2: Post-COVID specific
    if (timeline === "post_covid") {
      return "post_covid_anxiety";
    }

    // PRIORITY 3: Bottle-fed/orphan kittens (highest risk background)
    if (background === "bottle_fed") {
      return "orphan_kitten_attachment";
    }

    // PRIORITY 4: Single person + no other pets (consider companionship)
    if (household === "single_person" && severity === "moderate") {
      return "second_cat_solution";
    }

    // PRIORITY 5: Moderate cases
    if (severity === "moderate") {
      return "moderate_separation_anxiety";
    }

    // PRIORITY 6: Mild cases
    if (severity === "mild") {
      return "mild_separation_anxiety";
    }

    // Default
    return "moderate_separation_anxiety";
  },

  shouldShowQuestion: function(question, answers) {
    if (!question.show_if) return true;
    return question.show_if(answers);
  }
};
