import React from 'react';
import { Row, Col } from 'react-bootstrap';
import AgentCard from './AgentCard';
import { Users } from 'lucide-react';

const AgentActivityPanel = ({ agents, selected, onSelect }) => {
  return (
    <div className="mb-2">
      <h6 className="fw-bold mb-3 d-flex align-items-center gap-2 text-secondary text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '1px' }}>
        <Users size={16} /> Active Collaboration Swarm
      </h6>
      <Row>
        {agents.map(agent => (
          <Col md={4} key={agent.id}>
            <AgentCard 
              agent={agent} 
              isSelected={selected === agent.id} 
              onClick={() => onSelect(agent.id)} 
            />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default AgentActivityPanel;
