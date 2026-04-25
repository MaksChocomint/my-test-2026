import React from "react";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { APP_ROUTES } from "@/shared/routes";
import { PrimaryButton } from "@/shared/ui";

const Container = styled.main`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
`;

const Text = styled.p`
  margin: 0;
  font-size: 18px;
`;

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <Text>Страница не найдена</Text>
      <PrimaryButton type="primary" onClick={() => navigate(APP_ROUTES.users)}>
        На главную
      </PrimaryButton>
    </Container>
  );
};
