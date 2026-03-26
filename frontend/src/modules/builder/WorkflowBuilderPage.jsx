import React, { useState } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import NodePalette from './components/NodePalette';
import WorkflowCanvas from './components/WorkflowCanvas';
import NodeConfigPanel from './components/NodeConfigPanel';
import SaveWorkflowBar from './components/SaveWorkflowBar';
import { createWorkflow } from '../../services/workflowService';

const WorkflowBuilderPage = () => {
  const navigate = useNavigate();
  const [nodes, setNodes] = useState([]);
  const [workflowName, setWorkflowName] = useState('New Workflow Configuration');
  const [selectedNode, setSelectedNode] = useState(null);
  const [isDeploying, setIsDeploying] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleAddNode = (type) => {
    const newNode = {
      id: `node-${Date.now()}`,
      type,
      config: {}
    };
    setNodes([...nodes, newNode]);
    setSelectedNode(newNode.id);
  };

  const handleSelectNode = (id) => setSelectedNode(id);
  
  const handleRemoveNode = (id) => {
    setNodes(nodes.filter(n => n.id !== id));
    if (selectedNode === id) setSelectedNode(null);
  };

  const handleUpdateNode = (id, newConfig) => {
    setNodes(nodes.map(n => n.id === id ? { ...n, config: newConfig } : n));
  };

  const handleDeploy = async () => {
    if (nodes.length === 0) return;
    setIsDeploying(true);
    await processSave(true);
    setIsDeploying(false);
  };
  
  const handleSave = async () => {
     if (nodes.length === 0) return;
     setIsSaving(true);
     await processSave(false);
     setIsSaving(false);
  };
  
  const processSave = async (autoStart) => {
    try {
      const steps = nodes.map((n, idx) => ({
        name: `Step ${idx + 1}: ${n.type}`,
        agent: n.config?.persona || 'GenericBot',
        purpose: n.config?.prompt || `Execute task for ${n.type}`
      }));
      
      const payload = {
        name: workflowName || `Workflow - ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
        steps: steps
      };
      
      const result = await createWorkflow(payload);
      if (result && result.id) {
        if(autoStart) {
           navigate(`/execution/${result.id}?autoStart=true`);
        } else {
           navigate(`/dashboard`);
        }
      }
    } catch (err) {
      console.error("Failed to process workflow", err);
    }
  }

  return (
    <Container fluid className="px-0 py-0 d-flex flex-column h-100">
      <SaveWorkflowBar 
        nodeCount={nodes.length} 
        onDeploy={handleDeploy} 
        isDeploying={isDeploying} 
        onSave={handleSave} 
        isSaving={isSaving}
        workflowName={workflowName}
        setWorkflowName={setWorkflowName}
      />
      <div className="flex-grow-1 p-3 p-md-4 overflow-auto">
        <Row className="h-100 gy-4">
          <Col lg={3}>
            <NodePalette onAddNode={handleAddNode} />
          </Col>
          <Col lg={6}>
            <WorkflowCanvas 
              nodes={nodes} 
              selectedNode={selectedNode}
              onSelect={handleSelectNode}
              onRemove={handleRemoveNode}
            />
          </Col>
          <Col lg={3}>
            <NodeConfigPanel 
              node={nodes.find(n => n.id === selectedNode)} 
              onUpdate={(config) => handleUpdateNode(selectedNode, config)}
            />
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default WorkflowBuilderPage;
