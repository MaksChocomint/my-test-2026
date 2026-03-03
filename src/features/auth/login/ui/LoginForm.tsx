import React, { useCallback } from "react";
import { Button, Form, Input } from "antd";
import { useNavigate } from "react-router-dom";
import styled from "styled-components";
import { authStorage } from "@/shared/lib";
import { APP_ROUTES } from "@/shared/routes";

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
  width: 360px;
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

  .ant-form .ant-input {
    height: 32px;
    font-size: 14px;
    line-height: 1.4;
  }

  .ant-form .ant-input-affix-wrapper {
    height: 32px;
    font-size: 14px;
    display: flex;
    align-items: center;
    padding: 0 11px;
  }

  .ant-form .ant-input-affix-wrapper > input.ant-input {
    height: auto;
    padding: 0;
    line-height: 1.4;
  }
`;

const Actions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 20px;

  .ant-btn {
    height: 32px;
    font-size: 14px;
    padding: 0 18px;
  }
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
              <Button type="primary" htmlType="submit">
                Войти
              </Button>
            </Actions>
          </Form>
        </FormBlock>
      </FormWrapper>
    </PageContainer>
  );
};
