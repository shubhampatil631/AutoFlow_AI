import React from 'react';

export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center p-5 text-center rounded-4 w-100 h-100" style={{ backgroundColor: '#f9fafb', borderColor: '#e5e7eb', borderWidth: '2px', borderStyle: 'dashed' }}>
      {Icon && <Icon size={48} className="text-secondary mb-3 opacity-50" />}
      <h5 className="fw-bold text-dark mb-2">{title}</h5>
      <p className="text-secondary mb-4" style={{ maxWidth: '400px', fontSize: '0.95rem' }}>{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
};
