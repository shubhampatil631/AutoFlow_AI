import React from 'react';
import { Network, FileJson } from 'lucide-react';

const DecisionExplanationPanel = ({ log }) => {
  const reasoningLines = log.reasoning ? log.reasoning.split('\n') : ["Context variables evaluated successfully.", "Decision: Proceed to next node in DAG."];

  const formatValue = (val) => {
    if (val === null || val === undefined) return 'N/A';
    if (typeof val === 'object') return JSON.stringify(val).replace(/["{}]/g, '').replace(/,/g, ', ');
    return String(val);
  };

  return (
    <div className="d-flex flex-column gap-4 pb-4">
      <div className="glass-card shadow-sm border-0 overflow-hidden rounded-4">
        <div className="bg-dark text-white p-2 px-3 pb-2 d-flex align-items-center gap-2 border-bottom border-secondary border-opacity-25">
          <Network size={16} className="text-warning" />
          <span className="fw-bold text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>LLM Reasoning Trace</span>
        </div>
        <div className="p-4" style={{ backgroundColor: '#111827', color: '#a78bfa', fontFamily: '"Fira Code", monospace', fontSize: '0.85rem', lineHeight: '1.7' }}>
          {!log.reasoning?.includes('Decision:') && (
            <span className="d-block mb-1 text-success fw-bold">
              &gt; Decision: {log.decision}
            </span>
          )}
          {reasoningLines.map((line, idx) => (
            <span key={idx} className={`d-block mb-1 ${line.startsWith('>') ? '' : 'text-info fw-bold'}`}>
              {line.startsWith('>') ? line : `> ${line}`}
            </span>
          ))}
        </div>
      </div>

      <div className="glass-card p-4 shadow-sm border-0 rounded-4">
        <h6 className="fw-bold mb-3 d-flex align-items-center gap-2 text-dark text-uppercase" style={{ fontSize: '0.8rem', letterSpacing: '0.5px' }}>
          <FileJson size={16} className="text-primary" /> Execution Context Details
        </h6>
        <div className="bg-light p-3 rounded-4 border">
          <div className="row g-3">
            {[
              { label: 'Workflow ID', value: log.workflowId },
              { label: 'Step Name', value: log.step },
              { label: 'Agent Node', value: log.agent },
              { label: 'Final Decision', value: log.decision },
              { label: 'System Status', value: log.status },
              { label: 'Processed At', value: new Date(log.timestamp).toLocaleString() }
            ].map((item, idx) => (
              <div key={idx} className="col-md-6">
                <div className="text-muted text-uppercase mb-1" style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.5px' }}>{item.label}</div>
                <div className="fw-bold text-dark" style={{ fontSize: '0.9rem' }}>{item.value || 'N/A'}</div>
              </div>
            ))}
            <div className="col-12 mt-4 pt-3 border-top border-secondary border-opacity-10">
               <div className="text-muted text-uppercase mb-2" style={{ fontSize: '10px', fontWeight: '700', letterSpacing: '0.5px' }}>Input Data & Results</div>
               <div className="p-3 bg-white rounded-3 border-0 shadow-sm" style={{ fontSize: '0.85rem' }}>
                  <div className="mb-2"><strong>Input:</strong> {formatValue(log.input)}</div>
                  <div><strong>Output:</strong> {formatValue(log.output)}</div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DecisionExplanationPanel;
