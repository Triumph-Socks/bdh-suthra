/* ------------------------------------------------------------------ */
/*  The Paradox & Neural Graph of Buddhist Philosophy — dataset        */
/*  Nodes: 5 categories · Links: 4 relationship types                  */
/* ------------------------------------------------------------------ */

export type NodeCategory = "sutta" | "concept" | "practice" | "meditation" | "state";
export type EdgeType = "resolves" | "conditioned" | "cultivates" | "expounded";

export interface BuddhaNode {
  id: string;
  label: string;
  pali: string;
  category: NodeCategory;
  summary: string;
  paradox?: string;
  practice?: string;
  quote?: string;
}

export interface BuddhaLink {
  source: string;
  target: string;
  type: EdgeType;
  note?: string;
}

/* ------------------------------- meta ------------------------------ */

export interface CategoryMeta {
  label: string;
  plural: string;
  color: string;
  soft: string;
  blurb: string;
}

export const CATEGORY_ORDER: NodeCategory[] = ["sutta", "concept", "practice", "meditation", "state"];

export const CATEGORY_META: Record<NodeCategory, CategoryMeta> = {
  sutta: {
    label: "Sutta · Text",
    plural: "Suttas & Śāstras",
    color: "#E8B04B",
    soft: "rgba(232,176,75,0.14)",
    blurb: "Canonical discourses — the Pāli suttas and the Mahāyāna Perfection-of-Wisdom texts that anchor the web.",
  },
  concept: {
    label: "Paradox · Concept",
    plural: "Paradoxes & Core Concepts",
    color: "#EE6C8F",
    soft: "rgba(238,108,143,0.14)",
    blurb: "The knots of the teaching: no-self vs. rebirth, emptiness vs. form, saṃsāra vs. nibbāna — and their resolutions.",
  },
  practice: {
    label: "Path · Framework",
    plural: "Practice Frameworks",
    color: "#43D6A5",
    soft: "rgba(67,214,165,0.14)",
    blurb: "Maps of training: the Four Noble Truths, the Eightfold Path, the 37 Factors, the Pāramitās.",
  },
  meditation: {
    label: "Meditation Mode",
    plural: "Meditation Modes",
    color: "#58B7F2",
    soft: "rgba(88,183,242,0.14)",
    blurb: "Live techniques: breath, insight, kasiṇa absorption, loving-kindness, shikantaza.",
  },
  state: {
    label: "Mental State",
    plural: "Mental States & Factors",
    color: "#B48CF2",
    soft: "rgba(180,140,242,0.14)",
    blurb: "What the mind becomes: jhāna absorptions, the hindrances that cloud it, the awakening factors that clear it.",
  },
};

export interface EdgeMeta {
  label: string;
  verb: string;      // source → target
  inverse: string;   // target ← source
  color: string;
  particles: boolean;
  arrow: boolean;
}

export const EDGE_META: Record<EdgeType, EdgeMeta> = {
  resolves: {
    label: "Resolves / Explains",
    verb: "resolves",
    inverse: "resolved by",
    color: "#F2C14E",
    particles: true,
    arrow: true,
  },
  conditioned: {
    label: "Conditions / Leads To",
    verb: "conditions",
    inverse: "conditioned by",
    color: "#5FD3C4",
    particles: true,
    arrow: true,
  },
  cultivates: {
    label: "Cultivates / Antidote",
    verb: "cultivates",
    inverse: "cultivated by",
    color: "#7FB3F5",
    particles: true,
    arrow: false,
  },
  expounded: {
    label: "Expounded In",
    verb: "expounded in",
    inverse: "expounds",
    color: "#8B93A7",
    particles: false,
    arrow: false,
  },
};

/* ------------------------------- nodes ----------------------------- */

