// ==========================================
// HireIQ — Public Layout
// ==========================================

import React from 'react';
import { Outlet } from 'react-router-dom';

const PublicLayout: React.FC = () => {
  return (
    <div className="public-layout">
      <header className="public-header">
        {/* Navigation: Home, About, Pricing, Blog, Login, Sign Up */}
      </header>
      <main className="public-main">
        <Outlet />
      </main>
      <footer className="public-footer">
        {/* Footer content */}
      </footer>
    </div>
  );
};

export default PublicLayout;
