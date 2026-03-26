import React from 'react';
import { AlertTriangle, AlertCircle, PlayCircle } from 'lucide-react';

const FailedStepAlert = ({ workflowId, failedStep, errorMessage, strategy }) => {
  return (
    <div className="glass-card p-4 shadow-sm border-0 position-relative overflow-hidden" style={{ borderLeft: '4px solid var(--danger-color) !important' }}>
      <div className="position-absolute end-0 top-0 opacity-10 m-3 text-danger"><AlertTriangle size={150} /></div>
      <div className="d-flex align-items-top gap-4 position-relative z-index-1">
        <div className="bg-danger bg-opacity-10 text-danger rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 shadow-sm" style={{ width: '56px', height: '56px' }}>
          <AlertCircle size={28} />
        </div>
        <div>
          <h4 className="fw-bold text-danger mb-1">Execution Interrupted: Validation Context Error</h4>
          <p className="text-secondary fw-medium mb-3" style={{ fontSize: '1rem' }}>
            Workflow <span className="text-primary fw-bold bg-light px-2 rounded">{workflowId || 'UNKNOWN'}</span> failed at step <span className="text-dark fw-bold bg-light px-2 rounded">{failedStep || 'Unknown Step'}</span>.
          </p>
          
          <div className="bg-light p-3 rounded-3 border text-danger shadow-sm" style={{ fontFamily: '"Fira Code", monospace', fontSize: '0.9rem', borderStyle: 'dashed' }}>
            {errorMessage || 'Unknown Fatal Error returned from agent.'}
          </div>
          
          <div className="mt-3 d-flex align-items-center gap-2 text-danger fw-bold" style={{ fontSize: '0.9rem' }}>
            <PlayCircle size={18} fill="currentColor" color="white" className="text-danger" /> Auto-Healing Strategy Triggered: {strategy || 'RETRY'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FailedStepAlert;
