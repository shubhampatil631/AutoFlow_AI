import React, { useEffect } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { Activity, Cpu, Server, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useWorkflowStore } from '../../state/workflowStore';
import { useAgentStore } from '../../state/agentStore';
import { WorkflowCard } from '../../components/domain/WorkflowCard';
import RecentExecutionsList from './components/RecentExecutionsList';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { workflows, fetchWorkflows, isLoading } = useWorkflowStore();
  const { agents, fetchAllAgents } = useAgentStore();

  useEffect(() => {
    fetchWorkflows();
    fetchAllAgents();
  }, [fetchWorkflows, fetchAllAgents]);

  return (
    <Container fluid className="px-4 py-4">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3">
        <div>
          <h4 className="fw-bold mb-1 d-flex align-items-center gap-2">
            <Activity color="var(--primary)" size={24} />
            System Overview
          </h4>
          <p className="text-muted mb-0" style={{ fontSize: 'var(--font-size-sm)' }}>
            Real-time status of workflows and agent nodes
          </p>
        </div>
        <button className="btn-primary-pro shadow-sm" onClick={() => navigate('/builder')}>
          + Create Workflow
        </button>
      </div>

      {/* System Health / Quick Stats Banner */}
      <Row className="mb-4 g-3">
        <Col md={4} xl={3}>
           <div className="glass-card p-3 d-flex align-items-center gap-3">
             <div className="bg-primary bg-opacity-10 p-2 rounded-3 text-primary"><Server size={20} /></div>
             <div>
               <div className="text-muted fw-semibold text-uppercase" style={{ fontSize: '10px', letterSpacing: '0.05em' }}>Core Engine</div>
               <h5 className="fw-bold text-dark mb-0 d-flex align-items-center gap-2" style={{ fontSize: '1.1rem' }}>
                 Stable <CheckCircle2 size={14} className="text-success" />
               </h5>
             </div>
           </div>
        </Col>
        <Col md={4} xl={3}>
           <div className="glass-card p-3 d-flex align-items-center gap-3 hover-lift" style={{ cursor: 'pointer' }} onClick={() => navigate('/agents')}>
             <div className="bg-success bg-opacity-10 p-2 rounded-3 text-success"><Cpu size={20} /></div>
             <div>
               <div className="text-muted fw-semibold text-uppercase" style={{ fontSize: '10px', letterSpacing: '0.05em' }}>Agent Nodes</div>
               <h5 className="fw-bold text-dark mb-0" style={{ fontSize: '1.1rem' }}>{agents.length} Active</h5>
             </div>
           </div>
        </Col>
        <Col md={4} xl={3}>
           <div className="glass-card p-3 d-flex align-items-center gap-3">
             <div className="bg-info bg-opacity-10 p-2 rounded-3 text-info"><Activity size={20} /></div>
             <div>
               <div className="text-muted fw-semibold text-uppercase" style={{ fontSize: '10px', letterSpacing: '0.05em' }}>Deployment</div>
               <h5 className="fw-bold text-dark mb-0" style={{ fontSize: '1.1rem' }}>{workflows.length} Workflows</h5>
             </div>
           </div>
        </Col>
      </Row>

      <div className="d-flex align-items-center mb-3">
        <h6 className="fw-bold mb-0 text-dark flex-grow-1">Operational Workflows</h6>
        <span className="text-muted" style={{ fontSize: 'var(--font-size-xs)' }}>Showing {workflows.length} items</span>
      </div>

      <Row className="g-3">
        {isLoading ? (
          <Col xs={12} className="text-center py-5">
             <Spinner animation="border" variant="primary" size="sm" />
             <p className="text-muted mt-3" style={{ fontSize: 'var(--font-size-sm)' }}>Syncing with Backend...</p>
          </Col>
        ) : workflows.length === 0 ? (
          <Col xs={12} className="text-center py-5 glass-card border-0 shadow-sm">
             <h6 className="fw-bold text-dark">No Workflows Deployed</h6>
             <p className="text-muted mb-0" style={{ fontSize: 'var(--font-size-sm)' }}>Use the Builder to create your first autonomous workflow.</p>
          </Col>
        ) : workflows.map((wf) => (
          <Col md={6} xl={4} key={wf.id}>
            <WorkflowCard 
              title={wf.name} 
              id={wf.id} 
              status="READY" 
              lastRun="Just now"
              onClick={() => navigate(`/execution/${wf.id}`)} 
              onPlay={(id) => navigate(`/execution/${id}?autoStart=true`)}
              onConfig={(id) => navigate(`/audit/${id}`)}
            />
          </Col>
        ))}
      </Row>

      {/* New: Recent Executions Section */}
      <Row className="mt-5 mb-4">
        <Col xs={12}>
          <RecentExecutionsList />
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardPage;
