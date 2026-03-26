import React, { useEffect, useState } from 'react';
import { Container, Row, Col, ProgressBar } from 'react-bootstrap';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, PlayCircle, Square, Play } from 'lucide-react';
import { useExecutionStore } from '../../state/executionStore';
import { useWorkflowStore } from '../../state/workflowStore';
import { StatusBadge } from '../../components/StatusBadge';
import { StepItem } from '../../components/domain/StepItem';
import { LogViewer } from '../../components/domain/LogViewer';
import { startExecution as apiStart } from '../../services/executionService';

const ExecutionPage = () => {
  const { id } = useParams(); // Workflow ID
  const navigate = useNavigate();
  const location = useLocation();
  
  const { workflows, fetchWorkflows } = useWorkflowStore();
  const { pollExecutionStatus, activeExecutions } = useExecutionStore();
  
  const [isRunning, setIsRunning] = useState(false);
  const [activeExecId, setActiveExecId] = useState(null);
  
  const currentExec = activeExecId ? activeExecutions[activeExecId] : null;
  const workflow = workflows.find(w => w.id === id);

  useEffect(() => {
     if (workflows.length === 0) fetchWorkflows();
  }, []);

  const handleStart = async () => {
    if(!id) return;
    setIsRunning(true);
    const res = await apiStart(id, { inputData: "AutoFlow Triggered" });
    setActiveExecId(res.execution_id);
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('autoStart') === 'true' && !isRunning && !activeExecId && workflow) {
      handleStart();
      navigate(location.pathname, { replace: true });
    }
  }, [location.search, isRunning, activeExecId, workflow]);

  useEffect(() => {
    let interval;
    if (isRunning && activeExecId) {
      interval = setInterval(async () => {
         const stat = await pollExecutionStatus(activeExecId);
         if (stat && (stat.status === 'Completed' || stat.status === 'Failed' || stat.status === 'ESCALATED')) {
            setIsRunning(false);
         }
      }, 1500); 
    }
    return () => clearInterval(interval);
  }, [isRunning, activeExecId, pollExecutionStatus]);

  const steps = workflow ? workflow.steps : [];

  return (
    <Container fluid className="px-4 py-4 d-flex flex-column h-100">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <button 
            className="btn btn-light rounded-2 p-2 d-flex align-items-center justify-content-center border-0 shadow-sm" 
            onClick={() => navigate('/')}
            style={{ backgroundColor: 'var(--bg-surface)', width: '36px', height: '36px' }}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div className="d-flex align-items-center gap-2 mb-0">
              <h5 className="fw-bold mb-0">{workflow?.name || 'Loading Workflow...'}</h5>
              {isRunning && <StatusBadge status="RUNNING" />}
            </div>
            <span className="text-muted fw-semibold font-monospace" style={{ fontSize: '11px', letterSpacing: '-0.02em' }}>
              Execution ID: {activeExecId || 'PENDING_START'}
            </span>
          </div>
        </div>
        <div className="d-flex gap-2">
          {isRunning ? (
            <button className="btn btn-danger btn-sm d-flex align-items-center gap-2 fw-bold px-3 rounded-2 shadow-sm border-0">
              <Square size={14} fill="currentColor" /> STOPOPS
            </button>
          ) : (
            <button onClick={handleStart} className="btn-primary-pro shadow-sm d-flex align-items-center gap-2">
              <Play size={16} fill="currentColor" /> {currentExec ? "RE-RUN" : "EXECUTE"}
            </button>
          )}
        </div>
      </div>

      <Row className="flex-grow-1 gy-4 overflow-auto pb-4">
        <Col lg={7} className="d-flex flex-column gap-4">
          <div className="glass-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h6 className="fw-bold mb-0 text-dark text-uppercase" style={{ fontSize: '11px', letterSpacing: '0.05em' }}>
                Progress Pipeline
              </h6>
              <span className="fw-bold text-primary" style={{ fontSize: '12px' }}>{currentExec?.progress || 0}%</span>
            </div>
            <ProgressBar 
              variant={currentExec?.status === 'Failed' || currentExec?.status === 'ESCALATED' ? 'danger' : currentExec?.status === 'Completed' ? 'success' : 'primary'} 
              now={currentExec?.progress || 0} 
              className="rounded-pill bg-light mb-3" 
              style={{ height: '8px' }} 
            />
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-2">
                <StatusBadge status={currentExec?.status || 'PENDING'} />
                {activeExecId && <span className="text-muted" style={{ fontSize: '11px' }}>Live Trace Linked</span>}
              </div>
              <div className="d-flex gap-2">
                {currentExec?.status === 'ESCALATED' && (
                  <button className="btn btn-link p-0 text-danger text-decoration-none fw-bold" style={{ fontSize: '11px' }} onClick={() => navigate(`/recovery/${activeExecId}`)}>
                    RECOVERY &rarr;
                  </button>
                )}
                {activeExecId && (
                  <button className="btn btn-link p-0 text-primary text-decoration-none fw-bold" style={{ fontSize: '11px' }} onClick={() => navigate(`/audit/${activeExecId}`)}>
                    AUDIT LOGS &rarr;
                  </button>
                )}
              </div>
            </div>
          </div>

          <LogViewer 
             title="Orchestration Log Terminal"
             logs={[
               { time: new Date().toLocaleTimeString(), message: isRunning ? 'Initializing Live execution trace...' : 'Ready and standing by for signals.', color: isRunning ? 'text-primary' : 'text-secondary' },
               ...(currentExec ? [{ time: new Date().toLocaleTimeString(), message: `Backend Sync API Pull... Status: ${currentExec.status}, Progress: ${currentExec.progress}%`, color: currentExec.status === 'Failed' ? 'text-danger' : 'text-success' }] : [])
             ]} 
             height="400px"
          />
        </Col>

        <Col lg={5} className="d-flex flex-column gap-4">
           {/* Agent Response & Reasoning - The "Main Output" area */}
           <div className="glass-card p-0 h-100 shadow-sm border-0 d-flex flex-column rounded-4" style={{ backgroundColor: '#111827', minHeight: '500px' }}>
              <div className="bg-dark text-white p-3 px-4 d-flex align-items-center gap-2 border-bottom border-secondary border-opacity-25">
                 <div className="bg-info rounded-circle" style={{ width: '8px', height: '8px' }}></div>
                 <h6 className="fw-bold mb-0 text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '1px' }}>
                    Agent Reasoning & Response
                 </h6>
              </div>
              
              <div className="p-4 flex-grow-1 overflow-auto" style={{ fontFamily: '"Fira Code", monospace', fontSize: '0.85rem', lineHeight: '1.7', color: '#a78bfa' }}>
                {!activeExecId ? (
                   <div className="text-secondary opacity-50 py-5 text-center px-4">
                      &gt; Standing by for Agent initialization...
                   </div>
                ) : (
                  <>
                    <div className="mb-4">
                       <span className="text-info opacity-75 fw-bold">MISSION: {workflow?.name}</span>
                       <br />
                       <span className="text-secondary opacity-50 text-xs">STATUS: {currentExec?.status || 'Active'} | PROGRESS: {currentExec?.progress || 0}%</span>
                    </div>

                    {currentExec?.status === 'Completed' && currentExec?.final_result && (
                       <div className="mb-4 p-3 rounded-3 bg-success bg-opacity-10 border border-success border-opacity-25">
                          <div className="text-success fw-bold mb-1" style={{ fontSize: '0.7rem' }}>[FINAL MISSION OUTPUT]</div>
                          <div className="text-white fw-bold" style={{ fontSize: '1rem' }}>
                            {typeof currentExec.final_result === 'object' 
                              ? JSON.stringify(currentExec.final_result).replace(/["{}]/g, '').replace(/,/g, ', ')
                              : currentExec.final_result}
                          </div>
                       </div>
                    )}

                    <div className="text-info opacity-75 italic mb-3">&gt; Streaming live DAG trace...</div>
                    
                    {/* For now, show the latest step reasoning if we were to fetch it, 
                        or a summary of the active orchestration state. 
                        In a full implementation, we'd fetch the latest audit log here. */}
                    <p className="mb-1"><span className="text-secondary opacity-50">&gt; </span>Active Node: <span className="text-white">{currentExec?.status === 'Running' ? 'Orchestrating Agents...' : 'Mission Terminated'}</span></p>
                    <p className="mb-1"><span className="text-secondary opacity-50">&gt; </span>Log: <span className="text-info">Step evaluation in progress via Swarm API</span></p>
                    <p className="mt-4"><span className="text-secondary opacity-50">&gt; </span>Check <strong>AUDIT LOGS</strong> for deep reasoning traces.</p>
                  </>
                )}
              </div>
           </div>

           <div className="glass-card p-4">
              <h6 className="fw-bold mb-4 text-dark text-uppercase" style={{ fontSize: '11px', letterSpacing: '0.05em' }}>
                 DAG Agent Steps
              </h6>
              <div className="d-flex flex-column gap-2">
                {steps.map((step, idx) => (
                  <StepItem 
                    key={idx} 
                    stepName={step.name} 
                    agent={step.agent}
                    status={
                      currentExec?.progress >= 100 ? 'SUCCESS' : 
                      currentExec?.status === 'ESCALATED' ? 'FAILED' :
                      isRunning ? 'RUNNING' : 'PENDING'
                    } 
                  />
                ))}
              </div>
           </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ExecutionPage;
