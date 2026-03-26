import React from 'react';
import { ArrowDown, X, Layers } from 'lucide-react';

const WorkflowCanvas = ({ nodes, selectedNode, onSelect, onRemove }) => {
  if (nodes.length === 0) {
    return (
      <div className="h-100 d-flex flex-column align-items-center justify-content-center border-dashed rounded-4 p-5" style={{ backgroundColor: '#f9fafb', borderColor: '#d1d5db', borderWidth: '2px', borderStyle: 'dashed' }}>
        <Layers size={48} className="text-muted mb-3 opacity-50" />
        <h5 className="text-secondary fw-bold">No Steps Added</h5>
        <p className="text-muted text-center max-w-sm px-4 fw-medium" style={{ fontSize: '0.9rem' }}>
          Select an agent action from the left panel to begin assembling your automated workflow sequence.
        </p>
      </div>
    );
  }

  return (
    <div className="h-100 rounded-4 p-4 shadow-sm" style={{ backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', overflowY: 'auto' }}>
      <div className="d-flex flex-column align-items-center pb-5">
        <div className="badge bg-secondary mb-4 rounded-pill px-4 py-2 opacity-75 shadow-sm">Workflow Start</div>
        
        {nodes.map((node, idx) => (
          <React.Fragment key={node.id}>
            <div 
              className={`glass-card p-3 w-100 position-relative hover-lift ${selectedNode === node.id ? 'active-node' : ''}`}
              style={{ 
                maxWidth: '400px', cursor: 'pointer',
                borderColor: selectedNode === node.id ? 'var(--primary-color)' : '#e5e7eb',
                boxShadow: selectedNode === node.id ? '0 0 0 4px rgba(79, 70, 229, 0.15)' : '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
                transform: selectedNode === node.id ? 'scale(1.02)' : 'none'
              }}
              onClick={() => onSelect(node.id)}
            >
              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-3">
                  <div className="text-white rounded-circle d-flex align-items-center justify-content-center fw-bold shadow-sm" style={{ width: '28px', height: '28px', fontSize: '0.8rem', backgroundColor: 'var(--primary-color)' }}>
                    {idx + 1}
                  </div>
                  <span className="fw-bold text-dark">{node.type.replace('_', ' ').toUpperCase()}</span>
                </div>
                <button 
                  className="btn btn-link text-muted p-1 hover-danger" 
                  onClick={(e) => { e.stopPropagation(); onRemove(node.id); }}
                >
                  <X size={18} />
                </button>
              </div>
              {node.config?.prompt && (
                <div className="mt-3 pt-2 border-top text-secondary text-truncate fst-italic fw-medium" style={{ fontSize: '0.8rem' }}>
                  "{node.config.prompt}"
                </div>
              )}
            </div>
            
            <div className="py-2 text-secondary">
              <ArrowDown size={28} className="opacity-50 my-1" />
            </div>
          </React.Fragment>
        ))}
        
        <div className="badge bg-secondary mb-2 rounded-pill px-4 py-2 opacity-75 shadow-sm">Workflow End</div>
      </div>
    </div>
  );
};

export default WorkflowCanvas;
