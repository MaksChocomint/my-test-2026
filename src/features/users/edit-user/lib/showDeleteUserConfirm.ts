import { Modal } from "antd";

type ShowDeleteUserConfirmParams = {
  onConfirm: () => Promise<void>;
};

export const showDeleteUserConfirm = ({
  onConfirm,
}: ShowDeleteUserConfirmParams) => {
  Modal.confirm({
    icon: null,
    title: "Удалить пользователя?",
    content: "Действие нельзя отменить.",
    centered: true,
    okText: "Удалить",
    cancelText: "Отмена",
    okButtonProps: { type: "primary" },
    cancelButtonProps: { type: "primary" },
    onOk: onConfirm,
  });
};
