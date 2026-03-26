import React from 'react';
import { Nav } from 'react-bootstrap';

export const Tabs = ({ tabs, activeKey, onSelect }) => {
  return (
    <Nav variant="pills" className="bg-light p-1 rounded-pill d-inline-flex border shadow-sm" style={{ borderColor: '#e5e7eb' }} activeKey={activeKey} onSelect={onSelect}>
      {tabs.map(tab => (
        <Nav.Item key={tab.key}>
          <Nav.Link 
            eventKey={tab.key} 
            className={`rounded-pill fw-bold px-4 py-2 text-uppercase ${activeKey === tab.key ? 'bg-white shadow-sm text-primary' : 'text-secondary'}`}
            style={{ fontSize: '0.8rem', letterSpacing: '0.5px', transition: 'all 0.2s', border: activeKey === tab.key ? '1px solid #e5e7eb' : '1px solid transparent' }}
          >
            <div className="d-flex align-items-center gap-2">
              {tab.icon && <tab.icon size={16} />}
              {tab.label}
            </div>
          </Nav.Link>
        </Nav.Item>
      ))}
    </Nav>
  );
};
