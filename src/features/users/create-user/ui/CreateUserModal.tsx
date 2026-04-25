import React, { useCallback } from "react";
import { Form, message } from "antd";
import styled from "styled-components";
import {
  UserFormFields,
  UserFormValues,
  useCreateUserMutation,
} from "@/entities/user";
import { getErrorMessage } from "@/shared/lib";
import { FormModal, PrimaryActionButton } from "@/shared/ui";

type CreateUserModalProps = {
  open: boolean;
  onClose: () => void;
};

const FooterActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 6px;
`;

export const CreateUserModal: React.FC<CreateUserModalProps> = ({
  open,
  onClose,
}) => {
  const [form] = Form.useForm<UserFormValues>();

  const createUserMutation = useCreateUserMutation({
    onSuccess: () => {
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
    <FormModal<UserFormValues>
      title="Создание пользователя"
      open={open}
      isPending={isPending}
      form={form}
      onCancel={handleCancel}
      onFinish={handleSubmit}
      itemSpacing={16}
    >
      <UserFormFields />

      <FooterActions>
        <PrimaryActionButton type="primary" htmlType="submit" loading={isPending}>
          Создать
        </PrimaryActionButton>
        <PrimaryActionButton
          type="primary"
          onClick={handleCancel}
          disabled={isPending}
        >
          Отмена
        </PrimaryActionButton>
      </FooterActions>
    </FormModal>
  );
};
