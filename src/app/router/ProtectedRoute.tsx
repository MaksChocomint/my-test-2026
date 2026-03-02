import React from 'react';
import { Navigate } from 'react-router-dom';
import { authStorage } from '@/shared/lib';
import { APP_ROUTES } from '@/shared/routes';

type ProtectedRouteProps = {
  children: JSX.Element;
};

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const token = authStorage.getToken();

  if (!token) {
    return <Navigate to={APP_ROUTES.login} replace />;
  }

  return children;
};
