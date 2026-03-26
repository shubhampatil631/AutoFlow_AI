import React from 'react';
import { Terminal } from 'lucide-react';

export const LogViewer = ({ title = "Execution Terminal", logs = [], height = "250px" }) => {
  return (
    <div className="glass-card overflow-hidden shadow-sm border-0 d-flex flex-column rounded-4" style={{ height }}>
      <div className="bg-dark text-white p-3 px-4 d-flex justify-content-between align-items-center border-bottom border-secondary border-opacity-25">
        <div className="d-flex align-items-center gap-2">
          <Terminal size={18} className="text-info" />
          <h6 className="fw-bold mb-0 text-uppercase" style={{ fontSize: '0.8rem', letterSpacing: '0.8px' }}>{title}</h6>
        </div>
        <div className="d-flex gap-2">
          <div className="rounded-circle bg-danger" style={{ width: '12px', height: '12px' }}></div>
          <div className="rounded-circle bg-warning" style={{ width: '12px', height: '12px' }}></div>
          <div className="rounded-circle bg-success" style={{ width: '12px', height: '12px' }}></div>
        </div>
      </div>
      <div className="p-4 flex-grow-1 overflow-auto" style={{ backgroundColor: '#111827', color: '#10b981', fontFamily: '"Fira Code", monospace', fontSize: '0.85rem', lineHeight: '1.7' }}>
        {logs.length > 0 ? logs.map((log, idx) => (
          <div key={idx} className="mb-2">
             <span className="text-secondary opacity-75">[{log.time}]</span> 
             <span className={`ms-2 ${log.color || 'text-white'}`}>{log.message}</span>
          </div>
        )) : (
          <div className="text-muted fst-italic d-flex align-items-center gap-2">
            <span className="spinner-grow spinner-grow-sm" style={{ width: '8px', height: '8px' }}></span>
            Holding terminal trace buffer stream...
          </div>
        )}
      </div>
    </div>
  );
};
