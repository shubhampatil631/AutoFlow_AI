import React from 'react';
import { Dropdown, ButtonGroup, Button, Form } from 'react-bootstrap';
import { Filter, Search, Download } from 'lucide-react';

const FilterControls = () => {
  return (
    <div className="d-flex gap-3 align-items-center">
      <div className="position-relative" style={{ width: '250px' }}>
        <Search size={16} className="position-absolute text-muted" style={{ left: '16px', top: '12px' }} />
        <Form.Control type="text" placeholder="Search logs..." className="ps-5 bg-light border-0 shadow-sm rounded-pill py-2 fw-medium" style={{ fontSize: '0.9rem' }}/>
      </div>

      <Dropdown as={ButtonGroup}>
        <Button variant="outline-primary" className="d-flex align-items-center gap-2 fw-medium rounded-start-pill px-4 py-2 border border-end-0" style={{ backgroundColor: 'var(--card-bg)', borderColor: '#e5e7eb' }}>
          <Filter size={16} /> Filter Status
        </Button>
        <Dropdown.Toggle split variant="outline-primary" className="rounded-end-pill me-2 border border-start-0" style={{ backgroundColor: 'var(--card-bg)', borderColor: '#e5e7eb' }} />
        <Dropdown.Menu className="shadow-lg border-0 mt-2 rounded-3 p-2">
          <Dropdown.Item className="fw-medium rounded mb-1">All Events</Dropdown.Item>
          <Dropdown.Item className="text-success fw-bold rounded mb-1">Success Only</Dropdown.Item>
          <Dropdown.Item className="text-danger fw-bold rounded mb-1">Failed Only</Dropdown.Item>
          <Dropdown.Item className="text-warning fw-bold rounded">Recoveries</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>

      <Button variant="dark" className="d-flex align-items-center gap-2 fw-medium rounded-pill px-4 py-2 shadow-sm border-0">
        <Download size={16} /> Export JSON
      </Button>
    </div>
  );
};

export default FilterControls;
