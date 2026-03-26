import React from 'react';
import { Button } from 'react-bootstrap';
import { Plus, Play } from 'lucide-react';

const QuickActionsPanel = () => {
  return (
    <div className="d-flex justify-content-end gap-3">
      <Button 
        variant="outline-primary" 
        className="d-flex align-items-center gap-2 fw-medium rounded-pill px-4 py-2 hover-lift"
        style={{ backgroundColor: 'var(--card-bg)' }}
      >
        <Plus size={18} /> New Workflow
      </Button>
      <Button 
        variant="primary" 
        className="d-flex align-items-center gap-2 fw-medium rounded-pill px-4 py-2 hover-lift border-0 shadow-lg"
        style={{ backgroundColor: 'var(--primary-color)' }}
      >
        <Play size={18} fill="currentColor" /> Run Execution
      </Button>
    </div>
  );
};

export default QuickActionsPanel;
