/* ==========================================================
   story.js - The Little Life Champions: Mission Happy Town.
   Characters, milestones, dialogue, on-screen text and screen flow.
   Dialogue never reveals or hints at answers.
   ========================================================== */
(function () {
  'use strict';
  var App = window.App;

  /* Voice-over clips: Assets/Audio/VO/<clip id>.mp3. To re-record one, replace its file.
     An id that is not listed here is read by the browser's own voice. */
  App.RECORDED = [
    'opening_1', 'opening_2', 'opening_3', 'map_1', 'map_2', 'map_3', 'adele_in_1', 'adele_in_2', 'adele_out_1',
    'aaron_in_1', 'aaron_in_2', 'aaron_out_1', 'badge_1', 'badge_2', 'badge_3', 'sam_in_1', 'sam_in_2', 'sam_out_1',
    'noah_in_1', 'noah_in_2', 'noah_out_1', 'nayla_in_1', 'nayla_in_2', 'nayla_out_1', 'ralph_in_1', 'ralph_in_2',
    'ralph_out_1', 'finale_1', 'finale_2', 'finale_3', 'report', 'mission_01', 'mission_02', 'mission_03',
    'mission_04', 'mission_05', 'mission_06', 'mission_07', 'mission_08', 'mission_09', 'mission_10', 'mission_11',
    'mission_12', 'mission_13', 'mission_14', 'mission_15', 'mission_16', 'mission_17', 'mission_18'
  ];

  App.CHARS = {
    coordinator: { name: 'Coordinator', gender: 'female', pitch: 1.0, rate: 0.92, img: 'Characters/coordinator.png', scene: 'Scenes/gate.jpg', place: 'Town Gate' },
    adele:  { name: 'Adele', gender: 'female', pitch: 1.3, rate: 0.95, img: 'Characters/adele.png', scene: 'Scenes/house.jpg', place: 'Adele’s House', stall: 'Objects/stall_arch.png', stallName: 'Welcome arch' },
    aaron:  { name: 'Aaron', gender: 'male', pitch: 1.2, rate: 0.97, img: 'Characters/aaron.png', scene: 'Scenes/kitchen.jpg', place: 'Aaron’s Home', stall: 'Objects/stall_drum.png', stallName: 'Parade drum' },
    sam:    { name: 'Sam', gender: 'male', pitch: 1.25, rate: 0.97, img: 'Characters/sam.png', scene: 'Scenes/pool.jpg', place: 'Swimming Pool', stall: 'Objects/stall_splash.png', stallName: 'Splash stall' },
    noah:   { name: 'Noah', gender: 'male', pitch: 1.15, rate: 0.95, img: 'Characters/noah.png', scene: 'Scenes/learning_lab.jpg', place: 'Science Club', stall: 'Objects/stall_puzzle.png', stallName: 'Puzzle booth' },
    nayla:  { name: 'Nayla', gender: 'female', pitch: 1.25, rate: 0.93, img: 'Characters/nayla.png', scene: 'Scenes/lunch.jpg', place: 'Lunch Area', stall: 'Objects/stall_picnic.png', stallName: 'Picnic stall' },
    ralph:  { name: 'Ralph', gender: 'male', pitch: 1.2, rate: 0.97, img: 'Characters/ralph.png', scene: 'Scenes/media_centre.jpg', place: 'School Library', stall: 'Objects/stall_story.png', stallName: 'Story tent' }
  };

  App.ZONES = [
    { n: 1, name: 'Healthy Home', place: 'Family street', badge: 'Responsibility Badge', chars: ['adele', 'aaron'], x: 17, y: 50 },
    { n: 2, name: 'Talent Academy', place: 'Pool and science club', badge: 'Growth Badge', chars: ['sam', 'noah'], x: 50, y: 46 },
    { n: 3, name: 'Kindness Corner', place: 'Lunch area and library', badge: 'Kindness Badge', chars: ['nayla', 'ralph'], x: 83, y: 50 }
  ];

  /* One entry per question. say = friend's line, ask = on-screen question, guide = what to do. */
  App.MISSIONS = [
    {
      "title": "Household Helper",
      "short": "Household",
      "char": "adele",
      "cta": "Hang Job Card",
      "say": "I want to help more at home!",
      "ask": "Which task is the most suitable for Adele?",
      "guide": "Tap ONE place in the house."
    },
    {
      "title": "Thought Balloons",
      "short": "Balloons",
      "char": "adele",
      "cta": "Think First!",
      "say": "There are so many tasks I could choose!",
      "ask": "What should Adele consider first when she chooses a task?",
      "guide": "Catch ONE balloon and tie it to Adele’s hand."
    },
    {
      "title": "Start Line",
      "short": "Start Line",
      "char": "adele",
      "cta": "Ready, Set, Go!",
      "say": "I have lots to do. Where do I start?",
      "ask": "Which task should Adele pick first?",
      "guide": "Move Adele to ONE start flag."
    },
    {
      "title": "Healthy Power Station",
      "short": "Power",
      "char": "aaron",
      "cta": "Power On",
      "say": "I eat a balanced meal every day.",
      "ask": "Why are balanced meals important for Aaron?",
      "guide": "Plug the meal cable into ONE panel."
    },
    {
      "title": "Build Aaron’s Day",
      "short": "Aaron’s Day",
      "char": "aaron",
      "cta": "Start the Train",
      "say": "Help me put my day in order!",
      "ask": "What is the correct order of Aaron’s day?",
      "guide": "Hook the carriages onto places 1 to 4."
    },
    {
      "title": "Habit Star Chart",
      "short": "Star Chart",
      "char": "aaron",
      "cta": "Finish Chart",
      "say": "I’m doing better in school now!",
      "ask": "Which TWO habits most likely explain why?",
      "guide": "Stick TWO habit stickers on the chart."
    },
    {
      "title": "Dream Shelf",
      "short": "Dream Shelf",
      "char": "sam",
      "cta": "Keep It Here",
      "say": "I’ve decided to learn to swim before the summer break!",
      "ask": "What has Sam set for himself?",
      "guide": "Put Sam’s note in ONE container."
    },
    {
      "title": "Planner Dial",
      "short": "Dial",
      "char": "sam",
      "cta": "Set the Dial",
      "say": "I’ll practise at the pool every evening after school.",
      "ask": "Which two 5W1H parts are in Sam’s plan?",
      "guide": "Turn the dial to ONE pair."
    },
    {
      "title": "Lane Repair",
      "short": "Lane Repair",
      "char": "sam",
      "cta": "Fix the Lane",
      "say": "I’m following my 5W1H plan, but I’m not getting better.",
      "ask": "What is Sam most likely missing?",
      "guide": "Fit ONE float into the gap in the lane."
    },
    {
      "title": "Club Card Machine",
      "short": "Club Card",
      "char": "noah",
      "cta": "Print Card",
      "say": "I’m curious about how everything works!",
      "ask": "What does Noah’s curiosity best describe?",
      "guide": "Pull ONE lever to print the card."
    },
    {
      "title": "Missing Piece",
      "short": "Missing Piece",
      "char": "noah",
      "cta": "Complete Puzzle",
      "say": "I feel good working with my science club.",
      "ask": "Why would Noah feel confident in the science club?",
      "guide": "Fit ONE puzzle piece into Noah’s picture."
    },
    {
      "title": "Robot Gear",
      "short": "Robot Gear",
      "char": "noah",
      "cta": "Start Robot",
      "say": "I love solving puzzles, and our club is building a robot!",
      "ask": "How do Noah’s puzzle-solving skills influence his role in the club?",
      "guide": "Put ONE gear into the robot."
    },
    {
      "title": "Emotion Mirror",
      "short": "Mirror",
      "char": "nayla",
      "cta": "Show Feeling",
      "say": "I forgot my lunch. Dahlia shared hers, and I didn’t even ask!",
      "ask": "What emotion is Nayla most likely feeling?",
      "guide": "Hold up ONE mirror for Nayla."
    },
    {
      "title": "Connect the Feelings",
      "short": "Feelings",
      "char": "nayla",
      "cta": "Light Up Map",
      "say": "Help me make my emotion map.",
      "ask": "Which card goes with each part of Nayla’s emotion map?",
      "guide": "Place all FIVE cards on the map."
    },
    {
      "title": "Kindness Comic",
      "short": "Comic",
      "char": "nayla",
      "cta": "Print Comic",
      "say": "Now I can use my emotion map!",
      "ask": "Which comic best shows how Nayla should use emotion mapping here?",
      "guide": "Put ONE comic strip on the page."
    },
    {
      "title": "Book Return",
      "short": "Book Return",
      "char": "ralph",
      "cta": "Return Book",
      "say": "Isn’t this the librarian’s job?",
      "ask": "“Taking care of shared spaces like libraries is only the librarian’s job.” Is this true or false?",
      "guide": "Drop the book into ONE return slot."
    },
    {
      "title": "Ralph’s Promise",
      "short": "Promise",
      "char": "ralph",
      "cta": "Read Aloud",
      "say": "I’ve decided to help reorganise the library!",
      "ask": "Why does Ralph help? Complete his sentence.",
      "guide": "Place ONE ribbon in the pop-up book."
    },
    {
      "title": "Library Rescue",
      "short": "Rescue",
      "char": "ralph",
      "cta": "Start the Rescue",
      "say": "Let’s make a library rescue plan!",
      "ask": "Which TWO actions best follow the steps to build a happy community?",
      "guide": "Place TWO helper badges in the library."
    }
  ];

  App.DIALOGUE = {
    "opening": {
      "who": "coordinator",
      "lines": [
        "Welcome to Happy Town! Our Friendship Festival starts today, but the gate is still locked.",
        "Six friends are getting the festival ready. Each one needs your help first.",
        "Take this Life Champion Passport. Visit 3 places, collect 3 badges and open the gate!"
      ]
    },
    "map": {
      "who": "coordinator",
      "lines": [
        "First stop: Healthy Home! Adele and Aaron are waiting for you.",
        "Next stop: Talent Academy! Sam and Noah need you.",
        "Last stop: Kindness Corner! Nayla and Ralph are there."
      ]
    },
    "adele_in": {
      "who": "adele",
      "lines": [
        "Hi, Champion! I’m Adele, and I’m eight. I want to help more at home.",
        "I want to manage my daily tasks better too. Then I can put up the welcome arch!"
      ]
    },
    "adele_out": {
      "who": "adele",
      "lines": [
        "Thank you, Champion! I’m off to put up the arch. Aaron lives next door."
      ]
    },
    "aaron_in": {
      "who": "aaron",
      "lines": [
        "Hi, I’m Aaron! I eat a balanced meal, drink water all day and sleep by 9 every night.",
        "Today I’m playing the parade drum. Can we look at my day together first?"
      ]
    },
    "aaron_out": {
      "who": "aaron",
      "lines": [
        "Thanks, Champion! Now I’ll go and fetch my drum."
      ]
    },
    "badge": {
      "who": "coordinator",
      "lines": [
        "You finished all six Healthy Home missions. Here is your Responsibility Badge!",
        "You finished all six Talent Academy missions. Here is your Growth Badge!",
        "You finished all six Kindness Corner missions. Here is your Kindness Badge!"
      ]
    },
    "sam_in": {
      "who": "sam",
      "lines": [
        "Hey, Champion! I’m Sam. I want to learn to swim before the summer break.",
        "I’m running the splash stall today. Will you look at my swimming plan with me?"
      ]
    },
    "sam_out": {
      "who": "sam",
      "lines": [
        "Thanks, Champion! I’ll fill the splash stall. Noah is in the science club."
      ]
    },
    "noah_in": {
      "who": "noah",
      "lines": [
        "Hello! I’m Noah. I’m curious, I love puzzles, and I just joined the science club.",
        "I’m opening a puzzle booth today. Help me finish my club profile first!"
      ]
    },
    "noah_out": {
      "who": "noah",
      "lines": [
        "Thank you, Champion! My booth is nearly ready. See you at the festival!"
      ]
    },
    "nayla_in": {
      "who": "nayla",
      "lines": [
        "Hi, I’m Nayla. I forgot my lunch at home today.",
        "My classmate Dahlia quietly shared hers. Can you help me understand how I feel?"
      ]
    },
    "nayla_out": {
      "who": "nayla",
      "lines": [
        "Thanks, Champion! Dahlia and I will set up the picnic stall."
      ]
    },
    "ralph_in": {
      "who": "ralph",
      "lines": [
        "I’m Ralph. Look at our library! It’s messy, and some books are damaged.",
        "But fixing it is the librarian’s job… isn’t it?"
      ]
    },
    "ralph_out": {
      "who": "ralph",
      "lines": [
        "Thanks, Champion! I’ll open the story tent. Check your passport!"
      ]
    },
    "finale": {
      "who": "coordinator",
      "lines": [
        "Three badges! The gate is open, and the Friendship Festival can begin!",
        "All six friends are here. You completed all 18 missions, Little Life Champion!",
        "Be proud of how far you’ve come. Every step forward counts. Keep up the good work!"
      ]
    },
    "report": {
      "who": "coordinator",
      "lines": [
        "Here is your Champion’s Report. See all the skills you explored today!"
      ]
    }
  };
  App.DIALOGUE.finale.scene = 'Scenes/celebration.jpg';

  /* the screen flow */
  var F = [{ type: 'title' }, { type: 'dialog', id: 'opening' }];
  App.ZONES.forEach(function (z) {
    F.push({ type: 'map', zone: z.n });
    z.chars.forEach(function (c) {
      F.push({ type: 'dialog', id: c + '_in', zone: z.n });
      App.MISSIONS.forEach(function (m, qi) { if (m.char === c) F.push({ type: 'mission', q: qi, zone: z.n }); });
      F.push({ type: 'dialog', id: c + '_out', zone: z.n });
    });
    F.push({ type: 'badge', zone: z.n });
  });
  F.push({ type: 'dialog', id: 'finale' }, { type: 'trophy' }, { type: 'report' });
  App.FLOW = F;
})();
