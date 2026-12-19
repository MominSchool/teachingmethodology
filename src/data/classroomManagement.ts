import { ClassroomManagementTopic } from '../types';

export const CLASSROOM_MANAGEMENT_TOPICS: ClassroomManagementTopic[] = [
  {
    id: 'discipline',
    title: 'Maintaining Classroom Discipline',
    category: 'Discipline & Order',
    iconName: 'Shield',
    summary: 'Build calm, consistent routines and fair boundaries that protect learning without fear or power struggles.',
    principles: [
      'Clarity beats severity—students follow rules they understand and helped shape.',
      'Consistency over drama: respond the same calm way on Monday morning and Friday afternoon.',
      'Correct the *behavior privately*, honor the *student publicly*.',
    ],
    preventiveStrategies: [
      'Co-create 4–5 positively stated norms ("Listen with eyes & ears") rather than 20 "Don’t..." rules.',
      'Rehearse entering, raising hands, and lining up like a sports team during Week 1.',
      'Post predictable visual schedules so anxious students know what comes next.',
    ],
    quickFixes: [
      'Proximity pause: stand casually nearby while continuing teaching.',
      'Non-verbal cue: gentle finger-to-paper tap or calm nod.',
      'Private whisper reset: "I need your eyes on the prompt so you succeed—thanks."',
    ],
    doList: [
      'Give crisp choices ("Start now at your seat or check in with me after class?").',
      'Separate student identity from single misstep.',
      'Follow through calmly without lecturing for 5 minutes.',
    ],
    dontList: [
      'Never use sarcasm, public humiliation, or collective punishment.',
      'Never issue massive threats you won’t enforce ("No recess all month!").',
      'Avoid debating rules live in front of 30 spectators.',
    ],
    scenario: {
      situation: 'A student taps a pen loudly on the desk during silent writing and smirks when neighbors glance over.',
      context: 'Grade 8 English · 12 minutes into quiet drafting',
      options: [
        {
          label: 'Stop the whole class and say, "Stop annoying everyone and put that pen away before I call your parents!"',
          isRecommended: false,
          outcome: 'Escalates into a public power struggle, rewards the smirk with class attention, and disrupts 29 other writers.',
        },
        {
          label: 'Walk calmly past while circulating, quietly rest a finger lightly on the desk corner, smile subtly, and whisper: "Pen rests quietly—great opening line, keep going."',
          isRecommended: true,
          outcome: 'Preserves everyone’s focus, removes the audience reward, gives a face-saving redirect, and highlights positive work.',
        },
        {
          label: 'Ignore the tapping completely for the rest of the 20-minute period.',
          isRecommended: false,
          outcome: 'Signals unclear boundaries; neighbors get frustrated and copycat noises spread.',
        },
      ],
      takeaway: 'Low-key, private redirection solves 85% of minor disruptions while preserving dignity and instructional flow.',
    },
  },
  {
    id: 'noisy-classrooms',
    title: 'Managing Noisy Classrooms',
    category: 'Discipline & Order',
    iconName: 'VolumeX',
    summary: 'Restore focus gracefully during energetic transitions, post-lunch chatter, or lively group work.',
    principles: [
      'Distinguish *productive learning buzz* from *unfocused off-task noise*.',
      'Never compete with chatter by shouting—escalating volume trains students to tune you out.',
      'Always teach and practice ONE signature quiet-attention signal.',
    ],
    preventiveStrategies: [
      'Use a visual "Noise Meter" (0 = Silent, 1 = Whisper, 2 = Table Voice, 3 = Presentation).',
      'Before group tasks start, state the exact noise level + chime cue for stopping.',
      'Keep transition dead-time under 45 seconds by displaying task instructions ahead of time.',
    ],
    quickFixes: [
      'Rhythmic Call-Back: Teacher claps *clap-clap-clap* or says "Waterfall!" — class echoes "Shhh!"',
      'Raise hand silently and narrate positives: "Row 2 is ready, Table 5 pencils resting..."',
      'Countdown with calm posture: "Eyes on me in 3… 2… 1—thank you."',
    ],
    doList: [
      'Wait until 100% quiet before delivering the first crucial word.',
      'Thank the room warmly when silence clicks quickly.',
      'Adjust seating clusters if one corner constantly sparks drift.',
    ],
    dontList: [
      'Don’t start speaking while half the room is still rustling backpacks.',
      'Don’t repeatedly yell "Quiet! Guys! Please!" every 10 seconds.',
      'Don’t keep high-energy chatter unguided with vague "work together" prompts.',
    ],
    scenario: {
      situation: 'After a bustling science activity, 30 students are still laughing loudly as you try to give cleanup directions.',
      context: 'Grade 6 Science · 6 minutes before dismissal',
      options: [
        {
          label: 'Use your rehearsed quiet signal (chime + raised arm), wait calmly until 100% eyes lock on you, lower your voice slightly, and give 3 numbered cleanup steps.',
          isRecommended: true,
          outcome: 'The chime breaks the sound barrier gently, waiting demonstrates authority, and calm lowered speech secures full attention.',
        },
        {
          label: 'Shout louder over their voices so the cleanup instructions finish faster.',
          isRecommended: false,
          outcome: 'Half the class misses instructions, glassware gets bumped, and your voice strains needlessly.',
        },
        {
          label: 'Flick the lights off rapidly ten times and glare silently.',
          isRecommended: false,
          outcome: 'Jarring, unsafe for light-sensitive learners, and injects tense negativity instead of calm leadership.',
        },
      ],
      takeaway: 'Consistency + silence patience + lowered voice beats shouting every single time.',
    },
  },
  {
    id: 'difficult-situations',
    title: 'Handling Difficult Situations',
    category: 'Discipline & Order',
    iconName: 'AlertTriangle',
    summary: 'De-escalate defiance, tearful moments, or sudden conflict with steady composure and clear boundaries.',
    principles: [
      'A regulated adult helps regulate an upset child—stay visibly calm first.',
      'Curious empathy first, logical consequences later (never mid-meltdown).',
      'Always keep dignity intact and move heated exchanges out of the peer spotlight.',
    ],
    preventiveStrategies: [
      'Create a quiet "Reset Corner" with a 2-minute breathing card anyone can use respectfully.',
      'Learn student triggers early (unexpected cold-calls, hunger, peer teasing).',
      'Establish a clear school referral protocol for safety issues or bullying.',
    ],
    quickFixes: [
      'Pause & step down 20% in voice tone and speed.',
      'Validate emotion without excusing behavior: "I see you’re frustrated—still, no throwing books."',
      'Offer a cool-down bridge: "Take 2 minutes by the doorway window; I’ll check in with you shortly."',
    ],
    doList: [
      'Breathe slowly before reacting—your pause prevents 90% of regrettable words.',
      'Keep hands visible and open at a comfortable side-angle (less confrontational).',
      'Follow up later with repair: "Fresh start tomorrow—I’m glad you’re here."',
    ],
    dontList: [
      'Never corner a furious student verbally or physically.',
      'Don’t assume disrespect is personally aimed at you—often stress started outside school.',
      'Never trade insults or demand forced apologies in front of laughing peers.',
    ],
    scenario: {
      situation: 'When asked to put away a phone, a teenager snaps: "Why do you always pick on me?! I’m not giving it to you!"',
      context: 'Grade 10 Math · Whole class suddenly watching',
      options: [
        {
          label: 'Step in close, hold out your hand firmly, and demand the phone immediately in front of the class.',
          isRecommended: false,
          outcome: 'High risk of dramatic refusal or storming out because pride is trapped in front of peers.',
        },
        {
          label: 'Keep voice flat and calm: "I’m not here to argue. I care that you get this lesson—you can slide it face-down into your bag for now, and we’ll chat two minutes after class." Walk away calmly to keep teaching.',
          isRecommended: true,
          outcome: 'Defuses the audience show, holds the firm boundary (phone away), offers dignity, and shifts discussion to a private reset.',
        },
        {
          label: 'Say "Fine, fail the test then!" and turn away angrily.',
          isRecommended: false,
          outcome: 'Damages trust irreparably and signals emotional loss of control.',
        },
      ],
      takeaway: 'Never wrestle a tug-of-war rope in public—drop the drama, state the calm boundary, and walk away with poise.',
    },
  },
  {
    id: 'positive-reinforcement',
    title: 'Positive Reinforcement',
    category: 'Positive Culture',
    iconName: 'HeartHandshake',
    summary: 'Shape thriving habits faster through specific praise, earned trust, and celebrating micro-effort.',
    principles: [
      'Maintain roughly a 4:1 ratio of specific positive noticing to corrective reminders.',
      'Praise *effort, strategy, and kindness*—never vague fixed labels.',
      'Catch hesitant or frequently corrected students doing something right!',
    ],
    preventiveStrategies: [
      'Use a weekly "Shout-Out Wall" where teachers AND peers pin kind observations.',
      'Send 2 short positive home notes every Friday (parents rarely get good news calls!).',
      'Track whole-class cooperative milestones (e.g., calm transitions earning 5 minutes of Friday story/game).',
    ],
    quickFixes: [
      'Narrate bright spots aloud: "Notice how Sara started immediately with the header."',
      'Non-verbal celebrations: subtle fist bump, smiley sticky note, silent clap.',
      'Connect praise to class values: "That showed real patience listening to your partner."',
    ],
    doList: [
      'Keep praise honest, concrete, and age-appropriate.',
      'Offer private praise to shy teens who blush at public attention.',
      'Phase out external stickers slowly toward intrinsic pride.',
    ],
    dontList: [
      'Don’t bribe students constantly for basic respect.',
      'Don’t attach backhanded caveats ("Great paragraph—for once!").',
      'Avoid praising only top-scoring kids while overlooking quiet progress.',
    ],
    scenario: {
      situation: 'A usually restless student finishes three neat math problems quietly after normally giving up on line one.',
      context: 'Grade 5 Math · Independent practice',
      options: [
        {
          label: 'Walk by casually, crouch lightly, and whisper: "You stayed stuck with problem 2 even when it looked tough—that bar sketch worked brilliantly."',
          isRecommended: true,
          outcome: 'Builds genuine competence and anchors the winning *strategy* without embarrassing the student.',
        },
        {
          label: 'Announce loudly: "Everyone look! Omar actually did his work today instead of fooling around!"',
          isRecommended: false,
          outcome: 'Backhanded sarcasm humiliates him and discourages repeating the effort tomorrow.',
        },
        {
          label: 'Say nothing—it’s just what students are supposed to do anyway.',
          isRecommended: false,
          outcome: 'Misses a golden reinforcement moment to reshape his self-image as a capable learner.',
        },
      ],
      takeaway: 'Specific, sincere, strategy-focused praise multiplies the exact behaviors you want to see tomorrow.',
    },
  },
  {
    id: 'different-abilities',
    title: 'Managing Different Student Abilities',
    category: 'Inclusion & Equity',
    iconName: 'Layers',
    summary: 'Differentiate smoothly with tiered tasks, smart scaffolds, and open ceilings so nobody sinks or stalls.',
    principles: [
      'Same core learning goal—different *pathways* and *levels of support* (not 30 separate lesson plans!).',
      'Low floor, high ceiling: every learner enters quickly while advanced thinkers stretch deeply.',
      'Offer scaffolds quietly as options anyone can grab, eliminating stigma.',
    ],
    preventiveStrategies: [
      'Keep a "Hint & Stretch" tray on the shelf: optional worked-example cards + bonus challenge prompts.',
      'Pre-teach 3 tough vocabulary terms visually before dense readings.',
      'Vary output choices occasionally (written paragraph, labeled diagram, 60-sec oral recap).',
    ],
    quickFixes: [
      'Chunk overwhelming sheets by folding paper or boxing "Start with #1–3."',
      'Pair strategically for complementary skills (strong reader + creative visualizer).',
      'Use quick mini-conferences ("5-minute teacher table") for targeted reteaching.',
    ],
    doList: [
      'Challenge early finishers with deeper *why/design* prompts—not extra repetitive drill sheets.',
      'Celebrate growth relative to *each student’s own starting line*.',
      'Check reading levels on word problems so math tests math, not decoding.',
    ],
    dontList: [
      'Don’t permanently label groups "Smart Row" vs. "Slow Row."',
      'Don’t treat top finishers as free unpaid substitutes all day.',
      'Never simplify expectations down to trivial coloring for struggling learners.',
    ],
    scenario: {
      situation: 'Ten minutes into fraction practice, 4 students finished everything accurately while 5 students haven’t completed problem #1.',
      context: 'Grade 4 Math · Mixed-ability classroom',
      options: [
        {
          label: 'Have fast finishers quietly sit and stare while you lecture the whole class slowly again from scratch.',
          isRecommended: false,
          outcome: 'Bores fast learners and makes struggling kids feel publicly exposed for slowing everyone down.',
        },
        {
          label: 'Invite the 4 finishers to open the "Design a Bakery Menu" challenge card (high ceiling), while pulling the 5 stuck learners to your side table for a quick 6-minute paper-strip visual check.',
          isRecommended: true,
          outcome: 'Every student stays right inside their optimal stretch zone with dignity and zero idle time.',
        },
        {
          label: 'Give the fast finishers 20 more identical worksheet questions.',
          isRecommended: false,
          outcome: 'Punishes mastery with busywork; teaches fast learners to slow down on purpose.',
        },
      ],
      takeaway: 'Prepare one rich "Stretch Prompt" and one visual "Scaffold Strip" for every core lesson—that covers 90% of mixed-ability classrooms.',
    },
  },
  {
    id: 'inclusive-classroom',
    title: 'Creating an Inclusive Classroom',
    category: 'Inclusion & Equity',
    iconName: 'Globe',
    summary: 'Design culturally respectful, accessible spaces where every background, language, and ability belongs.',
    principles: [
      'Inclusion isn’t extra charity—it’s designing lessons proactively so barriers disappear for everyone.',
      'Represent diverse names, cultures, scientists, authors, and family structures across examples.',
      'Pronounce every student’s name carefully—it is the first signal of belonging.',
    ],
    preventiveStrategies: [
      'Use clean readable fonts, high contrast, captions on videos, and clear uncluttered walls.',
      'Pair verbal instructions with icons/written steps for multilingual or auditory learners.',
      'Establish zero-tolerance warmth against accent teasing, gender stereotypes, or exclusion.',
    ],
    quickFixes: [
      'Offer translation glossaries or visual word banks without stigma.',
      'Adjust seating sightlines, lighting, or quiet sensory cushions thoughtfully.',
      'Check group work manually so no student sits awkwardly left without a partner.',
    ],
    doList: [
      'Celebrate students’ home languages and lived stories as assets.',
      'Ask privately: "What helps you learn best in my class?"',
      'Use gender-inclusive wording ("folks, learners, scientists").',
    ],
    dontList: [
      'Don’t expect one minority student to speak "for their whole culture."',
      'Never mock handwriting, speech impediments, or hesitant accents.',
      'Don’t make kids scramble "pick your own pairs"—it silently isolates shy newcomers.',
    ],
    scenario: {
      situation: 'A newly enrolled student who is still learning English sits quietly while groups form, and no group invites her over.',
      context: 'Grade 7 Geography · Collaborative map poster',
      options: [
        {
          label: 'Use pre-planned balanced team cards, warmly introduce her role ("Visual Designer & Compass Checker—super helpful right away!"), and include a bilingual glossary strip on the desk.',
          isRecommended: true,
          outcome: 'Prevents social exclusion seamlessly, honors her visual strengths immediately, and scaffolds language smoothly.',
        },
        {
          label: 'Give her a separate solo textbook copying sheet in the back corner until her English improves.',
          isRecommended: false,
          outcome: 'Isolates her socially and slows both language acquisition and sense of belonging.',
        },
        {
          label: 'Tell the class loudly: "Come on, nobody wants to take the new girl?"',
          isRecommended: false,
          outcome: 'Deeply embarrassing and makes classmates view her inclusion as a chore.',
        },
      ],
      takeaway: 'Never leave belonging to chance—structured pairs, visual anchors, and strengths-based roles welcome everyone effortlessly.',
    },
  },
  {
    id: 'relationships',
    title: 'Building Teacher-Student Relationships',
    category: 'Positive Culture',
    iconName: 'Smile',
    summary: 'Earn authentic trust through warmth, curiosity, reliability, and clear caring boundaries.',
    principles: [
      'Connection precedes correction—students try hardest for teachers who truly see them.',
      'Warm demander balance: high kindness *plus* high expectations.',
      'Small micro-moments daily beat grand once-a-year speeches.',
    ],
    preventiveStrategies: [
      'Try the "2×10 Strategy": chat 2 non-academic minutes daily for 10 days with your hardest-to-reach student.',
      'Start the term with a quick "3 Things I Wish My Teacher Knew" index card.',
      'Remember tiny details (soccer match, drawing hobby, sick grandparent) and ask naturally.',
    ],
    quickFixes: [
      'Apologize honestly when *you* lose patience—nothing builds teen respect faster.',
      'Greet students warmly by name inside hallways too.',
      'Use humor *with* students—never *at* their expense.',
    ],
    doList: [
      'Keep promises consistently, even tiny ones ("I’ll check your poem tomorrow").',
      'Stay genuinely curious about student perspectives.',
      'Maintain healthy adult mentor boundaries.',
    ],
    dontList: [
      'Don’t confuse being friendly with having zero rules.',
      'Avoid playing obvious favorites with chatty high-achievers.',
      'Never share private student confessions as staffroom gossip.',
    ],
    scenario: {
      situation: 'A guarded student says quietly, "Why do you even care if I turn this essay in? I’m just bad at writing."',
      context: 'Grade 9 English · After class pack-up',
      options: [
        {
          label: 'Reply warmly and directly: "Because your ideas in class debate last week were sharp—I haven’t stopped thinking about them. You aren’t bad at writing; you just haven’t learned how to trap your voice on paper yet. Let’s outline paragraph 1 together Thursday."',
          isRecommended: true,
          outcome: 'Counters the negative identity with concrete proof of belief and offers an achievable next step.',
        },
        {
          label: 'Say "Because it’s my job and you need a passing grade to graduate."',
          isRecommended: false,
          outcome: 'Reinforces transactional apathy—he checks out emotionally even harder.',
        },
        {
          label: 'Say "Don’t be dramatic, you’re fine if you just try."',
          isRecommended: false,
          outcome: 'Invalidates his real vulnerability and ends honest communication.',
        },
      ],
      takeaway: 'Specific belief ("I noticed how sharp your idea was") can flip an entire school year for a discouraged student.',
    },
  },
  {
    id: 'organizing-activities',
    title: 'Organizing Classroom Activities',
    category: 'Activity Flow',
    iconName: 'LayoutGrid',
    summary: 'Choreograph stations, supplies, and transitions so 90% of class time fuels learning—not chaos.',
    principles: [
      'Every extra minute spent explaining logistics steals real thinking time.',
      'Prep materials *before* students walk in—pass out supplies in efficient row packets.',
      'Say **"When I say Go…"** *after* giving ALL instructions so nobody starts moving halfway through.',
    ],
    preventiveStrategies: [
      'Assign rotating table Materials Captains to collect trays in 30 seconds.',
      'Display numbered steps, group chart, and countdown clock on the board continuously.',
      'Color-code station folders so groups spot where to rotate without asking.',
    ],
    quickFixes: [
      'If an activity misfires mid-way, freeze calmly for 30 sec, clarify ONE rule, and restart neatly.',
      'Model an example card live before distributing the remaining 30 cards.',
      'Keep a spare early-finish reflection prompt printed inside every station corner.',
    ],
    doList: [
      'Dry-run group movement routes mentally (avoid traffic jams near narrow doors).',
      'Give exact time checkpoints ("Halfway mark—everyone should be on clue 3").',
      'Use crisp start & stop cues ("Go!" and chime).',
    ],
    dontList: [
      'Never hand out scissors/glue/phones *before* finishing instructions.',
      'Avoid vague directions like "Get in groups and discuss the chapter."',
      'Don’t skip the final 5-minute tidy + debrief anchor.',
    ],
    scenario: {
      situation: 'You need 32 students to split into 8 groups, grab lab trays, and begin measuring within 2 minutes.',
      context: 'Grade 7 Science · Hands-on lab launch',
      options: [
        {
          label: 'Pass trays out first, announce groups randomly, shout safety rules while trays rattle, and hope they organize.',
          isRecommended: false,
          outcome: 'Chaos erupts immediately—trays spill, half the room misses safety cues, 8 minutes evaporate.',
        },
        {
          label: 'Project the 8-group map & 3 crisp steps on screen FIRST. Say "Don’t move until I say Go." Confirm one step via echo, then send ONLY Materials Captains forward on "Go!" while others open notebooks.',
          isRecommended: true,
          outcome: 'Zero congestion, crisp attention during rules, materials distributed smoothly in under 75 seconds!',
        },
        {
          label: 'Call each student’s name one by one to walk up and collect items individually.',
          isRecommended: false,
          outcome: 'Burns 7 precious minutes watching kids queue idly.',
        },
      ],
      takeaway: 'Directions FIRST → Echo check → Hold with "When I say Go" → Staggered Captains = silky-smooth labs every time.',
    },
  },
];
