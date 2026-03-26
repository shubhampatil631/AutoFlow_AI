import React from 'react';

export const EmptyState = ({ icon: Icon, title, description, action }) => {
  return (
    <div className="h-100 w-100 d-flex flex-column align-items-center justify-content-center p-5 text-center rounded-4" style={{ backgroundColor: '#f9fafb', borderColor: '#d1d5db', borderWidth: '2px', borderStyle: 'dashed' }}>
      {Icon && <div className="mb-3 opacity-50 text-secondary"><Icon size={48} /></div>}
      <h5 className="fw-bold text-dark mb-2">{title}</h5>
      {description && <p className="text-muted fw-medium mb-4" style={{ fontSize: '0.9rem', maxWidth: '350px' }}>{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
};
