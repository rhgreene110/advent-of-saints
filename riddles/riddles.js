/* Calendar type definition: December 2026 Riddle Calendar (served at /riddles/).
   Content only; behavior lives in riddles/app.js and shared/. */
(function (g) {
  g.CALENDAR_TYPES = g.CALENDAR_TYPES || {};
  g.CALENDAR_TYPES.riddles = {
    id: "riddles", title: "Riddle Calendar", subtitle: "December 2026 \u00B7 one riddle a day, thirty-one doors",
    year: 2026, month: 12, days: 31,
    tiers: [
      { id: "easy", label: "Easy", from: 1, to: 10, note: "Warm-ups" },
      { id: "medium", label: "Medium", from: 11, to: 20, note: "Watch for misdirection" },
      { id: "hard", label: "Hard", from: 21, to: 31, note: "Needs a second read" }
    ],
    greetings: [
      "Hi {to}! I found a calendar with one riddle a day for all of December. Think you can beat me on the hard ones? \u2014 {from}",
      "{to}, a December of riddles, one door a day. I dare you to get through the last week without peeking. \u2014 {from}",
      "Merry December, {to}! Here is a riddle calendar for us to groan at together. \u2014 {from}",
      "{to}, this one made me look twice. Open a door and tell me your answer. \u2014 {from}"
    ],
    riddles: [
 {
  "d": 1,
  "t": "Locked Out",
  "q": "I have keys but open no locks. I have space but no room. You can enter, but you can never go outside. What am I?",
  "h": "You are probably touching one right now.",
  "a": "A keyboard: it has keys, a space bar and an Enter key.",
  "k": [
   "keyboard"
  ]
 },
 {
  "d": 2,
  "t": "Clap Along",
  "q": "What has hands but can't clap?",
  "h": "It tells you when to open the next door.",
  "a": "A clock.",
  "k": [
   "clock",
   "watch"
  ]
 },
 {
  "d": 3,
  "t": "Drying Off",
  "q": "What gets wetter the more it dries?",
  "h": "Think of what you grab after a shower.",
  "a": "A towel.",
  "k": [
   "towel"
  ]
 },
 {
  "d": 4,
  "t": "Branch Office",
  "q": "I have branches but no trunk, no leaves and no fruit. You can deposit things with me. What am I?",
  "h": "Money supposedly grows here.",
  "a": "A bank.",
  "k": [
   "bank"
  ]
 },
 {
  "d": 5,
  "t": "Hands Off",
  "q": "What can you catch but never throw?",
  "h": "You do not want to catch one in December.",
  "a": "A cold.",
  "k": [
   "cold"
  ]
 },
 {
  "d": 6,
  "t": "Rainy Day",
  "q": "What goes up when the rain comes down?",
  "h": "You open it when the sky does.",
  "a": "An umbrella.",
  "k": [
   "umbrella"
  ]
 },
 {
  "d": 7,
  "t": "All Neck",
  "q": "I have a neck but no head, and a cap but no hair. What am I?",
  "h": "Pour something out of me.",
  "a": "A bottle.",
  "k": [
   "bottle"
  ]
 },
 {
  "d": 8,
  "t": "Tea Time",
  "q": "What begins with T, ends with T, and is full of T?",
  "h": "Pour carefully.",
  "a": "A teapot: it starts with T, ends with T, and holds tea.",
  "k": [
   "teapot",
   "tea pot"
  ]
 },
 {
  "d": 9,
  "t": "Crack It",
  "q": "What has to be broken before you can use it?",
  "h": "Breakfast.",
  "a": "An egg.",
  "k": [
   "egg"
  ]
 },
 {
  "d": 10,
  "t": "Burning Down",
  "q": "I am tall when I am young and short when I am old. What am I?",
  "h": "Light one on the Advent wreath.",
  "a": "A candle.",
  "k": [
   "candle"
  ]
 },
 {
  "d": 11,
  "t": "Runaway Sheep",
  "q": "A farmer has 17 sheep. All but 9 run away. How many sheep are left?",
  "h": "Read \"all but 9\" slowly.",
  "a": "9. \"All but 9\" means nine stayed behind.",
  "k": [
   "9",
   "nine"
  ]
 },
 {
  "d": 12,
  "t": "Short Months",
  "q": "Some months have 31 days and some have 30. How many months have 28 days?",
  "h": "Do not think about February alone.",
  "a": "All twelve. Every month has at least 28 days.",
  "k": [
   "all",
   "twelve",
   "12",
   "every"
  ]
 },
 {
  "d": 13,
  "t": "Border Crash",
  "q": "A plane crashes exactly on the border between the United States and Canada. Where do they bury the survivors?",
  "h": "Read the question word by word.",
  "a": "Nowhere. You don't bury survivors.",
  "k": [
   "survivors",
   "survivor",
   "bury",
   "buried",
   "nowhere",
   "alive"
  ]
 },
 {
  "d": 14,
  "t": "Spell Check",
  "q": "What word in the dictionary is always spelled incorrectly?",
  "h": "The answer is a word you already read in the question.",
  "a": "\"Incorrectly\".",
  "k": [
   "incorrectly",
   "incorrect"
  ]
 },
 {
  "d": 15,
  "t": "Pound for Pound",
  "q": "Which weighs more: a pound of feathers or a pound of bricks?",
  "h": "Check the units.",
  "a": "Neither. A pound is a pound, so they weigh the same.",
  "k": [
   "same",
   "neither",
   "equal",
   "equally",
   "both"
  ]
 },
 {
  "d": 16,
  "t": "The Fifth Daughter",
  "q": "Mary's father has five daughters: Nana, Nene, Nini and Nono. What is the fifth daughter's name?",
  "h": "Who is the question about?",
  "a": "Mary.",
  "k": [
   "mary"
  ]
 },
 {
  "d": 17,
  "t": "Pushing His Luck",
  "q": "A man pushes his car to a hotel, then tells the owner he's bankrupt. Why?",
  "h": "It is a game people fight over at family gatherings.",
  "a": "He is playing Monopoly.",
  "k": [
   "monopoly"
  ]
 },
 {
  "d": 18,
  "t": "Two Coins",
  "q": "I have two coins that add up to 30 cents. One of them is not a nickel. What are the coins?",
  "h": "\"One of them\" is not the same as \"neither of them\".",
  "a": "A quarter and a nickel. The quarter is the one that isn't a nickel.",
  "k": [
   "quarter"
  ]
 },
 {
  "d": 19,
  "t": "Photo Finish",
  "q": "You are in a race and you pass the person in second place. What place are you in now?",
  "h": "Where were you standing before?",
  "a": "Second place. You took over second, not first.",
  "k": [
   "second",
   "2nd",
   "2"
  ]
 },
 {
  "d": 20,
  "t": "The Rooster",
  "q": "A rooster lays an egg on the very peak of a pointed barn roof. Which way does the egg roll?",
  "h": "Who laid it?",
  "a": "Neither way. Roosters don't lay eggs.",
  "k": [
   "none",
   "neither",
   "nowhere",
   "no egg",
   "roosters dont",
   "rooster doesnt",
   "rooster cant",
   "doesnt lay",
   "dont lay",
   "cant lay",
   "not lay",
   "wont roll",
   "doesnt roll",
   "does not roll"
  ]
 },
 {
  "d": 21,
  "t": "Footsteps",
  "q": "The more of me you take, the more you leave behind. What am I?",
  "h": "Walk across fresh snow.",
  "a": "Footsteps.",
  "k": [
   "footsteps",
   "footstep",
   "steps",
   "step",
   "footprints",
   "footprint"
  ]
 },
 {
  "d": 22,
  "t": "Fragile",
  "q": "What is so fragile that saying its name breaks it?",
  "h": "Shhh.",
  "a": "Silence.",
  "k": [
   "silence",
   "quiet"
  ]
 },
 {
  "d": 23,
  "t": "The Portrait",
  "q": "A man looks at a portrait. Someone asks whose it is. He answers: \"Brothers and sisters I have none, but that man's father is my father's son.\" Whose portrait is it?",
  "h": "Work backward: who is \"my father's son\" when you have no brothers?",
  "a": "His own son. \"My father's son\" is himself, so that man's father is him.",
  "k": [
   "son",
   "his son",
   "my son"
  ]
 },
 {
  "d": 24,
  "t": "Heavy Going",
  "q": "Forward I am heavy. Backward I am not. What am I?",
  "h": "Spell it in reverse.",
  "a": "A ton. Backward it reads \"not\".",
  "k": [
   "ton",
   "a ton"
  ]
 },
 {
  "d": 25,
  "t": "No Lungs",
  "q": "I am not alive, but I grow. I have no lungs, but I need air. I have no mouth, but water kills me. What am I?",
  "h": "Something warm on a December night.",
  "a": "Fire.",
  "k": [
   "fire",
   "flame",
   "flames"
  ]
 },
 {
  "d": 26,
  "t": "Triple Double",
  "q": "What common English word has three double letters in a row?",
  "h": "Someone who keeps the ledgers.",
  "a": "Bookkeeper: oo, kk, ee.",
  "k": [
   "bookkeeper",
   "bookkeeping",
   "book keeper",
   "bookkeepers"
  ]
 },
 {
  "d": 27,
  "t": "The Empty Field",
  "q": "A man is found dead in the middle of an open field with an unopened package beside him. There is no building, no tree and no other tracks anywhere nearby. What was in the package?",
  "h": "How could a man end up in the middle of nowhere from above?",
  "a": "A parachute that failed to open.",
  "k": [
   "parachute",
   "chute"
  ]
 },
 {
  "d": 28,
  "t": "Silent Customer",
  "q": "The person who makes it sells it. The person who buys it never uses it. The person who uses it never knows they are using it. What is it?",
  "h": "Nobody ever reviews this purchase.",
  "a": "A coffin.",
  "k": [
   "coffin",
   "casket"
  ]
 },
 {
  "d": 29,
  "t": "Doctor, Doctor",
  "q": "Three doctors all say Robert is their brother. Robert says he has no brothers. Nobody is lying. How is that possible?",
  "h": "Does \"doctor\" tell you their gender?",
  "a": "The doctors are his sisters.",
  "k": [
   "sisters",
   "sister",
   "women",
   "woman",
   "female",
   "girls"
  ]
 },
 {
  "d": 30,
  "t": "Once, Twice, Never",
  "q": "What comes once in a year, twice in a week, and never in a day?",
  "h": "Look at the spelling of each word.",
  "a": "The letter E.",
  "k": [
   "e",
   "letter e",
   "the letter e"
  ]
 },
 {
  "d": 31,
  "t": "Midnight Promise",
  "q": "I am made on the last night of the year and usually broken by the middle of January. Nobody forces me, and I am owed to no one but myself. What am I?",
  "h": "What do you say tonight at midnight?",
  "a": "A New Year's resolution.",
  "k": [
   "resolution",
   "resolutions",
   "new years resolution"
  ]
 }
]
  };
})(window);
