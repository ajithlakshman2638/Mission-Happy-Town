/* ==========================================================
   content.js - the signed-off Level 1 Life Skills EOS questions.
   Source: Google Sheet "LS_EOS POC Y2", tab L1, EoS rows.
   Do NOT edit wording or keys here without content QC.
   PROVISIONAL until confirmed: lo, bloom, difficulty, weights, bands
   (these are not in the sheet; they follow the Level 2 package).
   correct = positions in options, counting from 0.
   match-pairs: correct[i] is the option that leftItems[i] belongs to.
   ========================================================== */
window.CONTENT = {
  "schema": "ulipsu.eos-content.v1",
  "eosId": "EOS_L1_LS",
  "packageId": "EOS_L1_LS_v1.0.0",
  "title": "Level 1 · Life Skills EOS",
  "level": 1,
  "theme": "LS",
  "themeName": "Life Skills",
  "version": "1.0.0",
  "estimatedMinutes": 25,
  "scoringConfig": {
    "weightsByThinkingLevel": {
      "Recall/Understand": 4,
      "Application": 6,
      "HOTS": 10
    },
    "maxPerIlm": 20,
    "maxRankPoints": 120,
    "bands": [
      {
        "minPercent": 85,
        "band": "Gold",
        "title": "Master Pathfinder",
        "cssClass": "band-gold"
      },
      {
        "minPercent": 70,
        "band": "Silver",
        "title": "Skill Navigator",
        "cssClass": "band-silver"
      },
      {
        "minPercent": 50,
        "band": "Bronze",
        "title": "Rising Explorer",
        "cssClass": "band-bronze"
      },
      {
        "minPercent": 0,
        "band": "Explorer",
        "title": "Curious Explorer",
        "cssClass": "band-explorer"
      }
    ]
  },
  "ilms": [
    {
      "code": "L1LS09",
      "name": "Daily Dash: Personal Responsibility"
    },
    {
      "code": "L1LS10",
      "name": "Nourish to Flourish: How Nutrition and Sleep Habits Work Together"
    },
    {
      "code": "L1LS11",
      "name": "Goal-den Steps: Charting Clear Paths"
    },
    {
      "code": "L1LS12",
      "name": "Understanding Self-Awareness: Seeing Ourselves and Others"
    },
    {
      "code": "L1LS13",
      "name": "Mastering Emotions: Strengthening Self-Awareness and Regulation"
    },
    {
      "code": "L1LS14",
      "name": "Be the Change: Cultivating Social Responsibility"
    }
  ],
  "questions": [
    {
      "qid": "L1-LS-001",
      "number": 1,
      "ilmCode": "L1LS09",
      "ilmName": "Daily Dash: Personal Responsibility",
      "lo": "LS.L1.09.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "mcq-single",
      "lockOptionOrder": true,
      "scenario": "Adele, an 8-year-old girl, wants to help more at home and manage her daily tasks better.",
      "stem": "Which of these is the most suitable task for Adele to do?",
      "options": [
        "Fix the leaking tap in the kitchen",
        "Water the plants in the garden",
        "Go to the market and buy vegetables"
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L1-LS-002",
      "number": 2,
      "ilmCode": "L1LS09",
      "ilmName": "Daily Dash: Personal Responsibility",
      "lo": "LS.L1.09.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Adele, an 8-year-old girl, wants to help more at home and manage her daily tasks better.",
      "stem": "If Adele is choosing a task for herself, what should she consider first?",
      "options": [
        "Whether she is able to do the task by herself",
        "Whether her friends are also doing the same task",
        "Whether the task takes the least amount of time"
      ],
      "correct": [
        0
      ]
    },
    {
      "qid": "L1-LS-003",
      "number": 3,
      "ilmCode": "L1LS09",
      "ilmName": "Daily Dash: Personal Responsibility",
      "lo": "LS.L1.09.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Adele, an 8-year-old girl, wants to help more at home and manage her daily tasks better.",
      "stem": "What task should Adele pick first when she has many things to do but is unsure where to start?",
      "options": [
        "Start with the task she likes the most at that moment",
        "Start with a small task she can finish on her own",
        "Start with the task she feels is easiest to do"
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L1-LS-004",
      "number": 4,
      "ilmCode": "L1LS10",
      "ilmName": "Nourish to Flourish: How Nutrition and Sleep Habits Work Together",
      "lo": "LS.L1.10.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Aaron eats a balanced meal, drinks water throughout the day, and sleeps by 9 PM every night.",
      "stem": "Why are balanced meals important for Aaron?",
      "options": [
        "They replace the need for sleep and rest.",
        "They help him stay healthy and fight sickness.",
        "They give his body the energy to play."
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L1-LS-005",
      "number": 5,
      "ilmCode": "L1LS10",
      "ilmName": "Nourish to Flourish: How Nutrition and Sleep Habits Work Together",
      "lo": "LS.L1.10.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "sequence",
      "lockOptionOrder": false,
      "scenario": "Aaron eats a balanced meal, drinks water throughout the day, and sleeps by 9 PM every night.",
      "stem": "Arrange Aaron’s daily routine in the correct order.",
      "options": [
        "Have a light meal in the evening",
        "Eat a balanced breakfast before school",
        "Sleep on time to let the body recover",
        "Drink water regularly throughout the day"
      ],
      "correct": [
        1,
        3,
        0,
        2
      ]
    },
    {
      "qid": "L1-LS-006",
      "number": 6,
      "ilmCode": "L1LS10",
      "ilmName": "Nourish to Flourish: How Nutrition and Sleep Habits Work Together",
      "lo": "LS.L1.10.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-multiple",
      "requiredCount": 2,
      "lockOptionOrder": false,
      "scenario": "Aaron eats a balanced meal, drinks water throughout the day, and sleeps by 9 PM every night.",
      "stem": "Which TWO habits most likely explain why Aaron performs better in school?",
      "options": [
        "He hydrates to keep his body active throughout the day.",
        "He avoids all snacks to maintain a strict diet.",
        "He sleeps enough to help his body recover.",
        "He eats only fruits and skips grains to stay light."
      ],
      "correct": [
        0,
        2
      ]
    },
    {
      "qid": "L1-LS-007",
      "number": 7,
      "ilmCode": "L1LS11",
      "ilmName": "Goal-den Steps: Charting Clear Paths",
      "lo": "LS.L1.11.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Sam decides he wants to learn to swim before the school summer break.",
      "stem": "What has Sam set for himself by deciding to learn to swim?",
      "options": [
        "A wish",
        "A goal",
        "A hobby"
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L1-LS-008",
      "number": 8,
      "ilmCode": "L1LS11",
      "ilmName": "Goal-den Steps: Charting Clear Paths",
      "lo": "LS.L1.11.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Sam decides he wants to learn to swim before the school summer break.",
      "stem": "Which two 5W1H elements does Sam include when he plans to practise at the pool every evening after school?",
      "options": [
        "What and Why",
        "How and Who",
        "Where and When"
      ],
      "correct": [
        2
      ]
    },
    {
      "qid": "L1-LS-009",
      "number": 9,
      "ilmCode": "L1LS11",
      "ilmName": "Goal-den Steps: Charting Clear Paths",
      "lo": "LS.L1.11.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Sam decides he wants to learn to swim before the school summer break.",
      "stem": "What is Sam most likely missing if he is following the 5W1H plan and still not seeing improvement?",
      "options": [
        "A reason for why swimming matters to him",
        "A deadline for when he wants to finish",
        "A set of steps to break his goal down"
      ],
      "correct": [
        2
      ]
    },
    {
      "qid": "L1-LS-010",
      "number": 10,
      "ilmCode": "L1LS12",
      "ilmName": "Understanding Self-Awareness: Seeing Ourselves and Others",
      "lo": "LS.L1.12.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Noah is curious, loves solving puzzles, and recently joined his school’s science club.",
      "stem": "What does Noah’s curiosity best describe?",
      "options": [
        "A personality trait",
        "A cultural tradition",
        "A social connection"
      ],
      "correct": [
        0
      ]
    },
    {
      "qid": "L1-LS-011",
      "number": 11,
      "ilmCode": "L1LS12",
      "ilmName": "Understanding Self-Awareness: Seeing Ourselves and Others",
      "lo": "LS.L1.12.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Noah is curious, loves solving puzzles, and recently joined his school’s science club.",
      "stem": "Why would Noah feel confident while working in the science club?",
      "options": [
        "Because the group shapes all his thoughts and actions",
        "Because his interests don’t match with that of the group",
        "Because his skills support his role in the group"
      ],
      "correct": [
        2
      ]
    },
    {
      "qid": "L1-LS-012",
      "number": 12,
      "ilmCode": "L1LS12",
      "ilmName": "Understanding Self-Awareness: Seeing Ourselves and Others",
      "lo": "LS.L1.12.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Noah is curious, loves solving puzzles, and recently joined his school’s science club.",
      "stem": "How do Noah’s puzzle-solving skills influence his role in the science club?",
      "options": [
        "They become stronger through social interaction.",
        "They shape how he contributes to the group.",
        "They become part of the club’s social identity."
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L1-LS-013",
      "number": 13,
      "ilmCode": "L1LS13",
      "ilmName": "Mastering Emotions: Strengthening Self-Awareness and Regulation",
      "lo": "LS.L1.13.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Nayla forgets her lunch at home, and her classmate Dahlia quietly shares hers without being asked.",
      "stem": "What emotion is Nayla most likely feeling?",
      "options": [
        "Pride - happy about something she achieved",
        "Gratitude - happily surprised by Dahlia’s kindness",
        "Love - feeling deeply connected to Dahlia"
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L1-LS-014",
      "number": 14,
      "ilmCode": "L1LS13",
      "ilmName": "Mastering Emotions: Strengthening Self-Awareness and Regulation",
      "lo": "LS.L1.13.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "match-pairs",
      "lockOptionOrder": false,
      "scenario": "Nayla forgets her lunch at home, and her classmate Dahlia quietly shares hers without being asked.",
      "stem": "Drag and drop the correct step under each emotion mapping label for Nayla’s situation.",
      "leftItems": [
        "Dahlia sharing her lunch without being asked",
        "Sense warmth and happy surprise at Dahlia’s kindness",
        "Her chest feels light, and she is smiling",
        "‘Someone cared for me without being asked’",
        "Say thank you and return the kindness"
      ],
      "options": [
        "Emotion",
        "Trigger",
        "Body Reaction",
        "Thoughts",
        "What You Can Do"
      ],
      "correct": [
        1,
        0,
        2,
        3,
        4
      ]
    },
    {
      "qid": "L1-LS-015",
      "number": 15,
      "ilmCode": "L1LS13",
      "ilmName": "Mastering Emotions: Strengthening Self-Awareness and Regulation",
      "lo": "LS.L1.13.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Nayla forgets her lunch at home, and her classmate Dahlia quietly shares hers without being asked.",
      "stem": "Which option best shows how Nayla should use emotion mapping here?",
      "options": [
        "Notice help, feel grateful, and choose to return the kindness",
        "Notice help, feel grateful, and choose to stay quiet",
        "Notice help, feel proud, and choose to thank Dahlia"
      ],
      "correct": [
        0
      ]
    },
    {
      "qid": "L1-LS-016",
      "number": 16,
      "ilmCode": "L1LS14",
      "ilmName": "Be the Change: Cultivating Social Responsibility",
      "lo": "LS.L1.14.1",
      "bloom": "Understand",
      "thinkingLevel": "Recall/Understand",
      "difficulty": "Easy",
      "type": "mcq-single",
      "lockOptionOrder": true,
      "scenario": "Ralph finds the school library messy and some books damaged, but feels it is the librarian’s job to fix.",
      "stem": "Mark if the following statement is true or false. “Taking care of shared spaces like libraries is only the librarian’s job.”",
      "options": [
        "True",
        "False"
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L1-LS-017",
      "number": 17,
      "ilmCode": "L1LS14",
      "ilmName": "Be the Change: Cultivating Social Responsibility",
      "lo": "LS.L1.14.2",
      "bloom": "Apply",
      "thinkingLevel": "Application",
      "difficulty": "Medium",
      "type": "mcq-single",
      "lockOptionOrder": false,
      "scenario": "Ralph finds the school library messy and some books damaged, but feels it is the librarian’s job to fix.",
      "stem": "Drag and drop the correct answer to complete the sentence. “Ralph decides to help reorganise the library because ____.”",
      "options": [
        "the librarian asked him to do so.",
        "everyone is responsible for shared spaces.",
        "his class will be graded for keeping it clean."
      ],
      "correct": [
        1
      ]
    },
    {
      "qid": "L1-LS-018",
      "number": 18,
      "ilmCode": "L1LS14",
      "ilmName": "Be the Change: Cultivating Social Responsibility",
      "lo": "LS.L1.14.3",
      "bloom": "Evaluate",
      "thinkingLevel": "HOTS",
      "difficulty": "Hard",
      "type": "mcq-multiple",
      "requiredCount": 2,
      "lockOptionOrder": true,
      "scenario": "Ralph finds the school library messy and some books damaged, but feels it is the librarian’s job to fix.",
      "stem": "Which of Ralph’s actions best follow the steps to build a happy community? (Choose two)",
      "options": [
        "Suggesting that regular readers should maintain the library",
        "Inviting classmates to help sort and return books",
        "Reporting the damaged books to the librarian",
        "Asking his teacher to make library care a class rule"
      ],
      "correct": [
        1,
        2
      ]
    }
  ]
};
