import type { NextApiRequest, NextApiResponse } from 'next';

const explanations: Record<string, string> = {
  gradient: 'Gradient descent is like walking downhill in a foggy valley: check which way slopes down, take a small step, then check again. The learning rate controls how big each step is.',
  transformer: 'A transformer lets each word look at other words for clues. It is like connecting a pronoun to the right name in a sentence by paying attention to context.',
  rag: 'RAG is an open-book answer: first retrieve useful passages from trusted documents, then ask a language model to answer from that evidence and show its sources.',
  agent: 'An AI agent is a model with a small set of tools. It chooses one step, observes what happened, and continues until its goal or safety limit is reached.',
  python: 'Python is a readable programming language. Variables hold information, lists keep ordered items, dictionaries connect labels to values, and functions package reusable steps.',
  overfit: 'Overfitting is like memorizing the practice test instead of learning the subject: training looks great, but unfamiliar examples expose the gaps.',
  embedding: 'An embedding maps text or images to a list of numbers. Similar meanings often end up near each other in that numeric space.',
};

function createReply(
  message: string,
  mode: string,
  context?: { lessonTitle?: string; lessonExplanation?: string; realWorldAnalogy?: string; code?: string }
) {
  const question = message.trim();
  const lower = question.toLowerCase();
  const subject = context?.lessonTitle || 'AI engineering';
  if (mode === 'review' || /debug|bug|error|review|fix/.test(lower)) {
    const tips = [];
    if (context?.code?.includes('print ') && !context.code.includes('print(')) tips.push('In Python 3, write `print(...)` with parentheses.');
    if (context?.code?.includes('if ') && /if .+[^=!<>]=[^=]/.test(context.code)) tips.push('In an `if` comparison, use `==` rather than assignment `=`.');
    if (context?.code?.includes('for ') && !context.code.includes(':')) tips.push('A Python `for` loop header ends with a colon.');
    if (!tips.length) tips.push('Try the smallest failing example first, inspect the exact error line, and print the value just before it changes.');
    return { reply: `### Let’s debug it together\n\n${tips.map((tip) => `- ${tip}`).join('\n')}\n\nFor **${subject}**, check one input and one output at a time. If you share a short code snippet and the full error, I can give more specific guidance.`, suggestions: ['Explain this in simple words', 'Give me a small example', 'Quiz me on this idea'] };
  }
  if (/quiz|question me/.test(lower) || mode === 'quiz') return { reply: `### A quick check on ${subject}\n\n1. How would you explain this idea to a friend who is new to it?\n2. What is one way you would test whether it works on a new example?\n3. What could go wrong, and how would you notice?\n\nAnswer in your own words, then compare your ideas with the lesson’s practice questions.`, suggestions: ['Show me an example', 'Explain a difficult word', 'Suggest a project'] };
  if (/project|build/.test(lower) || mode === 'project') return { reply: `### A practical next step\n\nBuild a small, complete version of one idea: choose a real user need, write a simple baseline, test it on examples you did not build it with, and document one limitation.\n\nThe Projects section has guided builds from a calculator and FAQ chatbot to a cited document assistant.`, suggestions: ['Help me choose a first project', 'How do I evaluate it?', 'Review my code'] };
  if (mode === 'example') {
    const example = context?.code?.trim();
    return {
      reply: `### A practical example: ${subject}\n\n${context?.realWorldAnalogy || 'Follow one input through the steps and check the result.'}${example ? `\n\nHere is the lesson example to experiment with:\n\n\`\`\`python\n${example}\n\`\`\`` : ''}\n\nChange one input, predict the output, then run it to check your reasoning.`,
      suggestions: ['Explain this lesson simply', 'Quiz me on this lesson', 'Suggest a project'],
    };
  }
  const found = Object.entries(explanations).find(([keyword]) => lower.includes(keyword));
  const explanation = found?.[1] || context?.lessonExplanation || `For **${subject}**, start with a small example: name the input, follow each transformation, and check whether the output matches what you expected. Then try a second example that might break your first idea.`;
  const analogy = context?.realWorldAnalogy ? `\n\n**Picture it this way:** ${context.realWorldAnalogy}` : '';
  return { reply: `### Let’s make it click\n\n${explanation}${analogy}\n\n**A useful next step:** change one input in the lesson example, run it again, and describe what changed. The Academy tutor uses built-in study guidance and does not send your question to a third-party AI provider.`, suggestions: ['Show a Python example', 'Quiz me on this lesson', 'Suggest a project'] };
}

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Use POST for tutor questions.' });
  }
  const { message, mode = 'explain', context } = req.body || {};
  if (typeof message !== 'string' || !message.trim() || message.length > 2000) return res.status(400).json({ error: 'Enter a question between 1 and 2,000 characters.' });
  const safeContext = context && typeof context === 'object' ? {
    lessonTitle: typeof context.lessonTitle === 'string' ? context.lessonTitle.slice(0, 100) : undefined,
    lessonExplanation: typeof context.lessonExplanation === 'string' ? context.lessonExplanation.slice(0, 4000) : undefined,
    realWorldAnalogy: typeof context.realWorldAnalogy === 'string' ? context.realWorldAnalogy.slice(0, 1000) : undefined,
    code: typeof context.code === 'string' ? context.code.slice(0, 8000) : undefined,
  } : undefined;
  return res.status(200).json(createReply(message, typeof mode === 'string' ? mode : 'explain', safeContext));
}
