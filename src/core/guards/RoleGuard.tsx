// ==========================================
// HireIQ — Role Guard
// ==========================================

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../providers';
import { ROUTES } from '../../config/routes';
import type { UserRole } from '../../types/global';

interface RoleGuardProps {
  roles: UserRole[];
  children: React.ReactNode;
}

const RoleGuard: React.FC<RoleGuardProps> = ({ roles, children }) => {
  const { user } = useAuth();

  if (!user || !roles.includes(user.role)) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return <>{children}</>;
};

export default RoleGuard;
