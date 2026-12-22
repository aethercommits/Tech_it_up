import { GetStaticPaths, GetStaticProps } from 'next';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowLeft, ArrowRight, Bookmark, Check, CheckCircle2, Clock3, Lightbulb, Play, Printer, Quote, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { CodePlayground } from '@/components/CodePlayground';
import { LessonQuiz } from '@/components/LessonQuiz';
import { DataChart, Flowchart, LessonDiagram } from '@/components/Visualizations';
import { LESSONS } from '@/lessons';
import { useProgress } from '@/hooks/useProgress';
import { Lesson } from '@/utils/types';
import { exportCurrentPageToPDF } from '@/utils/pdfExport';

export default function LessonPage({ lesson }: { lesson: Lesson }) {
  const { progress, hydrated, completeLesson, toggleBookmark, saveNote, recordCodeRun } = useProgress();
  const done = progress.completedLessons.includes(lesson.slug);
  const bookmarked = progress.bookmarks.includes(lesson.slug);
  const note = progress.notes[lesson.slug] || '';
  const lessonIndex = LESSONS.findIndex((item) => item.slug === lesson.slug);
  const next = LESSONS[lessonIndex + 1];
  const previous = LESSONS[lessonIndex - 1];
  const firstIncompleteIndex = LESSONS.findIndex((item) => !progress.completedLessons.includes(item.slug));
  const unlocked = done || firstIncompleteIndex === -1 || lessonIndex <= firstIncompleteIndex;

  if (!hydrated) return <div className="content-page lesson-progress-loading" role="status">Restoring your learning progress…</div>;
  if (!unlocked) {
    const requiredLesson = LESSONS[firstIncompleteIndex];
    return <div className="content-page lesson-lock-page">
      <span className="eyebrow">YOUR NEXT STEP</span>
      <h1>This lesson is waiting for you.</h1>
      <p>Complete the next lesson in your learning path to unlock this topic. You can revisit any lesson you have already finished.</p>
      <div className="lesson-lock-card"><span className="eyebrow">READY TO CONTINUE · LESSON {String(requiredLesson.order).padStart(2, '0')}</span><h2>{requiredLesson.title}</h2><p>{requiredLesson.summaryTag}</p><Link href={`/lessons/${requiredLesson.slug}`} className="primary-button">Continue learning <ArrowRight size={15} /></Link></div>
      <Link href="/roadmap" className="subtle-link">View the full learning path <ArrowRight size={14} /></Link>
    </div>;
  }

  return <article className="lesson-page">
    <div className="lesson-breadcrumb"><Link href="/lessons">Lessons</Link><span>/</span><span>{lesson.shortTitle}</span></div>
    <header className="lesson-hero">
      <div className="lesson-hero-copy"><div className="lesson-kicker"><span>LESSON {String(lesson.order).padStart(2, '0')}</span><i />{lesson.difficulty}<i /><Clock3 size={13} />{lesson.durationMins} min</div><h1>{lesson.title}</h1><p>{lesson.summaryTag}. Learn the idea simply, see where it shows up in real work, and try it with your own hands.</p><div className="lesson-hero-actions"><button className={bookmarked ? 'lesson-save saved' : 'lesson-save'} onClick={() => toggleBookmark(lesson.slug)}><Bookmark size={15} fill={bookmarked ? 'currentColor' : 'none'} />{bookmarked ? 'Saved for later' : 'Save lesson'}</button><button className="lesson-save" onClick={() => exportCurrentPageToPDF(lesson.title)}><Printer size={14} /> Save as PDF</button><span className="lesson-xp"><Sparkles size={14} /> +{lesson.xpReward} XP when complete</span></div></div>
      <div className="lesson-hero-art"><div className="lesson-orbit orbit-a" /><div className="lesson-orbit orbit-b" /><div className="lesson-art-core">{lesson.shortTitle.slice(0, 2).toUpperCase()}</div><span className="lesson-art-label">{lesson.track.toUpperCase()} / FIELD NOTE {String(lesson.order).padStart(2, '0')}</span><span className="lesson-art-spark">✳</span></div>
    </header>

    <div className="lesson-content-layout"><div className="lesson-main-content">
      <section className="lesson-section intro-concept"><SectionEyebrow number="01" label="THE IDEA, SIMPLY" /><div className="markdown-copy"><ReactMarkdown remarkPlugins={[remarkGfm]}>{lesson.simpleExplanation}</ReactMarkdown></div><div className="analogy-callout"><span className="analogy-icon"><Lightbulb size={17} /></span><div><span className="eyebrow">A WAY TO PICTURE IT</span><p>{lesson.realWorldAnalogy}</p></div></div></section>
      <section className="lesson-section"><SectionEyebrow number="02" label="WATCH THE IDEA COME TOGETHER" /><LessonDiagram lesson={lesson} /></section>
      <section className="lesson-section"><SectionEyebrow number="03" label="FOLLOW THE STEPS" /><div className="steps-list">{lesson.stepByStep.map((step, index) => <motion.div key={step} className="step-row" initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></motion.div>)}</div></section>
      <section className="lesson-section"><SectionEyebrow number="04" label="THE WORKFLOW" /><Flowchart lesson={lesson} /></section>
      <section className="lesson-section"><SectionEyebrow number="05" label="LEARN BY TRYING" /><CodePlayground initialCode={lesson.codeExample} expectedOutput={lesson.expectedOutput} hint={lesson.codeHint} title="Make the example your own" onRun={recordCodeRun} /></section>
      <section className="lesson-section"><SectionEyebrow number="06" label="LOOK FOR THE SIGNAL" /><DataChart lesson={lesson} /></section>
      <section className="lesson-section"><SectionEyebrow number="07" label="WHERE IT SHOWS UP" /><div className="use-case-grid">{lesson.realWorldUseCases.map((useCase, index) => <div className="use-case-card" key={useCase.title}><span className="use-case-index">0{index + 1}</span><h3>{useCase.title}</h3><p>{useCase.scenario}</p><div><span>INPUT</span><p>{useCase.input}</p></div><div><span>RESULT</span><p>{useCase.output}</p></div></div>)}</div></section>
      <section className="lesson-section"><SectionEyebrow number="08" label="IN THE INDUSTRY" /><div className="industry-list">{lesson.industryApplications.map((application) => <div className="industry-row" key={application.company}><span className="industry-mark">{application.company.slice(0, 1)}</span><strong>{application.company}</strong><p>{application.application}</p></div>)}</div></section>
      <section className="lesson-section"><SectionEyebrow number="09" label="CHECK YOUR UNDERSTANDING" /><LessonQuiz questions={lesson.practiceQuestions} slug={lesson.slug} /></section>
      <section className="lesson-section"><SectionEyebrow number="10" label="A SMALL PROJECT, A REAL SKILL" /><div className="mini-project-card"><div className="mini-project-icon"><Play size={16} /></div><div><span className="eyebrow">MINI PROJECT</span><h3>{lesson.miniProject.title}</h3><p>{lesson.miniProject.goal}</p><ol>{lesson.miniProject.steps.map((step, index) => <li key={step}><span>{index + 1}</span>{step}</li>)}</ol><div className="project-bonus"><Sparkles size={14} /><span><strong>When you’re ready:</strong> {lesson.miniProject.bonus}</span></div></div></div></section>
      <section className="lesson-section"><SectionEyebrow number="11" label="LEARN FROM THE ROUGH EDGES" /><div className="mistake-list">{lesson.commonMistakes.map((item) => <div className="mistake-row" key={item.mistake}><span className="mistake-mark">↗</span><div><strong>{item.mistake}</strong><p>{item.fix}</p></div></div>)}</div></section>
      <section className="lesson-section"><SectionEyebrow number="12" label="INTERVIEW PRACTICE" /><div className="interview-list">{lesson.interviewQuestions.map((item, index) => <details className="interview-item" key={item.question}><summary><span>Q{index + 1}</span>{item.question}<span className="interview-plus">+</span></summary><p>{item.answer}</p></details>)}</div></section>
      <section className="lesson-section"><SectionEyebrow number="13" label="YOUR NOTES" /><label className="lesson-notes"><span>Keep the insight you want to remember.</span><textarea value={note} onChange={(event) => saveNote(lesson.slug, event.target.value)} placeholder="What clicked? What do you want to try next?" rows={4} /></label></section>
      <section className="lesson-summary"><span className="summary-spark"><Sparkles size={16} /></span><div><span className="eyebrow">TAKE IT WITH YOU</span><h2>The short version</h2><ul>{lesson.summary.map((item) => <li key={item}><CheckCircle2 size={15} />{item}</li>)}</ul></div></section>
      <div className="lesson-complete-card">{done ? <span className="complete-icon"><Check size={18} /></span> : <span className="complete-icon complete-pending"><Check size={18} /></span>}<div><span className="eyebrow">{done ? 'NICE WORK' : 'YOU MADE IT THROUGH'}</span><h3>{done ? 'A new skill is taking shape.' : 'Make this lesson count.'}</h3><p>{done ? `You earned ${lesson.xpReward} XP. Your learning path is ready for what comes next.` : `Mark this lesson complete to earn ${lesson.xpReward} XP and open up the next step.`}</p></div><button className="primary-button" onClick={() => completeLesson(lesson.slug, lesson.xpReward, lesson.durationMins)} disabled={done}>{done ? 'Completed' : 'Complete lesson'}{done ? <Check size={15} /> : <ArrowRight size={15} />}</button></div>
      <div className="lesson-next-links">{previous ? <Link href={`/lessons/${previous.slug}`}><ArrowLeft size={14} /> Previous: {previous.shortTitle}</Link> : <Link href="/roadmap"><ArrowLeft size={14} /> Your learning path</Link>}{next ? done ? <Link href={`/lessons/${next.slug}`}>Next: {next.shortTitle} <ArrowRight size={14} /></Link> : <span className="lesson-next-locked">Complete this lesson to unlock {next.shortTitle}</span> : <Link href="/projects">Explore guided projects <ArrowRight size={14} /></Link>}</div>
    </div><aside className="lesson-side-toc"><span className="eyebrow">IN THIS FIELD NOTE</span>{[['The idea', 1], ['Visual model', 2], ['The steps', 3], ['Workflow', 4], ['Try the code', 5], ['Where it shows up', 7], ['Industry use', 8], ['Practice quiz', 9], ['Mini project', 10], ['Common mistakes', 11], ['Interview practice', 12], ['Your notes', 13]].map(([item, target], index) => <a key={String(item)} href={`#section-${target}`} onClick={(event) => { event.preventDefault(); document.getElementById(`section-${target}`)?.scrollIntoView({ behavior: 'smooth' }); }}><span>{String(index + 1).padStart(2, '0')}</span>{item}</a>)}<div className="side-toc-note"><Quote size={14} /><p>Understanding comes from trying things, not just reading about them.</p></div></aside></div>
  </article>;
}

function SectionEyebrow({ number, label }: { number: string; label: string }) {
  const id = Number(number);
  return <div className="section-eyebrow" id={`section-${id}`}><span>{number}</span><strong>{label}</strong><i /></div>;
}

export const getStaticPaths: GetStaticPaths = async () => ({ paths: LESSONS.map((lesson) => ({ params: { slug: lesson.slug } })), fallback: false });
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const lesson = LESSONS.find((item) => item.slug === params?.slug);
  if (!lesson) return { notFound: true };
  return { props: { lesson } };
};
