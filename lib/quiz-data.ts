export interface QuizOption {
  text: string
  value: string
}

export type MbtiAxis = 'EI' | 'SN' | 'TF' | 'JP'

export interface Question {
  id: number
  type: 'love_language' | 'mbti' | 'enneagram' | 'feedback'
  axis?: MbtiAxis
  pepeFile: string
  memeCaption: string
  question: string
  options: QuizOption[]
}

export const QUESTIONS: Question[] = [
  {
    id: 1,
    type: 'love_language',
    pepeFile: '/pepes/q1.png',
    memeCaption: 'SHIPPED. ACTUALLY SHIPPED. MARK THE DATE.',
    question: 'A massive project just wrapped. What makes it actually feel like a win?',
    options: [
      { text: "Your work gets featured in the company update or all-hands", value: 'REC' },
      { text: "Someone handles the messy post-launch cleanup without being asked", value: 'AOS' },
      { text: "Someone sends a specific, heartfelt message about your contribution", value: 'AFF' },
      { text: "You're immediately handed the next big thing with full trust", value: 'AUT' },
      { text: "The team decompresses together over a long lunch, no agenda", value: 'QT' },
    ],
  },
  {
    id: 2,
    type: 'feedback',
    pepeFile: '/pepes/q3.png',
    memeCaption: "YOU MESSED UP ON A HIGH-STAKES PROJECT.",
    question: "What feedback approach actually helps you bounce back?",
    options: [
      { text: "Honest and immediate. I'd rather know now than spiral discovering it later.", value: 'DIRECT' },
      { text: "Acknowledge what I did well too, so I don't shut down completely.", value: 'COMPASSIONATE' },
      { text: "Focus on the path forward, not relitigating what went wrong.", value: 'FORWARD' },
      { text: "Send a short note first, then give me time to process before we talk.", value: 'REFLECTIVE' },
    ],
  },
  {
    id: 3,
    type: 'feedback',
    pepeFile: '/pepes/q5.png',
    memeCaption: "YOUR MANAGER HAS CONSTRUCTIVE FEEDBACK FOR YOU.",
    question: "How do you actually want to receive it?",
    options: [
      { text: "Just say it. Don't soften the blow.", value: 'DIRECT' },
      { text: "Start with what's working, then the critique, end on a positive.", value: 'COMPASSIONATE' },
      { text: "Tell me what to do differently. Skip what went wrong.", value: 'FORWARD' },
      { text: "Send it in writing first so I can sit with it before we discuss.", value: 'REFLECTIVE' },
    ],
  },
  {
    id: 4,
    type: 'feedback',
    pepeFile: '/pepes/q7.png',
    memeCaption: "Feedback that doesn't start with 'great job but'",
    question: "Your own style of giving feedback is...",
    options: [
      { text: "Direct and unfiltered. People know exactly where they stand with me.", value: 'DIRECT' },
      { text: "Balanced. I always frame the critical with the positive.", value: 'COMPASSIONATE' },
      { text: "Forward-looking. I focus on what to fix, not what already broke.", value: 'FORWARD' },
      { text: "Considered. I send written context first, then we talk.", value: 'REFLECTIVE' },
    ],
  },
  {
    id: 5,
    type: 'love_language',
    pepeFile: '/pepes/q9.png',
    memeCaption: 'A TEAMMATE DID SOMETHING NICE UNPROMPTED. THIS IS NOT A DRILL.',
    question: 'A teammate goes above and beyond for you. What does it look like?',
    options: [
      { text: "They run interference so you can work without interruption", value: 'AUT' },
      { text: "They make time for you despite a packed calendar", value: 'QT' },
      { text: "They write an unprompted shoutout or glowing peer review", value: 'AFF' },
      { text: "They jump into your work and help unblock you without being asked", value: 'AOS' },
      { text: "They attribute credit to you in a visible way", value: 'REC' },
    ],
  },
  {
    id: 6,
    type: 'love_language',
    pepeFile: '/pepes/q11.png',
    memeCaption: "New hire. Full of hope. Let's keep it that way.",
    question: "When you're onboarding someone new, you instinctively...",
    options: [
      { text: "Block generous, unhurried time to build the relationship", value: 'QT' },
      { text: "Clear every obstacle you possibly can from their path", value: 'AOS' },
      { text: "Make sure their early wins are visible to the team", value: 'REC' },
      { text: "Tell them early and specifically what they're doing well", value: 'AFF' },
      { text: "Hand them real ownership from day one", value: 'AUT' },
    ],
  },
  {
    id: 7,
    type: 'love_language',
    pepeFile: '/pepes/q13.png',
    memeCaption: "YOU'VE BEEN WORKING ON THIS FOR WEEKS. HELLO??",
    question: "You've been deep on something for weeks. What would make it feel like it mattered?",
    options: [
      { text: "Someone telling you directly that it made a difference", value: 'AFF' },
      { text: "Being trusted to take it further with no additional oversight", value: 'AUT' },
      { text: "A real conversation with your team about the impact", value: 'QT' },
      { text: "It being referenced or credited in a broader context", value: 'REC' },
      { text: "Your work visibly reducing the burden on the people around you", value: 'AOS' },
    ],
  },
  {
    id: 8,
    type: 'feedback',
    pepeFile: '/pepes/q18.png',
    memeCaption: "THE FASTEST WAY TO LOSE YOUR TRUST IS...",
    question: "Pick the worst offender.",
    options: [
      { text: "Sugarcoating. Don't dance around the real issue.", value: 'DIRECT' },
      { text: "Pure criticism with no acknowledgment of what's working.", value: 'COMPASSIONATE' },
      { text: "Dwelling on the problem without helping me solve it.", value: 'FORWARD' },
      { text: "Ambushing me with feedback I haven't had time to think about.", value: 'REFLECTIVE' },
    ],
  },
  {
    id: 9,
    type: 'love_language',
    pepeFile: '/pepes/q17.png',
    memeCaption: 'CAREER TRANSITION. VERY NORMAL. TOTALLY FINE.',
    question: "You're going through a career transition. What support do you actually want?",
    options: [
      { text: "Practical help: introductions, resources, friction removal", value: 'AOS' },
      { text: "People checking in regularly, not just once", value: 'QT' },
      { text: "Genuine encouragement and validation from people who know your work", value: 'AFF' },
      { text: "Space to figure it out on your own terms", value: 'AUT' },
      { text: "Visibility into new spaces, being put in rooms you haven't been in", value: 'REC' },
    ],
  },
  {
    id: 10,
    type: 'love_language',
    pepeFile: '/pepes/q19.png',
    memeCaption: 'THE MANAGER WHO ACTUALLY GETS YOU. RARE. ENDANGERED.',
    question: 'A manager who truly gets you would...',
    options: [
      { text: "Trust you to own outcomes without constant check-ins", value: 'AUT' },
      { text: "Make sure your work is visible to the people who matter", value: 'REC' },
      { text: "Prioritize 1:1s and actually be present for them", value: 'QT' },
      { text: "Notice when you've done something well and say so, specifically", value: 'AFF' },
      { text: "Proactively unblock you before you even have to ask", value: 'AOS' },
    ],
  },
  {
    id: 11,
    type: 'love_language',
    pepeFile: '/pepes/q21.png',
    memeCaption: 'THE THING THAT MAKES YOU QUIETLY SPIRAL AT 2PM',
    question: "You're most likely to feel disengaged when...",
    options: [
      { text: "You feel like you're working in isolation without real connection", value: 'QT' },
      { text: "Your work goes unacknowledged and unnoticed", value: 'AFF' },
      { text: "Every decision requires approval and nothing is truly yours to own", value: 'AUT' },
      { text: "Your contributions are overlooked or attributed to someone else", value: 'REC' },
      { text: "You're surrounded by friction that nobody seems to care about removing", value: 'AOS' },
    ],
  },
  {
    id: 12,
    type: 'love_language',
    pepeFile: '/pepes/q23.png',
    memeCaption: "THE COLLEAGUE YOU'D GO TO WAR FOR. PICK ONE.",
    question: "The type of colleague you'd go to bat for most is someone who...",
    options: [
      { text: "Trusts their teammates to do their job without hovering", value: 'AUT' },
      { text: "Makes problems disappear without making a big deal of it", value: 'AOS' },
      { text: "Makes sure credit lands where it belongs", value: 'REC' },
      { text: "Shows up fully present when you need them", value: 'QT' },
      { text: "Genuinely hypes up the people around them", value: 'AFF' },
    ],
  },
  {
    id: 13,
    type: 'love_language',
    pepeFile: '/pepes/q25.png',
    memeCaption: 'A GOOD MONTH. WHAT MADE IT GOOD.',
    question: 'At the end of a genuinely great month at work, what made it good?',
    options: [
      { text: "Your work was visible and correctly attributed", value: 'REC' },
      { text: "You had real quality time and collaboration with your team", value: 'QT' },
      { text: "People had your back and made the hard parts easier", value: 'AOS' },
      { text: "You felt recognized specifically for what you contributed", value: 'AFF' },
      { text: "You had full ownership and ran with it", value: 'AUT' },
    ],
  },
  // MBTI
  {
    id: 14,
    type: 'mbti',
    axis: 'EI',
    pepeFile: '/pepes/q2.png',
    memeCaption: "IT'S MONDAY. BACK-TO-BACK MEETINGS UNTIL 5PM.",
    question: 'Your reaction?',
    options: [
      { text: "Honestly kind of love it. I do my best thinking around people.", value: 'E' },
      { text: "I will need the entire weekend to recover from this.", value: 'I' },
    ],
  },
  {
    id: 15,
    type: 'mbti',
    axis: 'EI',
    pepeFile: '/pepes/q9.png',
    memeCaption: 'YOU HAVE A FUZZY, HALF-FORMED IDEA.',
    question: 'How do you develop it?',
    options: [
      { text: "Talk it out with someone. The idea sharpens through conversation.", value: 'E' },
      { text: "Sit with it alone until it crystallizes, then share it.", value: 'I' },
    ],
  },
  {
    id: 16,
    type: 'mbti',
    axis: 'EI',
    pepeFile: '/pepes/q3.png',
    memeCaption: 'A 4-HOUR OFFSITE WITH THE TEAM JUST WRAPPED.',
    question: 'How do you feel?',
    options: [
      { text: "Energized. Could keep going. Let's get drinks.", value: 'E' },
      { text: "Drained, even if I had a great time. Disappearing for the night.", value: 'I' },
    ],
  },
  {
    id: 17,
    type: 'mbti',
    axis: 'SN',
    pepeFile: '/pepes/q16.png',
    memeCaption: 'THE STRATEGY DOC IS 40 PAGES. YOU OPEN IT.',
    question: 'You immediately...',
    options: [
      { text: "Start at page 1. Read every word. Take notes.", value: 'S' },
      { text: "Ctrl+F the summary, skip to the implications.", value: 'N' },
    ],
  },
  {
    id: 18,
    type: 'mbti',
    axis: 'SN',
    pepeFile: '/pepes/q4.png',
    memeCaption: 'SOMEONE ASKS YOU HOW SOMETHING WORKS.',
    question: 'How do you explain it?',
    options: [
      { text: "I walk them through the actual steps and specifics", value: 'S' },
      { text: "I explain the underlying concept and how it connects to everything else", value: 'N' },
    ],
  },
  {
    id: 19,
    type: 'mbti',
    axis: 'SN',
    pepeFile: '/pepes/q8.png',
    memeCaption: "YOU'RE DESIGNING SOMETHING NEW FROM SCRATCH.",
    question: "What's your starting point?",
    options: [
      { text: "I start with what exists and iteratively improve it", value: 'S' },
      { text: "I start by imagining the end state and work backwards", value: 'N' },
    ],
  },
  {
    id: 20,
    type: 'mbti',
    axis: 'TF',
    pepeFile: '/pepes/q7.png',
    memeCaption: 'SOMEONE ON YOUR TEAM IS STRUGGLING. YOU NOTICE.',
    question: 'Your first instinct is to...',
    options: [
      { text: "Identify exactly what's causing the problem and fix it", value: 'T' },
      { text: "Check in on how they're actually doing before anything else", value: 'F' },
    ],
  },
  {
    id: 21,
    type: 'mbti',
    axis: 'TF',
    pepeFile: '/pepes/q18.png',
    memeCaption: 'GIVING HARD FEEDBACK TO A TEAMMATE.',
    question: 'What goes through your head first?',
    options: [
      { text: "I focus on what's objectively not working and how to fix it", value: 'T' },
      { text: "I think about how they're going to feel and frame it accordingly", value: 'F' },
    ],
  },
  {
    id: 22,
    type: 'mbti',
    axis: 'TF',
    pepeFile: '/pepes/q6.png',
    memeCaption: 'DISAGREEMENT IN A MEETING. THINGS ARE GETTING TENSE.',
    question: 'What matters most to you?',
    options: [
      { text: "Getting to the logically correct answer, even if it's uncomfortable", value: 'T' },
      { text: "Making sure everyone leaves feeling heard and okay", value: 'F' },
    ],
  },
  {
    id: 23,
    type: 'mbti',
    axis: 'JP',
    pepeFile: '/pepes/q12.png',
    memeCaption: 'THE PROJECT HAS NO DEADLINE, NO STRUCTURE. GO.',
    question: 'You...',
    options: [
      { text: "Build a timeline immediately. A plan is basically a hug.", value: 'J' },
      { text: "Actually kind of thrive here. Constraints are overrated.", value: 'P' },
    ],
  },
  {
    id: 24,
    type: 'mbti',
    axis: 'JP',
    pepeFile: '/pepes/q25.png',
    memeCaption: 'YOUR INBOX AT THE END OF THE DAY.',
    question: 'What does it look like?',
    options: [
      { text: "Inbox zero. I cannot rest until it's clean.", value: 'J' },
      { text: "247 unread. I'll deal with them eventually. Or not.", value: 'P' },
    ],
  },
  {
    id: 25,
    type: 'mbti',
    axis: 'JP',
    pepeFile: '/pepes/q6.png',
    memeCaption: 'A DECISION IS ON THE TABLE.',
    question: 'Your vibe?',
    options: [
      { text: "Let's decide and move. I don't need more info.", value: 'J' },
      { text: "I'd rather keep exploring a little longer before committing.", value: 'P' },
    ],
  },
  // Enneagram
  {
    id: 26,
    type: 'enneagram',
    pepeFile: '/pepes/q18.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I have high standards and get genuinely bothered when things aren't done right", value: '1' },
      { text: "I want to keep my options open. Commitment feels like closing doors.", value: '7' },
    ],
  },
  {
    id: 27,
    type: 'enneagram',
    pepeFile: '/pepes/q15.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I notice when people need something and jump in to help before they ask", value: '2' },
      { text: "I prefer to observe, gather information, and maintain my independence", value: '5' },
    ],
  },
  {
    id: 28,
    type: 'enneagram',
    pepeFile: '/pepes/q24.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I'm driven to succeed and perform. Image matters. Results matter more.", value: '3' },
      { text: "I avoid conflict and want everyone to get along. Keeping the peace is the job.", value: '9' },
    ],
  },
  {
    id: 29,
    type: 'enneagram',
    pepeFile: '/pepes/q19.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I feel things deeply and sometimes struggle with feeling different or misunderstood", value: '4' },
      { text: "I'm always scanning for what could go wrong. Being prepared is how I feel safe.", value: '6' },
    ],
  },
  {
    id: 30,
    type: 'enneagram',
    pepeFile: '/pepes/q16.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I need space to think, observe, and master things before I engage", value: '5' },
      { text: "I take charge. I'd rather be in control than controlled.", value: '8' },
    ],
  },
  {
    id: 31,
    type: 'enneagram',
    pepeFile: '/pepes/q20.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I'm loyal, dependable, and vigilant about risks. I need to feel secure.", value: '6' },
      { text: "I'm drawn to possibilities, new experiences, and keeping life interesting.", value: '7' },
    ],
  },
  {
    id: 32,
    type: 'enneagram',
    pepeFile: '/pepes/q23.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I'm direct, protective of my people, and comfortable with conflict", value: '8' },
      { text: "I'm warm, supportive, and motivated by helping others feel good", value: '2' },
    ],
  },
  {
    id: 33,
    type: 'enneagram',
    pepeFile: '/pepes/q11.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I'd rather merge with what others want than assert my own preferences", value: '9' },
      { text: "I have a clear sense of right and wrong and feel responsible for doing things correctly", value: '1' },
    ],
  },
  {
    id: 34,
    type: 'enneagram',
    pepeFile: '/pepes/q17.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I find my identity in being needed and loved by others", value: '2' },
      { text: "I find my identity in being authentic, unique, and in touch with my feelings", value: '4' },
    ],
  },
  {
    id: 35,
    type: 'enneagram',
    pepeFile: '/pepes/q10.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I'm ambitious and adaptable. I can read the room and perform accordingly.", value: '3' },
      { text: "I'm skeptical, committed, and deeply loyal once I've decided to trust someone", value: '6' },
    ],
  },
  {
    id: 36,
    type: 'enneagram',
    pepeFile: '/pepes/q16.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I'd rather know one thing deeply than many things shallowly", value: '5' },
      { text: "I'd rather sample many things than get stuck mastering one", value: '7' },
    ],
  },
  {
    id: 37,
    type: 'enneagram',
    pepeFile: '/pepes/q13.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I hold myself and everyone around me to a high standard of doing things right", value: '1' },
      { text: "I confront problems head-on and don't mind making people uncomfortable to get what needs to happen", value: '8' },
    ],
  },
  {
    id: 38,
    type: 'enneagram',
    pepeFile: '/pepes/q21.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I feel emotions deeply and sometimes get lost in my inner world", value: '4' },
      { text: "I go with the flow and don't always know what I want or need", value: '9' },
    ],
  },
  {
    id: 39,
    type: 'enneagram',
    pepeFile: '/pepes/q20.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I'm always excited about the next thing. Planning the future is my favorite.", value: '7' },
      { text: "I'm focused on achieving and being seen as successful", value: '3' },
    ],
  },
  {
    id: 40,
    type: 'enneagram',
    pepeFile: '/pepes/q9.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I'm always scanning for what could go wrong and how to prepare", value: '6' },
      { text: "I'm always tuned in to what other people are feeling and need", value: '2' },
    ],
  },
  {
    id: 41,
    type: 'enneagram',
    pepeFile: '/pepes/q24.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I'd rather be in charge than defer to someone else's authority", value: '8' },
      { text: "I'd rather observe and understand something deeply than take action before I'm ready", value: '5' },
    ],
  },
  {
    id: 42,
    type: 'enneagram',
    pepeFile: '/pepes/q11.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I don't love drawing attention to myself. I'd rather everyone feel comfortable.", value: '9' },
      { text: "I know how to present myself and I care about being successful and impressive", value: '3' },
    ],
  },
  {
    id: 43,
    type: 'enneagram',
    pepeFile: '/pepes/q19.png',
    memeCaption: 'WHICH FEELS MORE LIKE YOU?',
    question: 'Pick the closer match.',
    options: [
      { text: "I experience intense emotions and sometimes feel like I don't fit in", value: '4' },
      { text: "I feel a deep sense of responsibility to do things the right way", value: '1' },
    ],
  },
]

