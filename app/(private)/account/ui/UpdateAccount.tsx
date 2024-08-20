'use client'
import Button from "@/components/Button";
import CheckBox from "@/components/CheckBox";
import Input from "@/components/Input";
import PasswordInput from "@/components/Input/PasswordInput";
import PhoneInput from "@/components/Input/PhoneInput";
import Modal from "@/components/Modal";
import { Form, Spin } from "antd";
import { flatten } from "lodash";
import { forwardRef, useImperativeHandle, useMemo, useRef, useState } from "react";
import { IAccountListItemData, IApiGetAllAccountParams } from "../services/getAllAccount";
import { useUpdateAccount } from "../services/updateAccount";

export interface IFormValues {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    password: string;
    confirmPassword: string;
}

type Ref = {
    open: (accountId: number) => void;
    close: () => void;
};
type Props = {
    params?: IApiGetAllAccountParams;
    accounts?: IAccountListItemData[];
};
export const useUpdateAccountRef = () => useRef<Ref>(null);
const UpdateAccount = forwardRef<Ref, Props>(({ params, accounts = [] }, ref) => {
    const [accountId, setAccountId] = useState<number | null>(null);
    const [enableChangePassword, setEnableChangePassword] = useState(false);
    const [form] = Form.useForm();

    const accountDetail = useMemo(() => accounts?.find(o => o.id === accountId), [accountId, accounts]);

    const updateAccount = useUpdateAccount(params);

    const handleClose = () => {
        form.resetFields();
        setAccountId(null);
        setEnableChangePassword(false);
    };

    const handleFinish = async (values: IFormValues) => {
        if (!accountDetail) return;
        try {
            await updateAccount.call({
                ...accountDetail,
                address: values.address,
                city: values.city,
                email: values.email,
                firstName: values.firstName,
                lastName: values.lastName,
                password: values.password,
                phone: values.phone,
                state: values.state,
                zipCode: values.zipCode,
            });
            handleClose();
        } catch (error) { }
    };

    useImperativeHandle(ref, () => ({
        open: (_accountId) => {
            const detail = accounts?.find(o => o.id === _accountId);
            if (!detail) return;
            const { firstName, lastName, email, phone, address, city, state, zipCode, } = detail;
            form.setFieldsValue({ firstName, lastName, email, phone, address, city, state, zipCode });
            setAccountId(_accountId);
        },
        close: handleClose
    }));

    if (!accountDetail) return null;

    return (
        <Modal open={!!accountId} destroyOnClose={true} width={900} onClose={handleClose}>
            <Spin spinning={updateAccount.pending}>
                <Form form={form} onFinish={handleFinish} className="flex flex-col gap-8">
                    <div className="flex flex-col gap-6 ">
                        <div className="text-text-5 font-medium text-2xl">Edit Account</div>
                        <div className="flex flex-col gap-4">
                            <p className="text-text-4 font-semibold text-lg">INFORMATION</p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="col-span-2 sm:col-span-1">
                                    <Input name={'firstName'} label="First Name" placeholder="Please enter" required requiredMessage="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <Input name={'lastName'} label="Last Name" placeholder="Please enter" required requiredMessage="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <Input name={'email'} label="Email" placeholder="Please enter" required requiredMessage="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <PhoneInput name={'phone'} label="Phone" placeholder="(***) ***-****" required requiredMessage="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <Input name={'address'} label="Address" placeholder="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <Input name={'city'} label="City" placeholder="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <Input name={'state'} label="State" placeholder="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <Input name={'zipCode'} label="Zip Code" placeholder="Please enter" />
                                </div>
                            </div>

                        </div>
                        <div className="flex flex-col gap-4">
                            <button type="button" className="inline-flex items-center gap-2" onClick={() => setEnableChangePassword(!enableChangePassword)}>
                                <CheckBox checked={enableChangePassword} />
                                <p className="text-text-4 font-semibold text-lg">CHANGE PASSWORD</p>
                            </button>
                            {enableChangePassword &&
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="col-span-2 sm:col-span-1">
                                        <PasswordInput name={'password'} label="Password" placeholder="Please enter" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <Form.Item noStyle shouldUpdate>
                                            {({ getFieldValue, getFieldsError }) => {
                                                const password: string = getFieldValue('password');


                                                return (
                                                    <PasswordInput name={'confirmPassword'} rules={[{
                                                        validator(_, value: string, callback) {
                                                            if (password?.trim() !== value.trim()) callback('Not match');
                                                            return callback();
                                                        },
                                                    }]} label="Retype Password" placeholder="Please enter" />
                                                );
                                            }}
                                        </Form.Item>

                                    </div>
                                </div>}
                        </div>
                    </div>
                    <div>
                        <Form.Item noStyle shouldUpdate>
                            {({ getFieldsError }) => {
                                const errors = getFieldsError();
                                const error = flatten(errors.map(o => o.errors))?.length;
                                return <Button disabled={updateAccount.pending || error > 0} primary fullWidth onClick={() => form.submit()}>Done</Button>
                            }}
                        </Form.Item>
                    </div>
                </Form>
            </Spin>
        </Modal>
    )
});
UpdateAccount.displayName = 'UpdateAccountRef';
export default UpdateAccount;
