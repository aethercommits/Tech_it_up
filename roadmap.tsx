import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, Check, Circle, LockKeyhole, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { LESSONS, TRACKS } from '@/lessons';
import { useProgress } from '@/hooks/useProgress';

export default function RoadmapPage() {
  const { progress } = useProgress();
  const firstIncomplete = LESSONS.findIndex((lesson) => !progress.completedLessons.includes(lesson.slug));
  const nextAvailable = firstIncomplete < 0 ? LESSONS.length : firstIncomplete;
  const totalDone = progress.completedLessons.length;

  return (
    <div className="content-page">
      <div className="page-intro"><span className="eyebrow">YOUR LEARNING PATH</span><h1>A map, not a maze.</h1><p>Twenty-three practical lessons take you from computer basics to a portfolio-ready AI engineering toolkit. One finished lesson opens the next.</p><div className="intro-meta"><span><span className="online-dot" /> {totalDone} of {LESSONS.length} lessons complete</span><span>{Math.round(totalDone / LESSONS.length * 100)}% of the journey</span></div><div className="intro-progress"><span style={{ width: `${totalDone / LESSONS.length * 100}%` }} /></div></div>
      <div className="roadmap-legend"><span><i className="legend-done" /> Completed</span><span><i className="legend-current" /> Ready to start</span><span><i className="legend-locked" /> Unlocks next</span></div>
      <div className="roadmap">
        {TRACKS.map((track, trackIndex) => {
          const trackLessons = LESSONS.filter((lesson) => lesson.track === track.key);
          const trackDone = trackLessons.filter((lesson) => progress.completedLessons.includes(lesson.slug)).length;
          return (
            <section className="roadmap-track" key={track.key}>
              <div className="roadmap-track-heading"><div className="track-step-bubble" style={{ color: track.color, borderColor: `${track.color}55` }}>0{trackIndex + 1}</div><div><span className="eyebrow">STAGE {String(trackIndex + 1).padStart(2, '0')}</span><h2>{track.label}</h2><p>{track.description}</p></div><span className="track-completion">{trackDone}/{trackLessons.length} DONE</span></div>
              <div className="roadmap-nodes">
                {trackLessons.map((lesson) => {
                  const index = lesson.order - 1;
                  const completed = progress.completedLessons.includes(lesson.slug);
                  const unlocked = completed || index <= nextAvailable;
                  const current = unlocked && !completed && index === nextAvailable;
                  const card = <div className={`roadmap-node ${completed ? 'node-done' : ''} ${current ? 'node-current' : ''} ${!unlocked ? 'node-locked' : ''}`}>
                    <span className="roadmap-node-state">{completed ? <Check size={16} /> : unlocked ? <span className="node-number">{String(lesson.order).padStart(2, '0')}</span> : <LockKeyhole size={14} />}</span>
                    <span className="roadmap-node-copy"><small>{lesson.durationMins} MIN <i /> {lesson.difficulty.toUpperCase()}</small><strong>{lesson.shortTitle}</strong><span>{lesson.summaryTag}</span></span>
                    {unlocked && <ArrowRight size={15} className="roadmap-node-arrow" />}
                    {current && <span className="ready-chip"><Sparkles size={11} /> READY</span>}
                  </div>;
                  return <div className="roadmap-node-wrap" key={lesson.slug}>
                    {unlocked ? <Link href={`/lessons/${lesson.slug}`} className="roadmap-node-link" aria-label={`${lesson.shortTitle}${current ? ', ready to start' : ''}`}>{card}</Link> : <div aria-disabled="true">{card}</div>}
                    {trackLessons[trackLessons.length - 1] !== lesson && <div className={`roadmap-connector ${completed ? 'connector-done' : ''}`}><span /></div>}
                  </div>;
                })}
              </div>
            </section>
          );
        })}
      </div>
      <div className="roadmap-finish"><div className="finish-icon"><Sparkles size={20} /></div><div><span className="eyebrow">WHAT YOU’RE BUILDING TOWARD</span><h2>A practical junior AI engineer toolkit.</h2><p>Solid foundations, thoughtful experiments, shipped projects, and the confidence to explain your decisions.</p></div><Link href="/projects" className="secondary-button">Browse projects <ArrowRight size={15} /></Link></div>
      <div className="roadmap-small-note"><Circle size={12} /> Revisit any completed lesson whenever you need a refresher.</div>
    </div>
  );
}
