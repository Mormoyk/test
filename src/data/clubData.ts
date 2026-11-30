export type SegmentCategory = 'All' | 'Olympiads' | 'Team Events' | 'Logic & Speed' | 'Workshops';

export interface MathSegment {
  id: string;
  title: string;
  category: Exclude<SegmentCategory, 'All'>;
  date: string;
  feeLabel: string;
  teamFormat: string;
  eligibility: string;
  shortDesc: string;
  fullDesc: string;
  syllabus: string[];
  rules: string[];
  venue: string;
  motif: 'euler' | 'lattice' | 'cube' | 'fractal' | 'cipher' | 'calculus';
}

export interface JoinStep {
  number: string;
  title: string;
  description: string;
}

export interface MathChallenge {
  id: string;
  topic: 'Number Theory' | 'Geometry' | 'Combinatorics';
  difficulty: string;
  title: string;
  statement: string;
  hint: string;
  answer: string;
  acceptedAnswers: string[];
  unitHint: string;
  solutionSteps: string[];
}

export interface ExecutiveMember {
  name: string;
  role: string;
  division: string;
  initials: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CLUB_LOGO_PATH = '/assets/aistudio/accmc_1870b28f.png';

export const OLYMPIAD_TARGET_ISO = '2026-12-11T09:00:00+06:00';

export const JOIN_STEPS: JoinStep[] = [
  {
    number: '01',
    title: 'Register Online',
    description:
      'Submit your student details, ACC roll or institution name, and select your preferred Olympiad tracks.',
  },
  {
    number: '02',
    title: 'Join Weekly Circles',
    description:
      'Attend Thursday afternoon problem-solving workshops led by senior Olympiad medalists and faculty mentors.',
  },
  {
    number: '03',
    title: 'Qualify in Intra Rounds',
    description:
      'Compete in monthly timed diagnostics and team relays to earn placement in the official ACC Mathematics Squad.',
  },
  {
    number: '04',
    title: 'Receive Pass & Compete',
    description:
      'Generate your verification pass ID and represent Adamjee Cantonment College at national and inter-college arenas.',
  },
];

export const MATH_SEGMENTS: MathSegment[] = [
  {
    id: 'individual-math-olympiad',
    title: 'Individual Math Olympiad',
    category: 'Olympiads',
    date: '11 Dec 2026',
    feeLabel: 'Free Entry',
    teamFormat: 'Solo · 90 Minutes',
    eligibility: 'Class XI & XII / HSC & A-Level',
    shortDesc:
      'Rigorous proof and short-answer contest spanning Number Theory, Euclidean Geometry, Algebra, and Combinatorics.',
    fullDesc:
      'The flagship competition of ACCMC tests analytical depth and creative proof-writing without calculators. Participants solve 10 escalating problems across two tiers: Short Answer (6 problems) and Full Written Proof (4 problems).',
    syllabus: [
      'Modular arithmetic, Diophantine equations & Fermat’s Little Theorem',
      'Triangle centers, cyclic quadrilaterals & power of a point',
      'Vieta jumping, inequalities (AM-GM, Cauchy-Schwarz) & polynomials',
      'Bijections, pigeonhole principle & recurrence relations',
    ],
    rules: [
      'Duration is 90 minutes sharp; gates close 15 minutes prior to kickoff.',
      'Electronic calculators, smartwatches, and formula sheets are strictly prohibited.',
      'All geometric constructions and proofs must show complete logical steps for full credit.',
      'Tie-breakers are decided by score on the final two proof problems.',
    ],
    venue: 'Academic Building Hall A, Adamjee Cantonment College',
    motif: 'euler',
  },
  {
    id: 'math-relay-duel',
    title: 'Math Relay & Team Duel',
    category: 'Team Events',
    date: '11 Dec 2026',
    feeLabel: 'Free Entry',
    teamFormat: 'Team of 3 · 60 Minutes',
    eligibility: 'Inter-College Teams (Same Institution)',
    shortDesc:
      'High-tempo sequential problem-passing challenge where each teammate’s numerical output unlocks the next stage.',
    fullDesc:
      'Strategy meets accuracy under clock pressure. Three teammates sit in sequential stations; Player 1 solves Problem A and passes the integer answer to Player 2, whose Problem B depends directly on that value.',
    syllabus: [
      'Rapid algebraic substitution & functional evaluations',
      'Coordinate geometry distances, slopes & conic intersections',
      'Counting principles, probability & finite series summation',
    ],
    rules: [
      'Each team consists of exactly 3 members from the same college.',
      'Verbal communication between stations is forbidden; only the answer slip is passed forward.',
      'Two relay heats of 30 minutes each determine the top 6 squads advancing to the stage duel.',
    ],
    venue: 'Auditorium Annex, Adamjee Cantonment College',
    motif: 'lattice',
  },
  {
    id: 'rubiks-speed-math',
    title: "Rubik's Cube & Speed Math",
    category: 'Logic & Speed',
    date: '12 Dec 2026',
    feeLabel: 'Free Entry',
    teamFormat: 'Solo · Knockout Heats',
    eligibility: 'Open to All Registered Students',
    shortDesc:
      'Twin sprint combining WCA-standard 3x3x3 speedcubing heats with rapid mental arithmetic calculation rounds.',
    fullDesc:
      'Designed for sharp spatial intuition and lightning mental computation. Competitors can enter either the 3x3x3 Speedcubing bracket, the Mental Arithmetic Sprint, or the combined Iron Calculator title.',
    syllabus: [
      'WCA-standard 3x3x3 scrambling & Ao5 (Average of 5) timing',
      'Multi-digit mental multiplication, roots & modular remainder sprints',
      'Pattern recognition & finite sequence extrapolation',
    ],
    rules: [
      'Participants must bring their own stickerless or stickered 3x3x3 cube.',
      '15-second inspection window enforced per solve using Stackmat timers.',
      'No scratch paper is allowed during the Mental Arithmetic buzzer finals.',
    ],
    venue: 'College Quadrangle Pavilion',
    motif: 'cube',
  },
  {
    id: 'wall-magazine-expo',
    title: 'Math Wall Magazine & Expo',
    category: 'Team Events',
    date: '12 Dec 2026',
    feeLabel: 'Free Entry',
    teamFormat: 'Team of 2–4',
    eligibility: 'Class XI & XII / Intra & Inter-College',
    shortDesc:
      'Showcase original mathematical visualizations, fractal models, geometric mechanisms, and historical theorem boards.',
    fullDesc:
      'Where mathematical beauty becomes tangible. Teams present handcrafted wall magazines or physical geometric models explaining paradoxes, tessellations, golden ratio architectures, or chaos theory.',
    syllabus: [
      'Hyperbolic & Penrose tessellations, origami polyhedra',
      'Visual proofs of classical theorems & non-Euclidean models',
      'Interactive probability machines (Galton boards, buffon needles)',
    ],
    rules: [
      'Wall magazines must stay within 4 ft × 3 ft display bounds.',
      'At least two team members must remain at the booth during jury evaluation.',
      'Originality of mathematical explanation carries 40% of total jury score.',
    ],
    venue: 'Central Corridor Gallery, ACC',
    motif: 'fractal',
  },
  {
    id: 'sudoku-cryptography',
    title: 'Sudoku & Cipher Marathon',
    category: 'Logic & Speed',
    date: '12 Dec 2026',
    feeLabel: 'Free Entry',
    teamFormat: 'Solo · 75 Minutes',
    eligibility: 'Class XI & XII / Open Track',
    shortDesc:
      'Multi-stage deductive logic gauntlet featuring Killer Sudoku, KenKen grids, and classical cryptographic ciphers.',
    fullDesc:
      'Test pure deductive precision without prior calculus prerequisites. The marathon escalates through classic 9x9 Sudoku, irregular Jigsaw grids, arithmetic KenKen cages, and Vigenère/RSA modular cipher decryption.',
    syllabus: [
      'Classic, Diagonal & Killer Sudoku elimination techniques',
      'KenKen & Kakuro arithmetic partitioning',
      'Caesar, Affine, and modular substitution cipher decoding',
    ],
    rules: [
      'Bring blue or black ballpoint pens and pencils with erasers.',
      'Partial marks are awarded only on completed puzzle sub-grids.',
      'Early finishers earn bonus time-multiplier points upon 100% verified grids.',
    ],
    venue: 'Room 304, Science Block, ACC',
    motif: 'cipher',
  },
  {
    id: 'olympiad-bootcamp',
    title: 'Calculus & BdMO Bootcamp',
    category: 'Workshops',
    date: 'Every Thursday',
    feeLabel: 'Members Only',
    teamFormat: 'Seminar · 2 Hours',
    eligibility: 'ACCMC Registered Members',
    shortDesc:
      'Weekly mentored problem-solving seminar preparing ACCians for Bangladesh Mathematical Olympiad & university admissions.',
    fullDesc:
      'Our flagship recurring academic circle. Senior club mentors and Department of Mathematics faculty break down past IMO, APMO, and BdMO National problems alongside advanced integration and olympiad proof techniques.',
    syllabus: [
      'Olympiad Number Theory & polynomial roots workshop',
      'Synthetic Geometry & inversion transformations',
      'Generating functions & advanced combinatorics',
    ],
    rules: [
      'Open to all active ACCMC members with valid club ID.',
      'Weekly problem sets are distributed 48 hours prior to Thursday discussion.',
      'Attendance in 75% of sessions qualifies members for official Olympiad sponsorship.',
    ],
    venue: 'Mathematics Seminar Room, ACC',
    motif: 'calculus',
  },
];

export const WEEKLY_CHALLENGES: MathChallenge[] = [
  {
    id: 'nt-2026',
    topic: 'Number Theory',
    difficulty: 'BdMO National Level',
    title: 'Trailing Power Residue',
    statement:
      'Find the last two digits (as a two-digit integer) of the sum 7¹ + 7² + 7³ + ⋯ + 7²⁰²⁶.',
    hint: 'Notice that powers of 7 modulo 100 repeat with a cycle of length 4 because 7⁴ = 2401 ≡ 1 (mod 100).',
    answer: '56',
    acceptedAnswers: ['56'],
    unitHint: 'Enter a two-digit integer (e.g. 42)',
    solutionSteps: [
      'Compute 7⁴ = 2401 ≡ 1 (mod 100), so the sequence 7ⁿ mod 100 is periodic with period 4.',
      'Sum of one full block of 4 consecutive powers: 7¹ + 7² + 7³ + 7⁴ ≡ 7 + 49 + 43 + 1 = 100 ≡ 0 (mod 100).',
      'Since 2026 = 4 × 506 + 2, the first 2024 terms sum to 0 modulo 100.',
      'Only the final two terms remain: 7²⁰²⁵ + 7²⁰²⁶ ≡ 7¹ + 7² = 7 + 49 = 56 (mod 100).',
    ],
  },
  {
    id: 'geo-2026',
    topic: 'Geometry',
    difficulty: 'Higher Secondary Track',
    title: 'Inscribed Right Triangle Radius',
    statement:
      'A right-angled triangle has legs of lengths 9 cm and 12 cm. What is the area (in cm²) of its inscribed circle divided by π?',
    hint: 'First find the hypotenuse using Pythagoras, then apply the right-triangle inradius formula r = (a + b − c) / 2.',
    answer: '9',
    acceptedAnswers: ['9', '9.0'],
    unitHint: 'Enter an integer value for Area / π',
    solutionSteps: [
      'The hypotenuse is c = √(9² + 12²) = √(81 + 144) = √225 = 15 cm.',
      'For any right triangle, the inradius is r = (a + b − c) / 2 = (9 + 12 − 15) / 2 = 3 cm.',
      'The area of the inscribed circle is πr² = 9π cm².',
      'Dividing by π yields 9.',
    ],
  },
  {
    id: 'comb-2026',
    topic: 'Combinatorics',
    difficulty: 'Relay Qualifier',
    title: 'Subsets Without Consecutive Integers',
    statement:
      'How many subsets of {1, 2, 3, 4, 5, 6, 7} contain no two consecutive integers? (Include the empty set.)',
    hint: 'Let aₙ be the number of valid subsets of {1, ..., n}. Show that aₙ = aₙ₋₁ + aₙ₋₂ with a₁ = 2 and a₂ = 3.',
    answer: '34',
    acceptedAnswers: ['34'],
    unitHint: 'Enter total number of valid subsets',
    solutionSteps: [
      'Define aₙ as the count of subsets of {1, ..., n} with no consecutive elements.',
      'Base cases: a₁ = 2 ({}, {1}), a₂ = 3 ({}, {1}, {2}).',
      'For n ≥ 3: subsets either exclude n (giving aₙ₋₁ choices) or include n and exclude n−1 (giving aₙ₋₂ choices).',
      'Thus aₙ follows Fibonacci: a₃ = 5, a₄ = 8, a₅ = 13, a₆ = 21, a₇ = 34.',
    ],
  },
];

export const EXECUTIVE_TEAM: ExecutiveMember[] = [
  {
    name: 'Prof. Md. Zahurul Islam',
    role: 'Chief Moderator',
    division: 'Department of Mathematics · ACC',
    initials: 'ZI',
  },
  {
    name: 'Nafis Rahman Chowdhury',
    role: 'President',
    division: 'Class XII · Science (Morning)',
    initials: 'NC',
  },
  {
    name: 'Tahmidul Hasan Sakib',
    role: 'General Secretary',
    division: 'Class XII · Science (Day)',
    initials: 'TS',
  },
  {
    name: 'Farhan Sadik Abrar',
    role: 'Olympiad & Academic Secretary',
    division: 'BdMO National Finalist · Class XII',
    initials: 'FA',
  },
  {
    name: 'Tasnimul Karim',
    role: 'Organizing Secretary',
    division: 'Class XII · Science (English Version)',
    initials: 'TK',
  },
  {
    name: 'Mahir Ashhab',
    role: 'Publications & Problem Curator',
    division: 'Class XI · Science',
    initials: 'MA',
  },
];

export const ELIGIBLE_COLLEGES: string[] = [
  'Adamjee Cantonment College (Host)',
  'Notre Dame College',
  'Viqarunnisa Noon School & College',
  'Holy Cross College',
  'Dhaka Residential Model College',
  'Rajuk Uttara Model College',
  'Mirpur Cantonment Public School & College',
  'Shaheed Bir Uttam Lt. Anwar Girls’ College',
  'BAF Shaheen College Dhaka',
  'BAF Shaheen College Kurmitola',
  'St. Joseph Higher Secondary School',
  'Dhaka City College',
  'Dhaka College',
  'Birshreshtha Noor Mohammad Public College',
  'Birshreshtha Munshi Abdur Rouf Public College',
  'Ideal School and College, Motijheel',
  'Motijheel Government Boys’ High School & College',
  'Government Science College',
  'Willes Little Flower School & College',
  'Milestone College',
  'Savar Cantonment Public School & College',
  'Scholastica (A-Level)',
  'Mastermind School (A-Level)',
  'Sunbeams (A-Level)',
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I join Adamjee Cantonment College Mathematics Club?',
    answer:
      'Any current Class XI or XII student of Adamjee Cantonment College (Bangla or English Version) can apply directly using the Join Club registration modal on this portal. After submitting your college roll and section, attend the Thursday orientation in the Mathematics Seminar Room to activate your member ID.',
  },
  {
    id: 'faq-2',
    question: 'Who is eligible to compete in the ACCMC Math Olympiad 2026?',
    answer:
      'Our Intra-College tracks are open exclusively to ACCians, while our Inter-College Carnival segments welcome Class XI, Class XII, HSC, and A-Level equivalent students from all invited Dhaka and Cantonment institutions.',
  },
  {
    id: 'faq-3',
    question: 'Is there any registration fee for ACC students or external guests?',
    answer:
      'Individual Olympiads, Cipher Marathon, Speed Math, and Relay qualifiers carry Free Entry for all verified registrants. Simply complete online registration before the deadline to receive your digital entry pass.',
  },
  {
    id: 'faq-4',
    question: 'Can I participate in multiple segments on event days?',
    answer:
      'Yes. You may register for up to three segments as long as their scheduled exam windows do not overlap. For instance, you can enter Individual Math Olympiad (11 Dec morning) alongside Sudoku & Cipher Marathon (12 Dec).',
  },
  {
    id: 'faq-5',
    question: 'Are scientific calculators allowed during Olympiad segments?',
    answer:
      'No. In alignment with BdMO and International Mathematical Olympiad standards, calculators, smartphones, and smartwatches are not permitted in the Individual Olympiad, Relay Duel, or Speed Math rounds.',
  },
  {
    id: 'faq-6',
    question: 'What documents must participants bring on event days?',
    answer:
      'Bring your printed or mobile ACCMC Verification Pass ID along with a valid Institutional Student ID card. Pens, pencils, geometry compasses, and rulers are recommended for geometry proof sketches.',
  },
];
