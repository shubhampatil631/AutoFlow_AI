import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Network, PlayCircle, ShieldCheck, Stethoscope, Cpu } from 'lucide-react';
import { useUIStore } from '../state/uiStore';

const Sidebar = ({ forceOpen = false }) => {
  const storeSidebarOpen = useUIStore(state => state.sidebarOpen);
  const toggleSidebar = useUIStore(state => state.toggleSidebar);
  
  const sidebarOpen = forceOpen || storeSidebarOpen;
  
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Workflows', path: '/builder', icon: Network },
    { name: 'Live Execution', path: '/execution', icon: PlayCircle },
    { name: 'Agents', path: '/agents', icon: Cpu },
    { name: 'Audit Logs', path: '/audit', icon: ShieldCheck },
    { name: 'Recovery Center', path: '/recovery', icon: Stethoscope },
  ];

  const handleNavClick = () => {
    if (forceOpen && storeSidebarOpen) {
      toggleSidebar();
    }
  };

  return (
    <aside 
      className="bg-white border-end d-flex flex-column h-100" 
      style={{ 
        width: sidebarOpen ? '240px' : '72px', 
        transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
        zIndex: 1000, 
        overflowX: 'hidden',
        borderColor: 'var(--border-standard)'
      }}
    >
      <div className="p-3 border-bottom d-flex align-items-center gap-3" style={{ height: '64px' }}>
        <div 
          className="bg-primary text-white rounded-3 d-flex align-items-center justify-content-center flex-shrink-0 shadow-sm fw-bold" 
          style={{ width: '32px', height: '32px', fontSize: '1rem', background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}
        >
          ⚡
        </div>
        {sidebarOpen && <h6 className="fw-bold mb-0 text-dark text-nowrap" style={{ letterSpacing: '-0.02em', fontSize: '1.1rem' }}>AutoFlow AI</h6>}
      </div>
      
      <nav className="flex-grow-1 p-2 d-flex flex-column gap-1 mt-2">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={handleNavClick}
            className={({ isActive }) => 
              `d-flex align-items-center gap-3 px-3 py-2 rounded-3 text-decoration-none fw-semibold transition-all ${isActive ? 'bg-primary bg-opacity-10 text-primary' : 'text-muted hover-lift hover-bg-light'}`
            }
            style={{ fontSize: '0.875rem' }}
            title={!sidebarOpen ? item.name : ''}
          >
            <item.icon size={18} className="flex-shrink-0" />
            {sidebarOpen && <span className="text-nowrap">{item.name}</span>}
          </NavLink>
        ))}
      </nav>
      
      <div className="p-2">
        <div className={`rounded-3 border ${sidebarOpen ? 'p-3 text-start' : 'p-2 d-flex justify-content-center'}`} style={{ backgroundColor: 'var(--bg-main)', borderColor: 'var(--border-subtle)' }}>
          {sidebarOpen && (
            <div className="mb-2">
              <span className="fw-bold d-block text-muted text-uppercase mb-1" style={{ fontSize: '10px', letterSpacing: '0.05em' }}>Engine Status</span>
              <div className="h-1 w-100 bg-light rounded-pill overflow-hidden" style={{ height: '4px' }}>
                <div className="h-100 bg-success" style={{ width: '85%' }}></div>
              </div>
            </div>
          )}
          <span className="text-success fw-bold d-flex align-items-center gap-2" style={{ fontSize: '11px' }}>
             <span className="d-block bg-success rounded-circle" style={{ width: '6px', height: '6px' }}></span> 
             {sidebarOpen && <span className="text-nowrap">Operational</span>}
          </span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
