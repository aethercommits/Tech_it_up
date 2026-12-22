import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, Clock3, Flame, Play, Sparkles, Target, Trophy, Zap } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { ParticleField } from '@/animations/ParticleField';
import { LESSONS, TRACKS } from '@/lessons';
import { PROJECTS } from '@/projects';
import { useProgress } from '@/hooks/useProgress';
import { computeLevel } from '@/utils/storage';

const quotes = [
  'The best way to learn AI is to build something useful, then ask better questions.',
  'Small experiments turn confusing ideas into things you can explain.',
  'A strong engineer knows what a model gets wrong—and what to do next.',
];

export default function HomePage() {
  const { progress } = useProgress();
  const level = computeLevel(progress.xp);
  const completed = progress.completedLessons.length;
  const nextLesson = LESSONS.find((lesson) => !progress.completedLessons.includes(lesson.slug)) || LESSONS[0];
  const recentLessons = [...progress.completedLessons].reverse().map((slug) => LESSONS.find((lesson) => lesson.slug === slug)).filter((lesson): lesson is (typeof LESSONS)[number] => Boolean(lesson)).slice(0, 3);
  const dailyQuote = quotes[new Date().getDate() % quotes.length];

  return (
    <div className="home-page">
      <section className="welcome-strip"><span><span className="welcome-pulse" /> YOUR LEARNING STUDIO</span><span>A thoughtful place to learn, build, and grow.</span></section>
      <section className="hero-panel">
        <ParticleField />
        <div className="hero-grid-glow" />
        <div className="hero-copy">
          <div className="hero-pill"><Sparkles size={13} /> YOUR NEXT CHAPTER STARTS HERE</div>
          <h1>Build the skills<br />behind <span>intelligent</span><br />things.</h1>
          <p>Go from “what is Python?” to building thoughtful AI products—one hands-on project at a time.</p>
          <div className="hero-actions"><Link href={`/lessons/${nextLesson.slug}`} className="hero-primary"><Play size={15} fill="currentColor" /> Continue learning <ArrowRight size={15} /></Link><Link href="/roadmap" className="hero-secondary">Explore your path <ArrowUpRight size={15} /></Link></div>
          <div className="hero-social-proof"><div className="proof-avatars"><span>A</span><span>M</span><span>R</span><span>+</span></div><span>Made for curious minds, built for real work.</span></div>
        </div>
        <div className="hero-visual" aria-label="Animated AI network illustration">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="hero-spark spark-one">✳</div><div className="hero-spark spark-two">✦</div><div className="hero-spark spark-three">·</div>
          <div className="neural-visual">
            {[0, 1, 2].map((column) => <div className={`neural-column neural-column-${column}`} key={column}>{Array.from({ length: column === 1 ? 4 : 3 }, (_, node) => <motion.span key={node} className="neural-node" animate={{ boxShadow: ['0 0 12px rgba(73,222,193,.2)', '0 0 24px rgba(73,222,193,.6)', '0 0 12px rgba(73,222,193,.2)'] }} transition={{ duration: 2.8, repeat: Infinity, delay: (node + column) * 0.3 }} />)}</div>)}
            <svg className="neural-lines" viewBox="0 0 300 210" aria-hidden="true"><path d="M47 48L149 36M47 48L149 82M47 48L149 130M47 48L149 176M47 106L149 36M47 106L149 82M47 106L149 130M47 106L149 176M47 164L149 36M47 164L149 82M47 164L149 130M47 164L149 176M149 36L253 48M149 36L253 106M149 36L253 164M149 82L253 48M149 82L253 106M149 82L253 164M149 130L253 48M149 130L253 106M149 130L253 164M149 176L253 48M149 176L253 106M149 176L253 164" /></svg>
          </div>
          <div className="hero-float-card float-learning"><span className="float-icon"><Zap size={14} /></span><span><strong>One idea at a time</strong><small>Learn it. Try it. Keep it.</small></span><i /></div>
          <div className="hero-float-card float-build"><span className="float-icon float-purple"><Target size={14} /></span><span><strong>Built for real work</strong><small>Projects, not just notes</small></span></div>
          <div className="hero-visual-caption"><span><i /> LEARNING IN PROGRESS</span><small>Curiosity → craft</small></div>
        </div>
      </section>

      <section className="stats-strip">
        <Stat icon={<Flame size={16} />} label="Learning streak" value={`${progress.streakDays} day${progress.streakDays === 1 ? '' : 's'}`} accent="orange" />
        <Stat icon={<Zap size={16} />} label="Experience points" value={progress.xp.toLocaleString()} accent="mint" />
        <Stat icon={<BookOpen size={16} />} label="Lessons explored" value={`${completed} / ${LESSONS.length}`} accent="violet" />
        <Stat icon={<Clock3 size={16} />} label="Time well spent" value={`${Math.floor(progress.minutesStudied / 60)}h ${progress.minutesStudied % 60}m`} accent="blue" />
      </section>

      <section className="home-main-grid">
        <div className="home-primary-column">
          <div className="section-heading home-section-heading"><div><span className="eyebrow">YOUR JOURNEY</span><h2>Pick up where you left off</h2><p>A clear next step makes a big journey feel manageable.</p></div><Link href="/roadmap" className="subtle-link">View roadmap <ArrowRight size={14} /></Link></div>
          <div className="continue-card">
            <div className="continue-top"><div className="continue-icon"><BookOpen size={17} /></div><div><span className="eyebrow">UP NEXT · {String(nextLesson.order).padStart(2, '0')}</span><h3>{nextLesson.title}</h3></div><span className="difficulty-chip">{nextLesson.difficulty}</span></div>
            <p>{nextLesson.simpleExplanation.replace(/\*\*/g, '').slice(0, 190)}{nextLesson.simpleExplanation.length > 190 ? '…' : ''}</p>
            <div className="continue-bottom"><div className="progress-inline"><div className="progress-track"><span style={{ width: `${Math.round(completed / LESSONS.length * 100)}%` }} /></div><small>{completed} of {LESSONS.length} lessons complete</small></div><Link href={`/lessons/${nextLesson.slug}`} className="continue-link">Start lesson <ArrowRight size={15} /></Link></div>
          </div>
          <div className="section-heading compact-heading"><div><span className="eyebrow">THE BIG PICTURE</span><h2>Your path to AI engineering</h2></div><Link href="/roadmap" className="subtle-link">Explore all tracks <ArrowRight size={14} /></Link></div>
          <div className="track-grid">{TRACKS.map((track, index) => {
            const lessons = LESSONS.filter((lesson) => lesson.track === track.key);
            const done = lessons.filter((lesson) => progress.completedLessons.includes(lesson.slug)).length;
            return <Link href="/roadmap" className="track-card" key={track.key}><div className="track-top"><span className="track-number" style={{ color: track.color }}>0{index + 1}</span><span className="track-dot" style={{ backgroundColor: track.color }} /></div><h3>{track.label}</h3><p>{track.description}</p><div className="track-progress"><div className="track-bar"><span style={{ width: `${lessons.length ? done / lessons.length * 100 : 0}%`, backgroundColor: track.color }} /></div><small>{done}/{lessons.length} lessons <ArrowRight size={12} /></small></div></Link>;
          })}</div>
          <div className="section-heading compact-heading"><div><span className="eyebrow">MADE TO MAKE</span><h2>Build something real</h2></div><Link href="/projects" className="subtle-link">All projects <ArrowRight size={14} /></Link></div>
          <div className="featured-project-grid">{PROJECTS.slice(0, 3).map((project, index) => <Link href={`/projects/${project.slug}`} className={`featured-project project-accent-${index}`} key={project.slug}><div className="project-preview"><span>{['01 / PYTHON', '02 / WEB', '03 / DATA'][index]}</span><div className="project-art">{index === 0 ? <span className="project-calc">∑<small>42</small></span> : index === 1 ? <span className="project-cloud">☁<i>°</i></span> : <span className="project-checklist"><i /><i /><i /></span>}</div><ArrowUpRight size={16} /></div><div className="featured-project-meta"><span>{project.level} <i /> {project.duration}</span><h3>{project.title}</h3><p>{project.tagline}</p></div></Link>)}</div>
        </div>
        <aside className="home-side-column">
          <div className="level-card"><div className="level-heading"><span className="eyebrow">YOUR MOMENTUM</span><span className="level-number">LVL {level.level}</span></div><div className="level-content"><div className="level-ring" style={{ '--progress': `${level.pct}%` } as CSSProperties}><span><Zap size={18} /><small>{level.pct}%</small></span></div><div><h3>Good things take practice.</h3><p>{level.currentLevelXp} / {level.nextLevelXp} XP to level {level.level + 1}</p></div></div><div className="level-progress"><span style={{ width: `${level.pct}%` }} /></div><div className="level-foot"><span><Trophy size={13} /> {progress.unlockedAchievements.length} achievements</span><Link href="/dashboard">See progress <ArrowRight size={12} /></Link></div></div>
          <div className="quote-card"><span className="quote-mark">“</span><span className="eyebrow">A THOUGHT TO KEEP</span><p>{dailyQuote}</p><span className="quote-author"><span /> THE ACADEMY NOTEBOOK</span></div>
          <div className="recent-card"><div className="side-card-heading"><div><span className="eyebrow">KEEP THE MOMENTUM</span><h3>Recently explored</h3></div><Clock3 size={15} /></div>{recentLessons.length ? recentLessons.map((lesson) => <Link href={`/lessons/${lesson.slug}`} className="recent-row" key={lesson.slug}><span className="recent-check"><CheckCircle2 size={15} /></span><span><strong>{lesson.shortTitle}</strong><small>{lesson.durationMins} min · {lesson.track}</small></span><ArrowRight size={13} /></Link>) : <div className="recent-empty"><span className="recent-empty-icon"><Sparkles size={17} /></span><p>Your first lesson is waiting. Start small; momentum follows.</p><Link href={`/lessons/${nextLesson.slug}`}>Begin with {nextLesson.shortTitle} <ArrowRight size={13} /></Link></div>}</div>
          <div className="mini-chart-card"><div className="side-card-heading"><div><span className="eyebrow">LEARN WITH INTENTION</span><h3>A good place to begin</h3></div></div><p>Start with a small baseline. Add complexity only when real examples show where it helps.</p><div className="tiny-chart"><span style={{ height: '32%' }} /><span style={{ height: '47%' }} /><span style={{ height: '43%' }} /><span style={{ height: '67%' }} /><span style={{ height: '59%' }} /><span style={{ height: '82%' }} /><span style={{ height: '94%' }} /></div><div className="tiny-chart-labels"><span>FIRST IDEA</span><span>BETTER QUESTIONS</span></div></div>
        </aside>
      </section>
    </div>
  );
}

function Stat({ icon, label, value, accent }: { icon: ReactNode; label: string; value: string; accent: string }) {
  return <div className="stat-item"><span className={`stat-icon stat-${accent}`}>{icon}</span><span><small>{label}</small><strong>{value}</strong></span></div>;
}
