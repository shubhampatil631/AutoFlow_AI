import React from 'react';
import { Badge } from 'react-bootstrap';

export const StatusBadge = ({ status }) => {
  const getStatusStyles = () => {
    switch (status?.toUpperCase()) {
      case 'RUNNING':
      case 'EXECUTING':
        return { bg: 'var(--info)', text: 'white', label: 'Executing' };
      case 'COMPLETED':
      case 'SUCCESS':
        return { bg: 'var(--success)', text: 'white', label: 'Success' };
      case 'READY':
        return { bg: 'var(--success)', text: 'white', label: 'Ready' };
      case 'FAILED':
      case 'ERROR':
        return { bg: 'var(--danger)', text: 'white', label: 'Failed' };
      case 'RECOVERING':
        return { bg: 'var(--warning)', text: 'white', label: 'Recovering' };
      default:
        return { bg: 'var(--secondary)', text: 'white', label: status || 'Unknown' };
    }
  };

  const { bg, text, label } = getStatusStyles();

  return (
    <span
      className="badge px-2 py-1 rounded-2 shadow-sm text-uppercase fw-bold"
      style={{
        backgroundColor: bg,
        color: text,
        fontSize: '10px',
        letterSpacing: '0.05em',
        opacity: 0.9
      }}
    >
      {label}
    </span>
  );
};
