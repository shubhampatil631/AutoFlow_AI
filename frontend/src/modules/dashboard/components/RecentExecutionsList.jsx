import React, { useEffect } from 'react';
import { Table, Spinner } from 'react-bootstrap';
import { StatusBadge } from '../../../components/StatusBadge';
import { useExecutionStore } from '../../../state/executionStore';

const RecentExecutionsList = () => {
  const { activeExecutions, fetchExecutions, isLoading } = useExecutionStore();

  useEffect(() => {
    fetchExecutions();
  }, [fetchExecutions]);

  const executions = Object.values(activeExecutions).sort((a, b) => 
    new Date(b.started_at || 0) - new Date(a.started_at || 0)
  ).slice(0, 8);

  const formatTime = (isoStr) => {
    if (!isoStr) return 'N/A';
    const date = new Date(isoStr);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="glass-card p-4 h-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold mb-0" style={{ color: 'var(--text-primary)'}}>Recent Executions</h5>
        <button 
          onClick={() => fetchExecutions()} 
          className="btn btn-link text-primary text-decoration-none fw-medium p-0" 
          style={{ fontSize: '0.9rem'}}
        >
          {isLoading ? <Spinner animation="border" size="sm" /> : 'Refresh'}
        </button>
      </div>
      
      <Table borderless hover responsive className="mb-0" style={{ verticalAlign: 'middle' }}>
        <thead className="text-secondary" style={{ borderBottom: '2px solid var(--border-subtle)' }}>
          <tr>
            <th className="fw-medium pb-3">Execution ID</th>
            <th className="fw-medium pb-3">Status</th>
            <th className="fw-medium pb-3">Progress</th>
            <th className="fw-medium pb-3">Started</th>
          </tr>
        </thead>
        <tbody>
          {executions.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center py-4 text-muted">No recent activity detected.</td>
            </tr>
          ) : executions.map((exec) => (
            <tr key={exec.id}>
              <td className="fw-semibold text-primary" style={{ fontSize: '12px' }}>{exec.id.slice(-8).toUpperCase()}</td>
              <td><StatusBadge status={exec.status} /></td>
              <td className="fw-bold text-dark">{exec.progress}%</td>
              <td className="text-secondary" style={{ fontSize: '13px' }}>{formatTime(exec.started_at)}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default RecentExecutionsList;
