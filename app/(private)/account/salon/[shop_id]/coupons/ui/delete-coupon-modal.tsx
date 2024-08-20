import React from "react";
import { Modal } from "antd";
import { ExclamationOutlined } from "@ant-design/icons";
import Button from "@/components/Button";

interface DeleteCouponModalProps {
  visible: boolean;
  onCancel: () => void;
  onDelete: () => void;
}

const DeleteCouponModal: React.FC<DeleteCouponModalProps> = ({
  visible,
  onCancel,
  onDelete,
}) => {
  return (
    <Modal
      visible={visible}
      onCancel={onCancel}
      footer={null}
      centered
      closable={false}
      width={500}
      bodyStyle={{ padding: "0px" }}
    >
      <div className="text-center">
        <ExclamationOutlined className="!text-error-1 !bg-error-5 text-4xl rounded-full p-8" />
        <h2 className="text-xl text-text-5 font-semibold mt-4">
          Delete selected coupons?
        </h2>
        <p className="text-text-4 mt-2 ">You can’t restore this file</p>
        <div className="flex justify-center space-x-4 mt-6">
          <div className="flex flex-1">
            <Button neutral onClick={onCancel} fullWidth>
              Cancel
            </Button>
          </div>
          <div className="flex flex-1">
            <Button primary onClick={onDelete} fullWidth>
              Delete
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteCouponModal;
