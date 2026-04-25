import React, { useCallback } from "react";
import { PrimaryActionButton } from "@/shared/ui";
import { useNavigate } from "react-router-dom";
import { authStorage } from "@/shared/lib";
import { APP_ROUTES } from "@/shared/routes";

type LogoutButtonProps = {
  disabled?: boolean;
};

export const LogoutButton: React.FC<LogoutButtonProps> = ({
  disabled = false,
}) => {
  const navigate = useNavigate();

  const handleLogout = useCallback(() => {
    authStorage.clearToken();
    navigate(APP_ROUTES.login, { replace: true });
  }, [navigate]);

  return (
    <PrimaryActionButton
      type="primary"
      onClick={handleLogout}
      disabled={disabled}
    >
      Выход
    </PrimaryActionButton>
  );
};
