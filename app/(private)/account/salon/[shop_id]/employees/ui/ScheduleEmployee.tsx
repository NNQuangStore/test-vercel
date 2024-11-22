"use client";
import Button from "@/components/Button";
import FormItemValue from "@/components/FormItemValue";
import Modal from "@/components/Modal";
import Select from "@/components/Select";
import Switch from "@/components/Switch";
import Table from "@/components/Table";
import { Avatar, Form, FormListFieldData, Spin } from "antd";
import { ColumnsType } from "antd/es/table";
import { flatten, get, set } from "lodash";
import moment from "moment";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { IStaffDetailResData, useTriggerDetailStaff } from "../services/triggerDetailStaff";
import { IStaffScheduleDetailResData, useTriggerScheduleStaff } from "../services/triggerScheduleStaff";
import { IApiUpdateScheduleBookingBodyData, useUpdateScheduleStaff } from "../services/updateScheduleStaff";

interface IFormValues {
    staffId: string | number;
    staffName: string;
    avatar: string;
    objectId: number;
    shopId: number;
    objectType: number;
    schedules: IFormValueItem[],
}
interface IFormValueItem {
    date: string;
    field: string;
    work: boolean;
    startTime: string;
    startTimeMomentStr: string;
    endTime: string;
    endTimeMomentStr: string;
}
type Props = {
    shopId?: string;
};
type Ref = {
    open: (staffId: string | number) => void;
};

const mappingFieldsValuesDetail = (res: IStaffDetailResData) => ({
    staffId: res.id,
    staffName: res.firstName,
    shopId: res.shopId,
    avatar: res.urlImage || '',
});
const timeOpts = [
    '01:00', '01:30',
    '02:00', '02:30',
    '03:00', '03:30',
    '04:00', '04:30',
    '05:00', '05:30',
    '06:00', '06:30',
    '07:00', '07:30',
    '08:00', '08:30',
    '09:00', '09:30',
    '10:00', '10:30',
    '11:00', '11:30',
    '12:00', '12:30',
].map(o => ({ label: o, value: o }));
const dateStrOpts = ['AM', 'PM',].map(o => ({ label: o, value: o }));

const mappingFieldsValue = (res: IStaffScheduleDetailResData) => {
    const monSta = moment(res.monStartTime, 'HH:mm');
    const monEnd = moment(res.monEndTime, 'HH:mm');
    const tueSta = moment(res.tueStartTime, 'HH:mm');
    const tueEnd = moment(res.tueEndTime, 'HH:mm');
    const wedSta = moment(res.wedStartTime, 'HH:mm');
    const wedEnd = moment(res.wedEndTime, 'HH:mm');
    const thuSta = moment(res.thuStartTime, 'HH:mm');
    const thuEnd = moment(res.thuEndTime, 'HH:mm');
    const friSta = moment(res.friStartTime, 'HH:mm');
    const friEnd = moment(res.friEndTime, 'HH:mm');
    const satSta = moment(res.satStartTime, 'HH:mm');
    const satEnd = moment(res.satEndTime, 'HH:mm');
    const sunSta = moment(res.sunStartTime, 'HH:mm');
    const sunEnd = moment(res.sunEndTime, 'HH:mm');
    return ({
        objectId: res.objectId,
        objectType: res.objectType,
        schedules: [
            {
                date: 'Monday', field: 'mon', work: !!res.monday,
                startTime: monSta.format('hh:mm'), startTimeMomentStr: monSta.format('A'),
                endTime: monEnd.format('hh:mm'), endTimeMomentStr: monEnd.format('A'),
            },
            {
                date: 'Tuesday', field: 'tue', work: !!res.tuesday,
                startTime: tueSta.format('hh:mm'), startTimeMomentStr: tueSta.format('A'),
                endTime: tueEnd.format('hh:mm'), endTimeMomentStr: tueEnd.format('A'),
            },
            {
                date: 'Wednesday', field: 'wed', work: !!res.wednesday,
                startTime: wedSta.format('hh:mm'), startTimeMomentStr: wedSta.format('A'),
                endTime: wedEnd.format('hh:mm'), endTimeMomentStr: wedEnd.format('A'),
            },
            {
                date: 'Thursday', field: 'thu', work: !!res.thursday,
                startTime: thuSta.format('hh:mm'), startTimeMomentStr: thuSta.format('A'),
                endTime: thuEnd.format('hh:mm'), endTimeMomentStr: thuEnd.format('A'),
            },
            {
                date: 'Friday', field: 'fri', work: !!res.friday,
                startTime: friSta.format('hh:mm'), startTimeMomentStr: friSta.format('A'),
                endTime: friEnd.format('hh:mm'), endTimeMomentStr: friEnd.format('A'),
            },
            {
                date: 'Saturday', field: 'sat', work: !!res.saturday,
                startTime: satSta.format('hh:mm'), startTimeMomentStr: satSta.format('A'),
                endTime: satEnd.format('hh:mm'), endTimeMomentStr: satEnd.format('A'),
            },
            {
                date: 'Sunday', field: 'sun', work: !!res.sunday,
                startTime: sunSta.format('hh:mm'), startTimeMomentStr: sunSta.format('A'),
                endTime: sunEnd.format('hh:mm'), endTimeMomentStr: sunEnd.format('A'),
            },
        ]
    } as IFormValues)
};
type IFieldsPayload = {
    date: string;
    startTime: string;
    endTime: string;
}
const fieldsPayload: Record<string, IFieldsPayload> = {
    ['mon']: { date: 'monday', startTime: 'monStartTime', endTime: 'monEndTime' },
    ['tue']: { date: 'tuesday', startTime: 'tueStartTime', endTime: 'tueEndTime' },
    ['wed']: { date: 'wednesday', startTime: 'wedStartTime', endTime: 'wedEndTime' },
    ['thu']: { date: 'thursday', startTime: 'thuStartTime', endTime: 'thuEndTime' },
    ['fri']: { date: 'friday', startTime: 'friStartTime', endTime: 'friEndTime' },
    ['sat']: { date: 'saturday', startTime: 'satStartTime', endTime: 'satEndTime' },
    ['sun']: { date: 'sunday', startTime: 'sunStartTime', endTime: 'sunEndTime' },
};

