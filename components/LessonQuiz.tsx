import { Check, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import { PracticeQuestion } from '@/utils/types';
import { useProgress } from '@/hooks/useProgress';

export function LessonQuiz({ questions, slug }: { questions: PracticeQuestion[]; slug: string }) {
  const { recordQuizScore } = useProgress();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.reduce((total, question, index) => total + (answers[index] === question.answerIndex ? 1 : 0), 0);

  function submit() {
    if (Object.keys(answers).length !== questions.length) return;
    setSubmitted(true);
    recordQuizScore(slug, score, questions.length);
  }

  return (
    <div className="quiz-card">
      {questions.map((question, index) => {
        const selected = answers[index];
        const correct = selected === question.answerIndex;
        return (
          <div className="quiz-question" key={question.question}>
            <div className="quiz-question-title"><span>{String(index + 1).padStart(2, '0')}</span><strong>{question.question}</strong>{submitted && (correct ? <Check className="quiz-correct" size={17} /> : <X className="quiz-wrong" size={17} />)}</div>
            <div className="quiz-options">{question.options.map((option, optionIndex) => {
              const isSelected = selected === optionIndex;
              const isAnswer = submitted && optionIndex === question.answerIndex;
              return <button key={option} disabled={submitted} onClick={() => setAnswers((current) => ({ ...current, [index]: optionIndex }))} className={`quiz-option ${isSelected ? 'quiz-selected' : ''} ${isAnswer ? 'quiz-answer' : ''} ${submitted && isSelected && !correct ? 'quiz-incorrect' : ''}`}><span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>{option}</button>;
            })}</div>
            {submitted && <p className={`quiz-explanation ${correct ? 'explanation-correct' : ''}`}>{question.explanation}</p>}
          </div>
        );
      })}
      <div className="quiz-footer">{submitted ? <><span className="quiz-score">You got <strong>{score} / {questions.length}</strong> right</span><button className="text-button" onClick={() => { setAnswers({}); setSubmitted(false); }}><RotateCcw size={14} /> Try again</button></> : <button className="primary-button" disabled={Object.keys(answers).length !== questions.length} onClick={submit}>Check answers</button>}</div>
    </div>
  );
}
