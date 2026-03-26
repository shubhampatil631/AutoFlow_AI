import React from 'react';
import { Activity, ShieldAlert, Cpu, Wrench } from 'lucide-react';

const RecoveryActionView = () => {
  return (
    <div className="glass-card p-4 flex-grow-1 shadow-sm border-0 d-flex flex-column rounded-4">
      <div className="d-flex align-items-center gap-2 mb-4 pb-3 border-bottom">
        <Wrench size={22} className="text-warning" />
        <h5 className="fw-bold mb-0 text-dark">Healing Engine System Log</h5>
      </div>

      <div className="flex-grow-1 overflow-auto" style={{ backgroundColor: '#111827', borderRadius: '12px', padding: '1.5rem', fontFamily: '"Fira Code", monospace', fontSize: '0.9rem', color: '#a78bfa', lineHeight: '1.7' }}>
        <div className="mb-3 d-flex align-items-start gap-3">
          <span className="text-secondary opacity-75 d-inline-block mt-1" style={{ minWidth: '85px' }}>10:04:25</span> 
          <div>
            <span className="text-danger fw-bold d-inline-flex align-items-center gap-1 bg-danger bg-opacity-10 px-2 rounded mb-1"><ShieldAlert size={14}/> SYSTEM PANIC</span> 
            <span className="text-light d-block opacity-75">Validation Failure intercepted by Core Watchdog.</span>
          </div>
        </div>
        
        <div className="mb-3 d-flex align-items-start gap-3">
          <span className="text-secondary opacity-75 d-inline-block mt-1" style={{ minWidth: '85px' }}>10:04:25</span> 
          <div>
            <span className="text-warning fw-bold d-inline-flex align-items-center gap-1 bg-warning bg-opacity-10 px-2 rounded mb-1"><Activity size={14}/> RECOVERY</span> 
            <span className="text-light d-block opacity-75">Invoking Self-Healing protocol 'RETRY_WITH_CONTEXT'.</span>
          </div>
        </div>

        <div className="mb-3 d-flex align-items-start gap-3">
          <span className="text-secondary opacity-75 d-inline-block mt-1" style={{ minWidth: '85px' }}>10:04:26</span> 
          <div>
            <span className="text-info fw-bold d-inline-flex align-items-center gap-1 bg-info bg-opacity-10 px-2 rounded mb-1"><Cpu size={14}/> AGENT</span> 
            <span className="text-light d-block opacity-75">Amending prompt to demand 'employeeId'. Injecting strict schema constraints back to prompt queue.</span>
          </div>
        </div>
        
        <div className="mt-4 p-3 rounded-4 border border-warning border-opacity-25 bg-warning bg-opacity-10 text-white d-flex align-items-center gap-3">
          <span className="spinner-border spinner-border-sm text-warning" style={{ borderWidth: '2px'}}></span>
          <div>
            <span className="fw-bold d-block text-warning text-uppercase" style={{ letterSpacing: '0.5px' }}>Re-Executing Failed Step</span>
            <span className="text-white opacity-75" style={{ fontSize: '0.85rem'}}>Awaiting resolved response from LLM Provider...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecoveryActionView;