export interface LoveLanguageMeta {
  name: string
  description: string
  color: string
  worksWith: string
}

export const LOVE_LANGUAGE_META: Record<string, LoveLanguageMeta> = {
  AFF: {
    name: 'Words of Affirmation',
    description: 'Fueled by genuine, specific recognition. Tell me I did a good job (and say why) and I will move mountains.',
    color: '#a855f7',
    worksWith: "Be specific and genuine with your praise. Generic 'nice work' bounces right off them, but 'the way you handled that escalation was excellent because X' will fuel them for weeks. Recognition is fuel, not flattery, and they can tell the difference.",
  },
  QT: {
    name: 'Quality Time',
    description: 'Needs real presence, not async pings. Show up, be there, engage.',
    color: '#3b82f6',
    worksWith: "Prioritize 1:1s and actually be present when you have them. Async messages can't replace real time together. Block dedicated time, show up engaged, and don't reschedule unless it's truly necessary.",
  },
  AOS: {
    name: 'Acts of Service',
    description: "Actions over words. Jump in and help and you've earned a friend for life.",
    color: '#22c55e',
    worksWith: "Notice when they're stretched and offer to help before they ask. They feel cared for through actions, not words, so jumping in to unblock them or take something off their plate is the highest form of care you can offer.",
  },
  REC: {
    name: 'Visible Recognition',
    description: 'Needs their work to be seen by the broader group. Public credit matters.',
    color: '#f59e0b',
    worksWith: 'Make sure their work is visible to the broader group. Mention their contributions in emails, in all-hands, in the channels where decisions get made. They want their work to be seen, not just appreciated privately.',
  },
  AUT: {
    name: 'Autonomy',
    description: 'Needs trust and space. Give them the outcome, not the process.',
    color: '#ef4444',
    worksWith: "Give them the goal, not the playbook. They need space to figure out the how on their own. Check in occasionally without hovering, and trust them to come to you if they need help.",
  },
}

