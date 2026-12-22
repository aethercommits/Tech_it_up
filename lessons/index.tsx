import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Bookmark, Clock3, Search, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { LESSONS, TRACKS } from '@/lessons';
import { useProgress } from '@/hooks/useProgress';

export default function LessonsPage() {
  const { progress, toggleBookmark } = useProgress();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const filtered = useMemo(() => LESSONS.filter((lesson) => {
    const matchesText = `${lesson.title} ${lesson.summaryTag} ${lesson.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase());
    const matchesTrack = filter === 'all' || lesson.track === filter;
    const matchesSaved = !savedOnly || progress.bookmarks.includes(lesson.slug);
    return matchesText && matchesTrack && matchesSaved;
  }), [filter, progress.bookmarks, query, savedOnly]);

  return <div className="content-page">
    <div className="page-intro lessons-intro"><span className="eyebrow">THE COURSE LIBRARY</span><h1>Learn the things that matter.</h1><p>Short, hands-on lessons designed to make the hard ideas click—and stay with you.</p><div className="intro-meta"><span>{LESSONS.length} thoughtfully sequenced lessons</span><span>{progress.completedLessons.length} completed</span></div></div>
    <div className="lesson-filters"><label className="lesson-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a topic, skill, or idea..." /></label><div className="filter-pills"><button className={filter === 'all' ? 'filter-active' : ''} onClick={() => setFilter('all')}><SlidersHorizontal size={13} /> All</button>{TRACKS.map((track) => <button className={filter === track.key ? 'filter-active' : ''} key={track.key} onClick={() => setFilter(track.key)}>{track.label}</button>)}<button className={`saved-filter ${savedOnly ? 'filter-active' : ''}`} onClick={() => setSavedOnly((value) => !value)}><Bookmark size={13} /> Saved</button></div></div>
    <div className="lesson-results-line"><span>SHOWING <strong>{filtered.length}</strong> OF {LESSONS.length} LESSONS</span><span>Follow the path at your own pace.</span></div>
    <AnimatePresence mode="popLayout"><div className="lesson-library-grid">{filtered.map((lesson) => {
      const done = progress.completedLessons.includes(lesson.slug);
      const bookmarked = progress.bookmarks.includes(lesson.slug);
      const track = TRACKS.find((item) => item.key === lesson.track);
      return <motion.article key={lesson.slug} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} className="lesson-library-card">
        <div className="lesson-card-top"><span className="track-tag" style={{ color: track?.color, borderColor: `${track?.color}44`, backgroundColor: `${track?.color}10` }}>{track?.label}</span><button className={`bookmark-toggle ${bookmarked ? 'bookmark-on' : ''}`} onClick={() => toggleBookmark(lesson.slug)} aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark lesson'}><Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} /></button></div>
        <div className="lesson-card-number">{String(lesson.order).padStart(2, '0')} <span>—</span> {lesson.difficulty}</div><h2>{lesson.title}</h2><p>{lesson.summaryTag}</p><div className="lesson-card-bottom"><span><Clock3 size={13} /> {lesson.durationMins} min {done && <i className="completed-dot" />}</span><Link href={`/lessons/${lesson.slug}`} className="lesson-open">{done ? 'Review lesson' : 'Explore lesson'} <ArrowRight size={14} /></Link></div>
      </motion.article>;
    })}</div></AnimatePresence>
    {!filtered.length && <div className="empty-search"><Search size={23} /><h3>No lessons match that search.</h3><p>Try a different phrase or clear your filters.</p><button className="text-button" onClick={() => { setQuery(''); setFilter('all'); setSavedOnly(false); }}>Clear filters</button></div>}
  </div>;
}
