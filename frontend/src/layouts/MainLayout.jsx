import React, { useEffect } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { useUIStore } from '../state/uiStore';

const MainLayout = ({ children }) => {
  const sidebarOpen = useUIStore(state => state.sidebarOpen);
  const toggleSidebar = useUIStore(state => state.toggleSidebar);

  // Auto-close sidebar on mobile immediately.
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768 && useUIStore.getState().sidebarOpen) {
        useUIStore.setState({ sidebarOpen: false });
      } else if (window.innerWidth >= 768 && !useUIStore.getState().sidebarOpen) {
         // Auto expand on desktop
         useUIStore.setState({ sidebarOpen: true });
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize(); 
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="d-flex vh-100 overflow-hidden position-relative" style={{ backgroundColor: 'var(--bg-color)' }}>
      
      {/* Desktop Sidebar (md+) */}
      <div className="d-none d-md-block h-100 z-index-3">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay (md-) */}
      <div 
        className="d-md-none position-absolute h-100 shadow-lg" 
        style={{ 
          zIndex: 1050, 
          left: sidebarOpen ? '0' : '-300px', 
          transition: 'left 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          width: '260px',
          top: 0
        }}
      >
        <Sidebar forceOpen={true} />
      </div>

      {/* Mobile Backdrop Overlay */}
      {sidebarOpen && (
        <div 
          className="d-md-none position-fixed w-100 h-100 bg-dark bg-opacity-50" 
          style={{ zIndex: 1040, top: 0, left: 0 }} 
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Main Content Area */}
      <div className="d-flex flex-column flex-grow-1 overflow-hidden position-relative justify-content-between w-100">
        <Topbar />
        <main className="flex-grow-1 overflow-auto position-relative" id="main-content-layout">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
