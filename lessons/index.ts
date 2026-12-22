import { CURRICULUM_PART_1 } from '@/lessons/curriculumPart1';
import { CURRICULUM_PART_2 } from '@/lessons/curriculumPart2';
import { Lesson } from '@/utils/types';

export const LESSONS: Lesson[] = [...CURRICULUM_PART_1, ...CURRICULUM_PART_2];

export const TRACKS = [
  { key: 'foundations', label: 'Foundations', description: 'Get comfortable with computers, code, and the tools engineers use.', color: '#40d9c2' },
  { key: 'data', label: 'Data & math', description: 'Build intuition for numbers, datasets, and visual evidence.', color: '#70a7ff' },
  { key: 'ml', label: 'Machine learning', description: 'Teach systems to learn patterns and evaluate their predictions.', color: '#a78bfa' },
  { key: 'genai', label: 'Generative AI', description: 'Understand language models, retrieval, and carefully bounded agents.', color: '#f18acb' },
  { key: 'systems', label: 'AI systems', description: 'Build applications, APIs, data stores, and production workflows.', color: '#69d6a5' },
  { key: 'career', label: 'Career', description: 'Turn practical skills into interview confidence and portfolio proof.', color: '#ffcb74' },
] as const;

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.slug === slug);
}
