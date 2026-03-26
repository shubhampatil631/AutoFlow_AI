import React from 'react';

export const Card = ({ children, hover, onClick, className = '' }) => {
  return (
    <div
      className={`glass-card p-4 h-100 ${hover ? 'hover-lift' : ''} ${className}`}
      onClick={onClick}
      style={{
        cursor: onClick ? 'pointer' : 'default',
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
      }}
    >
      {children}
    </div>
  );
};
