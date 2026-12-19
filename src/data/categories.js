// Tailwind only ships classes it can see as full strings, so every style is spelled out here.
export const CATEGORIES = {
  fun: {
    emoji: '😂',
    title: 'فرفشة وضحك',
    deep: false,
    card: 'from-amber-50 to-yellow-100',
    chip: 'bg-amber-100 text-amber-900',
  },
  know: {
    emoji: '👀',
    title: 'نعرف بعض أكتر',
    deep: false,
    card: 'from-sky-50 to-cyan-100',
    chip: 'bg-sky-100 text-sky-900',
  },
  wyr: {
    emoji: '⚖️',
    title: 'لو خيروك',
    deep: false,
    card: 'from-violet-50 to-purple-100',
    chip: 'bg-violet-100 text-violet-900',
  },
  try: {
    emoji: '🎯',
    title: 'نجرب حاجة جديدة',
    deep: false,
    card: 'from-lime-50 to-green-100',
    chip: 'bg-lime-100 text-lime-900',
  },
  mind: {
    emoji: '🧠',
    title: 'شغل دماغك',
    deep: true,
    card: 'from-indigo-50 to-blue-100',
    chip: 'bg-indigo-100 text-indigo-900',
  },
  heart: {
    emoji: '❤️',
    title: 'من القلب',
    deep: true,
    card: 'from-rose-50 to-pink-100',
    chip: 'bg-rose-100 text-rose-900',
  },
  exp: {
    emoji: '💡',
    title: 'من تجربتي',
    deep: true,
    card: 'from-orange-50 to-amber-100',
    chip: 'bg-orange-100 text-orange-900',
  },
}

// Card types change how a turn is played. `hint` gets the current player's name.
export const KINDS = {
  answer: { hint: () => 'خد وقتك، مفيش إجابة صح أو غلط' },
  group: {
    emoji: '👉',
    title: 'مين فينا؟',
    hint: () => 'على العد لتلاتة كل واحد يشاور على حد، وبعدين نحكي ليه. مفيش حد بيكسب أو بيخسر',
  },
  guess: {
    emoji: '🤔',
    title: 'توقع إجابتي',
    hint: (name) => `الباقيين يخمّنوا إجابة ${name} الأول، وبعدين ${name} يقول`,
  },
  ask: {
    emoji: '🙋',
    title: 'اسألني أنت',
    hint: (name) => `${name} يسأل، واللي اتسأل يجاوب أو يعدّي عادي`,
  },
  teach: { emoji: '🧑‍🏫', title: 'علمني حاجة', hint: () => 'حتى لو حاجة صغيرة، كلنا هنستفيد' },
  story: { emoji: '📖', title: 'احكيلنا حكاية', hint: () => 'احكيها براحتك، طويلة أو قصيرة' },
  nice: { emoji: '🤍', title: 'كلمة حلوة', hint: () => 'قولها من قلبك، ولو كلمة واحدة' },
}

export const DEEP_HINT = 'اللي حابب يتكلم يتكلم، واللي عايز يعدّي براحته خالص 🤍'

// Flexible stages by elapsed minutes. Over a full hour this comes out near 80% light, 20% deeper.
export const STAGES = [
  {
    until: 15,
    label: 'فكها شوية',
    weights: { fun: 45, wyr: 30, know: 20, try: 5 },
  },
  {
    until: 35,
    label: 'نعرف بعض أكتر',
    weights: { fun: 18, know: 28, wyr: 18, try: 18, mind: 8, heart: 5, exp: 5 },
  },
  {
    until: 50,
    label: 'من تجربتي',
    weights: { fun: 18, know: 16, wyr: 12, try: 14, mind: 10, heart: 10, exp: 20 },
  },
  {
    until: Infinity,
    label: 'قبل ما نقوم',
    weights: { fun: 20, know: 18, wyr: 14, try: 18, mind: 8, heart: 12, exp: 10 },
  },
]

export const SPECIAL_ROUND = {
  emoji: '🌱',
  title: 'أنا دلوقتي واللي نفسي أبقاه',
  subtitle: 'كلنا لسه بنتعلم ونكتشف نفسنا',
  prompts: [
    'حاجة بحبها في نفسي',
    'حاجة نفسي أغيرها أو أحسنها',
    'حاجة جديدة نفسي أجربها',
    'إيه اللي ممكن يساعدني؟',
    'خطوة صغيرة ممكن أخدها',
  ],
  note: 'مش لازم تجاوب على كل حاجة، ومش لازم تكون عارف كل الإجابات 🤍',
}

export const ACTIVITIES = [
  { emoji: '🚶', label: 'نتمشى سوا' },
  { emoji: '🍳', label: 'نطبخ أكلة مع بعض' },
  { emoji: '🎮', label: 'نلعب لعبة سوا' },
  { emoji: '🎱', label: 'نلعب بلياردو' },
  { emoji: '⚽', label: 'ماتش كورة' },
  { emoji: '🚲', label: 'نلف بالعجل' },
  { emoji: '💻', label: 'نعمل مشروع صغير سوا' },
  { emoji: '🗺️', label: 'نزور مكان تاريخي' },
  { emoji: '⛵', label: 'فسحة في مركب على النيل' },
  { emoji: '🌿', label: 'نزرع زرعة سوا' },
  { emoji: '🤝', label: 'يوم تطوع' },
  { emoji: '📚', label: 'نقرا كتاب ونتناقش فيه' },
  { emoji: '🧩', label: 'ليلة ألغاز ومسابقات' },
  { emoji: '☕', label: 'قعدة فرفشة تانية' },
]
