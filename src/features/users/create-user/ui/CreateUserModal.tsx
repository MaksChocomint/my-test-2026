import React, { useCallback } from "react";
import { Button, Form, Input, Modal, Spin, message } from "antd";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import styled from "styled-components";
import { userApi, UserFormValues, USERS_QUERY_KEY } from "@/entities/user";
import { getErrorMessage } from "@/shared/lib";

type CreateUserModalProps = {
  open: boolean;
  onClose: () => void;
};

const FormBlock = styled.div`
  .ant-form .ant-form-item {
    margin-bottom: 16px;
  }

  .ant-form .ant-form-item-label > label {
    font-size: 16px;
    font-weight: 500;
  }

  .ant-form .ant-input {
    height: 32px;
    font-size: 14px;
  }
`;

const FooterActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 6px;

  .ant-btn {
    height: 32px;
    min-width: 86px;
    padding: 0 16px;
    font-size: 14px;
  }
`;

export const CreateUserModal: React.FC<CreateUserModalProps> = ({
  open,
  onClose,
}) => {
  const [form] = Form.useForm<UserFormValues>();
  const queryClient = useQueryClient();

  const createUserMutation = useMutation({
    mutationFn: userApi.createUser,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
      message.success("Пользователь создан");
      form.resetFields();
      onClose();
    },
    onError: (error: unknown) => {
      message.error(getErrorMessage(error));
    },
  });

  const isPending = createUserMutation.isPending;

  const handleCancel = useCallback(() => {
    if (isPending) {
      return;
    }

    form.resetFields();
    onClose();
  }, [form, isPending, onClose]);

  const handleSubmit = useCallback(
    async (values: UserFormValues) => {
      await createUserMutation.mutateAsync(values);
    },
    [createUserMutation],
  );

  return (
    <Modal
      centered
      title="Создание пользователя"
      open={open}
      onCancel={handleCancel}
      footer={null}
      destroyOnClose
      maskClosable={!isPending}
    >
      <Spin spinning={isPending}>
        <FormBlock>
          <Form<UserFormValues>
            form={form}
            layout="vertical"
            requiredMark={false}
            onFinish={handleSubmit}
            disabled={isPending}
          >
            <Form.Item
              label="Имя"
              name="name"
              rules={[{ required: true, message: "Введите имя" }]}
              validateTrigger="onSubmit"
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Ссылка на аватарку"
              name="avatar"
              rules={[
                {
                  required: true,
                  message: "Введите ссылку на аватарку",
                },
              ]}
              validateTrigger="onSubmit"
            >
              <Input />
            </Form.Item>

            <FooterActions>
              <Button type="primary" htmlType="submit" loading={isPending}>
                Создать
              </Button>
              <Button
                type="primary"
                onClick={handleCancel}
                disabled={isPending}
              >
                Отмена
              </Button>
            </FooterActions>
          </Form>
        </FormBlock>
      </Spin>
    </Modal>
  );
};
