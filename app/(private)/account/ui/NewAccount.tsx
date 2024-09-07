"use client";
import Button from "@/components/Button";
import Input from "@/components/Input";
import PasswordInput from "@/components/Input/PasswordInput";
import Modal from "@/components/Modal";
import Select from "@/components/Select";
import { timezoneOptions } from "@/utils/timezone";
import { Form, Spin } from "antd";
import { useState } from "react";
import { IApiCreateAccountBodyData, useCreateNewAccount } from "../services/createNewAccount";
import PhoneInput from "@/components/Input/PhoneInput";
import { flatten } from "lodash";

export interface IFormValues {
    businessName: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    timeZone: string;
    password: string;
    companyName: string;
    confirmPassword: string;
}

const NewAccount = () => {
    const createHooks = useCreateNewAccount();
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
        const data: IApiCreateAccountBodyData = {
            address: values.address,
            city: values.city,
            email: values.email,
            firstName: values.firstName,
            isLinkBooking: 0,
            lastName: values.lastName,
            password: values.password,
            phone: values.phone,
            state: values.state,
            timeZone: values.timeZone,
            zipCode: values.zipCode,
            companyName: values.companyName,
        };
        try {
            await createHooks.call(data);
            setIsModalOpen(false);
        } catch (error) { }
    };

    return (
        <div>
            <Button primary icon="plus" onClick={showModal}>
                New Account
            </Button>
            <Modal open={isModalOpen} destroyOnClose={true} width={900} onClose={handleCancel}>
                <Spin spinning={createHooks.pending}>
                    <Form form={form} onFinish={handleFinish} className="flex flex-col gap-8">
                        <div className="flex flex-col gap-6 ">
                            <div className="text-text-5 font-medium text-2xl">Add Account</div>
                            <div className="flex flex-col gap-4">
                                <p className="text-text-4 font-semibold text-lg">INFORMATION</p>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="col-span-2 sm:col-span-1">
                                        <Input name={"companyName"} label="Business Name (DBA)" placeholder="Please enter" required requiredMessage="Please enter" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <PhoneInput name={"phone"} label="Phone" placeholder="(***) ***-****" required requiredMessage="Please enter" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <Input name={"firstName"} label="Owner First Name" placeholder="Please enter" required requiredMessage="Please enter" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <Input name={"lastName"} label="Owner Last Name" placeholder="Please enter" required requiredMessage="Please enter" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <Input name={"email"} label="Email" placeholder="Please enter" required requiredMessage="Please enter" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <Select label="Time Zone" options={timezoneOptions} name={"timeZone"} />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <Input name={"address"} label="Street" placeholder="Please enter" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <Input name={"city"} label="City" placeholder="Please enter" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <Input name={"state"} label="State" placeholder="Please enter" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <Input name={"zipCode"} label="Zip Code" placeholder="Please enter" />
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <p className="text-text-4 font-semibold text-lg">PASSWORD</p>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="col-span-2 sm:col-span-1">
                                        <PasswordInput name={"password"} label="Password" placeholder="Please enter" required requiredMessage="Please enter" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <Form.Item noStyle shouldUpdate>
                                            {({ getFieldValue }) => {
                                                const password: string = getFieldValue("password");
                                                return (
                                                    <PasswordInput
                                                        name={"confirmPassword"}
                                                        rules={[
                                                            {
                                                                validator(_, value: string, callback) {
                                                                    if (!value) return callback("Please enter");
                                                                    if (password?.trim() !== value.trim()) callback("Not match");
                                                                    return callback();
                                                                },
                                                            },
                                                        ]}
                                                        label="Retype Password"
                                                        placeholder="Please enter"
                                                    />
                                                );
                                            }}
                                        </Form.Item>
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

export default NewAccount;
