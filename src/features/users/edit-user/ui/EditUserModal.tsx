import React, { useCallback, useEffect } from "react";
import { Form, message } from "antd";
import {
  User,
  UserFormValues,
  useDeleteUserMutation,
  useUpdateUserMutation,
} from "@/entities/user";
import { getErrorMessage } from "@/shared/lib";
import { FormModal } from "@/shared/ui";
import { showDeleteUserConfirm } from "../lib/showDeleteUserConfirm";
import { EditUserModalFields } from "./EditUserModalFields";

type EditFormValues = UserFormValues & {
  id: string;
};

type EditUserModalProps = {
  open: boolean;
  user: User | null;
  onClose: () => void;
};

export const EditUserModal: React.FC<EditUserModalProps> = ({
  open,
  user,
  onClose,
}) => {
  const [form] = Form.useForm<EditFormValues>();

  const updateUserMutation = useUpdateUserMutation({
    onSuccess: () => {
      message.success("Пользователь обновлен");
      onClose();
    },
    onError: (error: unknown) => {
      message.error(getErrorMessage(error));
    },
  });

  const deleteUserMutation = useDeleteUserMutation({
    onSuccess: () => {
      message.success("Пользователь удален");
      onClose();
    },
    onError: (error: unknown) => {
      message.error(getErrorMessage(error));
    },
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

    showDeleteUserConfirm({
      onConfirm: async () => {
        await deleteUserMutation.mutateAsync(user.id);
      },
    });
  }, [deleteUserMutation, user]);

  return (
    <FormModal<EditFormValues>
      title="Редактирование пользователя"
      open={open}
      isPending={isPending}
      form={form}
      onCancel={handleCancel}
      onFinish={handleSubmit}
      itemSpacing={12}
    >
      <EditUserModalFields
        isPending={isPending}
        hasUser={Boolean(user)}
        isUpdatePending={updateUserMutation.isPending}
        isDeletePending={deleteUserMutation.isPending}
        onDelete={handleDelete}
        onCancel={handleCancel}
      />
    </FormModal>
  );
};
