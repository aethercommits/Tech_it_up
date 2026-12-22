export const DESIGN_TOKENS = {
  brand: {
    name: 'AI Engineer Academy',
    tagline: 'From zero intuition to production AI Engineer.',
    colors: {
      cyan: '#00f0ff',
      purple: '#a855f7',
      pink: '#ec4899',
      emerald: '#10b981',
      amber: '#f59e0b',
      bgDark: '#050814',
      surfaceDark: '#0b1024',
      bgLight: '#f4f7fb',
      surfaceLight: '#ffffff',
    },
  },
  tracks: {
    foundations: { label: 'Foundations', color: '#00f0ff', badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30' },
    data: { label: 'Data & Math', color: '#38bdf8', badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30' },
    ml: { label: 'Machine Learning', color: '#a855f7', badge: 'bg-purple-500/15 text-purple-300 border-purple-500/30' },
    genai: { label: 'GenAI & Agents', color: '#ec4899', badge: 'bg-pink-500/15 text-pink-300 border-pink-500/30' },
    systems: { label: 'Full-Stack & MLOps', color: '#10b981', badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
    career: { label: 'Career', color: '#f59e0b', badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30' },
  },
} as const;
