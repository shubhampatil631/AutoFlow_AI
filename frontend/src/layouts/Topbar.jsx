import React from 'react';
import { Menu, Bell, Search, PanelLeftClose, PanelLeftOpen } from 'lucide-react';
import { Form } from 'react-bootstrap';
import { useUIStore } from '../state/uiStore';

const Topbar = () => {
  const sidebarOpen = useUIStore(state => state.sidebarOpen);
  const toggleSidebar = useUIStore(state => state.toggleSidebar);

  return (
    <header 
      className="bg-white border-bottom px-3 px-md-4 d-flex justify-content-between align-items-center z-index-1" 
      style={{ height: '64px', borderColor: 'var(--border-standard)' }}
    >
      <div className="d-flex align-items-center gap-2 gap-md-4 flex-grow-1">
        <button 
          onClick={toggleSidebar} 
          className="btn btn-light rounded-2 p-2 d-flex align-items-center justify-content-center flex-shrink-0 text-muted border-0" 
          style={{ width: '36px', height: '36px', backgroundColor: 'var(--bg-main)' }}
        >
          {sidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18}/>}
        </button>
        
        <div className="position-relative flex-grow-1 d-none d-md-block" style={{ maxWidth: '400px' }}>
          <Search size={16} className="position-absolute text-muted" style={{ left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <Form.Control 
            type="text" 
            placeholder="Search workflows, agents..." 
            className="ps-5 bg-light border-0 py-2 fw-medium" 
            style={{ fontSize: '0.85rem', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--bg-main)' }}
          />
        </div>
      </div>
      
      <div className="d-flex align-items-center gap-3 flex-shrink-0">
        <button 
          className="btn btn-light rounded-2 position-relative p-2 d-flex align-items-center justify-content-center text-muted border-0" 
          style={{ width: '36px', height: '36px', backgroundColor: 'var(--bg-main)' }}
        >
          <Bell size={18} />
          <span className="position-absolute rounded-circle bg-danger" style={{ width: '6px', height: '6px', top: '8px', right: '8px', border: '2px solid white' }}></span>
        </button>
        
        <div className="d-flex align-items-center gap-2 ps-3 border-start" style={{ cursor: 'pointer', borderColor: 'var(--border-standard)' }}>
          <div className="d-none d-md-flex flex-column text-end">
             <span className="fw-bold text-dark lh-1" style={{ fontSize: '0.85rem' }}>John Doe</span>
             <span className="fw-semibold text-muted lh-1 mt-1 text-uppercase" style={{ fontSize: '10px', letterSpacing: '0.02em' }}>Admin</span>
          </div>
          <div 
            className="bg-dark text-white rounded-2 d-flex align-items-center justify-content-center fw-bold shadow-sm flex-shrink-0" 
            style={{ width: '32px', height: '32px', fontSize: '12px', background: 'linear-gradient(135deg, #1e293b, #0f172a)' }}
          >
            JD
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
