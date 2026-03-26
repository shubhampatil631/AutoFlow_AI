import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Database } from 'lucide-react';
import FilterControls from './components/FilterControls';
import ExecutionTimeline from './components/ExecutionTimeline';
import StepDetailDrawer from './components/StepDetailDrawer';
import { useAgentStore } from '../../state/agentStore';
import { StatusBadge } from '../../components/StatusBadge';
import { EmptyState } from '../../components/domain/EmptyState';

const AuditPage = () => {
  const navigate = useNavigate();
  const { id } = useParams(); // Execution ID
  const { auditLogs, fetchAuditLogs, isLoadingAudit } = useAgentStore();
  
  const [selectedLog, setSelectedLog] = useState(null);
  const [showDrawer, setShowDrawer] = useState(false);

  useEffect(() => {
    if (id) {
       fetchAuditLogs(id);
    }
  }, [id, fetchAuditLogs]);

  const handleStepClick = (log) => {
    setSelectedLog(log);
    setShowDrawer(true);
  };

  return (
    <Container fluid className="px-4 py-4 d-flex flex-column h-100">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <button 
            className="btn btn-light rounded-2 p-2 d-flex align-items-center justify-content-center border-0 shadow-sm" 
            onClick={() => navigate(-1)}
            style={{ backgroundColor: 'var(--bg-surface)', width: '36px', height: '36px' }}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h5 className="fw-bold mb-0 d-flex align-items-center gap-2">
              <ShieldCheck size={20} className="text-primary" /> Autonomous Audit Trail
            </h5>
            <span className="text-muted fw-semibold font-monospace" style={{ fontSize: '11px', letterSpacing: '-0.02em' }}>
              Live Trace Link: {id || 'N/A'}
            </span>
          </div>
        </div>
        <FilterControls />
      </div>

      <div className="flex-grow-1 overflow-auto pb-4">
        <Row className="justify-content-center">
          <Col lg={11} xl={10}>
            {id ? (
              <div className="glass-card p-4 min-h-100">
                <h6 className="fw-bold mb-4 pb-3 border-bottom text-dark text-uppercase" style={{ fontSize: '11px', letterSpacing: '0.05em', borderColor: 'var(--border-subtle)' }}>
                  Immutable Execution Trace Readout
                </h6>
                {isLoadingAudit ? (
                   <div className="p-5 text-center text-primary fw-bold" style={{ fontSize: 'var(--font-size-sm)' }}>
                     <Spinner animation="border" size="sm" className="me-2" /> Fetching MongoDB Logs...
                   </div>
                ) : auditLogs.length === 0 ? (
                   <EmptyState icon={Database} title="No Traces Synced" description={`No audit streams matched context ID: ${id}.`} />
                ) : (
                   <ExecutionTimeline logs={auditLogs} onSelect={handleStepClick} />
                )}
              </div>
            ) : (
              <EmptyState 
                icon={ShieldCheck} 
                title="Execution Unspecified" 
                description="Navigate directly from the Execution Tracker to trace a live step history graph." 
                action={<button className="btn-primary-pro shadow-sm mt-3" onClick={() => navigate('/dashboard')}>Go to Dashboard</button>} 
              />
            )}
          </Col>
        </Row>
      </div>
      
      <StepDetailDrawer 
        show={showDrawer} 
        onHide={() => setShowDrawer(false)} 
        log={selectedLog} 
      />
    </Container>
  );
};

export default AuditPage;
