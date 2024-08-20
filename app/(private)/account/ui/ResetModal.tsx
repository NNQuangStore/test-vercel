import { FC } from "react";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import PasswordInput from "@/components/Input/PasswordInput";

interface ResetModalProps {
    open: boolean;
    onClose: () => void;
}

const ResetModal: FC<ResetModalProps> = ({ open, onClose }) => {

    const handleReset = () => {
        onClose()
    }

    return (
        <Modal open={open} destroyOnClose={true} width={510} onClose={onClose}>
            <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-6 ">
                    <div className="text-text-5 font-medium text-2xl">Reset Tyra Dhillon accounts Password?</div>
                    <div className="flex flex-col gap-4">
                        <PasswordInput label="New Password" placeholder="123456789" />
                        <PasswordInput label="Confirm New Password" placeholder="123456789" />
                    </div>
                </div>
                <div>
                    <Button primary fullWidth onClick={handleReset}>Reset</Button>
                </div>
            </div>
        </Modal>
    )
}
export default ResetModal