import React from 'react';
import { ProgressBar } from 'react-bootstrap';
import { RotateCw, CheckCircle2, RefreshCcw } from 'lucide-react';

const RetryStatusIndicator = () => {
  return (
    <div className="glass-card p-4 h-100 shadow-sm border-0 text-center d-flex flex-column align-items-center justify-content-center position-relative overflow-hidden rounded-4">
      
      {/* Background decoration */}
      <div className="position-absolute opacity-10" style={{ right: '-30px', bottom: '-40px', color: 'var(--primary-color)' }}>
        <RefreshCcw size={220} />
      </div>

      <div className="position-relative z-index-1 w-100 px-3">
        <h5 className="fw-bold text-dark mb-5 text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>Autonomous Recovery Status</h5>
        
        <div className="d-flex justify-content-center align-items-center mb-5">
          <div className="rounded-circle d-flex align-items-center justify-content-center shadow bg-white position-relative" style={{ width: '140px', height: '140px' }}>
            <div className="spinner-border text-primary position-absolute" style={{ width: '160px', height: '160px', borderWidth: '3px', opacity: '0.3' }} />
            <RotateCw size={64} className="text-primary" />
          </div>
        </div>
        
        <h3 className="fw-bold text-primary mb-3">Attempt 2 of 3</h3>
        <p className="text-secondary fw-medium px-4 mb-5" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
          Applying corrected contextual parameters to the LLM agent. If this fails, the workflow will be safely escalated to manual review.
        </p>

        <div className="mt-auto text-start w-100">
          <div className="d-flex justify-content-between mb-2">
             <span className="text-secondary fw-bold text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>Healing Progression</span>
             <span className="text-primary fw-bold">66%</span>
          </div>
          <ProgressBar variant="primary" now={66} style={{ height: '10px' }} className="rounded-pill shadow-sm" />
          
          <div className="d-flex justify-content-between mt-3 text-secondary" style={{ fontSize: '0.85rem' }}>
            <span className="d-flex align-items-center gap-1 fw-bold text-dark"><CheckCircle2 size={16} className="text-success"/> Detected</span>
            <span className="d-flex align-items-center gap-1 fw-bold text-dark"><CheckCircle2 size={16} className="text-success"/> Classified</span>
            <span className="fw-bold text-primary d-flex align-items-center gap-1 bg-primary bg-opacity-10 px-2 py-1 rounded"><span className="spinner-grow text-primary" style={{ width: '8px', height: '8px' }}></span> Recovering</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RetryStatusIndicator;
