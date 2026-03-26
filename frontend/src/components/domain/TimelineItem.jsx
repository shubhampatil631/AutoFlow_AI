import React from 'react';

export const TimelineItem = ({ time, title, subtitle, icon: Icon, colorClass = 'text-primary', borderClass = 'border-primary', isLast = false }) => {
  return (
    <div className="position-relative mb-4 pb-2 d-flex">
      {!isLast && <div className="position-absolute h-100 border-start border-2" style={{ left: '16px', top: '16px', borderColor: '#e5e7eb' }}></div>}
      
      <div className={`rounded-circle d-flex align-items-center justify-content-center position-relative z-index-1 bg-white border border-2 shadow-sm ${borderClass}`} style={{ width: '32px', height: '32px' }}>
        {Icon && <Icon size={14} className={colorClass} />}
      </div>
      
      <div className="ms-4">
        <h6 className={`mb-1 fw-bold mt-1 ${colorClass}`} style={{ fontSize: '0.95rem' }}>{title}</h6>
        <div className="d-flex flex-column">
          {time && <span className="text-secondary fw-bold" style={{ fontSize: '0.75rem' }}>{time}</span>}
          {subtitle && <p className="text-muted mt-2 fw-medium mb-0 p-3 bg-light rounded border border-light" style={{ fontSize: '0.85rem' }}>{subtitle}</p>}
        </div>
      </div>
    </div>
  );
};
