import React from 'react';
import { Check, Clock, ListChecks } from 'lucide-react';

const StepStatusList = ({ steps }) => {
  return (
    <div className="glass-card p-4 h-100 shadow-sm border-0">
      <div className="d-flex align-items-center gap-2 mb-4 pb-3 border-bottom">
        <ListChecks size={22} className="text-primary" />
        <h5 className="fw-bold mb-0 text-dark">Execution Timeline</h5>
      </div>

      <div className="position-relative ms-3 mt-4">
        {/* Timeline Line */}
        <div className="position-absolute h-100 border-start border-2" style={{ left: '12px', top: '0', borderColor: '#e5e7eb' }}></div>
        
        {steps.map((step, idx) => (
          <div key={idx} className="position-relative mb-4 pb-2 d-flex">
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center position-relative z-index-1 bg-white shadow-sm" 
              style={{ 
                width: '28px', height: '28px', 
                border: `2px solid ${step.status === 'Success' ? '#10b981' : step.status === 'Running' ? '#4f46e5' : '#d1d5db'}` 
              }}
            >
              {step.status === 'Success' && <Check size={16} className="text-success" />}
              {step.status === 'Running' && <div className="spinner-border text-primary" style={{ width: '12px', height: '12px', borderWidth: '2px'}} role="status"></div>}
              {step.status === 'Pending' && <Clock size={14} className="text-muted" />}
            </div>
            
            <div className="ms-4 w-100">
              <div className="d-flex justify-content-between mb-1">
                <h6 className={`mb-0 fw-bold ${step.status === 'Running' ? 'text-primary' : 'text-dark'}`} style={{ fontSize: '1rem' }}>{step.name}</h6>
                <span className="text-secondary fw-semibold bg-light px-2 py-1 rounded-2" style={{ fontSize: '0.8rem' }}>{step.duration}</span>
              </div>
              <p className="text-secondary mb-0 fw-medium" style={{ fontSize: '0.9rem' }}>
                {step.status === 'Success' && 'Agent successfully completed output requirements.'}
                {step.status === 'Running' && 'Agent is actively processing context and generating parameters...'}
                {step.status === 'Pending' && 'Waiting for previous steps to complete.'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepStatusList;
