// ==========================================
// HireIQ — Admin Layout
// ==========================================

import React from 'react';
import { Outlet } from 'react-router-dom';

const AdminLayout: React.FC = () => {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <nav>
          {/* Dashboard, Companies, Users, Experts, Monitoring, Billing, Content, Analytics */}
        </nav>
      </aside>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
