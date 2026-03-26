import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Spinner } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Stethoscope, ShieldCheck } from 'lucide-react';
import FailedStepAlert from './components/FailedStepAlert';
import RecoveryActionView from './components/RecoveryActionView';
import EscalationBanner from './components/EscalationBanner';
import RetryStatusIndicator from './components/RetryStatusIndicator';
import { getRecoveryState } from '../../services/recoveryService';
import { EmptyState } from '../../components/domain/EmptyState';

const FailureMonitor = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [recoveryData, setRecoveryData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) { setLoading(false); return; }
      try {
        const data = await getRecoveryState(id);
        if (data && !data.error) setRecoveryData(data);
      } catch (err) { }
      finally { setLoading(false); }
    };
    fetchData();
  }, [id]);

  return (
    <Container fluid className="px-4 py-4 d-flex flex-column h-100">
      {/* Page Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex align-items-center gap-3">
          <button 
            className="btn btn-light rounded-2 p-2 d-flex align-items-center justify-content-center border-0 shadow-sm" 
            onClick={() => navigate('/')}
            style={{ backgroundColor: 'var(--bg-surface)', width: '36px', height: '36px' }}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h5 className="fw-bold mb-0 d-flex align-items-center gap-2">
              <Stethoscope size={20} className="text-danger" /> Failure & Recovery Monitor
            </h5>
            <span className="text-muted fw-semibold text-uppercase" style={{ fontSize: '10px', letterSpacing: '0.05em' }}>
              Self-Healing Center Active
            </span>
          </div>
        </div>
      </div>

      <div className="flex-grow-1 overflow-auto pb-4">
        {loading ? (
            <div className="d-flex justify-content-center pt-5"><Spinner animation="border" size="sm" variant="primary" /></div>
        ) : !id || !recoveryData ? (
           <Row className="justify-content-center">
             <Col lg={11} xl={10}>
                <div className="glass-card p-5 text-center shadow-sm">
                   <EmptyState 
                    icon={ShieldCheck} 
                    title="No Active Recovery Detected" 
                    description="No crashes detected for this execution. Navigate from a failed execution to see analysis." 
                    action={<button className="btn-primary-pro shadow-sm mt-3" onClick={() => navigate('/dashboard')}>Back to Dashboard</button>}
                   />
                </div>
             </Col>
           </Row>
        ) : (
          <>
            <Row className="mb-4 gy-4">
              <Col xs={12}>
                <EscalationBanner workflowId={id} />
              </Col>
            </Row>
            <Row className="gy-4">
              <Col lg={7} className="d-flex flex-column gap-4">
                <FailedStepAlert workflowId={id} failedStep={recoveryData.step} errorMessage={recoveryData.error_details} strategy={recoveryData.strategy} />
                <RecoveryActionView />
              </Col>
              <Col lg={5}>
                <RetryStatusIndicator />
              </Col>
            </Row>
          </>
        )}
      </div>
    </Container>
  );
};

export default FailureMonitor;
