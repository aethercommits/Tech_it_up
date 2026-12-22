import { ArrowRight, Clock3, Layers3, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { PROJECTS } from '@/projects';
import { useProgress } from '@/hooks/useProgress';

export default function ProjectsPage() {
  const { progress } = useProgress();
  return <div className="content-page">
    <div className="page-intro projects-intro"><span className="eyebrow">YOUR BUILDING BENCH</span><h1>Make something that works.</h1><p>Fourteen guided builds that turn course ideas into practical, explainable engineering work.</p><div className="intro-meta"><span>{PROJECTS.length} guided builds</span><span>{progress.completedProjects.length} projects completed</span></div></div>
    <div className="project-learning-note"><span><Sparkles size={16} /></span><div><strong>Build the smallest useful version first.</strong><p>Each project includes realistic steps, a clear output, and a reminder to evaluate what can go wrong.</p></div></div>
    <div className="project-library-grid">{PROJECTS.map((project, index) => {
      const done = progress.completedProjects.includes(project.slug);
      return <Link href={`/projects/${project.slug}`} className={`project-library-card project-card-${index % 4}`} key={project.slug}>
        <div className="project-card-topline"><span>BUILD {String(index + 1).padStart(2, '0')}</span><span className={done ? 'project-status-done' : ''}>{done ? 'COMPLETED' : project.level.toUpperCase()}</span></div>
        <div className="project-card-art"><div className="project-art-window"><span /><span /><span /><div className="project-art-content">{index % 3 === 0 ? <span className="art-code">&lt;/&gt;</span> : index % 3 === 1 ? <span className="art-spark">✳</span> : <span className="art-bars"><i /><i /><i /><i /><i /></span>}</div></div></div>
        <h2>{project.title}</h2><p>{project.tagline}</p><div className="project-tech">{project.techStack.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div><div className="project-card-footer"><span><Clock3 size={13} /> {project.duration}</span><span className="project-start">{done ? 'Explore again' : 'Open build'} <ArrowRight size={14} /></span></div>
      </Link>;
    })}</div>
  </div>;
}