export const NODES: BuddhaNode[] = [
  /* ~~~~~ Suttas & Texts ~~~~~ */
  {
    id: "heart-sutta",
    label: "Heart Sūtra",
    pali: "Prajñāpāramitā Hṛdaya",
    category: "sutta",
    quote: "“Form is emptiness, emptiness is form. Emptiness is not other than form, form is not other than emptiness.”",
    summary:
      "Two hundred sixty syllables carrying the entire Perfection of Wisdom. Avalokiteśvara looks down from on high, sees the five aggregates empty of own-nature — and crosses over all suffering.",
    practice:
      "Chanted daily in Zen monasteries; in zazen the lines are not interpreted but inhabited — each phrase a finger pointing back at direct seeing.",
  },
  {
    id: "diamond-sutta",
    label: "Diamond Sūtra",
    pali: "Vajracchedikā Prajñāpāramitā",
    category: "sutta",
    quote: "“All conditioned phenomena are like a dream, a bubble, a flash of lightning, a dew-drop, a morning star — thus should one regard them.”",
    summary:
      "The diamond that cuts through concepts — including “Buddha”, “path” and “liberation” themselves. The teaching is a raft to be abandoned once crossed, not carried on the back.",
    practice:
      "Contemplate the sūtra's own formula: “A is not A, therefore it is called A.” Every view it builds, it dissolves — the method of non-abiding at the heart of Chan and Zen.",
  },
  {
    id: "dhammacakka",
    label: "Dhammacakkappavattana Sutta",
    pali: "SN 56.11 · Setting the Wheel in Motion",
    category: "sutta",
    quote: "“Avoiding both extremes, the Tathāgata has awakened to the Middle Way — giving vision, giving knowledge, leading to peace, direct knowledge and Nibbāna.”",
    summary:
      "The first sermon, at the Deer Park in Sārnāth: the Middle Way between indulgence and self-mortification, and the Four Noble Truths. The wheel of Dhamma is set rolling and never turned back.",
  },
  {
    id: "anattalakkhana",
    label: "Anattalakkhaṇa Sutta",
    pali: "SN 22.59 · The Not-Self Characteristic",
    category: "sutta",
    quote: "“Form is not self. Were form self, it would not lead to affliction.”",
    summary:
      "The second discourse, given to the five ascetics. Each of the five aggregates is examined and found to be “not mine, not me, not my self” — and by its end all five listeners are fully liberated.",
    practice:
      "Apply the sutta's three questions to any experience right now: is it permanent? is it satisfactory? can it be taken as “me”? Then watch what remains.",
  },
  {
    id: "mahaparinibbana",
    label: "Mahāparinibbāna Sutta",
    pali: "DN 16 · The Great Passing",
    category: "sutta",
    quote: "“Be islands unto yourselves, Ānanda, be your own refuge, with no other refuge. The Dhamma is your island.”",
    summary:
      "The Buddha's final journey, last meal, last words: “All conditioned things are subject to decay — strive on with diligence.” The discourse that most insistently hands the teaching back to the practitioner.",
    practice:
      "The final instruction: dwell contemplating body, feeling, mind and dhammas — the 37 factors of enlightenment as the sole inheritance, with no successor appointed.",
  },
  {
    id: "kaccanagotta",
    label: "Kaccānagotta Sutta",
    pali: "SN 12.15 · To Kaccāna",
    category: "sutta",
    quote: "“‘All exists’: that is one extreme. ‘All does not exist’: that is the second. Avoiding both, the Tathāgata teaches the Dhamma by the middle.”",
    summary:
      "The sharpest statement of Right View in the Canon: neither eternalism (“I exist forever”) nor annihilationism (“death ends everything”) — only conditions arising and ceasing.",
    practice:
      "When torn between “I am something” and “I am nothing”, return to the middle question: what conditions are actually present, right now?",
  },
  {
    id: "satipatthana-sutta",
    label: "Satipaṭṭhāna Sutta",
    pali: "MN 10 · The Foundations of Mindfulness",
    category: "sutta",
    quote: "“This is the direct path for the purification of beings… for the realization of Nibbāna.”",
    summary:
      "The most commented-upon discourse in the Theravāda world: systematic attention to body, feeling, mind and dhammas — the hindrances and the awakening factors included among the objects themselves.",
  },
  {
    id: "anapanasati-sutta",
    label: "Ānāpānasati Sutta",
    pali: "MN 118 · Mindfulness of Breathing",
    category: "sutta",
    quote: "“Mindfulness of breathing, developed and cultivated, fulfils the four foundations of mindfulness; the four foundations fulfil the seven awakening factors.”",
    summary:
      "Sixteen steps in four tetrads — from calming the bodily formation to contemplating relinquishment — showing that a single breath contains the entire path.",
  },
  {
    id: "mahanidana",
    label: "Mahānidāna Sutta",
    pali: "DN 15 · The Great Causes",
    category: "sutta",
    quote: "“Deep is dependent origination, Ānanda, and deep it appears. Not understanding it, the world is like a tangled ball of thread.”",
    summary:
      "The most detailed canonical analysis of the chain of conditionality — and a warning against treating it as a simple formula.",
  },
  {
    id: "culamalunky",
    label: "Cūḷamālukya Sutta",
    pali: "MN 63 · To Mālukyaputta",
    category: "sutta",
    quote: "“Like a man struck by a poisoned arrow who refuses treatment until he knows the archer's name and clan.”",
    summary:
      "The parable of the poisoned arrow: whether the world is eternal or infinite, whether soul and body are identical — undeclared, because none of it conduces to disenchantment, dispassion and cessation.",
    practice:
      "A razor for metaphysics: before entertaining any question, ask — does settling this end suffering? If not, set it down and return to the breath.",
  },

  /* ~~~~~ Paradoxes & Core Concepts ~~~~~ */
  {
    id: "anatta",
    label: "Anattā · No-Self",
    pali: "Anattā / Anātman",
    category: "concept",
    summary:
      "No permanent, independent agent is found anywhere in the five aggregates. Yet beings are reborn, kamma ripens and the path is walked — a stream whose water is never the same from moment to moment.",
    paradox:
      "If there is no self, who is reborn? Who meditates? Who attains Nibbāna? The Canon answers: the question itself is the thicket of views. There is action without an actor, fruit without a receiver.",
    practice:
      "Not a belief to adopt but an observation to make: look for the self in body, feeling, perception, formations and consciousness — exactly as the Anattalakkhaṇa Sutta prescribes.",
  },
  {
    id: "sunyata",
    label: "Śūnyatā · Emptiness vs. Form",
    pali: "Śūnyatā / Suññatā",
    category: "concept",
    summary:
      "All phenomena are empty of intrinsic, independent existence — they subsist only as dependently-arisen patterns. And yet forms shimmer, tea is hot, and compassion acts.",
    paradox:
      "If everything is empty, how can anything arise — and why practise to attain what was never lost? To keep emptiness from hardening into another “thing”, emptiness itself must be empty.",
    practice:
      "Look at any object — a cup, a thought, a self — and find what it is made of, other than everything else.",
  },
  {
    id: "nibbana-samsara",
    label: "Nibbāna vs. Saṃsāra",
    pali: "Nirvāṇa / Saṃsāra",
    category: "concept",
    summary:
      "The round of rebirth and its cessation are presented as opposites — the burning shore and the cool far shore. Yet the Mādhyamika refuses the map that places them apart.",
    paradox:
      "“There is not the slightest difference between saṃsāra and nibbāna” (Nāgārjuna, MMK 25:19). Is liberation a place one goes — or the same place seen without grasping? And if Nibbāna is unconditioned, how can a conditioned path reach it?",
    practice:
      "In vipassanā and zazen the question is not solved but dissolved: sit, and the shore is crossed by no longer looking for one.",
  },
  {
    id: "paticcasamuppada",
    label: "Dependent Origination",
    pali: "Paṭiccasamuppāda / Pratītyasamutpāda",
    category: "concept",
    summary:
      "When this is, that is; with the arising of this, that arises. When this is not, that is not; with the cessation of this, that ceases. Twelve links, from ignorance to ageing-and-death — and the same formula reversed for the ending of suffering.",
    paradox:
      "“One who sees dependent origination sees the Dhamma.” It is the middle that explains how there can be rebirth without a self, and cessation without annihilation.",
    practice:
      "Trace one link in real time: contact → feeling → craving. Catch the chain at feeling, and the whole wheel slows.",
  },
  {
    id: "two-truths",
    label: "The Two Truths",
    pali: "Saṃvṛti & Paramārtha Satya",
    category: "concept",
    summary:
      "Conventional truth — tables, persons, you and me — and ultimate truth — emptiness, dependently-arisen flow. The Mādhyamika holds both without letting either swallow the other.",
    paradox:
      "Both truths are true — and clinging to either as the only truth is the error. Without the conventional, compassion has no one to embrace; without the ultimate, no one to release.",
    practice:
      "Live in the conventional with ultimate lightness: act with total responsibility, hold no actor as solid.",
  },
  {
    id: "middle-way",
    label: "The Middle Way",
    pali: "Majjhimā Paṭipadā / Madhyamā Pratipadā",
    category: "concept",
    summary:
      "Not a compromise between extremes but a refusal of the axis they hang from: between indulgence and self-mortification, between eternalism and annihilationism, between existence and non-existence.",
    practice:
      "A diagnostic question: what pair of opposites am I swinging between right now? The middle is found by stepping off the axis, not by balancing on it.",
  },

  /* ~~~~~ Practice Frameworks ~~~~~ */
  {
    id: "four-noble-truths",
    label: "Four Noble Truths",
    pali: "Cattāri Ariyasaccāni",
    category: "practice",
    summary:
      "Suffering is to be known; its origin — craving — is to be abandoned; its cessation is to be realized; the path is to be developed. Each truth carries its own task, and the three turnings of the wheel yield twelve insights.",
    practice:
      "A diagnostic schema for any difficulty: name it (truth one), find its fuel (truth two), know it can end (truth three), act on the path (truth four).",
  },
  {
    id: "eightfold-path",
    label: "Noble Eightfold Path",
    pali: "Ariyo Aṭṭhaṅgiko Maggo",
    category: "practice",
    summary:
      "Right view, intention, speech, action, livelihood, effort, mindfulness and concentration — the fourth Noble Truth, the way leading to the end of dukkha.",
    practice:
      "Not eight sequential steps but eight strands of one rope, grouped as ethics (sīla), concentration (samādhi) and wisdom (paññā): pull one strand and the others tighten.",
  },
  {
    id: "satipatthana",
    label: "Satipaṭṭhāna",
    pali: "Cattāro Satipaṭṭhānā",
    category: "practice",
    summary:
      "The four establishments of mindfulness — body, feeling, mind, dhammas — the hinge that joins ethics, meditation and wisdom, and the “direct path” the Canon points to most often.",
    practice:
      "Establish attention in one foundation at a time: breath and posture (body); pleasant–unpleasant–neutral tone (feeling); states of mind (mind); patterns and hindrances (dhammas).",
  },
  {
    id: "bodhipakkhiya",
    label: "37 Factors of Enlightenment",
    pali: "Bodhipakkhiyā Dhammā",
    category: "practice",
    summary:
      "Four foundations of mindfulness, four right efforts, four bases of power, five faculties, five powers, seven awakening factors and the eightfold path — seven overlapping lists mapping the whole training.",
    practice:
      "The Buddha's final emphasis: “Develop the 37 factors.” Take one list — say the five faculties: faith, energy, mindfulness, concentration, wisdom — and balance it like a lute.",
  },
  {
    id: "paramitas",
    label: "Six Pāramitās",
    pali: "Ṣaṭ Pāramitā",
    category: "practice",
    summary:
      "Generosity, ethics, patience, effort, concentration and wisdom — the bodhisattva's training for awakening for the sake of all beings. Wisdom perfects the other five; the five make wisdom real.",
    practice:
      "One perfection per day: give without bookkeeping; keep one precept with full attention; meet one insult without return.",
  },

  /* ~~~~~ Meditation Modes ~~~~~ */
  {
    id: "anapanasati",
    label: "Ānāpānasati",
    pali: "Mindfulness of Breathing",
    category: "meditation",
    summary:
      "Sixteen steps of breath meditation: knowing long and short breaths, experiencing the whole body, calming the formation — through rapture and happiness to liberation of mind and the contemplation of relinquishment.",
    practice:
      "Sit, let the body breathe itself, attention at the nostril rim or the whole body. Steps 1–4 settle the body, 5–8 the feelings, 9–12 the mind, 13–16 turn to insight. When lost, return to step one — that is the whole technique.",
  },
  {
    id: "vipassana",
    label: "Vipassanā",
    pali: "Insight Meditation",
    category: "meditation",
    summary:
      "Meditation as investigation: seeing directly the three marks — impermanence, unsatisfactoriness, not-self — in whatever arises, without adding or subtracting.",
    practice:
      "Note what is most present — rising, falling, hearing, thinking — and look for what is stable in it. Nothing stable is found; the finding is the insight. Begin after some samatha, so the mind is bright enough to see.",
  },
  {
    id: "kasina",
    label: "Kasiṇa",
    pali: "Element Absorption",
    category: "meditation",
    summary:
      "Concentration upon an external object — earth disk, flame, bowl of water — until the mind produces its own luminous counterpart, the paṭibhāga-nimitta, and absorption becomes possible.",
    practice:
      "Gaze at a clay disk the size of a plate, an arm's length away, eyes relaxed, 20–30 minutes. Close the eyes and hold the after-image; when it stabilizes and brightens, attend to the mental sign alone.",
  },
  {
    id: "metta",
    label: "Mettā Bhāvanā",
    pali: "Loving-Kindness Cultivation",
    category: "meditation",
    summary:
      "The systematic radiation of goodwill: from oneself outward to friend, stranger, adversary and all beings — one of the four brahmavihāras, and a direct solvent for the hindrance of ill-will.",
    practice:
      "Repeat, feeling it in the chest: “May I be well; may you be well.” Order matters — self, friend, neutral person, hostile person — and the hostile person is the exam. When it breaks, that is the practice.",
  },
  {
    id: "zazen",
    label: "Zazen · Shikantaza",
    pali: "只管打坐 · Just Sitting",
    category: "meditation",
    summary:
      "The Sōtō Zen seat: no object, no technique, no gaining idea. Just sitting is itself the actualization of buddha-nature — practice and realization not two.",
    practice:
      "Face the wall, spine upright, hands in the cosmic mudrā, gaze soft on the floor a metre ahead. Count nothing, follow nothing; let thoughts come and go without serving them tea. “To study the self is to forget the self” — Dōgen.",
  },

  /* ~~~~~ Mental States & Factors ~~~~~ */
  {
    id: "jhanas",
    label: "The Four Jhānas",
    pali: "Rūpa Jhāna · Absorptions",
    category: "state",
    summary:
      "Progressive absorptions: applied and sustained thought with rapture and pleasure; then inner calm; then equanimous happiness; then pure mindfulness-and-equanimity — samādhi deep enough for insight to cut.",
    practice:
      "Enter through a single object — breath or kasiṇa. The factors fall away one by one; do not chase the next jhāna, let the previous one be released.",
  },
  {
    id: "hindrances",
    label: "Five Hindrances",
    pali: "Pañca Nīvaraṇāni",
    category: "state",
    summary:
      "Sensual desire, ill-will, dullness-and-drowsiness, restlessness-and-worry, doubt — the five visitors that cloud the mind and bar absorption, each with its own antidote in the training.",
    practice:
      "Name the visitor silently — “desire… doubt…” — then apply its specific antidote: unloveliness for lust, mettā for ill-will, light for dullness, calm for agitation, investigation for doubt.",
  },
  {
    id: "bojjhanga",
    label: "Seven Factors of Awakening",
    pali: "Satta Bojjhaṅgā",
    category: "state",
    summary:
      "Mindfulness, investigation, energy, rapture, tranquility, concentration and equanimity — seven qualities tuned like strings, each feeding the next until the mind inclines to awakening.",
    practice:
      "When the mind is dull, stoke investigation–energy–rapture; when agitated, cool it with tranquility–concentration–equanimity. Mindfulness is the tuner that knows which strings need adjusting.",
  },
  {
    id: "three-poisons",
    label: "Three Poisons",
    pali: "Lobha · Dosa · Moha",
    category: "state",
    summary:
      "Greed, aversion and delusion — the root defilements painted at the hub of the Wheel of Life, each feeding the others, all feeding the twelve links of origination.",
    practice:
      "Watch one strong moment of wanting or pushing away, and look for the third poison underneath: the assumption that “I” am here, separate, and lacking.",
  },
];

