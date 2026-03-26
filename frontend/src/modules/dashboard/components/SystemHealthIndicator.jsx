import React from 'react';
import { ProgressBar } from 'react-bootstrap';
import { Server, Database, Activity } from 'lucide-react';

const SystemHealthIndicator = () => {
  return (
    <div className="glass-card p-4 h-100 d-flex flex-column">
      <h5 className="fw-bold mb-4" style={{ color: 'var(--text-primary)'}}>System Health</h5>
      
      <div className="flex-grow-1">
        <div className="mb-4">
          <div className="d-flex justify-content-between mb-2">
            <span className="fw-medium d-flex align-items-center gap-2 text-secondary">
              <Server size={18} /> API Layer
            </span>
            <span className="fw-bold text-success" style={{ fontSize: '0.9rem' }}>Operational</span>
          </div>
          <ProgressBar variant="success" now={100} style={{ height: '6px' }} />
        </div>

        <div className="mb-4">
          <div className="d-flex justify-content-between mb-2">
            <span className="fw-medium d-flex align-items-center gap-2 text-secondary">
              <Database size={18} /> Cache & Queue
            </span>
            <span className="fw-bold text-success" style={{ fontSize: '0.9rem' }}>Operational</span>
          </div>
          <ProgressBar variant="success" now={100} style={{ height: '6px' }} />
        </div>

        <div className="mb-4">
          <div className="d-flex justify-content-between mb-2">
            <span className="fw-medium d-flex align-items-center gap-2 text-secondary">
              <Activity size={18} /> Orchestration Engine
            </span>
            <span className="fw-bold text-warning" style={{ fontSize: '0.9rem' }}>Elevated Load</span>
          </div>
          <ProgressBar variant="warning" now={75} style={{ height: '6px' }} />
          <p className="text-secondary mt-2 mb-0" style={{ fontSize: '0.85rem', lineHeight: '1.4'}}>
            Currently handling 3 auto-recoveries. Processing latency is within acceptable limits.
          </p>
        </div>
      </div>
      
      <div className="mt-auto pt-3 border-top d-flex justify-content-between align-items-center" style={{ borderColor: '#f3f4f6' }}>
        <span className="text-secondary fw-medium" style={{ fontSize: '0.85rem' }}>Auto-Healing Engine:</span>
        <span className="badge bg-success bg-opacity-10 text-success border border-success px-3 py-2 rounded-pill d-flex align-items-center gap-1">
          <span className="spinner-grow spinner-grow-sm text-success" role="status" style={{ width: '0.5rem', height: '0.5rem' }}></span>
          Active
        </span>
      </div>
    </div>
  );
};

export default SystemHealthIndicator;