export interface MbtiMeta {
  name: string
  description: string
  color: string
  pepeFile: string
  worksWith: string
}

export const MBTI_META: Record<string, MbtiMeta> = {
  INTJ: {
    name: 'The Architect',
    description: 'Strategic, independent, sees the system before the pieces. Has a plan for everything and is quietly frustrated when nobody else does.',
    color: '#a855f7',
    pepeFile: '/pepes/result-aut-c.png',
    worksWith: "Give them context, autonomy, and time to think. Don't expect quick verbal responses; they process internally first. Show up with logic and clear reasoning - emotional appeals fall flat.",
  },
  INTP: {
    name: 'The Logician',
    description: 'Analytical, curious, driven by wanting to understand how things work. Will disappear for 4 hours to think about something and come back with a framework.',
    color: '#3b82f6',
    pepeFile: '/pepes/result-qt-c.png',
    worksWith: "Engage them with interesting problems, not busywork. They'll go quiet to think, which isn't disengagement, it's processing. Skip the small talk and get to the substance.",
  },
  ENTJ: {
    name: 'The Commander',
    description: "Decisive, strategic, action-oriented. Gets frustrated by inefficiency and is usually the one saying 'can we just decide already.'",
    color: '#ef4444',
    pepeFile: '/pepes/result-rec-i.png',
    worksWith: "Be direct, decisive, and prepared. They respect competence and clear thinking. Don't waste their time with hedging or vague pitches; bring conclusions, not deliberations.",
  },
  ENTP: {
    name: 'The Debater',
    description: 'Quick, inventive, thrives on playing devil\'s advocate. Loves an idea, then immediately tries to break it.',
    color: '#f59e0b',
    pepeFile: '/pepes/q13.png',
    worksWith: "Bring them a hard problem and watch them light up. They love to debate, so don't take pushback personally - they're stress-testing the idea, not you. Keep things moving and intellectually alive.",
  },
  INFJ: {
    name: 'The Advocate',
    description: "Insightful, purpose-driven, deeply private. Senses things other people don't and lives slightly inside their own head.",
    color: '#a855f7',
    pepeFile: '/pepes/q19.png',
    worksWith: "Create space for one-on-one depth. They open up slowly and need to feel safe before they share what they really think. Honor their need for solitude and don't push for surface-level chitchat.",
  },
  INFP: {
    name: 'The Mediator',
    description: 'Idealistic, values-driven, and quietly creative. Cares deeply. Hates surface-level anything.',
    color: '#3b82f6',
    pepeFile: '/pepes/q7.png',
    worksWith: "Connect things to meaning and values. They need to believe in what they're working on. Be authentic, give them creative latitude, and don't bury them in process or politics.",
  },
  ENFJ: {
    name: 'The Protagonist',
    description: 'Warm, charismatic, people-focused. Reads the room better than anyone and genuinely wants to help you win.',
    color: '#22c55e',
    pepeFile: '/pepes/result-qt-s.png',
    worksWith: "Show genuine interest in them as a person, not just a colleague. They're tuned in to relational energy, so be present and warm. Give them opportunities to develop and support others.",
  },
  ENFP: {
    name: 'The Campaigner',
    description: 'Enthusiastic, imaginative, connection-driven. Gets excited about 47 things at once and somehow makes it work.',
    color: '#f59e0b',
    pepeFile: '/pepes/result-aff-i.png',
    worksWith: "Bring energy, possibility, and connection. Don't trap them in rigid process. Let them riff, brainstorm, and explore, and when something needs to ship, partner them with someone detail-oriented.",
  },
  ISTJ: {
    name: 'The Logistician',
    description: 'Reliable, methodical, practical. The reason things actually get done correctly. Respects the process.',
    color: '#3b82f6',
    pepeFile: '/pepes/result-qt-d.png',
    worksWith: "Be organized, clear, and consistent. They value reliability and process. Give them context up front, set clear expectations, and respect the systems they've put in place.",
  },
  ISFJ: {
    name: 'The Defender',
    description: 'Caring, observant, quietly devoted. Notices what needs to happen and just does it without asking for credit.',
    color: '#22c55e',
    pepeFile: '/pepes/result-aos-s.png',
    worksWith: "Notice their quiet contributions and acknowledge them gently. They don't seek the spotlight but they care deeply about being valued. Be considerate, kind, and don't take their dependability for granted.",
  },
  ESTJ: {
    name: 'The Executive',
    description: 'Organized, decisive, structured. Runs the operation. Believes in clear rules and clearer outcomes.',
    color: '#ef4444',
    pepeFile: '/pepes/result-aos-d.png',
    worksWith: "Be direct and bring structure. They want clear roles, deadlines, and outcomes. Don't bring them ambiguity; bring them a plan they can execute or improve.",
  },
  ESFJ: {
    name: 'The Consul',
    description: 'Warm, social, service-oriented. The person who actually remembers birthdays and makes sure everyone is okay.',
    color: '#22c55e',
    pepeFile: '/pepes/q15.png',
    worksWith: "Build the relationship first. They need to feel connected to do their best work. Express appreciation often, ask about them as a person, and create a warm collaborative environment.",
  },
  ISTP: {
    name: 'The Virtuoso',
    description: 'Hands-on, adaptable, observant. Figures out how things work by doing, not by reading the manual.',
    color: '#3b82f6',
    pepeFile: '/pepes/q12.png',
    worksWith: "Give them a real problem and step back. They learn by doing, not by being told. Skip lengthy meetings; let them figure it out hands-on and check in when they have something to show.",
  },
  ISFP: {
    name: 'The Adventurer',
    description: "Quiet, creative, sensitive. Lives by their own aesthetic and values, not anyone else's framework.",
    color: '#a855f7',
    pepeFile: '/pepes/result-aut-i.png',
    worksWith: "Respect their need for personal space and creative freedom. They're sensitive to being micromanaged or pushed. Trust their instincts, let them work in their own way, and appreciate their craft.",
  },
  ESTP: {
    name: 'The Entrepreneur',
    description: 'Action-oriented, pragmatic, bold. Sees an opportunity and moves fast. Would rather try it than plan it.',
    color: '#f59e0b',
    pepeFile: '/pepes/q1.png',
    worksWith: "Move fast and stay flexible. They thrive in motion and get bored with too much planning. Bring them action, real stakes, and the freedom to improvise.",
  },
  ESFP: {
    name: 'The Entertainer',
    description: 'Playful, present, people-loving. Turns any situation into something more fun. Energy incarnate.',
    color: '#f59e0b',
    pepeFile: '/pepes/q20.png',
    worksWith: "Keep things energetic and people-focused. They light up around others and lose steam in heads-down work. Pair them with collaborators, celebrate the wins, and let their warmth set the tone.",
  },
}