/* ------------------------------- links ----------------------------- */

export const LINKS: BuddhaLink[] = [
  /* ---- Resolves / Explains ---- */
  { source: "paticcasamuppada", target: "anatta", type: "resolves",
    note: "No soul transmigrates — a stream of conditions does, as a flame is passed from candle to candle (Milindapañhā)." },
  { source: "middle-way", target: "anatta", type: "resolves",
    note: "Right view avoids both “I exist eternally” and “I am annihilated at death” (SN 12.15)." },
  { source: "vipassana", target: "anatta", type: "resolves",
    note: "Insight dissolves the question in direct seeing: no attainer — only attainment arising." },
  { source: "two-truths", target: "sunyata", type: "resolves",
    note: "Form is conventionally real, ultimately empty — so emptiness is not nihilism; the emptiness of emptiness keeps it from becoming a thing." },
  { source: "sunyata", target: "nibbana-samsara", type: "resolves",
    note: "MMK 25:19 — because all is empty of own-nature, no boundary exists between the round and its stilling." },
  { source: "two-truths", target: "nibbana-samsara", type: "resolves",
    note: "The far shore is this shore seen truly; the two truths keep “going” and “arriving” from hardening into places." },
  { source: "eightfold-path", target: "middle-way", type: "resolves",
    note: "The Middle Way simply is this eightfold path (SN 56.11) — not a point between extremes but a way off the axis." },

  /* ---- Conditioned By / Leads To ---- */
  { source: "three-poisons", target: "paticcasamuppada", type: "conditioned",
    note: "Ignorance — the first link — is the root delusion (moha); the kilesas set the wheel turning." },
  { source: "paticcasamuppada", target: "nibbana-samsara", type: "conditioned",
    note: "With the arising of ignorance the whole mass of suffering arises; with its fading it ceases. Even cessation is conditionally shown." },
  { source: "four-noble-truths", target: "eightfold-path", type: "conditioned",
    note: "The fourth truth is born of the diagnosis: seeing the disease and its cause gives rise to the prescription." },
  { source: "eightfold-path", target: "jhanas", type: "conditioned",
    note: "Right concentration (sammā samādhi) is defined by the Buddha as the four jhānas." },
  { source: "eightfold-path", target: "nibbana-samsara", type: "conditioned",
    note: "The conditioned path leads to the unconditioned — the last paradox of the way: a raft that is left behind once it has crossed." },
  { source: "jhanas", target: "vipassana", type: "conditioned",
    note: "The calm, unified mind of absorption becomes the instrument of insight — samatha and vipassanā yoked together (AN 4.170)." },
  { source: "three-poisons", target: "hindrances", type: "conditioned",
    note: "Root defilements blossom into hindrances: greed into desire, aversion into ill-will, delusion into sloth and doubt." },

  /* ---- Cultivates / Antidote ---- */
  { source: "anapanasati", target: "satipatthana", type: "cultivates",
    note: "MN 118: the sixteen steps of breathing fulfil the four foundations of mindfulness." },
  { source: "satipatthana", target: "bojjhanga", type: "cultivates",
    note: "The four foundations, developed, fulfil the seven factors of awakening." },
  { source: "bojjhanga", target: "nibbana-samsara", type: "cultivates",
    note: "Developed and cultivated, the factors lead to direct knowledge, full awakening, Nibbāna." },
  { source: "metta", target: "hindrances", type: "cultivates",
    note: "Mettā is the direct antidote to ill-will — the second hindrance dissolves under sustained friendliness." },
  { source: "anapanasati", target: "hindrances", type: "cultivates",
    note: "Attention to the breath suspends desire and settles agitation — first aid for all five hindrances." },
  { source: "kasina", target: "jhanas", type: "cultivates",
    note: "The counterpart sign of the kasiṇa object anchors access concentration and full absorption." },
  { source: "metta", target: "jhanas", type: "cultivates",
    note: "The brahmavihāras carried to absorption reach the third jhāna — love becomes a door into deep samādhi." },
  { source: "paramitas", target: "sunyata", type: "cultivates",
    note: "Prajñāpāramitā — the perfection of wisdom — is emptiness realized directly, perfecting the other five." },
  { source: "zazen", target: "sunyata", type: "cultivates",
    note: "Shikantaza is the sitting of non-duality itself: practice and realization one, form and emptiness not-two." },
  { source: "bodhipakkhiya", target: "nibbana-samsara", type: "cultivates",
    note: "The 37 factors are “the way to the far shore” — the Buddha's final, complete map of training." },

  /* ---- Expounded In ---- */
  { source: "four-noble-truths", target: "dhammacakka", type: "expounded" },
  { source: "eightfold-path", target: "dhammacakka", type: "expounded" },
  { source: "middle-way", target: "dhammacakka", type: "expounded", note: "The first sermon defines the Middle Way as the path itself." },
  { source: "anatta", target: "anattalakkhana", type: "expounded" },
  { source: "bodhipakkhiya", target: "mahaparinibbana", type: "expounded", note: "In his last days the Buddha repeats little else: develop these factors." },
  { source: "anatta", target: "mahaparinibbana", type: "expounded", note: "“Be islands unto yourselves” — self-reliance spoken in the very teaching of not-self." },
  { source: "middle-way", target: "kaccanagotta", type: "expounded" },
  { source: "paticcasamuppada", target: "kaccanagotta", type: "expounded", note: "Dependent origination is taught here as right view itself." },
  { source: "paticcasamuppada", target: "mahanidana", type: "expounded" },
  { source: "satipatthana", target: "satipatthana-sutta", type: "expounded" },
  { source: "anapanasati", target: "anapanasati-sutta", type: "expounded" },
  { source: "bojjhanga", target: "anapanasati-sutta", type: "expounded", note: "MN 118 shows the breath fulfilling the seven factors." },
  { source: "jhanas", target: "anapanasati-sutta", type: "expounded", note: "The first tetrad induces jhāna upon the breath." },
  { source: "sunyata", target: "heart-sutta", type: "expounded" },
  { source: "paramitas", target: "heart-sutta", type: "expounded", note: "The sūtra is the heart of the Perfection-of-Wisdom corpus." },
  { source: "sunyata", target: "diamond-sutta", type: "expounded", note: "“A is not A, therefore it is called A.”" },
  { source: "two-truths", target: "diamond-sutta", type: "expounded", note: "“All that has marks is deceptive” — the conventional pointing through to the unmarked." },
  { source: "zazen", target: "diamond-sutta", type: "expounded", note: "Huineng awakened at “abide nowhere, let the mind arise”; the Zen lineage treasures this sūtra." },
  { source: "four-noble-truths", target: "culamalunky", type: "expounded", note: "The truths are “declared” because they lead out; the metaphysical thicket is not." },
  { source: "hindrances", target: "satipatthana-sutta", type: "expounded", note: "The contemplation of dhammas includes knowing each hindrance, present or absent." },
  { source: "nibbana-samsara", target: "mahaparinibbana", type: "expounded", note: "The discourse narrates the final Nibbāna — the last demonstration of the deathless." },
];
