import { CodePlayground } from '@/components/CodePlayground';
import { useProgress } from '@/hooks/useProgress';

const starter = `# Make this tiny model your own\nstudent_marks = [82, 91, 76, 95, 88]\nclass_average = sum(student_marks) / len(student_marks)\n\nprint(\"Marks:\", student_marks)\nprint(\"Class average:\", round(class_average, 1))\n\n# Try changing one score and run again`;

export default function PlaygroundPage() {
  const { progress, recordCodeRun } = useProgress();
  return <div className="content-page playground-page">
    <div className="page-intro playground-intro"><span className="eyebrow">YOUR LITTLE CODING LAB</span><h1>Think in code. Try it out.</h1><p>Change the example, run it, and notice what happens. The best way to learn is to stay curious.</p><div className="intro-meta"><span>Python practice</span><span>{progress.codeRuns} code runs earned</span></div></div>
    <div className="playground-layout"><main><CodePlayground initialCode={starter} title="A small Python experiment" hint="Try changing 76 to 100, or add a new score to the list. Press Shift + Enter to run." onRun={recordCodeRun} /><div className="playground-tips"><div><span>01</span><strong>Start with a change</strong><p>Pick one value to adjust. Changing one thing at a time makes cause and effect easier to spot.</p></div><div><span>02</span><strong>Run it and look</strong><p>Read the output—not just to see if it works, but to understand why it changed.</p></div><div><span>03</span><strong>Try an edge case</strong><p>What if the list is empty? What if one mark is much lower than the others?</p></div></div></main><aside className="playground-aside"><div className="aside-note"><span className="eyebrow">YOUR RUNTIME</span><h3>Ready when you are.</h3><p>The built-in runner covers common beginner Python patterns entirely in your browser, so code stays on this device. The optional FastAPI backend is for local practice only; do not expose its code-execution endpoint to the public internet.</p><span className="runtime-badge"><i /> Browser practice mode</span></div><div className="aside-note aside-dark-note"><span className="eyebrow">YOUR SESSIONS</span><strong>{progress.codeRuns} <small>runs saved</small></strong><p>Every experiment makes the next one feel a little less mysterious.</p></div></aside></div>
  </div>;
}
