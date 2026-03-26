import React from 'react';

export const Loader = ({ text = "Loading components...", fullHeight = false }) => {
  return (
    <div className={`d-flex flex-column align-items-center justify-content-center w-100 ${fullHeight ? 'min-vh-100' : 'py-5'}`}>
      <div className="spinner-border text-primary shadow-sm mb-3" style={{ width: '3rem', height: '3rem', borderWidth: '3px' }} role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
      <span className="text-secondary fw-medium" style={{ fontSize: '0.9rem', letterSpacing: '0.5px' }}>{text}</span>
    </div>
  );
};
