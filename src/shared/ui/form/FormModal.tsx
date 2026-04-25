import React from "react";
import { Form, Modal, Spin } from "antd";
import type { FormInstance } from "antd/es/form";
import styled from "styled-components";

type FormModalProps<T extends object> = {
  title: string;
  open: boolean;
  isPending: boolean;
  form: FormInstance<T>;
  onCancel: () => void;
  onFinish: (values: T) => Promise<void>;
  itemSpacing: number;
  children: React.ReactNode;
};

const FormBlock = styled.div<{ $itemSpacing: number }>`
  .ant-form .ant-form-item {
    margin-bottom: ${({ $itemSpacing }) => `${$itemSpacing}px`};
  }

  .ant-form .ant-form-item-label > label {
    font-size: 16px;
    font-weight: 500;
  }
`;

export function FormModal<T extends object>({
  title,
  open,
  isPending,
  form,
  onCancel,
  onFinish,
  itemSpacing,
  children,
}: FormModalProps<T>) {
  return (
    <Modal
      centered
      title={title}
      open={open}
      onCancel={onCancel}
      footer={null}
      destroyOnClose
      maskClosable={!isPending}
    >
      <Spin spinning={isPending}>
        <FormBlock $itemSpacing={itemSpacing}>
          <Form<T>
            form={form}
            layout="vertical"
            requiredMark={false}
            onFinish={onFinish}
            disabled={isPending}
          >
            {children}
          </Form>
        </FormBlock>
      </Spin>
    </Modal>
  );
}
