import Button from "@/components/Button";
import useConfirmModal from "@/components/Modal/ConfirmModal/useConfirmModal";

const DeleteButton = () => {
  const [modalRef, modalContext] = useConfirmModal();

  const onClick = () => {
    modalRef.current?.openModal({
      title: "Delete selected customer?",
      subTitle: "You can’t restore this file",
      okText: "Delete",
      cancelText: "Cancel",
      onConfirm: () => {
        console.log("delete");
      },
      onCancel: () => {
        console.log("Cancel");
      },
    });
  };
  return (
    <div>
      <Button onClick={onClick} icon="deleteGray" outline>
        Choose to Delete
      </Button>
      {modalContext}
    </div>
  );
};

export default DeleteButton;
