import { TeacherResource } from '../types';

export const TEACHER_RESOURCES: TeacherResource[] = [
  {
    id: 'res-plan-1',
    title: 'Sample Plan: Photosynthesis as a Solar Kitchen',
    category: 'Sample Lesson Plans',
    format: 'Interactive Template',
    readTime: '4 min',
    gradeBand: 'Grade 5–6 Science',
    summary: 'Complete 45-minute inquiry & storytelling lesson plan ready to load directly into the Lesson Planning Studio.',
    highlights: ['Story hook + real leaf demo', 'Printable exit slip prompt', 'Zero fancy lab gear needed'],
    contentSections: [
      {
        heading: 'Core Objective & Flow',
        body: [
          'Students explain inputs (sunlight, water, carbon dioxide) and outputs (sugar, oxygen) using an everyday kitchen metaphor.',
          '0–8 min: Mystery leaf comparison (sunlit green vs. covered pale leaf).',
          '8–30 min: Build paper "Recipe of a Leaf" flow diagram in trios.',
          '30–45 min: 60-second Teach-It-Back check + 3-2-1 Exit Card.',
        ],
      },
    ],
    linkedTemplate: {
      title: 'Photosynthesis: Inside Nature’s Solar Kitchen',
      subject: 'Science',
      gradeLevel: 'Grade 5',
      topic: 'Inputs & Outputs of Photosynthesis',
      durationMinutes: 45,
      introMinutes: 8,
      activityMinutes: 27,
      assessMinutes: 10,
      objectives:
        '• Identify the 3 essential inputs of photosynthesis (sunlight, water, CO₂).\n• Name the 2 primary outputs (glucose food and oxygen).\n• Explain in plain language why plants are called producers.',
      materials:
        'Two real potted leaves (one sunlit, one covered 2 days prior), chalk/markers, chart paper, colored sticky arrows (blue/yellow/green).',
      introduction:
        'Hook (8 min): Place a fresh green leaf beside a sandwich. Ask: "Animals hunt or shop for lunch—how does a mango tree bake dinner without ever moving?" Gather guesses on the board.',
      activities:
        '1. Solar Kitchen Diagram (15 min): In trios, students draw a giant leaf "kitchen" and paste labeled input arrows entering and output arrows exiting.\n2. Role-Play Pass (12 min): Four volunteers act out Sun, Root Water, Air, and Leaf Chef passing energy cards to produce Sugar & Oxygen!',
      assessment:
        '3-2-1 Exit Ticket (10 min): Write 3 ingredients plants need, 2 things plants make, and 1 wonder question about trees at night.',
      homework:
        'Step outside or look out a window: sketch one plant thriving in sunlight vs. a shaded patch and write two observant sentences comparing them.',
    },
  },
  {
    id: 'res-plan-2',
    title: 'Sample Plan: Persuasive Writing — School Garden Pitch',
    category: 'Sample Lesson Plans',
    format: 'Interactive Template',
    readTime: '5 min',
    gradeBand: 'Grade 7–9 English',
    summary: 'Real-world persuasive essay launch combining audience awareness, Claim–Evidence–Reasoning, and peer critique.',
    highlights: ['Authentic principal pitch hook', 'Sentence stem scaffolds', 'Editable directly in Studio'],
    contentSections: [
      {
        heading: 'Lesson Arc Overview',
        body: [
          'Connects persuasive rhetoric straight to a real campus decision—students draft a convincing 3-point pitch proposing a rooftop or courtyard garden.',
          'Includes peer "Kind, Specific, Helpful" critique swap before final drafting.',
        ],
      },
    ],
    linkedTemplate: {
      title: 'Persuade with Purpose: Our School Garden Pitch',
      subject: 'English Language Arts',
      gradeLevel: 'Grade 8',
      topic: 'Persuasive Claims & Counterarguments',
      durationMinutes: 50,
      introMinutes: 10,
      activityMinutes: 30,
      assessMinutes: 10,
      objectives:
        '• Craft a sharp debatable claim with a clear target audience.\n• Back one claim using two specific pieces of evidence (cost/health/learning).\n• Address one likely counterargument respectfully.',
      materials:
        'Sample 1-paragraph weak vs. strong pitch handout, highlighter pens, peer-critique sticky slips.',
      introduction:
        'Hook (10 min): Read aloud two mini-notes requesting a school garden—one whiny ("Please, gardens are cool!"), one sharp with data & counterargument. Vote which wins the principal’s yes and dissect *why*.',
      activities:
        '1. Draft Blueprint (18 min): Pairs outline Claim + 2 Proofs + 1 "Some might worry…, however…".\n2. Shark-Tank Table Swap (12 min): Trade with another pair; highlight the single strongest convincing word and leave one skeptical question.',
      assessment:
        'Self-Check Rubric (10 min): Students revise their counterargument line in green pen directly below their first draft.',
      homework:
        'Polish the 150-word final pitch paragraph cleanly—best three will be shared with our coordinator next week!',
    },
  },
  {
    id: 'res-activity-1',
    title: '10 Zero-Prep Brain Breaks & Movement Resets',
    category: 'Classroom Activities',
    format: 'Printable Guide',
    readTime: '3 min',
    gradeBand: 'Grades K–10',
    summary: 'Quick 90-second posture, rhythm, and cross-body resets that recharge sleepy afternoons without derailing focus.',
    highlights: ['No equipment required', 'Includes calm re-entry cue', 'Safe for crowded desks'],
    contentSections: [
      {
        heading: 'Fast Energy Boosters',
        body: [
          '1. Silent Mirror: Pairs mirror slow hand shapes for 45 seconds—instantly calms noisy rooms.',
          '2. Count-to-20 Without Clashing: Whole class tries counting 1–20 aloud randomly; if two speak together, reset laughing warmly!',
          '3. Figure-8 Sky Trace: Trace giant sideways 8s left-hand, right-hand, then both together to refresh visual fatigue.',
          '4. Stand-Stretch-Share: Stretch tall toward ceiling, touch knees, whisper one takeaway to someone across the aisle.',
        ],
      },
      {
        heading: 'Smooth Re-Entry Rule',
        body: [
          'Always close a brain break with 2 slow belly breaths and an immediate eyes-on-board micro-prompt so energy channels straight back into learning.',
        ],
      },
    ],
  },
  {
    id: 'res-checklist-1',
    title: 'First-5-Minutes & Final-5-Minutes Lesson Checklist',
    category: 'Teaching Checklists',
    format: 'Interactive Checklist',
    readTime: '2 min',
    gradeBand: 'All Educators',
    summary: 'Run through these 10 crisp habits before and after every class to guarantee smooth openings and unforgettable endings.',
    highlights: ['Interactive check-off ticks', 'Printable desk card', 'Great for new teachers'],
    contentSections: [
      {
        heading: 'Opening Launch (Minutes 0–5)',
        checklist: true,
        body: [
          'Greet students warmly by name near the doorway',
          'Display a visible 2-minute Do-Now / mystery hook on board',
          'Post clear 3-item agenda and exact date inside left board zone',
          'Confirm supplies/handouts are pre-bundled before starting directions',
          'State "Why this matters today" in one plain sentence',
        ],
      },
      {
        heading: 'Protected Closure (Final 5 Minutes)',
        checklist: true,
        body: [
          'Chime/pause instruction 5–6 minutes before dismissal bell',
          'Run one quick active recall (Exit Ticket / Turn & Teach)',
          'Display homework clearly on Zone 3 & check one student echoes it',
          'Allow 60 seconds calm pack-up with clear desk-check',
          'Close on warmth—thank specific effort or curiosity observed today',
        ],
      },
    ],
  },
  {
    id: 'res-checklist-2',
    title: 'Inclusive & Accessible Lesson Audit',
    category: 'Teaching Checklists',
    format: 'Interactive Checklist',
    readTime: '3 min',
    gradeBand: 'All Grades',
    summary: 'Ensure every learner—shy, multilingual, fast-finisher, or sensory-sensitive—feels equipped and welcomed.',
    highlights: ['Universal Design cues', 'Interactive tickboxes', 'Actionable tweaks'],
    contentSections: [
      {
        heading: 'Access & Belonging Checks',
        checklist: true,
        body: [
          'Instructions appear BOTH spoken AND visually numbered/icon-marked',
          'Key new vocabulary terms stay visible with plain definitions or sketches',
          'Every open question protects 3–5 seconds wait time or pair rehearsal',
          'An optional "Hint Strip" and "Stretch Prompt" exist quietly',
          'Examples showcase diverse names, cultures, and real-world careers',
          'Group seating never leaves any student stranded without a partner',
        ],
      },
    ],
  },
  {
    id: 'res-worksheet-1',
    title: 'Printable Student Worksheet: Claim–Evidence–Reasoning (CER)',
    category: 'Worksheets',
    format: 'Printable Sheet',
    readTime: '3 min',
    gradeBand: 'Grade 5–12 (Science & Humanities)',
    summary: 'A versatile 1-page critical thinking template students can reuse across lab reports, history essays, and debates.',
    highlights: ['Ready to print cleanly', 'Includes built-in sentence starters', 'Self-check rubric box'],
    contentSections: [
      {
        heading: 'Prompt Box',
        body: ['Guiding Question: ______________________________________________________________'],
      },
      {
        heading: '1. CLAIM (Your direct 1-sentence answer)',
        body: ['Sentence Starter: "Based on our investigation, I claim that ________________________."'],
      },
      {
        heading: '2. EVIDENCE (Observable facts, quotes, or measured numbers)',
        body: ['Fact 1: ________________________________________________________________________', 'Fact 2: ________________________________________________________________________'],
      },
      {
        heading: '3. REASONING (Why does this proof connect to the science/history rule?)',
        body: ['"This evidence matters because the rule states ________________________________, which shows ________________________________."'],
      },
    ],
  },
  {
    id: 'res-worksheet-2',
    title: 'Printable Exit Ticket Pack (4-Up Quick Cut Strips)',
    category: 'Worksheets',
    format: 'Printable Sheet',
    readTime: '2 min',
    gradeBand: 'All Grades',
    summary: 'Ready-to-print reflection prompts including 3–2–1 Pulse, Traffic Light Confidence, and Spot-the-Mistake.',
    highlights: ['Saves paper (4 per sheet)', 'Fast 2-minute sort', 'Feeds next-day openers'],
    contentSections: [
      {
        heading: 'Template A: 3–2–1 Pulse',
        body: [
          '3 things I understood clearly today: ____________________',
          '2 connections or examples I can give: ____________________',
          '1 question still bouncing in my head: ____________________',
        ],
      },
      {
        heading: 'Template B: Traffic Light Check',
        body: [
          '[ ] GREEN — I could teach this to a friend tomorrow!',
          '[ ] YELLOW — I get most of it, still fuzzy on: ____________',
          '[ ] RED — Please check in with me tomorrow about: ________',
        ],
      },
    ],
  },
  {
    id: 'res-obs-1',
    title: 'Peer Teacher Observation & Coaching Form',
    category: 'Observation Forms',
    format: 'Printable Rubric',
    readTime: '4 min',
    gradeBand: 'Mentors & Leads',
    summary: 'Supportive, non-judgmental 1-page observation tool structured around Glows, Grows, and student talk ratios.',
    highlights: ['Growth-focused coaching', 'Clear observable indicators', 'Zero scary checklists'],
    contentSections: [
      {
        heading: 'Lesson Snapshot Header',
        body: [
          'Educator: ___________________  Observer: ___________________  Date: ___________',
          'Subject/Grade: ___________________  Focus Skill Requested: ___________________',
        ],
      },
      {
        heading: 'Core Observable Indicators (Rate: Strong / Developing / Not Yet Observed)',
        checklist: true,
        body: [
          'Warm entry hook & clear learning goal visible within 3 minutes',
          'Explanations chunked with concrete examples or dual-coded visuals',
          'Wait time ≥3 seconds & equitable cold/pair questioning observed',
          'Positive, specific reinforcement outnumbers corrective reminders',
          'Students actively talk, sketch, or practice ≥50% of lesson minutes',
          'Calm protected closure checks understanding before dismissal',
        ],
      },
      {
        heading: 'Post-Lesson Reflection Exchange',
        body: [
          'Two Concrete Glows (what worked brilliantly & why): __________________________',
          'One High-Leverage Grow (small tweak for next week): ____________________________',
        ],
      },
    ],
  },
  {
    id: 'res-tip-1',
    title: 'Quick Desk Card: 12 Emergency Phrases for Calm Authority',
    category: 'Teaching Tips',
    format: 'Reference Card',
    readTime: '2 min',
    gradeBand: 'All Educators',
    summary: 'Keep these exact steady sentences handy so you never freeze or snap during tense classroom moments.',
    highlights: ['De-escalation phrasing', 'Warm-demander tone', 'Copy-ready scripts'],
    contentSections: [
      {
        heading: 'Redirect Without Drama',
        body: [
          '• "Pause—I care about what you’re saying, let’s pick it up after this 3-minute demo."',
          '• "Thank you for fixing that quietly—back to line 4."',
          '• "Choice time: laptop closed in your bag, or resting on my corner desk till 10:15?"',
        ],
      },
      {
        heading: 'Build Safety & Curiosity',
        body: [
          '• "Don’t say yes just to be polite—tell me which step still feels foggy."',
          '• "Awesome brave guess! Let’s test it against our clue card."',
          '• "Take 30 seconds to reset by the water fountain—glad to have you back steady."',
        ],
      },
    ],
  },
  {
    id: 'res-pd-1',
    title: 'Professional Development Guide: Your First 30 Days of Upgrading Craft',
    category: 'PD Guides',
    format: 'Self-Paced Guide',
    readTime: '6 min',
    gradeBand: 'New & Veteran Teachers',
    summary: 'Avoid burnout by transforming ONE micro-habit per week—not rebuilding every lesson overnight.',
    highlights: ['4-week realistic roadmap', 'Reflective journal prompts', 'Sustainable pacing'],
    contentSections: [
      {
        heading: 'Week 1: Crisp Launches & Closures',
        body: ['Master the doorway greeting, a 2-minute mystery opener, and a protected 5-minute exit ticket across just ONE class section first.'],
      },
      {
        heading: 'Week 2: Upgrading Questioning',
        body: ['Record 10 minutes on your phone (just audio!). Count your average wait time after questions and push gently toward 4 full seconds + Turn & Talk.'],
      },
      {
        heading: 'Week 3: Calm Transitions & Visual Anchors',
        body: ['Adopt one signature quiet signal and practice the 3-Zone whiteboard layout every day until it runs on autopilot.'],
      },
      {
        heading: 'Week 4: Feedback & Relationship Repair',
        body: ['Try the 2×10 chat strategy with one guarded student and swap vague red notes for specific Glow + Grow live coaching.'],
      },
    ],
  },
];
