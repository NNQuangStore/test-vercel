"use client";
import Button from "@/components/Button";
import Input from "@/components/Input";
import PhoneInput from "@/components/Input/PhoneInput";
import Modal from "@/components/Modal";
import RadioInput from "@/components/RadioGroup/RadioInput";
import Select from "@/components/Select";
import { Form, Spin } from "antd";
import { flatten } from "lodash";
import { useState } from "react";
import { IApiCreateStaffBodyData, useCreateNewStaff } from "../services/createNewStaff";
import CheckBoxForm from "@/components/CheckBox/CheckBoxForm";

export interface IFormValues {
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
const NewEmployee = ({ shopId }: Props) => {
    const createHooks = useCreateNewStaff(shopId || '');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [form] = Form.useForm();

    const showModal = () => {
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const handleFinish = async (values: IFormValues) => {
        const data: IApiCreateStaffBodyData = {
            id: null,
            gender: values.gender,
            email: values.email,
            firstName: values.firstName,
            imageBase64: '',
            lastName: values.lastName,
            phone: values.phone,
            positionName: values.positionName,
            receiveSms: values.receiveSms,
        };
        try {
            await createHooks.call(data);
            setIsModalOpen(false);
        } catch (error) { }
    };

    return (
        <div>
            <Button primary icon="plus" onClick={showModal}>
                New Employee
            </Button>
            <Modal open={isModalOpen} destroyOnClose={true} width={900} onClose={handleCancel}>
                <Spin spinning={createHooks.pending}>
                    <Form form={form} onFinish={handleFinish} initialValues={{
                        positionName: 'Technician',
                        gender: 0,
                        receiveSms: false,
                    }} className="flex flex-col gap-8">
                        <div className="flex flex-col gap-6 ">
                            <div className="text-text-5 font-medium text-2xl">Add Employee</div>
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
                                        <Button disabled={createHooks.pending || error > 0} primary fullWidth onClick={() => form.submit()}>
                                            Done
                                        </Button>
                                    );
                                }}
                            </Form.Item>
                        </div>
                    </Form>
                </Spin>
            </Modal>
        </div>
    );
};

export default NewEmployee;
