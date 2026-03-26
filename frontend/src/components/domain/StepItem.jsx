import React from 'react';
import { StatusBadge } from '../StatusBadge';
import { Bot, ChevronRight } from 'lucide-react';

export const StepItem = ({ stepName, status, agent, duration, onClick }) => {
  return (
    <div 
      className="p-3 border rounded-4 mb-2 bg-white shadow-sm hover-lift d-flex align-items-center justify-content-between transition-all"
      style={{ cursor: onClick ? 'pointer' : 'default', borderColor: '#e5e7eb' }}
      onClick={onClick}
    >
      <div className="d-flex align-items-center gap-3">
        <div className="bg-light rounded p-2 text-primary border d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
          <Bot size={20} />
        </div>
        <div>
          <h6 className="fw-bold mb-0 text-dark" style={{ fontSize: '1rem' }}>{stepName}</h6>
          {agent && <span className="text-secondary fw-bold text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '0.5px' }}>{agent}</span>}
        </div>
      </div>
      <div className="d-flex align-items-center gap-4">
        {duration && <span className="text-secondary fw-bold bg-light px-2 py-1 rounded" style={{ fontSize: '0.8rem' }}>{duration}</span>}
        <StatusBadge status={status} />
        {onClick && <ChevronRight size={18} className="text-muted opacity-50" />}
      </div>
    </div>
  );
};
