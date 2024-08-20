import Button from "@/components/Button";
import Modal from "@/components/Modal";
import { formatMoney } from "@/utils/format";
import { CloseOutlined } from "@ant-design/icons";
import { DatePicker, Form, Spin } from "antd";
import dayjs, { Dayjs } from "dayjs";
import React, { forwardRef, useImperativeHandle, useRef, useState } from "react";
import { IApiEditCouponBodyData, useEditCoupon } from "../services/editCoupon";
import { ICouponDetailResData } from "../services/getCouponDetail";
import { COUPON_DISCOUNT_TYPE, ICouponItem } from "../services/getListCouponByShop";
import CouponUI from "./CouponUI";
import ExpireDatePicker from "./ExpireDatePicker";
const classDatePickerCustom =
  "!w-full !py-[6px] !px-[10px] !rounded-[4px] !border !border-border-3 !bg-neutral-3 focus:!border-primary-5 focus:!shadow-btn-secondary !h-[48px]  !text-text-5 !text-lg !font-normal date-picker-custom";

interface Ref {
  open: (data: ICouponItem) => void;
  close: () => void;
}

export const useActiveCouponsModalRef = () => useRef<Ref>(null);
interface Props {
  mutate: () => void;
}
const ActiveCouponsModal = forwardRef<Ref, Props>(({ mutate }, ref) => {
  const [form] = Form.useForm();
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const editHooks = useEditCoupon();

  const handleFinish = async ({ coupon, expireDate, startDate }: { coupon: ICouponDetailResData, expireDate: Dayjs, startDate: Dayjs }) => {
    if (!coupon) return;
    const body: IApiEditCouponBodyData = {
      couponId: coupon.id?.toString() || '',
      activePrint: coupon.activePrint,
      couponCode: coupon.couponCode,
      description: coupon.description,
      discountType: coupon.discountType,
      discountValue: coupon.discountValue,
      startDate: (startDate ? startDate : dayjs(coupon.startDate)).format('MM-DD-YYYY'),
      endDate: (expireDate ? expireDate : dayjs(coupon.endDate)).format('MM-DD-YYYY'),
      quantity: coupon.quantity,
      shopId: coupon.shopId,
      subTitle: coupon.couponName,
      title: coupon.categoryName,
    };
    try {
      await editHooks.call(body);
      mutate();
      handleClose();
    } catch (error) { }
  };

  useImperativeHandle(ref, () => ({
    open: (coupon) => {
      form.resetFields();
      setOpen(true);
      form.setFieldValue('coupon', coupon);
      form.setFieldValue('startDate', dayjs(coupon.startDate));
    },
    close: () => handleClose(),
  }))

  return (
    <Modal
      title={<div className="text-2xl pl-6 text-text-5">Active Coupons</div>}
      open={open}
      onCancel={handleClose}
      width={700}
      onOk={() => form.submit()}
      closeIcon={<CloseOutlined />}
      bodyStyle={{ padding: 0 }}
    >
      <Spin spinning={editHooks.pending}>
        <Form layout="vertical" form={form} className="p-6" onFinish={handleFinish}>
          <h3 className="text-lg font-semibold text-text-5">
            ACTIVE COUPON
          </h3>
          <Form.Item name={'coupon'} noStyle><CouponInfo /></Form.Item>


          <div className="flex w-100 mt-6 gap-4">
            <Form.Item className="flex-1" label="Start date" name={'startDate'} rules={[{ required: true, message: 'Please choose expire date!' }]}>
              <DatePicker
                format="MM-DD-YYYY"
                placeholder="MM-DD-YYYY"
                inputReadOnly
                showToday={false}
                className={classDatePickerCustom}
              />
            </Form.Item>
            <Form.Item shouldUpdate noStyle>
              {({ getFieldValue }) => (
                <Form.Item className="flex-1" label="Expire dates" name={'expireDate'} rules={[{ required: true, message: 'Please choose expire date!' }]}>
                  <ExpireDatePicker startDate={getFieldValue('startDate')} placement='topLeft' />
                </Form.Item>
              )}
            </Form.Item>
          </div>

          <div className="mt-6 text-right">
            <Button primary fullWidth onClick={() => form.submit()}>
              Done
            </Button>
          </div>
        </Form>
      </Spin>
    </Modal>
  );
});
ActiveCouponsModal.displayName = 'ActiveCouponsModal';
export default ActiveCouponsModal;

interface LabelValueProps {
  label: string;
  value: string;
}

const LabelValue: React.FC<LabelValueProps> = ({ label, value }) => {
  return (
    <div className="flex justify-between items-center border-b border-gray-200 py-2">
      <span className="text-text-4 font-medium">{label}:</span>
      <span className="text-text-5font-medium">{value}</span>
    </div>
  );
};

export const CouponInfo = ({ value: coupon }: { value?: ICouponItem }) => {
  return (
    <div className="flex space-x-0 mt-4">
      <div className="flex flex-1 flex-col">
        {/* COUPON */}
        <div className="text-center">
          <CouponUI
            data={{
              discountValue: coupon?.discountValue || 0,
              couponCode: coupon?.couponCode || '',
              couponName: coupon?.couponName || '',
              description: coupon?.description || '',
              discountType: coupon?.discountType || 0,
              endDate: coupon ? dayjs(coupon?.endDate).toString() : '',
            }}
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col pl-3 border-l-border-3 border-l-2">
        <LabelValue label="Type" value={coupon?.sourceType || '--'} />
        <LabelValue label="Title" value={coupon?.categoryName || ''} />
        <LabelValue label="Sub Title" value={coupon?.couponName || '--'} />
        <LabelValue label="Text Coupon" value={coupon?.description || '--'} />
        <LabelValue
          label="Coupon Quantity"
          value={coupon?.quantity?.toString() || ''}
        />
        <LabelValue label="Promotion" value={coupon ? (coupon?.discountType === COUPON_DISCOUNT_TYPE.PERCENT ? `${coupon?.discountValue || 0}%` : formatMoney(coupon?.discountValue)) : '--'} />
        <LabelValue label="Start Date" value={coupon ? dayjs(coupon?.startDate).format('MM-DD-YYYY') : '--'} />
        <LabelValue label="Expires Date" value={coupon ? `${dayjs().diff(dayjs(coupon?.endDate), 'day')} days` : '--'} />
      </div>
    </div>
  )
}