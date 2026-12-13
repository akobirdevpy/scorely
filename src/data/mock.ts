// Local sample data. Replace with backend queries later; shapes are kept API-friendly.
export type Skill = "Listening" | "Reading" | "Writing" | "Speaking";

export const student = { name: "Akobir Saidov", first: "Akobir", initials: "AS", target: 7.5, examDate: "14 Feb 2027", streak: 6 };

export const skillScores: { skill: Skill; band: number; change: number; tests: number }[] = [
  { skill: "Listening", band: 7.5, change: 0.5, tests: 9 },
  { skill: "Reading", band: 7.0, change: 0.5, tests: 11 },
  { skill: "Writing", band: 6.0, change: 0, tests: 6 },
  { skill: "Speaking", band: 6.5, change: 0.5, tests: 4 },
];

/** IELTS overall: mean of four skills rounded to the nearest 0.5 (.25 rounds up, .75 rounds up). */
export function overallBand(bands: number[]): number {
  if (bands.length === 0) return 0;
  const avg = bands.reduce((a, b) => a + b, 0) / bands.length;
  return Math.floor(avg * 2 + 0.5) / 2;
}

export const progress = [
  { label: "Sep", band: 5.5 }, { label: "Oct", band: 6.0 }, { label: "Oct", band: 6.0 },
  { label: "Nov", band: 6.5 }, { label: "Nov", band: 6.5 }, { label: "Dec", band: 7.0 },
];

export const activity = [
  { title: "Academic Reading — Passage 2", skill: "Reading" as Skill, when: "Today, 08:40", result: "Band 7.0", detail: "29/40 correct" },
  { title: "Listening Section 3 — University seminar", skill: "Listening" as Skill, when: "Yesterday", result: "Band 7.5", detail: "33/40 correct" },
  { title: "Writing Task 2 — Remote work essay", skill: "Writing" as Skill, when: "10 Dec", result: "Band 6.0", detail: "268 words" },
  { title: "Speaking Part 2 — Describe a journey", skill: "Speaking" as Skill, when: "8 Dec", result: "Band 6.5", detail: "2 min 04 s" },
];

export const mockTests = [
  { id: "ac-12", title: "Academic Mock Test 12", duration: "2 h 45 min", sections: 4, status: "New" },
  { id: "ac-11", title: "Academic Mock Test 11", duration: "2 h 45 min", sections: 4, status: "In progress" },
  { id: "gt-04", title: "General Training Mock 4", duration: "2 h 45 min", sections: 4, status: "New" },
];

export const nextSteps = [
  { title: "Practise Writing Task 2 coherence", reason: "Writing is your lowest skill — 1.5 bands below target.", to: "/practice/writing" as const },
  { title: "Timed Reading: True / False / Not Given", reason: "You missed 5 of 8 TFNG questions last week.", to: "/practice/reading" as const },
  { title: "Speaking Part 3 fluency drills", reason: "Extend answers beyond 30 seconds.", to: "/practice" as const },
];

