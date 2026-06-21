// ==========================================
// HireIQ — Candidate Layout
// ==========================================

import React from 'react';
import { Outlet } from 'react-router-dom';

const CandidateLayout: React.FC = () => {
  return (
    <div className="candidate-layout">
      <header className="candidate-header">
        {/* Header with logo, navigation, notifications */}
      </header>
      <main className="candidate-main">
        <Outlet />
      </main>
    </div>
  );
};

export default CandidateLayout;
