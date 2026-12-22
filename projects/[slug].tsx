import { GetStaticPaths, GetStaticProps } from 'next';
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Copy, Layers3, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { CodePlayground } from '@/components/CodePlayground';
import { PROJECTS } from '@/projects';
import { useProgress } from '@/hooks/useProgress';
import { ProjectItem } from '@/utils/types';

export default function ProjectPage({ project }: { project: ProjectItem }) {
  const { progress, toggleProjectStep, completeProject } = useProgress();
  const [copied, setCopied] = useState(false);
  const checks = progress.projectChecklists[project.slug] || project.steps.map(() => false);
  const doneCount = checks.filter(Boolean).length;
  const complete = progress.completedProjects.includes(project.slug);
  const nextProject = PROJECTS[(PROJECTS.findIndex((item) => item.slug === project.slug) + 1) % PROJECTS.length];

  async function copyStarter() {
    try { await navigator.clipboard.writeText(project.starterCode); setCopied(true); window.setTimeout(() => setCopied(false), 1200); } catch { setCopied(false); }
  }

  return <div className="content-page project-detail-page">
    <Link href="/projects" className="back-link"><ArrowLeft size={14} /> All projects</Link>
    <header className="project-detail-hero"><div><span className="eyebrow">GUIDED BUILD / {project.level.toUpperCase()} / {project.duration.toUpperCase()}</span><h1>{project.title}</h1><p>{project.description}</p><div className="project-detail-tags">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div></div><div className="project-hero-visual"><Layers3 size={35} /><span>BUILD<br />{String(PROJECTS.findIndex((item) => item.slug === project.slug) + 1).padStart(2, '0')}</span></div></header>
    <div className="project-detail-columns"><main>
      <section className="project-detail-section"><div className="section-eyebrow"><span>01</span><strong>WHAT YOU’RE BUILDING</strong><i /></div><div className="project-goal-card"><span className="goal-icon"><Sparkles size={17} /></span><div><h2>{project.tagline}</h2><p>{project.expectedOutput}</p></div></div><div className="architecture-row">{project.architecture.map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, '0')}</span><p>{item}</p></div>)}</div></section>
      <section className="project-detail-section"><div className="section-eyebrow"><span>02</span><strong>YOUR BUILD CHECKLIST</strong><i /></div><div className="build-checklist">{project.steps.map((step, index) => <button key={step} onClick={() => toggleProjectStep(project.slug, index, project.steps.length)} className={`build-step ${checks[index] ? 'build-step-done' : ''}`}><span className="build-check">{checks[index] && <Check size={14} />}</span><span><small>STEP {String(index + 1).padStart(2, '0')}</small><strong>{step}</strong></span></button>)}</div><div className="checklist-progress"><div className="progress-track"><span style={{ width: `${doneCount / project.steps.length * 100}%` }} /></div><span>{doneCount} / {project.steps.length} steps explored</span></div></section>
      <section className="project-detail-section"><div className="section-eyebrow"><span>03</span><strong>STARTER CODE TO EXPLORE</strong><i /></div><div className="starter-code-card"><div className="starter-code-header"><span><i /> starter.py</span><button onClick={copyStarter}><Copy size={13} />{copied ? 'Copied' : 'Copy code'}</button></div><pre><code>{project.starterCode}</code></pre></div><p className="starter-code-note">Starter snippets are a guide, not a finished product. Add tests, validate inputs, and adapt each example to your own data and environment.</p></section>
      <section className="project-detail-section"><div className="section-eyebrow"><span>04</span><strong>WHAT TO SHOW IN YOUR PORTFOLIO</strong><i /></div><div className="deliverables-card">{project.deliverables.map((item) => <p key={item}><CheckCircle2 size={15} />{item}</p>)}</div><div className="project-finish-card"><div><span className="eyebrow">{complete ? 'BUILD COMPLETE' : 'READY WHEN YOU ARE'}</span><h2>{complete ? 'You made something real.' : 'Make it yours.'}</h2><p>{complete ? `You earned ${project.xpReward} XP. Keep iterating or move to the next build.` : `Explore all ${project.steps.length} steps to complete this project and earn ${project.xpReward} XP.`}</p></div><button className="primary-button" disabled={complete || doneCount < project.steps.length} onClick={() => completeProject(project.slug, project.xpReward)}>{complete ? 'Completed' : 'Complete project'}{complete ? <Check size={15} /> : <ArrowRight size={15} />}</button></div></section>
      <Link href={`/projects/${nextProject.slug}`} className="next-project-link"><span><small>UP NEXT</small><strong>{nextProject.title}</strong></span><ArrowRight size={16} /></Link>
    </main><aside className="project-detail-aside"><span className="eyebrow">PROJECT SNAPSHOT</span><div><small>TIME INVESTMENT</small><strong>{project.duration}</strong></div><div><small>SKILL LEVEL</small><strong>{project.level}</strong></div><div><small>REWARD</small><strong>+{project.xpReward} XP</strong></div><div className="project-aside-tip"><Sparkles size={14} /><p>A small, complete project tells a better story than a large unfinished one.</p></div></aside></div>
  </div>;
}

export const getStaticPaths: GetStaticPaths = async () => ({ paths: PROJECTS.map((project) => ({ params: { slug: project.slug } })), fallback: false });
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const project = PROJECTS.find((item) => item.slug === params?.slug);
  if (!project) return { notFound: true };
  return { props: { project } };
};
