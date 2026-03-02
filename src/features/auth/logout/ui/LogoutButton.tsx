import React, { useCallback } from 'react';
import { Button } from 'antd';
import { useNavigate } from 'react-router-dom';
import { authStorage } from '@/shared/lib';
import { APP_ROUTES } from '@/shared/routes';

type LogoutButtonProps = {
  disabled?: boolean;
};

export const LogoutButton: React.FC<LogoutButtonProps> = ({ disabled = false }) => {
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    authStorage.clearToken();
    navigate(APP_ROUTES.login, { replace: true });
  }, [navigate]);

  return (
    <Button type="primary" onClick={handleLogout} disabled={disabled}>
      {'\u0412\u044b\u0445\u043e\u0434'}
    </Button>
  );
};
