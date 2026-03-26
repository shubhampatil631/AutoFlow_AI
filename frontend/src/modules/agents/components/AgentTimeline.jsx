import React, { useEffect } from 'react';
import { Activity, MessageSquare, Zap, Clock } from 'lucide-react';
import { useAgentStore } from '../../../state/agentStore';
import { Spinner } from 'react-bootstrap';

const AgentTimeline = ({ selectedAgent }) => {
  const { activityLog, fetchRecentAgentActivity, isLoadingActivities } = useAgentStore();

  useEffect(() => {
    if (selectedAgent) {
      fetchRecentAgentActivity(selectedAgent);
    }
  }, [selectedAgent, fetchRecentAgentActivity]);

  const formatTime = (isoString) => {
    try {
      return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch (e) {
      return isoString;
    }
  };

  return (
    <div className="glass-card p-4 h-100 shadow-sm border-0">
      <div className="d-flex align-items-center gap-2 mb-4 pb-3 border-bottom">
        <Activity size={20} className="text-primary" />
        <h5 className="fw-bold mb-0 text-dark">Collaboration Timeline</h5>
      </div>

      <div className="position-relative ms-3 mt-4" style={{ minHeight: '300px' }}>
        <div className="position-absolute h-100 border-start border-2" style={{ left: '12px', top: '0', borderColor: '#e5e7eb' }}></div>
        
        {isLoadingActivities ? (
          <div className="text-center py-5">
            <Spinner animation="border" variant="primary" size="sm" />
          </div>
        ) : activityLog.length === 0 ? (
          <div className="text-center py-5 text-muted fst-italic">
            <Clock size={24} className="mb-2 opacity-50" />
            <p style={{ fontSize: '0.85rem' }}>Waiting for agent to broadcast activity...</p>
          </div>
        ) : activityLog.map((activity, idx) => (
          <div key={activity.id || idx} className={`position-relative mb-4 pb-2 d-flex ${idx === activityLog.length - 1 ? 'opacity-100' : 'opacity-75'}`}>
            <div className={`rounded-circle d-flex align-items-center justify-content-center position-relative z-index-1 bg-white border border-2 ${idx === activityLog.length - 1 ? 'border-primary shadow-sm' : 'border-secondary'}`} style={{ width: '28px', height: '28px' }}>
              {idx === activityLog.length - 1 && activity.status === 'Thinking' ? (
                <div className="spinner-border text-primary" style={{ width: '12px', height: '12px', borderWidth: '2px'}} role="status"></div>
              ) : (
                <MessageSquare size={12} className={idx === activityLog.length - 1 ? 'text-primary' : 'text-secondary'} />
              )}
            </div>
            <div className="ms-4">
              <h6 className={`mb-0 fw-bold ${idx === activityLog.length - 1 ? 'text-primary' : 'text-dark'}`} style={{ fontSize: '0.95rem' }}>
                {activity.action}
              </h6>
              <span className="text-muted fw-bold" style={{ fontSize: '0.8rem' }}>
                {formatTime(activity.timestamp)} {activity.details?.info ? `(${activity.details.info})` : ''}
              </span>
              {activity.details?.details && (
                <div className="mt-2 p-3 bg-light rounded-3 border fw-medium fst-italic text-secondary shadow-sm" style={{ fontSize: '0.85rem' }}>
                  {activity.details.details}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgentTimeline;
