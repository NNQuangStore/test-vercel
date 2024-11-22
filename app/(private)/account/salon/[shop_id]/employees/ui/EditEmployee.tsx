"use client";
import Button from "@/components/Button";
import Input from "@/components/Input";
import PhoneInput from "@/components/Input/PhoneInput";
import Modal from "@/components/Modal";
import RadioInput from "@/components/RadioGroup/RadioInput";
import Select from "@/components/Select";
import { Form, Spin } from "antd";
import { flatten } from "lodash";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import CheckBoxForm from "@/components/CheckBox/CheckBoxForm";
import { IStaffDetailResData, useTriggerDetailStaff } from "../services/triggerDetailStaff";
import { IApiUpdateStaffBodyData, useUpdateStaff } from "../services/updateStaff";

export interface IFormValues {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    positionName: string;
    gender: number;
    receiveSms: boolean;
}
type Props = {
    shopId?: string;
};
type Ref = {
    open: (staffId: string | number) => void;
};
const mappingFieldsValue = (res: IStaffDetailResData) => ({
    id: res.id,
    firstName: res.firstName,
    lastName: res.lastName,
    email: res.email,
    phone: res.phone,
    positionName: res.positionName,
    gender: res.gender || 0,
    receiveSms: res.isReceiveSms,
});
export const useEditEmployeeRef = () => useRef<Ref>(null);
const EditEmployee = forwardRef<Ref, Props>(({ shopId = '' }, ref) => {
    const [form] = Form.useForm();
    const updateHooks = useUpdateStaff(shopId);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const detailStaff = useTriggerDetailStaff(shopId, { form, mappingFieldsValue });

    const showModal = () => {
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const handleFinish = async (values: IFormValues) => {
        const data: IApiUpdateStaffBodyData = {
            id: values.id,
            gender: values.gender,
            email: values.email,
            firstName: values.firstName,
            lastName: values.lastName,
            phone: values.phone,
            positionName: values.positionName,
            receiveSms: values.receiveSms,
        };
        try {
            await updateHooks.call(data);
            setIsModalOpen(false);
        } catch (error) { }
    };
    useImperativeHandle(ref, () => ({
        open: (staffId: string | number) => {
            detailStaff.call(staffId);
            showModal();
        },
    }))
    return (
        <Modal open={isModalOpen} destroyOnClose={true} width={900} onClose={handleCancel}>
            <Spin spinning={updateHooks.pending}>
                <Form form={form} onFinish={handleFinish} initialValues={{
                    positionName: 'Technician',
                    gender: 0,
                    receiveSms: false,
                }} className="flex flex-col gap-8">
                    <Form.Item name={'id'} noStyle />
                    <div className="flex flex-col gap-6 ">
                        <div className="text-text-5 font-medium text-2xl">Edit Employee</div>
                        <div className="flex flex-col gap-4">
                            <div className="grid grid-cols-2 gap-6">
                                <div className="col-span-2 sm:col-span-1">
                                    <Input name={"firstName"} label="First Name" placeholder="Please enter" required requiredMessage="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <Input name={"lastName"} label="Last Name" placeholder="Please enter" required requiredMessage="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <Input name={"email"} label="Email" placeholder="Please enter" required requiredMessage="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <PhoneInput name={"phone"} label="Phone" placeholder="(***) ***-****" required requiredMessage="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <Select name={"positionName"} options={[
                                        { label: 'Admin', value: 'Admin' },
                                        { label: 'Technician', value: 'Technician' }
                                    ]} label="Position" required requiredMessage="Please enter" />
                                </div>
                                <div className="col-span-2 sm:col-span-1">
                                    <RadioInput label="Gender" name={'gender'} options={[
                                        { label: 'Male', value: 0 },
                                        { label: 'Female', value: 1 },
                                    ]} />
                                </div>
                                <div className="col-span-2 sm:col-span-2">
                                    <CheckBoxForm name={'receiveSms'} label='Sms Receive Booking' checkboxLabel="Sms appointment reminder will send out < 3hour & > 3hour" />
                                </div>

                            </div>
                        </div>
                    </div>
                    <div>
                        <Form.Item noStyle shouldUpdate>
                            {({ getFieldsError }) => {
                                const errors = getFieldsError();
                                const error = flatten(errors.map((o) => o.errors))?.length;
                                return (
                                    <Button disabled={updateHooks.pending || error > 0} primary fullWidth onClick={() => form.submit()}>
                                        Done
                                    </Button>
                                );
                            }}
                        </Form.Item>
                    </div>
                </Form>
            </Spin>
        </Modal>
    );
});
EditEmployee.displayName = 'EditEmployee';
export default EditEmployee;
