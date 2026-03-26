import React from 'react';
import { Modal as BsModal } from 'react-bootstrap';

export const Modal = ({ show, onHide, title, icon: Icon, children, size = 'md', footer }) => {
  return (
    <BsModal show={show} onHide={onHide} size={size} centered backdrop="static" contentClassName="border-0 rounded-4 shadow-lg">
      <BsModal.Header closeButton className="border-bottom px-4 py-3 bg-light rounded-top-4">
        <BsModal.Title className="fw-bold d-flex align-items-center gap-2 text-dark" style={{ fontSize: '1.15rem' }}>
          {Icon && <Icon size={22} className="text-primary" />} 
          {title}
        </BsModal.Title>
      </BsModal.Header>
      
      <BsModal.Body className="p-4" style={{ backgroundColor: 'var(--bg-color)' }}>
        {children}
      </BsModal.Body>

      {footer && (
        <BsModal.Footer className="px-4 py-3 bg-light rounded-bottom-4 border-top">
          {footer}
        </BsModal.Footer>
      )}
    </BsModal>
  );
};
