import React from 'react';
import { Row, Col } from 'react-bootstrap';
import { Layers, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';

const SUMMARY_DATA = [
  { title: 'Total Workflows', value: '24', icon: Layers, color: '#4f46e5', bg: '#eef2ff' },
  { title: 'Success Rate', value: '98.2%', icon: CheckCircle2, color: '#10b981', bg: '#ecfdf5' },
  { title: 'Active Recoveries', value: '3', icon: AlertTriangle, color: '#f59e0b', bg: '#fffbeb' },
  { title: 'Avg Execution', value: '1.2s', icon: Clock, color: '#3b82f6', bg: '#eff6ff' },
];

const WorkflowSummaryCards = () => {
  return (
    <Row>
      {SUMMARY_DATA.map((data, idx) => (
        <Col md={3} sm={6} key={idx}>
          <div className="glass-card hover-lift p-4 d-flex align-items-center mb-3">
            <div 
              className="d-flex justify-content-center align-items-center rounded-circle me-3"
              style={{ width: '56px', height: '56px', backgroundColor: data.bg, color: data.color }}
            >
              <data.icon size={28} />
            </div>
            <div>
              <p className="text-secondary mb-1 fw-medium" style={{ fontSize: '0.9rem' }}>{data.title}</p>
              <h3 className="fw-bold mb-0" style={{ color: 'var(--text-primary)'}}>{data.value}</h3>
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
};

export default WorkflowSummaryCards;
