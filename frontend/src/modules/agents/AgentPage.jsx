import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Cpu } from 'lucide-react';
import AgentActivityPanel from './components/AgentActivityPanel';
import AgentTimeline from './components/AgentTimeline';
import AgentDecisionView from './components/AgentDecisionView';
import { useAgentStore } from '../../state/agentStore';

const AgentPage = () => {
  const navigate = useNavigate();
  const { agents, fetchAllAgents, isLoadingAgents } = useAgentStore();
  const [selectedAgent, setSelectedAgent] = useState(null);

  useEffect(() => {
    fetchAllAgents();
  }, [fetchAllAgents]);

  useEffect(() => {
    if (agents.length > 0 && !selectedAgent) {
      setSelectedAgent(agents[0].id);
    }
  }, [agents, selectedAgent]);

  return (
    <Container fluid className="px-4 py-4 d-flex flex-column h-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1 d-flex align-items-center gap-2">
            <Cpu size={24} className="text-primary" /> Autonomous Agent Swarm
          </h4>
          <p className="text-muted mb-0" style={{ fontSize: 'var(--font-size-sm)' }}>
            Real-time monitoring of active node decision cycles
          </p>
        </div>
      </div>

      {isLoadingAgents ? (
        <div className="d-flex justify-content-center py-5"><Spinner animation="border" variant="primary" size="sm" /></div>
      ) : agents.length === 0 ? (
        <div className="text-center py-5 glass-card border-0 shadow-sm">
          <p className="text-muted mb-0" style={{ fontSize: 'var(--font-size-sm)' }}>No agent activity logged across the system yet.</p>
        </div>
      ) : (
        <>
          <Row className="mb-4">
            <Col xs={12}>
              <AgentActivityPanel agents={agents} selected={selectedAgent} onSelect={setSelectedAgent} />
            </Col>
          </Row>
          <Row className="flex-grow-1 gy-4">
            <Col lg={7}>
              <AgentTimeline selectedAgent={selectedAgent} />
            </Col>
            <Col lg={5}>
              <AgentDecisionView selectedAgent={selectedAgent} />
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
};

export default AgentPage;