export interface EnneagramMeta {
  name: string
  description: string
  color: string
  pepeFile: string
  worksWith: string
}

export const ENNEAGRAM_META: Record<string, EnneagramMeta> = {
  '1': {
    name: 'The Reformer',
    description: "Principled, purposeful, self-controlled. Holds themselves and everyone else to a high standard. Gets frustrated when things aren't done right, which is often.",
    color: '#ef4444',
    pepeFile: '/pepes/q18.png',
    worksWith: "Acknowledge their hard work and high standards without piling on more critique - they're already harder on themselves than you could ever be. Help them see when 'good enough' is actually good enough.",
  },
  '2': {
    name: 'The Helper',
    description: 'Warm, generous, attentive to others. Knows what people need before they do. Often forgets to ask themselves what they need.',
    color: '#22c55e',
    pepeFile: '/pepes/result-aos-s.png',
    worksWith: "Make sure they feel appreciated for their care and remember to ask what they need. They'll pour energy into others until they're depleted; check in on them like they check in on you.",
  },
  '3': {
    name: 'The Achiever',
    description: "Adaptable, driven, image-conscious. Success-oriented. Genuinely great at reading what's expected and delivering it.",
    color: '#f59e0b',
    pepeFile: '/pepes/result-aff-d.png',
    worksWith: "Recognize their results and give them clear paths to grow. They're motivated by achievement and recognition, but be careful not to reduce them to their output - acknowledge them as a person too.",
  },
  '4': {
    name: 'The Individualist',
    description: 'Sensitive, expressive, introspective. Feels things deeply. Wants to be authentic, which sometimes means being slightly misunderstood.',
    color: '#a855f7',
    pepeFile: '/pepes/q19.png',
    worksWith: "Honor their depth and authenticity. They need to feel seen for who they actually are, not what they produce. Avoid making them feel like they're 'too much' or asking them to flatten their feelings.",
  },
  '5': {
    name: 'The Investigator',
    description: 'Perceptive, independent, private. Guards their energy and engages deeply with what interests them. Observer first, participant second.',
    color: '#3b82f6',
    pepeFile: '/pepes/result-aut-c.png',
    worksWith: "Respect their need for space and time alone. Don't ambush them with people problems or demand immediate verbal responses. Send them context in advance and let them engage on their own timeline.",
  },
  '6': {
    name: 'The Loyalist',
    description: 'Committed, security-oriented, vigilant. Scans for what could go wrong. Once loyal, loyal forever.',
    color: '#3b82f6',
    pepeFile: '/pepes/result-aos-c.png',
    worksWith: "Be consistent, transparent, and trustworthy. They're scanning for risk and inconsistency, so being predictable goes a long way. Reassure them when they're spiraling without dismissing their concerns.",
  },
  '7': {
    name: 'The Enthusiast',
    description: 'Spontaneous, versatile, optimistic. Drawn to possibilities and new experiences. Commitment is hard. Options are love.',
    color: '#f59e0b',
    pepeFile: '/pepes/q20.png',
    worksWith: "Bring them variety, possibility, and freedom. They get restless with too much routine. Help them stay grounded on the follow-through without crushing their enthusiasm.",
  },
  '8': {
    name: 'The Challenger',
    description: 'Powerful, decisive, protective. Takes charge. Comfortable with conflict. Fiercely loyal to their people.',
    color: '#ef4444',
    pepeFile: '/pepes/q24.png',
    worksWith: "Be direct and don't try to manipulate or sugarcoat. They respect strength and honesty. Disagreement is fine - what they can't tolerate is being lied to or controlled.",
  },
  '9': {
    name: 'The Peacemaker',
    description: "Easygoing, receptive, harmony-seeking. Avoids conflict. Can merge with others' preferences so much they forget their own.",
    color: '#22c55e',
    pepeFile: '/pepes/q11.png',
    worksWith: "Make sure their voice gets heard - they often defer to others without realizing it. Ask them directly what they want and create space for them to say it.",
  },
}