export const useScheduleEmployeeRef = () => useRef<Ref>(null);
const ScheduleEmployee = forwardRef<Ref, Props>(({ shopId = '' }, ref) => {
    const [form] = Form.useForm();
    const updateHooks = useUpdateScheduleStaff(shopId);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const scheduleStaff = useTriggerScheduleStaff(shopId, { form, mappingFieldsValue });
    const detailStaff = useTriggerDetailStaff(shopId, { form, mappingFieldsValue: mappingFieldsValuesDetail });

    const showModal = () => {
        form.resetFields();
        setIsModalOpen(true);
    };

    const handleCancel = () => {
        setIsModalOpen(false);
    };

    const handleFinish = async (values: IFormValues) => {
        const data: IApiUpdateScheduleBookingBodyData = {
            id: values.staffId?.toString(),
            objectId: values.objectId,
            objectType: values.objectType,
            shopId: values.shopId,
        };
        values.schedules.map(o => {
            const fieldNames = get(fieldsPayload, o.field);
            if (!fieldNames) return;
            set(data, [fieldNames.date], o.work ? 1 : 0);
            const startTime = moment(`${o.startTime} ${o.startTimeMomentStr}`, 'hh:mm A');
            set(data, [fieldNames.startTime], startTime.format('HH:mm'));
            const endTime = moment(`${o.endTime} ${o.endTimeMomentStr}`, 'hh:mm A');
            set(data, [fieldNames.endTime], endTime.format('HH:mm'));
        });
        try {
            await updateHooks.call(data);
            setIsModalOpen(false);
        } catch (error) { }
    };

    const columns: ColumnsType<FormListFieldData> = [
        {
            dataIndex: 'name', key: 'date',
            render: (value) => (
                <div className="flex gap-4">
                    <div className="w-[80px]">
                        <FormItemValue name={[value, 'date']} />
                    </div>
                    <FormItemValue name={[value, 'work']} render={(value, onChange) =>
                        <Switch label="Working" value={value} onChange={onChange} />
                    } />
                </div>
            ),
        },
        {
            dataIndex: 'name', key: 'startTime',
            render: (value) => (
                <div className="flex justify-end items-center gap-4">
                    <div className="flex gap-2">
                        <FormItemValue name={[value, 'startTime']} render={(value, onChange) =>
                            <Select value={value} options={timeOpts} onChange={onChange} />
                        } />
                        <FormItemValue name={[value, 'startTimeMomentStr']} render={(value, onChange) =>
                            <Select value={value} options={dateStrOpts} onChange={onChange} />
                        } />
                    </div>
                    <span>To</span>
                    <div className="flex gap-2">
                        <FormItemValue name={[value, 'endTime']} render={(value, onChange) =>
                            <Select value={value} options={timeOpts} onChange={onChange} />
                        } />
                        <FormItemValue name={[value, 'endTimeMomentStr']} render={(value, onChange) =>
                            <Select value={value} options={dateStrOpts} onChange={onChange} />
                        } />
                    </div>
                </div>
            )
        },
    ];

    useImperativeHandle(ref, () => ({
        open: async (staffId: string | number) => {
            form.resetFields();
            detailStaff.call(staffId);
            scheduleStaff.call(staffId);
            showModal();
        },
    }))
    return (
        <Modal open={isModalOpen} destroyOnClose={true} width={900} onClose={handleCancel}>
            <Spin spinning={updateHooks.pending}>
                <Form form={form} onFinish={handleFinish} className="flex flex-col gap-8">
                    <Form.Item name={'staffId'} noStyle />
                    <Form.Item name={'objectId'} noStyle />
                    <Form.Item name={'shopId'} noStyle />
                    <Form.Item name={'objectType'} noStyle />
                    <Form.Item name={'schedules'} noStyle />
                    <div className="flex flex-col gap-6">
                        <div className="text-text-5 font-medium text-2xl">Schedule Employee</div>
                        <div className="flex flex-col gap-4">
                            <div className="grid grid-cols-2 gap-6">
                                <FormItemValue name={'staffName'} />
                                <FormItemValue name={'avatar'} render={(val) => {
                                    return <Avatar size={48} src={val || 'fail'}>{<FormItemValue name={'staffName'} render={val => val?.[0]} />}</Avatar>;
                                }} />
                            </div>
                        </div>
                    </div>
                    <Form.List name={'schedules'}>
                        {(fields) => {
                            return (
                                <Table
                                    loading={scheduleStaff.pending}
                                    data={fields}
                                    columns={columns}
                                    showHeader={false}
                                    pagination={false}
                                />
                            )
                        }}
                    </Form.List>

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
ScheduleEmployee.displayName = 'ScheduleEmployee';
export default ScheduleEmployee;
