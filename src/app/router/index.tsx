import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "@/pages/login";
import { UsersPage } from "@/pages/users";
import { NotFoundPage } from "@/pages/not-found";
import { ProtectedRoute } from "./ProtectedRoute";
import { APP_ROUTES } from "@/shared/routes";

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path={APP_ROUTES.login} element={<LoginPage />} />
        <Route
          path={APP_ROUTES.users}
          element={
            <ProtectedRoute>
              <UsersPage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<Navigate to={APP_ROUTES.users} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};
