import React from 'react';
import { Button as BsButton } from 'react-bootstrap';

export const Button = ({ variant = 'primary', icon: Icon, children, className = '', ...props }) => {
  return (
    <BsButton 
      variant={variant} 
      className={`d-flex align-items-center gap-2 fw-medium rounded-pill px-4 hover-lift ${className} ${variant === 'primary' ? 'border-0 shadow-sm' : ''}`}
      style={variant === 'primary' ? { backgroundColor: 'var(--primary-color)', color: 'white' } : {}}
      {...props}
    >
      {Icon && <Icon size={18} />}
      {children}
    </BsButton>
  );
};
