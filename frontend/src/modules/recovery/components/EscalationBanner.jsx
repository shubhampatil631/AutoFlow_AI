import React from 'react';
import { ShieldAlert, ArrowRight } from 'lucide-react';
import { Button } from 'react-bootstrap';

const EscalationBanner = ({ workflowId }) => {
  return (
    <div className="glass-card border-0 shadow-sm p-4 px-5 d-flex justify-content-between align-items-center rounded-4" style={{ backgroundColor: '#fffbeb' }}>
      <div className="d-flex align-items-center gap-4">
        <ShieldAlert size={36} className="text-warning" />
        <div>
          <h5 className="fw-bold text-dark mb-1">System requires attention regarding Workflow {workflowId || 'Execution'}</h5>
          <span className="text-secondary fw-semibold" style={{ fontSize: '0.95rem' }}>Active agent recoveries are currently consuming LLM bandwidth.</span>
        </div>
      </div>
      <Button variant="outline-warning" className="d-flex align-items-center gap-2 fw-bold border-warning text-dark py-2 px-4 rounded-pill hover-lift shadow-sm" style={{ backgroundColor: 'white' }}>
        View Escalation Policy <ArrowRight size={18} />
      </Button>
    </div>
  );
};

export default EscalationBanner;
