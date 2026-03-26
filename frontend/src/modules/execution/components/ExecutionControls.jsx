import React from 'react';
import { Button } from 'react-bootstrap';
import { Pause, Square } from 'lucide-react';

const ExecutionControls = ({ status }) => {
  return (
    <div className="d-flex gap-2">
      <Button 
        variant="outline-secondary" 
        className="d-flex align-items-center gap-2 fw-medium rounded-pill px-4 hover-lift"
        style={{ backgroundColor: 'var(--card-bg)' }}
      >
        <Pause size={18} /> Pause
      </Button>
      <Button 
        variant="outline-danger" 
        className="d-flex align-items-center gap-2 fw-medium rounded-pill px-4 hover-lift bg-white text-danger border-danger"
      >
        <Square size={18} /> Abort
      </Button>
    </div>
  );
};

export default ExecutionControls;
