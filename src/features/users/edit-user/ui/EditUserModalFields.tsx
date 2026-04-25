import React from "react";
import { Form, Input } from "antd";
import styled from "styled-components";
import { UserFormFields } from "@/entities/user";
import { PrimaryActionButton } from "@/shared/ui";

type EditUserModalFieldsProps = {
  isPending: boolean;
  hasUser: boolean;
  isUpdatePending: boolean;
  isDeletePending: boolean;
  onDelete: () => void;
  onCancel: () => void;
};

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

export const EditUserModalFields: React.FC<EditUserModalFieldsProps> = ({
  isPending,
  hasUser,
  isUpdatePending,
  isDeletePending,
  onDelete,
  onCancel,
}) => {
  return (
    <>
      <Form.Item label="id" name="id">
        <Input disabled />
      </Form.Item>

      <UserFormFields />

      <Footer>
        <PrimaryActionButton
          type="primary"
          onClick={onDelete}
          disabled={isPending || !hasUser}
        >
          Удалить
        </PrimaryActionButton>

        <RightActions>
          <PrimaryActionButton
            type="primary"
            htmlType="submit"
            loading={isUpdatePending}
            disabled={!hasUser || isDeletePending}
          >
            Сохранить
          </PrimaryActionButton>
          <PrimaryActionButton
            type="primary"
            onClick={onCancel}
            disabled={isPending}
          >
            Отмена
          </PrimaryActionButton>
        </RightActions>
      </Footer>
    </>
  );
};
