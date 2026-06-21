// ==========================================
// HireIQ — Expert Layout
// ==========================================

import React from 'react';
import { Outlet } from 'react-router-dom';

const ExpertLayout: React.FC = () => {
  return (
    <div className="expert-layout">
      <aside className="expert-sidebar">
        <nav>
          {/* Dashboard, Interviews, Review Queue, Availability, Earnings, Performance */}
        </nav>
      </aside>
      <main className="expert-main">
        <Outlet />
      </main>
    </div>
  );
};

export default ExpertLayout;
