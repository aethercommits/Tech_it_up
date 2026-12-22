import { RunResult } from '@/utils/types';
import { runPythonInBrowser } from '@/utils/pythonRunner';

export async function executeCode(code: string, fallbackExpected?: string): Promise<RunResult> {
  // Keep the default playground local: deployed serverless routes must never execute user code.
  return runPythonInBrowser(code, fallbackExpected);
}

export async function askTutor(
  message: string,
  mode: 'explain' | 'review' | 'example' | 'quiz' | 'project' = 'explain',
  context?: { lessonTitle?: string; lessonExplanation?: string; realWorldAnalogy?: string; code?: string }
): Promise<{ reply: string; suggestions: string[] }> {
  try {
    const res = await fetch('/api/tutor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, mode, context }),
    });
    if (!res.ok) throw new Error(`Tutor request failed (${res.status})`);
    return await res.json();
  } catch {
    // Keep a useful local fallback when offline.
  }
  return {
    reply: 'I could not reach the tutor service. Try explaining the idea with a small input → process → output example, or revisit the lesson’s code and practice questions.',
    suggestions: ['Show me an example', 'Quiz me on this lesson', 'Suggest a project'],
  };
}
