import React, { useCallback } from "react";
import { Form, Input } from "antd";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { authStorage } from "@/shared/lib";
import { APP_ROUTES } from "@/shared/routes";
import { PrimaryButton } from "@/shared/ui";

type LoginFormValues = {
  login: string;
  password: string;
};

const PageContainer = styled.main`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 40px 16px 24px;
`;

const FormWrapper = styled.div`
  width: 382px;
  max-width: 100%;
`;

const Title = styled.h1`
  margin: 0 0 22px;
  font-size: 16px;
  font-weight: 500;
  line-height: 1.1;
`;

const FormBlock = styled.div`
  .ant-form .ant-form-item {
    margin-bottom: 16px;
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;
`;

export const LoginForm: React.FC = () => {
  const navigate = useNavigate();

  const handleSubmit = useCallback(
    (_values: LoginFormValues) => {
      authStorage.setToken("ok");
      navigate(APP_ROUTES.users, { replace: true });
    },
    [navigate],
  );

  return (
    <PageContainer>
      <FormWrapper>
        <Title>Авторизация</Title>
        <FormBlock>
          <Form<LoginFormValues>
            layout="vertical"
            onFinish={handleSubmit}
            requiredMark={false}
          >
            <Form.Item
              name="login"
              rules={[{ required: true, message: "Введите логин" }]}
              validateTrigger="onSubmit"
            >
              <Input placeholder="Логин" autoComplete="username" />
            </Form.Item>
            <Form.Item
              name="password"
              rules={[{ required: true, message: "Введите пароль" }]}
              validateTrigger="onSubmit"
            >
              <Input.Password
                placeholder="Пароль"
                autoComplete="current-password"
              />
            </Form.Item>

            <Actions>
              <PrimaryButton type="primary" htmlType="submit">
                Войти
              </PrimaryButton>
            </Actions>
          </Form>
        </FormBlock>
      </FormWrapper>
    </PageContainer>
  );
};
