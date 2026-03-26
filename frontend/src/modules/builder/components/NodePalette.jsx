import React from 'react';
import { FileText, Cpu, CheckSquare, Mail } from 'lucide-react';

const NODE_TYPES = [
  { id: 'data_collect', name: 'Data Collection', icon: FileText, color: '#4f46e5', desc: 'Gather input from user/API' },
  { id: 'decision', name: 'AI Decision', icon: Cpu, color: '#f59e0b', desc: 'LLM-powered branching' },
  { id: 'verify', name: 'Verification', icon: CheckSquare, color: '#10b981', desc: 'Validate data correctness' },
  { id: 'notify', name: 'Notification', icon: Mail, color: '#3b82f6', desc: 'Send email/alert' }
];

const NodePalette = ({ onAddNode }) => {
  return (
    <div className="glass-card p-4 h-100">
      <h6 className="fw-bold mb-4 text-secondary text-uppercase" style={{ fontSize: '0.8rem', letterSpacing: '0.5px' }}>
        Agent Actions
      </h6>
      <div className="d-flex flex-column gap-3">
        {NODE_TYPES.map(type => (
          <div 
            key={type.id} 
            className="p-3 border rounded-3 hover-lift shadow-sm" 
            style={{ cursor: 'pointer', backgroundColor: 'var(--card-bg)', borderColor: '#e5e7eb', transition: 'all 0.2s' }}
            onClick={() => onAddNode(type.id)}
          >
            <div className="d-flex align-items-center gap-3 mb-2">
              <div 
                className="d-flex align-items-center justify-content-center rounded" 
                style={{ width: '32px', height: '32px', backgroundColor: `${type.color}15`, color: type.color }}
              >
                <type.icon size={18} />
              </div>
              <span className="fw-bold text-dark">{type.name}</span>
            </div>
            <p className="text-secondary mb-0 fw-medium" style={{ fontSize: '0.8rem' }}>{type.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NodePalette;
