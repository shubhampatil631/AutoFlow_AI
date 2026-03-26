import React from 'react';
import { Offcanvas, Badge } from 'react-bootstrap';
import { FileCode, Bot, CheckCircle2, XCircle, RefreshCcw } from 'lucide-react';
import DecisionExplanationPanel from './DecisionExplanationPanel';

const StepDetailDrawer = ({ show, onHide, log }) => {
  if (!log) return null;

  return (
    <Offcanvas show={show} onHide={onHide} placement="end" style={{ width: '500px', borderLeft: '1px solid #e5e7eb' }}>
      <Offcanvas.Header closeButton className="border-bottom px-4 py-4 bg-light">
        <Offcanvas.Title className="fw-bold d-flex align-items-center gap-2" style={{ fontSize: '1.2rem', color: 'var(--text-primary)' }}>
          <FileCode size={22} className="text-primary" /> Step Audit Detail
        </Offcanvas.Title>
      </Offcanvas.Header>
      
      <Offcanvas.Body className="p-0 d-flex flex-column h-100" style={{ backgroundColor: 'var(--bg-color)' }}>
        <div className="p-4 bg-white border-bottom shadow-sm z-index-1">
          <div className="d-flex justify-content-between align-items-start mb-3">
            <div>
              <h4 className="fw-bold mb-1 text-dark">{log.step}</h4>
              <p className="text-secondary fw-semibold mb-0" style={{ fontSize: '0.85rem' }}>Timestamp: <span className="text-dark">{log.time}</span></p>
            </div>
            {log.decision === 'APPROVED' || log.decision === 'SUCCESS' ? (
              <Badge bg="success" className="px-3 py-2 rounded-pill fw-bold bg-opacity-10 text-success border border-success d-flex align-items-center"><CheckCircle2 size={14} className="me-1"/> {log.decision}</Badge>
            ) : log.decision === 'FAILED' ? (
              <Badge bg="danger" className="px-3 py-2 rounded-pill fw-bold bg-opacity-10 text-danger border border-danger d-flex align-items-center"><XCircle size={14} className="me-1"/> {log.decision}</Badge>
            ) : (
              <Badge bg="warning" className="px-3 py-2 rounded-pill fw-bold bg-opacity-10 text-warning border border-warning d-flex align-items-center"><RefreshCcw size={14} className="me-1"/> {log.decision}</Badge>
            )}
          </div>
          
          <div className="d-flex align-items-center mt-4">
            <div className="bg-light rounded p-2 border me-3 d-flex align-items-center justify-content-center text-primary shadow-sm" style={{ width: '42px', height: '42px' }}>
              <Bot size={24} />
            </div>
            <div>
              <span className="fw-semibold text-secondary d-block text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '0.5px' }}>Executing Agent</span>
              <span className="fw-bold text-dark">{log.agent}</span>
            </div>
          </div>
        </div>

        <div className="p-4 flex-grow-1 overflow-auto">
          <h6 className="fw-bold mb-3 d-flex align-items-center gap-2 text-dark text-uppercase" style={{ fontSize: '0.85rem', letterSpacing: '0.5px' }}>
            Telemetry & Decision Logs
          </h6>
          <DecisionExplanationPanel log={log} />
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default StepDetailDrawer;
