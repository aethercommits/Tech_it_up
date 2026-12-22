import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, GitBranch, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Lesson } from '@/utils/types';

export function LessonDiagram({ lesson }: { lesson: Lesson }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedNode = lesson.visualDiagram.nodes[selectedIndex];

  return (
    <div className="diagram-card">
      <div className="diagram-topline"><span className="diagram-pulse"><Sparkles size={14} /></span><span>THE BIG PICTURE</span><span className="diagram-live"><i /> LIVE MODEL</span></div>
      <h3>{lesson.visualDiagram.title}</h3>
      <div className="diagram-flow">{lesson.visualDiagram.nodes.map((node, index) => (
        <div className="diagram-node-wrap" key={node.label}>
          <motion.button type="button" aria-pressed={selectedIndex === index} className={`diagram-node diagram-tone-${index % 5} ${selectedIndex === index ? 'diagram-node-selected' : ''}`} onClick={() => setSelectedIndex(index)} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
            <span className="diagram-node-index">{String(index + 1).padStart(2, '0')}</span><strong>{node.label}</strong><small>{node.sub}</small>
          </motion.button>
          {index < lesson.visualDiagram.nodes.length - 1 && <ArrowRight className="diagram-arrow" size={16} />}
        </div>
      ))}</div>
      <div className="diagram-selection" aria-live="polite"><span>STEP {String(selectedIndex + 1).padStart(2, '0')}</span><strong>{selectedNode.label}</strong><p>{selectedNode.sub}</p></div>
      <div className="diagram-footer"><span>INPUT</span><span>TRANSFORM</span><span>OUTPUT</span></div>
    </div>
  );
}

export function Flowchart({ lesson }: { lesson: Lesson }) {
  return <div className="flowchart">{lesson.flowchart.map((step, index) => <motion.div className="flow-step" key={step.label} initial={{ opacity: 0, x: -8 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}><div className={`flow-number flow-${step.tone || 'cyan'}`}>{String(index + 1).padStart(2, '0')}</div><div><strong>{step.label}</strong><p>{step.detail}</p></div>{index < lesson.flowchart.length - 1 && <ArrowDown className="flow-down" size={15} />}</motion.div>)}</div>;
}

export function DataChart({ lesson }: { lesson: Lesson }) {
  const chart = lesson.outputChart;
  const max = Math.max(...chart.series.flatMap((series) => series.values), 1);
  return (
    <div className="chart-card">
      <div className="chart-heading"><div><span className="eyebrow">LEARNING SIGNAL</span><h3>{chart.title}</h3></div><GitBranch size={18} /></div>
      <div className="chart-bars">{chart.labels.map((label, index) => <div className="chart-column" key={label}><div className="bars-stack">{chart.series.map((series) => <motion.span key={series.label} title={`${series.label}: ${series.values[index]}`} initial={{ height: 0 }} whileInView={{ height: `${Math.max(4, series.values[index] / max * 100)}%` }} viewport={{ once: true }} transition={{ duration: 0.7, delay: index * 0.06 }} style={{ backgroundColor: series.color || '#40d9c2' }} />)}</div><small>{label}</small></div>)}</div>
      <div className="chart-legend">{chart.series.map((series) => <span key={series.label}><i style={{ backgroundColor: series.color || '#40d9c2' }} />{series.label}</span>)}</div>
    </div>
  );
}
