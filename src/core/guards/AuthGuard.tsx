// ==========================================
// HireIQ — Auth Guard
// ==========================================

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../providers';
import { ROUTES } from '../../config/routes';

interface AuthGuardProps {
  children: React.ReactNode;
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.AUTH.LOGIN} replace />;
  }

  return <>{children}</>;
};

export default AuthGuard;
