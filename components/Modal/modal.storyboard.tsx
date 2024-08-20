'use client'
import Button from "../Button";
import useConfirmModal from "./ConfirmModal/useConfirmModal";

const ModalStoryBoard = () => {
    const [modalRef, modalContext] = useConfirmModal();

    const onClick  =()=>{
        // will open modal and set this config into
        modalRef.current?.openModal({
            title: 'Are you sure you want to delete this task?',
            subTitle: 'Some descriptions',
            okText: 'Yes',
            cancelText: 'No',
            onConfirm: () => {
                console.log('OK');
            },
            onCancel: () => {
                console.log('Cancel');
            }
        });
    }

    return (
        <div>
            <Button onClick={onClick}>Confirm</Button>
            {modalContext}
        </div>
    )
}

export default ModalStoryBoard