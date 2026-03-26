import React from 'react';
import { Card } from '../Card';
import { StatusBadge } from '../StatusBadge';
import { PlayCircle, Settings, Clock } from 'lucide-react';

export const WorkflowCard = ({ title, id, status, lastRun, onClick, onPlay, onConfig }) => {
  return (
    <Card hover onClick={onClick} className="h-100 d-flex flex-column">
      <div className="d-flex justify-content-between align-items-start mb-2">
        <div className="pe-3 overflow-hidden">
          <h6 className="fw-bold mb-1 text-dark text-truncate">{title}</h6>
          <span className="text-muted fw-semibold font-monospace" style={{ fontSize: '11px', letterSpacing: '-0.02em' }}>{id}</span>
        </div>
        <StatusBadge status={status} />
      </div>

      <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center" style={{ borderColor: 'var(--border-subtle)' }}>
        <div className="d-flex align-items-center gap-1 text-muted fw-semibold" style={{ fontSize: '11px' }}>
          <Clock size={12} className="opacity-70"/> 
          <span>Last run: {lastRun}</span>
        </div>
        
        <div className="d-flex gap-1">
          <button 
            className="btn btn-sm btn-light p-2 rounded-2 d-flex align-items-center justify-content-center border-0 shadow-sm"
            onClick={(e) => { e.stopPropagation(); if(onPlay) onPlay(id); }}
            style={{ width: '32px', height: '32px', backgroundColor: 'var(--bg-main)', color: 'var(--primary)' }}
            title="Execute Workflow"
          >
            <PlayCircle size={16} />
          </button>
          <button 
            className="btn btn-sm btn-light p-2 rounded-2 d-flex align-items-center justify-content-center border-0 shadow-sm"
            onClick={(e) => { e.stopPropagation(); if(onConfig) onConfig(id); }}
            style={{ width: '32px', height: '32px', backgroundColor: 'var(--bg-main)', color: 'var(--text-muted)' }}
            title="Workflow Settings"
          >
            <Settings size={16} />
          </button>
        </div>
      </div>
    </Card>
  );
};
