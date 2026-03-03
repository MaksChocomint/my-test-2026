import React from "react";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { APP_ROUTES } from "@/shared/routes";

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
      <Button type="primary" onClick={() => navigate(APP_ROUTES.users)}>
        На главную
      </Button>
    </Container>
  );
};
