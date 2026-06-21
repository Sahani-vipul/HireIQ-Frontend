// ==========================================
// HireIQ — Auth Layout
// ==========================================

import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout: React.FC = () => {
  return (
    <div className="auth-layout">
      <div className="auth-container">
        <div className="auth-branding">
          {/* Logo, tagline */}
        </div>
        <div className="auth-form">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
