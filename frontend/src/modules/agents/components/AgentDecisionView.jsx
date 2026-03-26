import React, { useEffect } from 'react';
import { BrainCircuit, Database } from 'lucide-react';
import { useAgentStore } from '../../../state/agentStore';
import { Spinner } from 'react-bootstrap';

const AgentDecisionView = ({ selectedAgent }) => {
  const { latestReasoning, fetchLatestAgentReasoning, isLoadingAudit } = useAgentStore();

  useEffect(() => {
    if (selectedAgent) {
      fetchLatestAgentReasoning(selectedAgent);
    }
  }, [selectedAgent, fetchLatestAgentReasoning]);

  const formatValue = (val) => {
    if (val === null || val === undefined) return 'N/A';
    if (typeof val === 'object') return JSON.stringify(val).replace(/["{}]/g, '').replace(/,/g, ', ');
    return String(val);
  };

  const reasoningLines = latestReasoning?.reasoning 
    ? latestReasoning.reasoning.split('\n') 
    : ["Synthesizing context parameters...", "Executing internal policy cross-reference..."];

  return (
    <div className="glass-card p-4 h-100 shadow-sm border-0 d-flex flex-column rounded-4" style={{ backgroundColor: '#111827' }}>
      <div className="d-flex align-items-center gap-2 mb-3 pb-3 border-bottom border-light border-opacity-25">
        <BrainCircuit size={20} className="text-info" />
        <h6 className="fw-bold mb-0 text-white text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '0.8px' }}>Internal Thought Process</h6>
      </div>

      <div className="flex-grow-1 overflow-auto" style={{ fontFamily: '"Fira Code", monospace', fontSize: '0.85rem', lineHeight: '1.7', color: '#a78bfa' }}>
        {isLoadingAudit ? (
          <div className="text-center py-5"><Spinner animation="border" variant="info" size="sm" /></div>
        ) : !latestReasoning ? (
          <div className="text-muted fst-italic py-4 opacity-50">
            &gt; Waiting for next decision cycle...
          </div>
        ) : (
          <>
            <div className="mb-3 p-3 rounded-4 bg-dark bg-opacity-50 border border-info border-opacity-10">
              <div className="d-flex align-items-center gap-2 mb-2 text-info" style={{ fontSize: '0.75rem' }}>
                <Database size={12} /> INPUT DATA
              </div>
              <div className="text-info" style={{ fontSize: '0.8rem' }}>
                {latestReasoning.input && typeof latestReasoning.input === 'object' ? (
                  Object.entries(latestReasoning.input).map(([key, val]) => (
                    <div key={key} className="mb-1">
                      <span className="opacity-75">{key}:</span> <span className="fw-bold">{formatValue(val)}</span>
                    </div>
                  ))
                ) : (
                  <div className="fw-bold">{formatValue(latestReasoning.input)}</div>
                )}
              </div>
            </div>
            
            {!latestReasoning.reasoning?.includes('Decision:') && (
              <p className="mb-1 text-warning fw-bold">
                <span className="text-secondary opacity-75">&gt; </span>
                Decision: {latestReasoning.decision}
              </p>
            )}

            {reasoningLines.map((line, idx) => (
              <p key={idx} className="mb-1">
                <span className="text-secondary opacity-75">&gt; </span>
                {line.startsWith('Thought:') ? (
                   <><span className="text-info">Thought:</span>{line.replace('Thought:', '')}</>
                ) : (
                   line
                )}
              </p>
            ))}
            
            <div className="mt-4 p-3 rounded-4 border border-info border-opacity-25 bg-info bg-opacity-10">
              <div className="text-white fw-bold d-flex gap-2 align-items-center" style={{ fontSize: '0.85rem' }}>
                <div className="spinner-border spinner-border-sm text-info" style={{ borderWidth: '2px'}}></div>
                Decision: {latestReasoning.decision}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AgentDecisionView;
