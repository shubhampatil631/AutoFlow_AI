import React from 'react';
import { Bot, Loader2, CheckCircle2, Moon } from 'lucide-react';

const AgentCard = ({ agent, isSelected, onClick }) => {
  const isThinking = agent.status === 'Thinking';
  const isIdle = agent.status === 'Idle';
  
  return (
    <div 
      className={`glass-card p-4 transition-all hover-lift ${isSelected ? 'shadow' : 'shadow-sm'}`}
      style={{ 
        cursor: 'pointer',
        border: isSelected ? `2px solid ${agent.avatar}` : '1px solid #e5e7eb',
        transform: isSelected ? 'scale(1.02)' : 'none',
        backgroundColor: isSelected ? '#ffffff' : 'var(--card-bg)'
      }}
      onClick={onClick}
    >
      <div className="d-flex align-items-center gap-3">
        <div className="rounded-circle d-flex align-items-center justify-content-center text-white shadow-sm" style={{ width: '48px', height: '48px', backgroundColor: agent.avatar }}>
          <Bot size={24} />
        </div>
        <div className="flex-grow-1">
          <h6 className="fw-bold mb-1 text-dark">{agent.name}</h6>
          <span className="text-secondary fw-bold text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '0.5px' }}>{agent.role}</span>
        </div>
        <div>
          {isThinking && <Loader2 size={20} className="text-warning spinner-border spinner-border-sm border-0" />}
          {isIdle && <Moon size={20} className="text-muted opacity-50" />}
          {!isThinking && !isIdle && <CheckCircle2 size={20} className="text-success" />}
        </div>
      </div>
      
      {isThinking && (
        <div className="mt-3 pt-3 border-top d-flex align-items-center gap-2">
          <span className="spinner-grow spinner-grow-sm text-warning" role="status" style={{ width: '0.5rem', height: '0.5rem' }}></span>
          <span className="text-warning fw-bold fst-italic" style={{ fontSize: '0.8rem' }}>Evaluating routing heuristics...</span>
        </div>
      )}
    </div>
  );
};

export default AgentCard;
