import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Shuffle, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { FLASHCARDS } from '@/lessons/flashcards';
import { TRACKS } from '@/lessons';
import { useProgress } from '@/hooks/useProgress';

export default function FlashcardsPage() {
  const { progress, toggleFlashcardKnown } = useProgress();
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [track, setTrack] = useState('all');
  const cards = useMemo(() => FLASHCARDS.filter((card) => track === 'all' || card.track === track), [track]);
  const card = cards[index % Math.max(cards.length, 1)];
  const known = card ? progress.flashcardsKnown.includes(card.id) : false;

  function move(direction: number) {
    setIndex((current) => (current + direction + cards.length) % cards.length);
    setFlipped(false);
  }

  function randomCard() {
    if (cards.length < 2) return;
    let next = index;
    while (next === index) next = Math.floor(Math.random() * cards.length);
    setIndex(next);
    setFlipped(false);
  }

  return <div className="content-page flashcards-page">
    <div className="page-intro"><span className="eyebrow">A LITTLE SPACED PRACTICE</span><h1>Keep the good ideas close.</h1><p>Recall a concept before you reveal it. A few minutes of active practice goes a long way.</p><div className="intro-meta"><span>{progress.flashcardsKnown.length} concepts marked as known</span><span>{FLASHCARDS.length} cards in your deck</span></div></div>
    <div className="flashcard-controls"><div className="filter-pills">{[{ key: 'all', label: 'All concepts' }, ...TRACKS.map((item) => ({ key: item.key, label: item.label }))].map((item) => <button key={item.key} className={track === item.key ? 'filter-active' : ''} onClick={() => { setTrack(item.key); setIndex(0); setFlipped(false); }}>{item.label}</button>)}</div></div>
    {card ? <div className="flashcard-study-area"><div className="flashcard-counter"><span>CONCEPT <strong>{String(index + 1).padStart(2, '0')}</strong> OF {String(cards.length).padStart(2, '0')}</span><span>{card.topic}</span></div><button className={`flashcard ${flipped ? 'flashcard-flipped' : ''}`} onClick={() => setFlipped((value) => !value)} aria-label={flipped ? 'Show flashcard question' : 'Reveal flashcard answer'}><AnimatePresence mode="wait"><motion.div key={flipped ? 'answer' : 'question'} className="flashcard-inner" initial={{ opacity: 0, rotateY: -10, y: 8 }} animate={{ opacity: 1, rotateY: 0, y: 0 }} exit={{ opacity: 0, rotateY: 8, y: -8 }} transition={{ duration: 0.18 }}><span className="flashcard-label">{flipped ? 'THE IDEA' : 'THINK IT THROUGH'}</span><span className="flashcard-text">{flipped ? card.back : card.front}</span><span className="flashcard-flip-hint"><RotateCcw size={13} /> Click to {flipped ? 'see the question' : 'reveal your answer'}</span></motion.div></AnimatePresence><span className="flashcard-orbit" /><span className="flashcard-spark">✳</span></button><div className="flashcard-actions"><button className="secondary-button" onClick={() => move(-1)}><ArrowLeft size={15} /> Previous</button><button className={`known-button ${known ? 'known-button-on' : ''}`} onClick={() => { if (!known) toggleFlashcardKnown(card.id); move(1); }}><Check size={15} /> {known ? 'Already in your pocket' : 'Got it · +15 XP'}</button><button className="secondary-button" onClick={randomCard}><Shuffle size={14} /> Surprise me</button><button className="icon-button" onClick={() => move(1)} aria-label="Next flashcard"><ArrowRight size={17} /></button></div><div className="flashcard-progress"><span style={{ width: `${(progress.flashcardsKnown.length / FLASHCARDS.length) * 100}%` }} /></div><p className="flashcard-progress-caption"><Sparkles size={13} /> Mark cards you know to celebrate what’s sticking.</p></div> : <div className="empty-search"><p>No cards in this track yet.</p></div>}
  </div>;
}
