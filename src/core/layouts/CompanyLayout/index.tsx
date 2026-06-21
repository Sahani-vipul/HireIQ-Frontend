// ==========================================
// HireIQ — Company Layout
// ==========================================

import React from 'react';
import { Outlet } from 'react-router-dom';

const CompanyLayout: React.FC = () => {
  return (
    <div className="company-layout">
      <aside className="company-sidebar">
        {/* Sidebar navigation for company users */}
        <nav>
          {/* Dashboard, Jobs, Pipeline, Candidates, Interview Builder, Analytics, Settings */}
        </nav>
      </aside>
      <main className="company-main">
        <Outlet />
      </main>
    </div>
  );
};

export default CompanyLayout;
