export type QuizOption = {
  id: string;
  label: string;
  caption?: string;
  emoji?: string;
};

export type QuizQuestion = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  options: QuizOption[];
};

export const quiz: QuizQuestion[] = [
  {
    id: "style",
    eyebrow: "Question 1 of 6",
    title: "Which style feels most like home?",
    subtitle: "There are no wrong answers — just what makes you exhale.",
    options: [
      { id: "scandi", label: "Scandinavian", caption: "Pale woods, soft light, calm", emoji: "🌿" },
      { id: "farmhouse", label: "Modern Farmhouse", caption: "Warm wood, iron, lived-in", emoji: "🏡" },
      { id: "mediterranean", label: "Mediterranean", caption: "Stucco, arches, terracotta", emoji: "🌅" },
      { id: "midcentury", label: "Mid-Century Modern", caption: "Walnut, tapered legs, sun", emoji: "☀️" },
      { id: "japandi", label: "Japandi", caption: "Spare lines, wabi-sabi warmth", emoji: "🎋" },
      { id: "industrial", label: "Industrial Loft", caption: "Brick, steel, open rafters", emoji: "🏭" },
    ],
  },
  {
    id: "setting",
    eyebrow: "Question 2 of 6",
    title: "Where is this dream home?",
    subtitle: "The view out your favorite window.",
    options: [
      { id: "forest", label: "Deep in the forest", emoji: "🌲" },
      { id: "coast", label: "On a quiet coast", emoji: "🌊" },
      { id: "mountain", label: "Tucked in the mountains", emoji: "⛰️" },
      { id: "countryside", label: "Rolling countryside", emoji: "🌾" },
      { id: "lakeside", label: "On a still lake", emoji: "🛶" },
      { id: "city", label: "The heart of the city", emoji: "🌆" },
    ],
  },
  {
    id: "scale",
    eyebrow: "Question 3 of 6",
    title: "How big is your dream?",
    subtitle: "Cozy cottage or sprawling sanctuary?",
    options: [
      { id: "cottage", label: "Cozy cottage", caption: "Small, intentional, warm" },
      { id: "bungalow", label: "Thoughtful bungalow", caption: "One story, flowing" },
      { id: "family", label: "Family home", caption: "Room to gather" },
      { id: "estate", label: "Spacious estate", caption: "Wings, libraries, land" },
    ],
  },
  {
    id: "feature",
    eyebrow: "Question 4 of 6",
    title: "The feature you can't live without.",
    subtitle: "The thing that makes the house a home.",
    options: [
      { id: "fireplace", label: "A grand stone fireplace", emoji: "🔥" },
      { id: "kitchen", label: "A chef's dream kitchen", emoji: "🍳" },
      { id: "library", label: "A two-story library", emoji: "📚" },
      { id: "pool", label: "An infinity pool", emoji: "💧" },
      { id: "garden", label: "A lush private garden", emoji: "🌷" },
      { id: "reading-nook", label: "A window reading nook", emoji: "🪟" },
    ],
  },
  {
    id: "palette",
    eyebrow: "Question 5 of 6",
    title: "Your color soul.",
    subtitle: "The palette you always come back to.",
    options: [
      { id: "earthy", label: "Earthy neutrals", caption: "Clay, oat, chestnut" },
      { id: "misty", label: "Misty & muted", caption: "Fog, linen, sage" },
      { id: "warm-white", label: "Warm whites & wood", caption: "Cream, bleached oak" },
      { id: "moody", label: "Moody & deep", caption: "Charcoal, emerald, ink" },
      { id: "sunbaked", label: "Sun-baked warmth", caption: "Ochre, rust, terracotta" },
      { id: "botanical", label: "Botanical greens", caption: "Olive, moss, fern" },
    ],
  },
  {
    id: "touch",
    eyebrow: "Question 6 of 6",
    title: "One final touch.",
    subtitle: "The detail that makes you smile every morning.",
    options: [
      { id: "skylights", label: "Skylights & morning sun", emoji: "🌞" },
      { id: "beams", label: "Exposed wooden beams", emoji: "🪵" },
      { id: "courtyard", label: "An inner courtyard", emoji: "🍃" },
      { id: "wraparound", label: "A wraparound porch", emoji: "🪑" },
      { id: "floor-ceiling", label: "Floor-to-ceiling windows", emoji: "🪟" },
      { id: "indoor-outdoor", label: "Seamless indoor–outdoor flow", emoji: "🚪" },
    ],
  },
];

export type Answers = Record<string, string>;

export function buildImagePrompt(answers: Answers): string {
  const style = quiz[0].options.find((o) => o.id === answers.style)?.label ?? "modern";
  const setting = quiz[1].options.find((o) => o.id === answers.setting)?.label ?? "countryside";
  const scale = quiz[2].options.find((o) => o.id === answers.scale)?.label ?? "family home";
  const feature = quiz[3].options.find((o) => o.id === answers.feature)?.label ?? "fireplace";
  const palette = quiz[4].options.find((o) => o.id === answers.palette)?.label ?? "earthy neutrals";
  const touch = quiz[5].options.find((o) => o.id === answers.touch)?.label ?? "natural light";

  return [
    `Editorial architectural photograph of a stunning ${style.toLowerCase()} dream home, exterior view at golden hour.`,
    `Setting: ${setting.toLowerCase()}.`,
    `Scale: a ${scale.toLowerCase()}.`,
    `Signature feature: ${feature.toLowerCase()} prominently visible.`,
    `Color palette: ${palette.toLowerCase()}.`,
    `Defining detail: ${touch.toLowerCase()}.`,
    `Cozy and modern, timeless architecture, warm ambient light spilling from windows, lush natural landscaping, wisps of cloud, soft shadow play. Hyper-realistic, high detail, shot on medium-format camera, 35mm lens, shallow depth of field. Architectural Digest cover quality. No text, no watermarks, no people.`,
  ].join(" ");
}

export function buildSummary(answers: Answers): { label: string; value: string }[] {
  return [
    { label: "Style", value: quiz[0].options.find((o) => o.id === answers.style)?.label ?? "—" },
    { label: "Setting", value: quiz[1].options.find((o) => o.id === answers.setting)?.label ?? "—" },
    { label: "Scale", value: quiz[2].options.find((o) => o.id === answers.scale)?.label ?? "—" },
    { label: "Feature", value: quiz[3].options.find((o) => o.id === answers.feature)?.label ?? "—" },
    { label: "Palette", value: quiz[4].options.find((o) => o.id === answers.palette)?.label ?? "—" },
    { label: "Detail", value: quiz[5].options.find((o) => o.id === answers.touch)?.label ?? "—" },
  ];
}