export interface FeedbackMeta {
  name: string
  description: string
  color: string
  worksWith: string
  pepeFile: string
}

export const FEEDBACK_META: Record<string, FeedbackMeta> = {
  DIRECT: {
    name: 'The Direct',
    description: "Wants the unvarnished truth, not a softened version of it. Cushioning reads as patronizing or evasive. Built for high-trust, high-candor cultures.",
    color: '#ef4444',
    worksWith: "Skip the preamble. State the issue clearly and trust them to handle it. They'd rather hear hard truths immediately than discover them later.",
    pepeFile: '/pepes/q24.png',
  },
  COMPASSIONATE: {
    name: 'The Compassionate',
    description: "Processes feedback better when it's anchored in genuine acknowledgment first. The sandwich isn't optional - it's the point. Frame matters as much as content.",
    color: '#22c55e',
    worksWith: "Anchor critical feedback in what's working first. Acknowledge their effort and intent before naming what's not landing. The frame matters as much as the message itself.",
    pepeFile: '/pepes/result-qt-s.png',
  },
  FORWARD: {
    name: 'The Forward-Focused',
    description: "Wants to skip the post-mortem and focus on what to do differently. Dwelling on past mistakes feels less useful than mapping the path forward. Feedforward over feedback.",
    color: '#f59e0b',
    worksWith: "Don't relitigate what went wrong - they already know. Focus the conversation on what to do differently next time. Solutions over post-mortems.",
    pepeFile: '/pepes/result-aos-i.png',
  },
  REFLECTIVE: {
    name: 'The Reflective',
    description: "Needs time and space to process before talking through hard feedback. Surprise verbal feedback triggers defensiveness; written context first lets them actually take it in.",
    color: '#3b82f6',
    worksWith: "Send hard feedback in writing first and give them at least a day before discussing. Surprise verbal feedback puts them in defensive mode; processing time is when they actually take it in.",
    pepeFile: '/pepes/result-aut-c.png',
  },
}
