import Button from "@/components/Button";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import { Form, Spin } from "antd";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { IApiGetAllAccountParams } from "../services/getAllAccount";
import { useGetPriceSmsByAccount } from "../services/getPriceSmsByAccount";
import { useUpdateAccountPriceSMS } from "../services/updateAccountPriceSMS";
import { IUITableAccountItem } from "./TableAccount";
import CurrencyInput from "@/components/Input/CurrencyInput";

type Ref = {
    open: (accountId: number, uiData: IUITableAccountItem) => void;
    close: () => void;
};

type IFormValues = {
    accountId: number;
    ownerName: string;
    priceSms: number;
};

export const usePriceSmsModalRef = () => useRef<Ref>(null);
interface PriceSmsModalProps {
    params: IApiGetAllAccountParams;
}

const PriceSmsModal = forwardRef<Ref, PriceSmsModalProps>(({ }, ref) => {
    const updatePrice = useUpdateAccountPriceSMS();
    const [accountId, setAccountId] = useState<number | null>(null);
    const [form] = Form.useForm();
    const { isLoading } = useGetPriceSmsByAccount(accountId, form);
    const handleClose = () => setAccountId(null);

    const handleFinish = async (values: IFormValues) => {
        if (!values.accountId) return;
        try {
            await updatePrice.call({
                accountId: values.accountId,
                priceSms: values.priceSms || 0,
            });
            handleClose();
        } catch (error) {
            console.log('error', error);
        }
    };

    useImperativeHandle(ref, () => ({
        open: (_accountId, uiData) => {
            setAccountId(_accountId);
            form.setFieldsValue({
                ownerName: uiData.ownerName,
                accountId: _accountId,
            });
        },
        close: handleClose
    }));

    return (
        <Modal open={!!accountId} destroyOnClose={true} width={510} onClose={handleClose} loading={isLoading}>
            <Spin spinning={updatePrice.pending}>
                <Form form={form} className="flex flex-col gap-8" onFinish={handleFinish}>
                    <div className="flex flex-col gap-6 ">
                        <div className="text-text-5 font-medium text-2xl">Reset Tyra Dhillon accounts Password?</div>
                        <div className="flex flex-col gap-4">
                            <Form.Item noStyle name={'accountId'}><input type="hidden" /></Form.Item>
                            <Input disabled name={'ownerName'} label="Agent Name" />
                            <CurrencyInput decimal3 name={'priceSms'} label="Price SMS" placeholder="0.02" />
                        </div>
                    </div>
                    <div>
                        <Button disabled={updatePrice.pending} primary fullWidth onClick={() => form.submit()}>Update</Button>
                    </div>
                </Form>
            </Spin>
        </Modal>
    )
});
PriceSmsModal.displayName = 'AccountPriceSmsModal';
export default PriceSmsModal;
