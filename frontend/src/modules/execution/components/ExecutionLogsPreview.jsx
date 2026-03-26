import React from 'react';
import { Terminal } from 'lucide-react';

const ExecutionLogsPreview = () => {
  return (
    <div className="glass-card overflow-hidden shadow-sm border-0" style={{ minHeight: '220px' }}>
      <div className="bg-dark text-white p-3 d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <Terminal size={18} className="text-secondary" />
          <h6 className="fw-bold mb-0 text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '0.8px' }}>Live Agent Terminal</h6>
        </div>
        <div className="d-flex gap-2">
          <div className="rounded-circle bg-danger" style={{ width: '12px', height: '12px' }}></div>
          <div className="rounded-circle bg-warning" style={{ width: '12px', height: '12px' }}></div>
          <div className="rounded-circle bg-success" style={{ width: '12px', height: '12px' }}></div>
        </div>
      </div>
      <div className="p-4" style={{ backgroundColor: '#111827', color: '#10b981', fontFamily: '"Fira Code", monospace', fontSize: '0.9rem', lineHeight: '1.7', height: '100%', minHeight: '220px' }}>
        <div className="opacity-75 mb-1"><span className="text-secondary">[10:04:22]</span> <span className="text-info">[SYSTEM]</span> Initiating workflow EXE-9825...</div>
        <div className="opacity-75 mb-1"><span className="text-secondary">[10:04:22]</span> <span className="text-warning">[ORCHESTRATOR]</span> Dispatching task 'Data Collection' to Agent.</div>
        <div className="opacity-75 mb-1"><span className="text-secondary">[10:04:23]</span> <span className="text-primary">[AGENT]</span> Data fetched successfully from API endpoint.</div>
        <div className="opacity-75 mb-1"><span className="text-secondary">[10:04:23]</span> <span className="text-warning">[ORCHESTRATOR]</span> Step completed. Emitting TASK_COMPLETED.</div>
        <div className="opacity-75 mb-1"><span className="text-secondary">[10:04:24]</span> <span className="text-warning">[ORCHESTRATOR]</span> Dispatching task 'AI Decision'.</div>
        <div className="text-white mt-3 d-flex align-items-center gap-2 fw-bold">
          <span className="spinner-grow spinner-grow-sm text-success" role="status" style={{ width: '0.5rem', height: '0.5rem' }}></span>
          <span className="text-secondary fw-normal">[10:04:24]</span> <span className="text-primary">[AGENT]</span> Analyzing data context using LLM Persona (Senior Analyst)...
        </div>
      </div>
    </div>
  );
};

export default ExecutionLogsPreview;
