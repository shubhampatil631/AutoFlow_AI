import React from 'react';
import { Table, Badge } from 'react-bootstrap';
import { CheckCircle2, XCircle, RefreshCcw, Info, ArrowRight } from 'lucide-react';

const ExecutionTimeline = ({ logs, onSelect }) => {
  const getBadgeColor = (decision) => {
    switch(decision) {
      case 'SUCCESS': 
      case 'APPROVED': return 'success';
      case 'FAILED': return 'danger';
      case 'RETRY': return 'warning';
      default: return 'primary';
    }
  };

  const getIcon = (decision) => {
    switch(decision) {
      case 'SUCCESS': 
      case 'APPROVED': return <CheckCircle2 size={18} className="text-success me-2" />;
      case 'FAILED': return <XCircle size={18} className="text-danger me-2" />;
      case 'RETRY': return <RefreshCcw size={18} className="text-warning me-2" />;
      default: return <Info size={18} className="text-primary me-2" />;
    }
  };

  return (
    <Table hover responsive className="mb-0" style={{ verticalAlign: 'middle', borderCollapse: 'separate', borderSpacing: '0 12px', marginTop: '-12px' }}>
      <thead className="text-secondary" style={{ borderBottom: '2px solid transparent' }}>
        <tr>
          <th className="fw-bold border-0 pb-2 px-3 text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>Timestamp</th>
          <th className="fw-bold border-0 pb-2 px-3 text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>Execution Step</th>
          <th className="fw-bold border-0 pb-2 px-3 text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>Agent Context</th>
          <th className="fw-bold border-0 pb-2 px-3 text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>Decision Status</th>
          <th className="fw-bold border-0 pb-2 px-3 text-end text-uppercase" style={{ fontSize: '0.75rem', letterSpacing: '0.5px' }}>Action</th>
        </tr>
      </thead>
      <tbody>
        {logs.map((log) => (
          <tr 
            key={log.id} 
            onClick={() => onSelect(log)}
            className="hover-lift"
            style={{ cursor: 'pointer', backgroundColor: 'var(--card-bg)', boxShadow: '0 2px 6px -1px rgba(0,0,0,0.05)', borderRadius: '12px' }}
          >
            <td className="text-secondary fw-semibold rounded-start ps-4 py-3 border-0" style={{ fontSize: '0.85rem' }}>{log.time}</td>
            <td className="fw-bold text-dark py-3 border-0 px-3">{log.step}</td>
            <td className="border-0 px-3 py-3">
              <Badge bg="light" text="dark" className="fw-bold px-3 py-2 border rounded-pill shadow-sm" style={{ borderColor: '#e5e7eb' }}>
                <span className="text-primary me-1 text-opacity-75">@</span>{log.agent}
              </Badge>
            </td>
            <td className="border-0 px-3 py-3">
              <div className="d-flex align-items-center">
                {getIcon(log.decision)}
                <span className={`fw-bold text-${getBadgeColor(log.decision)}`} style={{ fontSize: '0.85rem' }}>{log.decision}</span>
              </div>
            </td>
            <td className="text-end rounded-end pe-4 py-3 border-0">
              <div className="d-inline-flex align-items-center justify-content-center rounded-circle bg-light border" style={{ width: '32px', height: '32px' }}>
                <ArrowRight size={16} className="text-secondary" />
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default ExecutionTimeline;
