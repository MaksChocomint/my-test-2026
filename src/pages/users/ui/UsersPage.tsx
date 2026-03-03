import React, { useCallback, useMemo, useState } from "react";
import dayjs from "dayjs";
import styled from "styled-components";
import { User, useUsersQuery } from "@/entities/user";
import { UsersListWidget, UserRowViewModel } from "@/widgets/users-list";
import { CreateUserModal } from "@/features/users/create-user";
import { EditUserModal } from "@/features/users/edit-user";
import { LogoutButton } from "@/features/auth/logout";
import { getErrorMessage } from "@/shared/lib";

const PageContainer = styled.main`
  width: 100%;
  max-width: 980px;
  margin: 0 auto;
  padding: 18px 24px 28px;
`;

const Header = styled.header`
  display: flex;
  justify-content: flex-end;
  padding: 0;
  margin-bottom: 8px;

  .ant-btn {
    height: 32px;
    min-width: 86px;
    padding: 0 12px;
    font-size: 14px;
  }
`;

export const UsersPage: React.FC = () => {
  const { data, isLoading, isError, error } = useUsersQuery();
  const [isCreateOpen, setCreateOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  const users = data || [];

  const userRows = useMemo<UserRowViewModel[]>(() => {
    return users.map((user) => ({
      id: user.id,
      name: user.name,
      avatar: user.avatar,
      createdAtLabel: dayjs(user.createdAt).format("DD.MM.YYYY HH:mm"),
    }));
  }, [users]);

  const selectedUser = useMemo<User | null>(() => {
    if (!selectedUserId) {
      return null;
    }

    return users.find((user) => user.id === selectedUserId) || null;
  }, [selectedUserId, users]);

  const openCreateModal = useCallback(() => {
    setCreateOpen(true);
  }, []);

  const closeCreateModal = useCallback(() => {
    setCreateOpen(false);
  }, []);

  const openEditModal = useCallback((id: string) => {
    setSelectedUserId(id);
  }, []);

  const closeEditModal = useCallback(() => {
    setSelectedUserId(null);
  }, []);

  const errorMessage = isError ? getErrorMessage(error) : null;

  return (
    <PageContainer>
      <Header>
        <LogoutButton disabled={isLoading} />
      </Header>

      <UsersListWidget
        users={userRows}
        isLoading={isLoading}
        errorMessage={errorMessage}
        onOpenCreate={openCreateModal}
        onOpenEdit={openEditModal}
      />

      <CreateUserModal open={isCreateOpen} onClose={closeCreateModal} />

      <EditUserModal
        open={Boolean(selectedUser)}
        user={selectedUser}
        onClose={closeEditModal}
      />
    </PageContainer>
  );
};
