import React from "react";
import { Alert, Button, Spin } from "antd";
import styled from "styled-components";
import { UserRow } from "@/entities/user";

export type UserRowViewModel = {
  id: string;
  name: string;
  avatar: string;
  createdAtLabel: string;
};

type UsersListWidgetProps = {
  users: UserRowViewModel[];
  isLoading: boolean;
  errorMessage: string | null;
  onOpenEdit: (id: string) => void;
  onOpenCreate: () => void;
};

const Section = styled.section`
  width: 100%;
  padding: 0 0 24px;
`;

const List = styled.div`
  margin-top: 2px;
`;

const LoadingWrap = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
`;

const CreateButtonWrap = styled.div`
  margin-top: 24px;

  .ant-btn {
    height: 32px;
    font-size: 14px;
    padding: 0 16px;
  }
`;

const EmptyText = styled.div`
  padding: 16px 0;
  color: #9a9a9a;
  font-size: 16px;
`;

export const UsersListWidget: React.FC<UsersListWidgetProps> = ({
  users,
  isLoading,
  errorMessage,
  onOpenEdit,
  onOpenCreate,
}) => {
  return (
    <Section>
      {errorMessage ? (
        <Alert type="error" message={errorMessage} showIcon />
      ) : null}

      {isLoading ? (
        <LoadingWrap>
          <Spin size="large" />
        </LoadingWrap>
      ) : (
        <List>
          {users.map((user) => (
            <UserRow
              key={user.id}
              id={user.id}
              name={user.name}
              avatar={user.avatar}
              createdAtLabel={user.createdAtLabel}
              onOpenEdit={onOpenEdit}
            />
          ))}

          {!users.length ? <EmptyText>Пользователей пока нет</EmptyText> : null}
        </List>
      )}

      <CreateButtonWrap>
        <Button type="primary" onClick={onOpenCreate} disabled={isLoading}>
          Создать пользователя
        </Button>
      </CreateButtonWrap>
    </Section>
  );
};