export type Level = "Beginner" | "Intermediate" | "Advanced";
export const practiceSets: Record<Skill | "Mock", { title: string; desc: string; level: Level; meta: string; to?: "/practice/reading" | "/practice/writing" }[]> = {
  Listening: [
    { title: "Section 1 — Booking a hotel room", desc: "Everyday conversation, form completion.", level: "Beginner", meta: "10 questions · 8 min" },
    { title: "Section 3 — Research project discussion", desc: "Academic discussion, multiple choice.", level: "Intermediate", meta: "10 questions · 10 min" },
    { title: "Section 4 — Lecture on urban ecology", desc: "Monologue, note completion.", level: "Advanced", meta: "10 questions · 10 min" },
  ],
  Reading: [
    { title: "The History of Glass", desc: "Short academic passage with mixed question types.", level: "Intermediate", meta: "6 questions · 20 min", to: "/practice/reading" },
    { title: "Sleep and Memory", desc: "Matching headings and summary completion.", level: "Advanced", meta: "13 questions · 20 min" },
    { title: "Community Gardens", desc: "True / False / Not Given practice.", level: "Beginner", meta: "8 questions · 15 min" },
  ],
  Writing: [
    { title: "Task 1 — Line graph", desc: "Describe trends in energy consumption.", level: "Intermediate", meta: "150 words · 20 min", to: "/practice/writing" },
    { title: "Task 2 — Opinion essay", desc: "Remote work and city life.", level: "Advanced", meta: "250 words · 40 min", to: "/practice/writing" },
  ],
  Speaking: [
    { title: "Part 1 — Hometown and studies", desc: "Short personal questions.", level: "Beginner", meta: "12 questions · 5 min" },
    { title: "Part 2 — Cue card: a memorable trip", desc: "One minute preparation, two minutes talk.", level: "Intermediate", meta: "1 topic · 4 min" },
    { title: "Part 3 — Tourism and environment", desc: "Abstract discussion questions.", level: "Advanced", meta: "6 questions · 5 min" },
  ],
  Mock: [
    { title: "Academic Mock Test 12", desc: "Full computer-based test, all four skills.", level: "Advanced", meta: "2 h 45 min" },
    { title: "General Training Mock 4", desc: "Full test for migration and work routes.", level: "Intermediate", meta: "2 h 45 min" },
  ],
};

export const readingPassage = {
  title: "The History of Glass",
  paragraphs: [
    "A. From our earliest origins, humans have been making use of glass. Historians have discovered that a type of natural glass — obsidian — formed in places such as the mouth of a volcano as a result of the intense heat of an eruption melting sand, was first used as tips for spears.",
    "B. Archaeologists have even found evidence of man-made glass which dates back to 4000 BC; this took the form of glazes used for coating stone beads. It was not until 1500 BC, however, that the first hollow glass container was made by covering a sand core with a layer of molten glass.",
    "C. Glass blowing became the most common way to make glass containers from the first century BC. The glass made during this time was highly coloured due to the impurities of the raw material. In the first century AD, methods of creating colourless glass were developed, which was then tinted by the addition of colouring materials.",
    "D. The secret of glass making was taken across Europe by the Romans during this century. However, they guarded the skills and technology required to make glass very closely, and it was not until their empire collapsed in 476 AD that glass-making knowledge became widespread throughout Europe and the Middle East.",
  ],
};

export type Question =
  | { id: number; type: "tfng"; text: string; answer: "TRUE" | "FALSE" | "NOT GIVEN" }
  | { id: number; type: "gap"; text: string; answer: string };

export const readingQuestions: Question[] = [
  { id: 1, type: "tfng", text: "The first use of glass by humans was for spear tips.", answer: "TRUE" },
  { id: 2, type: "tfng", text: "Man-made glass was first used to make hollow containers.", answer: "FALSE" },
  { id: 3, type: "tfng", text: "Colourless glass was more expensive than coloured glass.", answer: "NOT GIVEN" },
  { id: 4, type: "gap", text: "Natural glass called ______ was formed by volcanic heat.", answer: "obsidian" },
  { id: 5, type: "gap", text: "Early man-made glass was used as a glaze for stone ______.", answer: "beads" },
  { id: 6, type: "gap", text: "Glass-making knowledge spread after the collapse of the ______ empire.", answer: "roman" },
];

export const writingTasks = {
  task1: {
    label: "Task 1", minWords: 150, minutes: 20,
    prompt: "The graph below shows household energy consumption in the UK from 1990 to 2020, by source (gas, electricity, oil and renewables). Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",
  },
  task2: {
    label: "Task 2", minWords: 250, minutes: 40,
    prompt: "Some people believe that working from home benefits both employees and employers, while others think it harms communication and productivity. Discuss both views and give your own opinion. Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
  },
};

export function countWords(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}
