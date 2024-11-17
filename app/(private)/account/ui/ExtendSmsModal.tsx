import Button from "@/components/Button";
import Input from "@/components/Input";
import InputArea from "@/components/Input/Area";
import CurrencyInput from "@/components/Input/CurrencyInput";
import Modal from "@/components/Modal";
import Switch from "@/components/Switch";
import { Form, Spin } from "antd";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { useExtendAccountSMS } from "../services/extendAccountSMS";
import { IApiGetAllAccountParams } from "../services/getAllAccount";
import { IUITableAccountItem } from "./TableAccount";

type Ref = {
    open: (accountId: number, uiData: IUITableAccountItem) => void;
    close: () => void;
};

type IFormValues = {
    accountId: number;
    ownerName: string;
    note: string;
    balance: number;
    charge: boolean;
};

export const useExtendSMSModalRef = () => useRef<Ref>(null);
interface ExtendSMSModalProps {
    params: IApiGetAllAccountParams;
}

const ExtendSMSModal = forwardRef<Ref, ExtendSMSModalProps>(({ }, ref) => {
    const update = useExtendAccountSMS();
    const [form] = Form.useForm();
    const [open, setOpen] = useState(false);
    const handleClose = () => setOpen(false);

    const handleFinish = async (values: IFormValues) => {
        if (!values.accountId) return;
        try {
            await update.call({ accountId: values.accountId, balance: values.balance || 0, charge: values.charge || false, note: values.note || '' });
            handleClose();
        } catch (error) {
            console.log('error', error);
        }
    };

    useImperativeHandle(ref, () => ({
        open: (_accountId, uiData) => {
            form.resetFields();
            setOpen(true);
            form.setFieldsValue({
                ownerName: uiData.ownerName,
                accountId: _accountId,
            });
        },
        close: handleClose
    }));

    return (
        <Modal open={!!open} destroyOnClose={true} width={510} onClose={handleClose}>
            <Spin spinning={update.pending}>
                <Form form={form} className="flex flex-col gap-8" onFinish={handleFinish}>
                    <div className="flex flex-col gap-6 ">
                        <div className="text-text-5 font-medium text-2xl">EXTEND SMS</div>
                        <div className="flex flex-col gap-4">
                            <Form.Item noStyle name={'accountId'}><input type="hidden" /></Form.Item>
                            <Input disabled name={'ownerName'} label="Agent Name" />
                            <InputArea
                                name={'note'}
                                label="Note"
                                placeholder="Note"
                            />
                            <CurrencyInput decimal3 name={'balance'} label="Balance" placeholder="0.02" />
                            <Form.Item label="Charge" name={'charge'}>
                                <Switch />
                            </Form.Item>
                        </div>
                    </div>
                    <div>
                        <Button disabled={update.pending} primary fullWidth onClick={() => form.submit()}>Update</Button>
                    </div>
                </Form>
            </Spin>
        </Modal>
    )
});
ExtendSMSModal.displayName = 'AccountExtendSMSModal';
export default ExtendSMSModal;
