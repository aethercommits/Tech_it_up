import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronRight, Copy, Lightbulb, Play, RotateCcw, Terminal } from 'lucide-react';
import { FormEvent, KeyboardEvent, useEffect, useState } from 'react';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';
import { executeCode } from '@/api/client';
import { RunResult } from '@/utils/types';

type Props = { initialCode: string; expectedOutput?: string; hint?: string; title?: string; compact?: boolean; onRun?: () => void };

export function CodePlayground({ initialCode, expectedOutput, hint, title = 'Try it yourself', compact = false, onRun }: Props) {
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => setCode(initialCode), [initialCode]);

  async function runCode(event?: FormEvent) {
    event?.preventDefault();
    setRunning(true);
    try {
      const nextResult = await executeCode(code, expectedOutput);
      setResult(nextResult);
      if (nextResult.ok) onRun?.();
    } catch (error) {
      setResult({ ok: false, stdout: '', stderr: error instanceof Error ? error.message : 'The code runner could not complete this request.', errorType: 'RunnerError', explanation: 'Check the connection and try again.', engine: 'browser-engine' });
    } finally {
      setRunning(false);
    }
  }

  function handleEditorKey(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Tab') {
      event.preventDefault();
      const input = event.currentTarget;
      const start = input.selectionStart;
      const end = input.selectionEnd;
      const next = `${code.slice(0, start)}    ${code.slice(end)}`;
      setCode(next);
      requestAnimationFrame(() => { input.selectionStart = input.selectionEnd = start + 4; });
    }
    if (event.key === 'Enter' && event.shiftKey) {
      event.preventDefault();
      void runCode();
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setResult({ ok: false, stdout: '', stderr: 'Clipboard access was denied by this browser.', errorType: 'ClipboardError', explanation: 'Select the code and copy it manually.', engine: 'browser-engine' });
    }
  }

  const highlighted = Prism.highlight(code, Prism.languages.python, 'python');

  return (
    <section className={`playground-card ${compact ? 'playground-compact' : ''}`}>
      <div className="playground-heading">
        <div className="playground-title"><span className="terminal-icon"><Terminal size={15} /></span><div><strong>{title}</strong><small>Python · editable</small></div></div>
        <button className="code-action" onClick={copyCode} aria-label="Copy code">{copied ? <Check size={14} /> : <Copy size={14} />}<span>{copied ? 'Copied' : 'Copy'}</span></button>
      </div>
      <form onSubmit={runCode}>
        <div className="editor-wrap">
          <div className="line-numbers" aria-hidden="true">{Array.from({ length: Math.max(code.split('\n').length, 9) }, (_, index) => <span key={index}>{index + 1}</span>)}</div>
          <div className="editor-content">
            <pre className="syntax-layer language-python" tabIndex={0} aria-hidden="true"><code className="language-python" dangerouslySetInnerHTML={{ __html: highlighted }} /></pre>
            <textarea aria-label="Python code editor" spellCheck={false} autoCapitalize="off" autoCorrect="off" value={code} onChange={(event) => setCode(event.target.value)} onKeyDown={handleEditorKey} />
          </div>
        </div>
        {hint && <div className="code-hint"><Lightbulb size={14} /><span>{hint}</span></div>}
        <div className="playground-controls"><span className="runtime-note"><span className="online-dot" /> Ready to run <span className="shortcut-note">· Shift + Enter</span></span><div><button type="button" className="code-action" onClick={() => { setCode(initialCode); setResult(null); }} aria-label="Reset code"><RotateCcw size={14} /></button><button type="submit" className="run-button" disabled={running}>{running ? <span className="button-spinner" /> : <Play size={14} fill="currentColor" />}<span>{running ? 'Running…' : 'Run code'}</span></button></div></div>
      </form>
      <AnimatePresence>
        {result && (
          <motion.div className={`output-panel ${result.ok ? 'output-success' : 'output-error'}`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <div className="output-heading"><span><Terminal size={13} /> OUTPUT</span><span>{result.engine === 'fastapi-python' ? 'CPython' : 'Academy runtime'}</span></div>
            <pre>{result.ok ? result.stdout : result.stderr}</pre>
            {!result.ok && result.explanation && <p className="error-explanation">{result.explanation}</p>}
            {result.ok && result.explanation && <p className="runtime-explanation">{result.explanation}</p>}
            {result.chartData && result.chartData.length > 0 && <div className="output-bars">{result.chartData.slice(0, 12).map((value, index) => <span key={index} title={String(value)} style={{ height: `${Math.min(100, Math.max(8, Math.abs(value) * 8))}%` }} />)}</div>}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
