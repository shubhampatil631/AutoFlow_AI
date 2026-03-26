import React from 'react';
import { Badge } from 'react-bootstrap';
import { ArrowDown, CheckCircle2, Loader2, Clock, Map } from 'lucide-react';

const LiveExecutionTracker = ({ steps }) => {
  
  const getStatusIcon = (status) => {
    switch(status) {
      case 'Success': return <CheckCircle2 size={24} className="text-success" />;
      case 'Running': return <div className="spinner-border text-primary" style={{ width: '20px', height: '20px'}} role="status"></div>;
      case 'Pending': return <Clock size={24} className="text-secondary opacity-50" />;
      case 'Failed': return <CheckCircle2 size={24} className="text-danger" />;
      default: return null;
    }
  };

  const getCardStyle = (status) => {
    switch(status) {
      case 'Success': return { borderColor: '#10b981', backgroundColor: '#f0fdf4' };
      case 'Running': return { borderColor: 'var(--primary-color)', backgroundColor: '#eef2ff', boxShadow: '0 0 0 4px rgba(79, 70, 229, 0.15)', transform: 'scale(1.02)' };
      default: return { borderColor: '#e5e7eb', backgroundColor: 'var(--card-bg)' };
    }
  };

  return (
    <div className="glass-card flex-grow-1 p-4 d-flex flex-column shadow-sm border-0">
      <div className="d-flex align-items-center justify-content-between mb-4 pb-3 border-bottom">
        <h5 className="fw-bold mb-0 d-flex align-items-center gap-2 text-dark">
          <Map size={22} className="text-primary" /> Live Tracking Graph
        </h5>
        <div className="d-flex gap-2">
          <Badge bg="success" className="bg-opacity-10 text-success fw-bold border border-success d-flex align-items-center"><CheckCircle2 size={12} className="me-1"/> Success</Badge>
          <Badge bg="primary" className="bg-opacity-10 text-primary fw-bold border border-primary d-flex align-items-center px-3"><Loader2 size={12} className="me-1"/> Running</Badge>
        </div>
      </div>

      <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center py-2" style={{ overflowY: 'auto' }}>
        {steps.map((step, idx) => (
          <React.Fragment key={step.id}>
            <div 
              className={`p-3 w-100 position-relative rounded-4 transition-all hover-lift`}
              style={{ 
                maxWidth: '400px', 
                border: '2px solid',
                ...getCardStyle(step.status)
              }}
            >
              <div className="d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-white rounded-circle d-flex align-items-center justify-content-center shadow-sm" style={{ width: '40px', height: '40px' }}>
                    {getStatusIcon(step.status)}
                  </div>
                  <div>
                    <span className="fw-bold text-dark d-block" style={{ fontSize: '1.05rem' }}>{step.name}</span>
                    <span className="text-secondary fw-semibold text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>{step.status}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {idx < steps.length - 1 && (
              <div className="py-2 text-secondary">
                <ArrowDown size={32} className={`opacity-50 my-1 ${steps[idx].status === 'Success' ? 'text-success opacity-100' : ''}`} />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default LiveExecutionTracker;
