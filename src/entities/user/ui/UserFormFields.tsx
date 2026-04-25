import React from "react";
import { Form, Input } from "antd";

export const UserFormFields: React.FC = () => {
  return (
    <>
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
    </>
  );
};
