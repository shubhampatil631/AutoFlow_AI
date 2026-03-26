import React from 'react';
import { Offcanvas } from 'react-bootstrap';

export const Drawer = ({ show, onHide, title, icon: Icon, children, width = '450px', className = '' }) => {
  return (
    <Offcanvas show={show} onHide={onHide} placement="end" style={{ width, borderLeft: '1px solid #e5e7eb' }} className={className}>
      <Offcanvas.Header closeButton className="border-bottom px-4 py-3 bg-light">
        <Offcanvas.Title className="fw-bold d-flex align-items-center gap-2 text-dark" style={{ fontSize: '1.1rem' }}>
          {Icon && <Icon size={20} className="text-primary" />} 
          {title}
        </Offcanvas.Title>
      </Offcanvas.Header>
      
      <Offcanvas.Body className="p-0 d-flex flex-column" style={{ backgroundColor: 'var(--bg-color)' }}>
        {children}
      </Offcanvas.Body>
    </Offcanvas>
  );
};
