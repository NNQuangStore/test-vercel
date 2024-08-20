import React, { useImperativeHandle, forwardRef, useState } from 'react';
import { Modal as ModalAntd } from "antd";
import IconForModal from '../icons';
import Button from '../../Button';

export interface ConfirmModalProps {
    title?: string;
    subTitle?: string;
    cancelText?: string;
    okText?: string;
    onConfirm?: () => void;
    onCancel?: () => void;
}

export interface ConfirmModalHandle {
    openModal: (config: ConfirmModalProps) => void;
    closeModal: () => void;
}

const ConfirmModal: React.ForwardRefRenderFunction<ConfirmModalHandle, {}> = (props, ref) => {
    const [open, setOpen] = useState(false);
    const [config, setConfig] = useState<ConfirmModalProps>({});

    useImperativeHandle(ref, () => ({
        openModal: (modalConfig: ConfirmModalProps) => {
            setConfig(modalConfig);
            setOpen(true);
        },
        closeModal: () => {
            setOpen(false);
        }
    }));

    const handleCancel = () => {
        setOpen(false);
        config.onCancel && config.onCancel();
    };

    const handleConfirm = () => {
        config.onConfirm && config.onConfirm();
        setOpen(false);
    };

    return (
        <ModalAntd
            open={open}
            centered
            onCancel={handleCancel}
            title={null}
            footer={null}
            closable={false}
            width={510}
            className="antd-modal-custom"
            styles={{ content: { padding: 24, borderRadius: 5 } }}
        >
            <div className='flex flex-col gap-4'>
                <div className='flex justify-center'>
                    <IconForModal type='warning' />
                </div>
                <div className='flex flex-col gap-8'>
                    <div className='flex flex-col gap-2'>
                        <div className='text-text-5 text-center font-medium text-xl w-full'>{config.title}</div>
                        <div className='text-text-4 text-center w-full'>{config.subTitle}</div>
                    </div>
                    <div className='flex gap-6'>
                        <div className='w-full'>
                            <Button fullWidth onClick={handleCancel}>{config.cancelText}</Button>
                        </div>
                        <div className='w-full'>
                            <Button fullWidth primary onClick={handleConfirm}>{config.okText}</Button>
                        </div>
                    </div>
                </div>
            </div>
        </ModalAntd>
    );
}

export default forwardRef(ConfirmModal);
