import { AnimatePresence, motion } from 'framer-motion';
import {
  Award, BookOpen, Bookmark, Bot, ChevronRight, Command, Compass, Home, Layers3, Menu,
  Moon, Search, Sparkles, Sun, TerminalSquare, X, Zap,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FormEvent, ReactNode, useEffect, useMemo, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { useProgress } from '@/hooks/useProgress';
import { useTheme } from '@/hooks/useTheme';
import { getLesson, LESSONS } from '@/lessons';
import { PROJECTS } from '@/projects';
import { computeLevel } from '@/utils/storage';
import { askTutor } from '@/api/client';

type TutorMode = 'explain' | 'review' | 'example' | 'quiz' | 'project';
type TutorMessage = { role: 'user' | 'assistant'; content: string };

const tutorModes: Array<{ id: TutorMode; label: string; prompt: string }> = [
  { id: 'explain', label: 'Explain', prompt: 'Explain this lesson simply.' },
  { id: 'review', label: 'Review code', prompt: 'Review this code for bugs and suggest improvements.' },
  { id: 'example', label: 'Example', prompt: 'Show me a practical example for this lesson.' },
  { id: 'quiz', label: 'Quiz me', prompt: 'Create a short quiz about this lesson.' },
  { id: 'project', label: 'Project idea', prompt: 'Suggest a project related to this lesson.' },
];

const navigation = [
  { title: 'Workspace', items: [{ label: 'Home', href: '/', icon: Home }, { label: 'Learning path', href: '/roadmap', icon: Compass }, { label: 'Lessons', href: '/lessons', icon: BookOpen }] },
  { title: 'Practice', items: [{ label: 'Playground', href: '/playground', icon: TerminalSquare }, { label: 'Simulations', href: '/simulations', icon: Zap }, { label: 'Projects', href: '/projects', icon: Layers3 }, { label: 'Flashcards', href: '/flashcards', icon: Bookmark }] },
  { title: 'Your growth', items: [{ label: 'Progress', href: '/dashboard', icon: Award }] },
];

export function AcademyShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { progress } = useProgress();
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [tutorOpen, setTutorOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [query, setQuery] = useState('');
  const [tutorQuestion, setTutorQuestion] = useState('');
  const [tutorCode, setTutorCode] = useState('');
  const [tutorMode, setTutorMode] = useState<TutorMode>('explain');
  const [tutorMessages, setTutorMessages] = useState<TutorMessage[]>([]);
  const [tutorSuggestions, setTutorSuggestions] = useState<string[]>(['Explain a lesson simply', 'Review my code', 'Suggest a project']);
  const [tutorLoading, setTutorLoading] = useState(false);
  const level = computeLevel(progress.xp);
  const activeLesson = getLesson(typeof router.query.slug === 'string' ? router.query.slug : '');

  const searchResults = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return [
      ...LESSONS.filter((lesson) => `${lesson.title} ${lesson.tags.join(' ')}`.toLowerCase().includes(term)).map((lesson) => ({
        title: lesson.title, detail: `${lesson.durationMins} min lesson`, href: `/lessons/${lesson.slug}`,
      })),
      ...PROJECTS.filter((project) => `${project.title} ${project.description}`.toLowerCase().includes(term)).map((project) => ({
        title: project.title, detail: 'Guided project', href: `/projects#${project.slug}`,
      })),
    ].slice(0, 7);
  }, [query]);

  useKeyboardShortcuts({
    onSearch: () => setSearchOpen(true),
    onTutor: () => setTutorOpen(true),
    onTheme: toggleTheme,
    onHelp: () => setHelpOpen(true),
    onEscape: () => { setSearchOpen(false); setTutorOpen(false); setHelpOpen(false); setMobileNav(false); },
  });

  useEffect(() => {
    setMobileNav(false);
  }, [router.asPath]);

  async function submitTutor(event: FormEvent) {
    event.preventDefault();
    const question = tutorQuestion.trim();
    if (!question || tutorLoading) return;
    setTutorMessages((messages) => [...messages, { role: 'user', content: question }]);
    setTutorQuestion('');
    setTutorLoading(true);
    try {
      const result = await askTutor(question, tutorMode, {
        lessonTitle: activeLesson?.title || 'AI Engineering',
        lessonExplanation: activeLesson?.simpleExplanation,
        realWorldAnalogy: activeLesson?.realWorldAnalogy,
        code: tutorCode || activeLesson?.codeExample,
      });
      setTutorMessages((messages) => [...messages, { role: 'assistant', content: result.reply }]);
      setTutorSuggestions(result.suggestions);
    } catch {
      setTutorMessages((messages) => [...messages, { role: 'assistant', content: 'The tutor could not complete that request. Please try again or use the lesson examples and practice questions.' }]);
    } finally {
      setTutorLoading(false);
    }
  }

  function chooseTutorMode(mode: TutorMode) {
    setTutorMode(mode);
    if (mode === 'review' && !tutorCode.trim()) setTutorCode(activeLesson?.codeExample || '');
    setTutorQuestion((question) => question.trim() ? question : tutorModes.find((item) => item.id === mode)?.prompt || '');
  }

  function chooseTutorSuggestion(suggestion: string) {
    const lower = suggestion.toLowerCase();
    const mode: TutorMode = /review|debug|fix/.test(lower) ? 'review'
      : /quiz/.test(lower) ? 'quiz'
      : /project|build/.test(lower) ? 'project'
      : /example/.test(lower) ? 'example'
      : 'explain';
    chooseTutorMode(mode);
    setTutorQuestion(suggestion);
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <Link href="/" className="brand-lockup" aria-label="AI Engineer Academy home">
          <span className="brand-mark"><span /></span>
          <span><strong>AI Academy</strong><small>ENGINEER YOUR FUTURE</small></span>
        </Link>
        <div className="sidebar-scroll">
          {navigation.map((group) => (
            <section className="nav-group" key={group.title}>
              <p className="eyebrow">{group.title}</p>
              {group.items.map(({ label, href, icon: Icon }) => {
                const active = router.asPath === href || (href !== '/' && router.asPath.startsWith(href));
                return (
                  <Link href={href} key={href} className={`nav-link ${active ? 'nav-active' : ''}`} onClick={() => setMobileNav(false)}>
                    <Icon size={17} strokeWidth={1.8} /><span>{label}</span>{active && <span className="nav-indicator" />}
                  </Link>
                );
              })}
            </section>
          ))}
        </div>
        <button className="tutor-promo" onClick={() => setTutorOpen(true)}>
          <span className="promo-icon"><Sparkles size={16} /></span>
          <span><strong>Meet your AI tutor</strong><small>Ask anything, anytime</small></span>
          <ChevronRight size={15} />
        </button>
        <div className="sidebar-profile">
          <div className="avatar">{(progress.displayName || 'A').slice(0, 1).toUpperCase()}</div>
          <div className="profile-name"><strong>{progress.displayName || 'AI Explorer'}</strong><small>Level {level.level} learner</small></div>
          <span className="profile-xp"><Zap size={13} /> {progress.xp}</span>
        </div>
      </aside>
      {mobileNav && <button className="mobile-backdrop" onClick={() => setMobileNav(false)} aria-label="Close navigation" />}

      <main className="main-column">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileNav((open) => !open)} aria-label="Toggle navigation"><Menu size={19} /></button>
          <div className="breadcrumb"><span>Academy</span><span className="breadcrumb-divider">/</span><strong>{pageTitle(router.asPath)}</strong></div>
          <div className="topbar-actions">
            <button className="search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search lessons"><Search size={16} /><span>Search anything...</span><kbd><Command size={11} /> K</kbd></button>
            <button className="icon-button theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button>
            <button className="tutor-button" onClick={() => setTutorOpen(true)}><Sparkles size={15} /><span>Ask tutor</span></button>
          </div>
        </header>
        <div className="page-content">{children}</div>
        <footer className="app-footer"><span>Small steps. Real skills. Better systems.</span><span>AI Engineer Academy <span className="footer-dot">·</span> Learn by building</span></footer>
      </main>

      <AnimatePresence>
        {searchOpen && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }}>
            <motion.div className="search-modal" initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.18 }}>
              <div className="search-input-wrap"><Search size={19} /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search lessons, topics, projects..." /><kbd>ESC</kbd><button className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={17} /></button></div>
              <div className="search-results">
                {!query.trim() ? <p className="search-hint">Try “Python”, “RAG”, “neural networks”, or “chatbot”.</p> : searchResults.length ? searchResults.map((item) => <Link href={item.href} key={item.href} className="search-result" onClick={() => setSearchOpen(false)}><span className="search-result-icon"><BookOpen size={16} /></span><span><strong>{item.title}</strong><small>{item.detail}</small></span><ChevronRight size={15} /></Link>) : <p className="search-hint">No matches yet. Try a broader topic.</p>}
              </div>
            </motion.div>
          </motion.div>
        )}
        {tutorOpen && (
          <motion.div className="drawer-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setTutorOpen(false); }}>
            <motion.aside className="tutor-drawer" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }}>
              <div className="drawer-heading"><div className="drawer-avatar"><Bot size={19} /></div><div><strong>Academy tutor</strong><small>Patient, practical, always curious</small></div><button className="icon-button" onClick={() => setTutorOpen(false)} aria-label="Close tutor"><X size={18} /></button></div>
              <div className="tutor-conversation" aria-live="polite">
                <div className="chat-bubble tutor-bubble">Hi! I can explain a tricky concept in simple words, review code, create a quiz, or help you pick a project. What are you working on?</div>
                {tutorMessages.map((message, index) => <div className={`chat-bubble ${message.role === 'user' ? 'chat-user-bubble' : 'tutor-bubble'}`} key={`${message.role}-${index}`}>
                  {message.role === 'assistant' ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown> : message.content}
                </div>)}
                {tutorLoading && <div className="chat-bubble tutor-bubble">Thinking through that with you…</div>}
              </div>
              <div className="tutor-modes" aria-label="Tutor mode">
                {tutorModes.map((item) => <button key={item.id} type="button" className={tutorMode === item.id ? 'tutor-mode-active' : ''} aria-pressed={tutorMode === item.id} onClick={() => chooseTutorMode(item.id)}>{item.label}</button>)}
              </div>
              <div className="tutor-suggestions"><span>QUICK START</span>{tutorSuggestions.map((suggestion) => <button key={suggestion} onClick={() => chooseTutorSuggestion(suggestion)}>{suggestion}</button>)}</div>
              <form className="tutor-input-form" onSubmit={submitTutor}>
                {tutorMode === 'review' && <textarea className="tutor-code-input" aria-label="Code to review" value={tutorCode} onChange={(event) => setTutorCode(event.target.value)} placeholder="Paste Python code to review..." rows={4} spellCheck={false} />}
                <textarea value={tutorQuestion} onChange={(event) => setTutorQuestion(event.target.value)} placeholder={activeLesson ? `Ask about ${activeLesson.shortTitle}...` : 'Ask a question...'} rows={3} />
                <div><small>Enter to send · Shift + Enter for a new line</small><button className="send-button" disabled={tutorLoading || !tutorQuestion.trim()} aria-label="Send question"><ChevronRight size={17} /></button></div>
              </form>
            </motion.aside>
          </motion.div>
        )}
        {helpOpen && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setHelpOpen(false); }}>
            <motion.div className="help-modal" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
              <div className="section-heading"><div><span className="eyebrow">QUICK CONTROLS</span><h2>Keyboard shortcuts</h2></div><button className="icon-button" onClick={() => setHelpOpen(false)} aria-label="Close shortcuts"><X size={18} /></button></div>
              {[['⌘ / Ctrl + K', 'Search lessons and projects'], ['T', 'Open your AI tutor'], ['D', 'Switch appearance'], ['Esc', 'Close the active panel']].map(([key, action]) => <div className="shortcut-row" key={key}><span>{action}</span><kbd>{key}</kbd></div>)}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function pageTitle(path: string) {
  if (path === '/') return 'Home';
  const segment = path.split('/').filter(Boolean)[0] || 'Home';
  const labels: Record<string, string> = { roadmap: 'Learning path', lessons: 'Lessons', playground: 'Playground', simulations: 'Simulations', projects: 'Projects', flashcards: 'Flashcards', dashboard: 'Progress' };
  return labels[segment] || 'Learning';
}
