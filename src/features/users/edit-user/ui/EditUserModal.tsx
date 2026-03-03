import React, { useCallback, useEffect } from "react";
import { Button, Form, Input, Modal, Spin, message } from "antd";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import styled from "styled-components";
import {
  userApi,
  User,
  UserFormValues,
  USERS_QUERY_KEY,
} from "@/entities/user";
import { getErrorMessage } from "@/shared/lib";

type EditFormValues = UserFormValues & {
  id: string;
};

type EditUserModalProps = {
  open: boolean;
  user: User | null;
  onClose: () => void;
};

const FormBlock = styled.div`
  .ant-form .ant-form-item {
    margin-bottom: 12px;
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

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 12px;
`;

const RightActions = styled.div`
  display: flex;
  gap: 8px;
`;

const footerButtonStyle = {
  height: 32,
  minWidth: 86,
  fontSize: 14,
  paddingInline: 16,
};

export const EditUserModal: React.FC<EditUserModalProps> = ({
  open,
  user,
  onClose,
}) => {
  const [form] = Form.useForm<EditFormValues>();
  const queryClient = useQueryClient();

  const updateUserMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: UserFormValues }) =>
      userApi.updateUser(id, values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
      message.success("Пользователь обновлен");
      onClose();
    },
    onError: (error: unknown) => {
      message.error(getErrorMessage(error));
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: (id: string) => userApi.deleteUser(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
      message.success("Пользователь удален");
      onClose();
    },
    onError: (error: unknown) => {
      message.error(getErrorMessage(error));
    },
  });

  const isPending =
    updateUserMutation.isPending || deleteUserMutation.isPending;

  useEffect(() => {
    if (!user) {
      form.resetFields();
      return;
    }

    form.setFieldsValue({
      id: user.id,
      name: user.name,
      avatar: user.avatar,
    });
  }, [form, user]);

  const handleCancel = useCallback(() => {
    if (isPending) {
      return;
    }

    onClose();
  }, [isPending, onClose]);

  const handleSubmit = useCallback(
    async (values: EditFormValues) => {
      if (!user) {
        return;
      }

      await updateUserMutation.mutateAsync({
        id: user.id,
        values: {
          name: values.name,
          avatar: values.avatar,
        },
      });
    },
    [updateUserMutation, user],
  );

  const handleDelete = useCallback(() => {
    if (!user) {
      return;
    }

    Modal.confirm({
      icon: null,
      title: "Удалить пользователя?",
      content: "Действие нельзя отменить.",
      centered: true,
      okText: "Удалить",
      cancelText: "Отмена",
      okButtonProps: { type: "primary" },
      cancelButtonProps: { type: "primary" },
      onOk: async () => {
        await deleteUserMutation.mutateAsync(user.id);
      },
    });
  }, [deleteUserMutation, user]);

  return (
    <Modal
      centered
      title="Редактирование пользователя"
      open={open}
      onCancel={handleCancel}
      footer={null}
      destroyOnClose
      maskClosable={!isPending}
    >
      <Spin spinning={isPending}>
        <FormBlock>
          <Form<EditFormValues>
            form={form}
            layout="vertical"
            requiredMark={false}
            onFinish={handleSubmit}
            disabled={isPending}
          >
            <Form.Item label="id" name="id">
              <Input disabled />
            </Form.Item>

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

            <Footer>
              <Button
                type="primary"
                onClick={handleDelete}
                disabled={isPending || !user}
                style={footerButtonStyle}
              >
                Удалить
              </Button>

              <RightActions>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={updateUserMutation.isPending}
                  disabled={!user || deleteUserMutation.isPending}
                  style={footerButtonStyle}
                >
                  Сохранить
                </Button>
                <Button
                  type="primary"
                  onClick={handleCancel}
                  disabled={isPending}
                  style={footerButtonStyle}
                >
                  Отмена
                </Button>
              </RightActions>
            </Footer>
          </Form>
        </FormBlock>
      </Spin>
    </Modal>
  );
};
