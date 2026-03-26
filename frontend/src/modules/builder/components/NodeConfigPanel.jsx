import React from 'react';
import { Form } from 'react-bootstrap';
import { Settings, Sliders } from 'lucide-react';

const NodeConfigPanel = ({ node, onUpdate }) => {
  if (!node) {
    return (
      <div className="glass-card p-4 h-100 d-flex flex-column align-items-center justify-content-center text-center">
        <Sliders size={42} className="text-muted mb-3 opacity-50" />
        <h6 className="fw-bold text-secondary">No Element Selected</h6>
        <p className="text-secondary fw-medium px-3" style={{ fontSize: '0.85rem' }}>Select a node on the canvas to configure its agent settings and rules.</p>
      </div>
    );
  }

  const handleChange = (e) => {
    onUpdate({ ...node.config, [e.target.name]: e.target.value });
  };

  return (
    <div className="glass-card p-4 h-100 shadow-sm border-0" style={{ borderLeft: '4px solid var(--primary-color) !important' }}>
      <div className="d-flex align-items-center gap-2 mb-4 pb-3 border-bottom">
        <Settings size={22} className="text-primary" />
        <h5 className="fw-bold mb-0 text-dark">Configure Step</h5>
      </div>

      <Form>
        <Form.Group className="mb-4">
          <Form.Label className="text-secondary fw-bold" style={{ fontSize: '0.8rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Agent Persona</Form.Label>
          <Form.Control 
            type="text" 
            name="persona"
            placeholder="e.g. Senior Data Analyst" 
            value={node.config.persona || ''} 
            onChange={handleChange}
            className="bg-light border-0 shadow-sm px-3 py-2 fw-medium"
          />
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label className="text-secondary fw-bold" style={{ fontSize: '0.8rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Instruction Prompt / Task</Form.Label>
          <Form.Control 
            as="textarea" 
            rows={5} 
            name="prompt"
            placeholder="Define exactly what the agent should do..."
            value={node.config.prompt || ''} 
            onChange={handleChange}
            className="bg-light border-0 shadow-sm px-3 py-2 fw-medium mb-1"
          />
          <Form.Text className="text-muted" style={{ fontSize: '0.75rem' }}>Be explicit with the output contract.</Form.Text>
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label className="text-secondary fw-bold" style={{ fontSize: '0.8rem', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Failure Handling</Form.Label>
          <Form.Select 
            className="bg-light border-0 shadow-sm px-3 py-2 fw-medium" 
            name="failurePolicy" 
            value={node.config.failurePolicy || 'retry'} 
            onChange={handleChange}
          >
            <option value="retry">Retry immediately</option>
            <option value="escalate">Escalate & Pause</option>
            <option value="skip">Log & Skip</option>
          </Form.Select>
        </Form.Group>
      </Form>
    </div>
  );
};

export default NodeConfigPanel;
