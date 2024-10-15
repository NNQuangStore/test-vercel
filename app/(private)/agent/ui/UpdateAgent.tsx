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
import { IAgentListItemData, IApiGetAllAgentParams } from "../services/getAllAgent";
import { useUpdateAgent } from "../services/updateAgent";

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
    params?: IApiGetAllAgentParams;
    agents?: IAgentListItemData[];
};
export const useUpdateAgentRef = () => useRef<Ref>(null);
const UpdateAgent = forwardRef<Ref, Props>(({ params, agents = [] }, ref) => {
    const [agentId, setAgentId] = useState<number | null>(null);
    const [enableChangePassword, setEnableChangePassword] = useState(false);
    const [form] = Form.useForm();

    const agentDetail = useMemo(() => agents?.find(o => o.id === agentId), [agentId, agents]);

    const updateAccount = useUpdateAgent(params);

    const handleClose = () => {
        form.resetFields();
        setAgentId(null);
        setEnableChangePassword(false);
    };

    const handleFinish = async (values: IFormValues) => {
        if (!agentDetail) return;
        try {
            await updateAccount.call({
                ...agentDetail,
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
        open: (_agentId) => {
            const detail = agents?.find(o => o.id === _agentId);
            if (!detail) return;
            const { firstName, lastName, email, phone, address, city, state, zipCode, } = detail;
            form.setFieldsValue({ firstName, lastName, email, phone, address, city, state, zipCode });
            setAgentId(_agentId);
        },
        close: handleClose
    }));

    if (!agentDetail) return null;

    return (
        <Modal open={!!agentId} destroyOnClose={true} width={900} onClose={handleClose}>
            <Spin spinning={updateAccount.pending}>
                <Form form={form} onFinish={handleFinish} className="flex flex-col gap-8">
                    <div className="flex flex-col gap-6 ">
                        <div className="text-text-5 font-medium text-2xl">Edit Agent</div>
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
UpdateAgent.displayName = 'UpdateAgentRef';
export default UpdateAgent;
