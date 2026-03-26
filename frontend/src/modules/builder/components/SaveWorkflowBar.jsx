import React from 'react';
import { Button } from 'react-bootstrap';
import { ArrowLeft, Save, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SaveWorkflowBar = ({ nodeCount, onDeploy, isDeploying, onSave, isSaving, workflowName, setWorkflowName }) => {
  const navigate = useNavigate();

  return (
    <div className="bg-white border-bottom px-4 py-3 d-flex justify-content-between align-items-center shadow-sm z-index-1 position-relative">
      <div className="d-flex align-items-center gap-3">
        <Button variant="light" className="rounded-circle p-2 d-flex align-items-center justify-content-center" onClick={() => navigate('/')}>
          <ArrowLeft size={20} />
        </Button>
        <div className="d-flex flex-column">
          <input 
            className="mb-0 fw-bold border-0 p-0 text-dark bg-transparent outline-none workflow-name-input" 
            style={{ fontSize: '1.25rem', outline: 'none' }}
            value={workflowName}
            onChange={(e) => setWorkflowName(e.target.value)}
            placeholder="Untitled Workflow"
          />
          <span className="text-secondary fw-medium" style={{ fontSize: '0.85rem' }}>{nodeCount} Steps Assembled</span>
        </div>
      </div>
      <div className="d-flex gap-3">
        <Button variant="outline-secondary" className="d-flex align-items-center gap-2 fw-medium rounded-pill px-4" onClick={onSave} disabled={nodeCount === 0 || isSaving}>
          <Save size={18} /> {isSaving ? 'Saving...' : 'Save Draft'}
        </Button>
        <Button variant="primary" className="d-flex align-items-center gap-2 fw-medium rounded-pill px-4 shadow" disabled={nodeCount === 0 || isDeploying || isSaving} onClick={onDeploy} style={{ backgroundColor: 'var(--primary-color)', border: 'none', color: 'white' }}>
          <Play size={18} fill="currentColor" /> {isDeploying ? 'Deploying...' : 'Deploy & Run'}
        </Button>
      </div>
    </div>
  );
};

export default SaveWorkflowBar;
