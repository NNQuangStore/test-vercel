import { useGetAllSalonOfAccount } from "@/app/(private)/account/services/getAllSalonOfAccount";
import Button from "@/components/Button";
import SelectMultiple from "@/components/Select/Multiple";
import { CloseOutlined } from "@ant-design/icons";
import { Form, Spin } from "antd";
import React, { forwardRef, useImperativeHandle, useMemo, useRef, useState } from "react";
import { useCloneCoupon } from "../services/cloneCoupon";
import { ICouponDetailResData } from "../services/getCouponDetail";
import { ICouponItem } from "../services/getListCouponByShop";
import { CouponInfo } from "./active-coupon-modal";
import Modal from "@/components/Modal";

interface Ref {
  open: (data: ICouponItem) => void;
  close: () => void;
}

export const useCopyCouponsModalRef = () => useRef<Ref>(null);

interface Props {
  mutate: () => void;
}
const CopyCouponsModal = forwardRef<Ref, Props>(({ mutate }, ref) => {
  const [form] = Form.useForm();
  const [open, setOpen] = useState(false);

  const salonData = useGetAllSalonOfAccount();
  const cloneCoupon = useCloneCoupon();
  // /
  const handleClose = () => setOpen(false);

  const salons = useMemo(() => salonData.data?.map(o => ({ label: `${o.companyName}, ${o.zip}`, value: o.id?.toString() })) || [], [salonData.data]);

  const handleFinish = async ({ coupon, shopIds }: { shopIds: string[], coupon: ICouponDetailResData }) => {
    try {
      await cloneCoupon.call({
        couponId: coupon.id,
        shopId: shopIds.map(o => +o),
      });
      mutate();
      handleClose();
    } catch (error) { }
  };

  useImperativeHandle(ref, () => ({
    open: (coupon) => {
      form.resetFields();
      setOpen(true);
      form.setFieldValue('coupon', coupon);
    },
    close: () => handleClose(),
  }))

  return (
    <Modal
      title={<div className="text-2xl pl-6 text-text-5">COPY COUPON</div>}
      open={open}
      onCancel={handleClose}
      width={700}
      onOk={() => form.submit()}
      closeIcon={<CloseOutlined />}
      bodyStyle={{ padding: 0 }}
    >
      <Spin spinning={cloneCoupon.pending}>
        <Form layout="vertical" form={form} className="p-6" onFinish={handleFinish}>
          <h3 className="text-lg font-semibold text-text-5">
            COPY COUPON
          </h3>
          <Form.Item name={'coupon'} noStyle><CouponInfo /></Form.Item>


          <div className="flex w-100 mt-6 gap-4">
            <SelectMultiple
              label="Copy to Salon"
              placeholder="Select"
              name={'shopIds'}
              options={salons}
              required
              className="flex-1"
              requiredMessage="Please choose salons"
            />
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
CopyCouponsModal.displayName = 'CopyCouponsModal';
export default CopyCouponsModal;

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
