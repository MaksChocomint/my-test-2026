import React, { memo, useCallback } from "react";
import { Avatar } from "antd";
import styled from "styled-components";
import { UI_COLORS } from "@/shared/styles";

type UserRowProps = {
  id: string;
  name: string;
  avatar: string;
  createdAtLabel: string;
  onOpenEdit: (id: string) => void;
};

const RowButton = styled.button`
  width: 100%;
  border: none;
  border-bottom: 1px solid ${UI_COLORS.rowBorder};
  background: transparent;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 12px 2px;
  border-radius: 4px;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: rgba(0, 0, 0, 0.015);
  }

  &:focus {
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid rgba(32, 88, 144, 0.35);
    outline-offset: 1px;
  }
`;

const UserName = styled.div`
  font-size: 16px;
  line-height: 1.25;
  font-weight: 600;
  color: #1f1f1f;
`;

const MetaText = styled.div`
  margin-top: 4px;
  font-size: 16px;
  line-height: 1.25;
  color: ${UI_COLORS.secondaryText};
`;

const AvatarHolder = styled.div`
  flex: 0 0 auto;
  padding-top: 2px;
`;

const UserInfo = styled.div`
  min-width: 0;
`;

const UserRowComponent: React.FC<UserRowProps> = ({
  id,
  name,
  avatar,
  createdAtLabel,
  onOpenEdit,
}) => {
  const handleOpen = useCallback(() => {
    onOpenEdit(id);
  }, [id, onOpenEdit]);

  return (
    <RowButton type="button" onClick={handleOpen}>
      <AvatarHolder>
        <Avatar size={32} src={avatar} />
      </AvatarHolder>
      <UserInfo>
        <UserName>{name || "${name}"}</UserName>
        <MetaText>Зарегистрирован {createdAtLabel}</MetaText>
      </UserInfo>
    </RowButton>
  );
};

export const UserRow = memo(UserRowComponent);
