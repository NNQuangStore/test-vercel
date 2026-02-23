import React, { forwardRef, useImperativeHandle, useRef, useState } from 'react'
import Modal from '@/components/Modal';
import Button from '@/components/Button';
import Input from '@/components/Input';
import PhoneInput from '@/components/Input/PhoneInput';
import Switch from '@/components/Switch';
import { Form, message, Spin } from 'antd';
import { useGetCallerIdConfig } from '../services/getCallerIdConfig';
import { useUpdateCallerIdConfig } from '../services/updateCallerIdConfig';

interface IFormValues {
    enabled: boolean;
    stationNumber: string;
    receivedPhoneNumber: string;
    forwardPhoneNumber: string;
}

type Ref = {
    open: (shopId: string) => Promise<IFormValues | null>;
};

export const useSettingCallerIdModalRef = () => useRef<Ref>(null);
const SettingCallerIdModal = forwardRef<Ref>((_, ref) => {
    const [visible, setVisible] = useState(false);
    const [shopId, setShopId] = useState<string | null>(null);
    const callBackRef = useRef<((data: IFormValues | null) => void) | null>(null);
    const [form] = Form.useForm();

    const updateHooks = useUpdateCallerIdConfig();
    const getCallerIdHooks = useGetCallerIdConfig();

    const handleClose = () => {
        setVisible(false);
        form.resetFields();
        setShopId(null);
        callBackRef.current?.(null);
    };

    const handleOk = async (values: IFormValues) => {
        try {
            const result = await updateHooks.call({ ...values, shopId: shopId || '' });
            if (result) {
                callBackRef.current?.(result);
                message.success('Update caller id config successfully');
                handleClose();
            }
        } catch (error) {
            message.error('Update caller id config failed');
        }
    };

    useImperativeHandle(ref, () => ({
        open: async (shopId: string) => {
            setVisible(true);
            setShopId(shopId);
            const result = await getCallerIdHooks.call({ shopId: shopId });
            if (result) {
                form.setFieldsValue(result);
            }
            return new Promise<IFormValues | null>((resolve) => {
                callBackRef.current = resolve;
            });
        }
    }));

    return (
        <Modal open={visible} destroyOnClose={true} width={540} onClose={handleClose}>
            <Spin spinning={getCallerIdHooks.pending || updateHooks.pending}>
                <Form form={form} className="flex flex-col gap-6" onFinish={handleOk}>
                    <div className="flex flex-col gap-6">
                        <div className="text-text-5 font-medium text-2xl">Caller ID</div>

                        <div className="flex flex-col gap-4">
                            <Form.Item name="enabled" valuePropName="value" initialValue={false} noStyle>
                                <Switch
                                    labelOn="Caller ID Booking"
                                    labelOff="Caller ID Booking"
                                />
                            </Form.Item>

                            <div className="flex flex-col gap-4">
                                <Input
                                    name="stationNumber"
                                    label="Station Number"
                                    placeholder="Please enter"
                                    rules={[{ required: true, message: 'Please enter' }]}
                                />

                                <PhoneInput
                                    name="receivedPhoneNumber"
                                    label="Received phone number"
                                    placeholder="(000) 000-0000"
                                />

                                <PhoneInput
                                    name="forwardPhoneNumber"
                                    label="Forward phone number"
                                    placeholder="(000) 000-0000"
                                />
                            </div>
                        </div>
                    </div>

                    <div className='flex gap-4 align-self-stretch'>
                        <div className='w-full'>
                            <Button fullWidth onClick={handleClose} disabled={updateHooks.pending}>Close</Button>
                        </div>
                        <div className='w-full'>
                            <Button primary fullWidth onClick={() => form.submit()} disabled={updateHooks.pending}>OK</Button>
                        </div>
                    </div>
                </Form>
            </Spin>
        </Modal>
    )
})

SettingCallerIdModal.displayName = 'SettingCallerIdModal';
export default SettingCallerIdModal
