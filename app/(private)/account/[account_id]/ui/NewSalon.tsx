"use client";
import Button from "@/components/Button";
import Input from "@/components/Input";
import Modal from "@/components/Modal";
import Select from "@/components/Select";
import { timezoneOptions } from "@/utils/timezone";
import { Form, Spin } from "antd";
import { useState } from "react";
import PhoneInput from "@/components/Input/PhoneInput";
import { flatten } from "lodash";
import { IApiCreateSalonAccountBodyData, useCreateSalonAccount } from "../../salon/services/createSalonAccount";
import SwitchCopyLink from "./SwitchCopyLink";

export interface IFormValues {
    companyName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    zipCode: string;
    timeZone: string;
    schedule_book: boolean;
    admin_mobile_web: boolean;
    customer_book: boolean;
    gift_card_onine: boolean;
}

type Props = {
    accountId: string;
};
const NewSalon = ({ accountId }: Props) => {
    const createHooks = useCreateSalonAccount(accountId);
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
        const data: IApiCreateSalonAccountBodyData = {
            address: values.address,
            city: values.city,
            email: values.email,
            phone: values.phone.replace(/[^0-9]/g, ""),
            state: values.state,
            timeZone: values.timeZone,
            zipCode: values.zipCode,
            accountId,
            companyName: values.companyName,
        };
        try {
            await createHooks.call(data);
            setIsModalOpen(false);
        } catch (error) {}
    };

    const handleCopyScheduleBook = () => {
        // copy sth
        navigator.clipboard
            .writeText("hahahahahaha")
            .then(() => {
                alert("Text copied to clipboard!");
            })
            .catch((err) => {
                console.error("Failed to copy text: ", err);
            });
    };

    return (
        <div>
            <Button secondary icon="plus" onClick={showModal}>
                New Salon
            </Button>
            <Modal open={isModalOpen} destroyOnClose={true} width={900} onClose={handleCancel}>
                <Spin spinning={createHooks.pending}>
                    <Form form={form} onFinish={handleFinish} className="flex flex-col gap-8">
                        <div className="flex flex-col gap-6 ">
                            <div className="text-text-5 font-medium text-2xl">Add Salon</div>
                            <div className="flex flex-col gap-4">
                                <p className="text-text-4 font-semibold text-lg">INFORMATION</p>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="col-span-2 sm:col-span-1">
                                        <Input name={"companyName"} label="Salon Name (DBA)" placeholder="Please enter" required requiredMessage="Please enter" />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <PhoneInput name={"phone"} label="Phone" placeholder="(***) ***-****" required requiredMessage="Please enter" />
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
                                <p className="text-text-4 font-semibold text-lg">ONLINE LINK</p>
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="col-span-2 sm:col-span-1">
                                        <SwitchCopyLink name="schedule_book" switchLabel="Schedule Book" onClickCopyLink={handleCopyScheduleBook} />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <SwitchCopyLink
                                            name="admin_mobile_web"
                                            switchLabel="Admin Mobile Web"
                                            //   onClickCopyLink={handleCopyScheduleBook}
                                        />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <SwitchCopyLink
                                            name="customer_book"
                                            switchLabel="Customer Book"
                                            //   onClickCopyLink={handleCopyScheduleBook}
                                        />
                                    </div>
                                    <div className="col-span-2 sm:col-span-1">
                                        <SwitchCopyLink
                                            name="gift_card_onine"
                                            switchLabel="Gift Card Onine"
                                            //   onClickCopyLink={handleCopyScheduleBook}
                                        />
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

export default NewSalon;
