import React, { useCallback, useEffect } from 'react';
import { Button, Form, Input, Modal, Spin, message } from 'antd';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import styled from 'styled-components';
import { userApi, User, UserFormValues, USERS_QUERY_KEY } from '@/entities/user';
import { getErrorMessage } from '@/shared/lib';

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

const footerButtonStyle = { height: 32, minWidth: 86, fontSize: 14, paddingInline: 16 };

export const EditUserModal: React.FC<EditUserModalProps> = ({ open, user, onClose }) => {
  const [form] = Form.useForm<EditFormValues>();
  const queryClient = useQueryClient();

  const updateUserMutation = useMutation({
    mutationFn: ({ id, values }: { id: string; values: UserFormValues }) => userApi.updateUser(id, values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
      message.success('\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c \u043e\u0431\u043d\u043e\u0432\u043b\u0435\u043d');
      onClose();
    },
    onError: (error: unknown) => {
      message.error(getErrorMessage(error));
    }
  });

  const deleteUserMutation = useMutation({
    mutationFn: (id: string) => userApi.deleteUser(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: USERS_QUERY_KEY });
      message.success('\u041f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044c \u0443\u0434\u0430\u043b\u0435\u043d');
      onClose();
    },
    onError: (error: unknown) => {
      message.error(getErrorMessage(error));
    }
  });

  const isPending = updateUserMutation.isPending || deleteUserMutation.isPending;

  useEffect(() => {
    if (!user) {
      form.resetFields();
      return;
    }

    form.setFieldsValue({
      id: user.id,
      name: user.name,
      avatar: user.avatar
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
          avatar: values.avatar
        }
      });
    },
    [updateUserMutation, user]
  );

  const handleDelete = useCallback(() => {
    if (!user) {
      return;
    }

    Modal.confirm({
      icon: null,
      title: '\u0423\u0434\u0430\u043b\u0438\u0442\u044c \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f?',
      content: '\u0414\u0435\u0439\u0441\u0442\u0432\u0438\u0435 \u043d\u0435\u043b\u044c\u0437\u044f \u043e\u0442\u043c\u0435\u043d\u0438\u0442\u044c.',
      centered: true,
      okText: '\u0423\u0434\u0430\u043b\u0438\u0442\u044c',
      cancelText: '\u041e\u0442\u043c\u0435\u043d\u0430',
      okButtonProps: { type: 'primary' },
      cancelButtonProps: { type: 'primary' },
      onOk: async () => {
        await deleteUserMutation.mutateAsync(user.id);
      }
    });
  }, [deleteUserMutation, user]);

  return (
    <Modal
      centered
      title={'\u0420\u0435\u0434\u0430\u043a\u0442\u0438\u0440\u043e\u0432\u0430\u043d\u0438\u0435 \u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u0435\u043b\u044f'}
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
              label={'\u0418\u043c\u044f'}
              name="name"
              rules={[{ required: true, message: '\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0438\u043c\u044f' }]}
              validateTrigger="onSubmit"
            >
              <Input />
            </Form.Item>

            <Form.Item
              label={'\u0421\u0441\u044b\u043b\u043a\u0430 \u043d\u0430 \u0430\u0432\u0430\u0442\u0430\u0440\u043a\u0443'}
              name="avatar"
              rules={[
                {
                  required: true,
                  message:
                    '\u0412\u0432\u0435\u0434\u0438\u0442\u0435 \u0441\u0441\u044b\u043b\u043a\u0443 \u043d\u0430 \u0430\u0432\u0430\u0442\u0430\u0440\u043a\u0443'
                }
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
                {'\u0423\u0434\u0430\u043b\u0438\u0442\u044c'}
              </Button>

              <RightActions>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={updateUserMutation.isPending}
                  disabled={!user || deleteUserMutation.isPending}
                  style={footerButtonStyle}
                >
                  {'\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c'}
                </Button>
                <Button type="primary" onClick={handleCancel} disabled={isPending} style={footerButtonStyle}>
                  {'\u041e\u0442\u043c\u0435\u043d\u0430'}
                </Button>
              </RightActions>
            </Footer>
          </Form>
        </FormBlock>
      </Spin>
    </Modal>
  );
};
