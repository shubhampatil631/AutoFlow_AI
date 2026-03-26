import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardPage from './modules/dashboard/DashboardPage';
import WorkflowBuilderPage from './modules/builder/WorkflowBuilderPage';
import ExecutionPage from './modules/execution/ExecutionPage';
import AgentPage from './modules/agents/AgentPage';
import AuditPage from './modules/audit/AuditPage';
import FailureMonitor from './modules/recovery/FailureMonitor';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/workflow/:id" element={<WorkflowBuilderPage />} />
          <Route path="/builder" element={<WorkflowBuilderPage />} />
          <Route path="/execution/:id" element={<ExecutionPage />} />
          <Route path="/execution" element={<ExecutionPage />} />
          <Route path="/agents" element={<AgentPage />} />
          <Route path="/audit/:id" element={<AuditPage />} />
          <Route path="/audit" element={<AuditPage />} />
          <Route path="/recovery/:id" element={<FailureMonitor />} />
          <Route path="/recovery" element={<FailureMonitor />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
