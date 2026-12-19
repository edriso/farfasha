// Tailwind only ships classes it can see as full strings, so every style is spelled out here.
export const CATEGORIES = {
  fun: {
    emoji: '😂',
    title: 'فرفشة وضحك',
    deep: false,
    card: 'from-amber-50 to-yellow-100',
    chip: 'bg-amber-100 text-amber-800',
  },
  know: {
    emoji: '👀',
    title: 'نعرف بعض أكتر',
    deep: false,
    card: 'from-sky-50 to-cyan-100',
    chip: 'bg-sky-100 text-sky-800',
  },
  wyr: {
    emoji: '⚖️',
    title: 'لو خيروك',
    deep: false,
    card: 'from-violet-50 to-purple-100',
    chip: 'bg-violet-100 text-violet-800',
  },
  try: {
    emoji: '🎯',
    title: 'نجرب حاجة جديدة',
    deep: false,
    card: 'from-lime-50 to-green-100',
    chip: 'bg-lime-100 text-lime-800',
  },
  mind: {
    emoji: '🧠',
    title: 'شغل دماغك',
    deep: true,
    card: 'from-indigo-50 to-blue-100',
    chip: 'bg-indigo-100 text-indigo-800',
  },
  grow: {
    emoji: '🌱',
    title: 'أنا دلوقتي واللي نفسي أبقاه',
    deep: true,
    card: 'from-emerald-50 to-teal-100',
    chip: 'bg-emerald-100 text-emerald-800',
  },
  heart: {
    emoji: '❤️',
    title: 'من القلب',
    deep: true,
    card: 'from-rose-50 to-pink-100',
    chip: 'bg-rose-100 text-rose-800',
  },
  exp: {
    emoji: '💡',
    title: 'من تجربتي',
    deep: true,
    card: 'from-orange-50 to-amber-100',
    chip: 'bg-orange-100 text-orange-800',
  },
}

// Weights per session stage. Light categories dominate early and stay ~70% across a full session.
export const STAGE_WEIGHTS = {
  warmup: { fun: 35, know: 25, wyr: 30, try: 10 },
  middle: { fun: 15, know: 16, wyr: 15, try: 10, mind: 14, exp: 14, grow: 8, heart: 8 },
  deep: { fun: 10, know: 12, wyr: 10, try: 12, mind: 12, exp: 14, grow: 15, heart: 15 },
}

export const ACTIVITIES = [
  { emoji: '🥾', label: 'رحلة مشي الصبح بدري' },
  { emoji: '🍳', label: 'نطبخ أكلة مع بعض' },
  { emoji: '🥐', label: 'فطار جماعي برة' },
  { emoji: '🗺️', label: 'نزور مكان تاريخي' },
  { emoji: '🚲', label: 'نلف بالعجل' },
  { emoji: '⚽', label: 'ماتش كورة' },
  { emoji: '🎳', label: 'بولينج' },
  { emoji: '🧺', label: 'نزهة في جنينة' },
  { emoji: '⛵', label: 'فسحة في مركب على النيل' },
  { emoji: '🌿', label: 'نزرع زرعة سوا' },
  { emoji: '🤝', label: 'يوم تطوع' },
  { emoji: '📚', label: 'نقرا كتاب ونتناقش فيه' },
  { emoji: '🧩', label: 'ليلة ألغاز ومسابقات' },
  { emoji: '🎨', label: 'نتعلم حاجة بإيدينا' },
  { emoji: '⛺', label: 'كامب في الصحرا' },
  { emoji: '☕', label: 'قعدة فرفشة تانية' },
]
