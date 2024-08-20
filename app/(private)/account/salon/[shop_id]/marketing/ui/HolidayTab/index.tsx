import Button from "@/components/Button";
import { Form, Spin } from "antd";
import { useParams } from "next/navigation";
import { useGetListCouponByType } from "../../../coupons/services/getListCouponByType";
import { mappingFormData, useGetAllAutoHoliday } from "../../services/getAllAutoHoliday";
import HolidayItem, { IUIMarketingHolidayItem } from "./HolidayItem";
import { useMemo } from "react";
import { IApiUpdateAutoHolidayBodyItem, useUpdateAutoHoliday } from "../../services/updateAutoHoliday";
import { setPageLoading } from "@/components/PageLoading";
import ModalCreateCoupon, { useModalCreateCoupon } from "../../../coupons/ui/modal-create-coupon";

const HolidayTab = () => {
  const { shop_id = '' } = useParams();
  const shopId = shop_id as string;
  const [form] = Form.useForm();
  const { isLoading, isValidating, data: response = [], mutate } = useGetAllAutoHoliday(shopId, form);
  const { data: couponRes = [], mutate: mutateCoupons } = useGetListCouponByType(shopId, 'HOLIDAY_AUTO');

  const coupons = useMemo(() => couponRes.map(o => ({ label: o.couponName, value: o.id })), [couponRes]);

  const createCouponRef = useModalCreateCoupon();

  const updateHooks = useUpdateAutoHoliday(shopId);

  const onReset = () => {
    form.resetFields();
    form?.setFieldValue('holidays', mappingFormData(response));;
  }

  const handleFinish = async (values: { holidays: IUIMarketingHolidayItem[] }) => {
    setPageLoading(true);
    const body: IApiUpdateAutoHolidayBodyItem[] = values.holidays.map(o => ({
      id: o.id,
      active: o.active,
      content: o.content,
      couponId: o.sendCoupon ? o.couponId : null,
      sendTime: o.sendTime.format('MM-DD-YYYY'),
    }));
    try {
      const newRes = await updateHooks.call(body);
      mutate(newRes);
    } catch (error) {
    } finally {
      setPageLoading(false);
    }
  };

  const onCreateCoupon = (changeCoupon: (value: string) => void) => {
    createCouponRef.current?.open(res => {
      if (!res.id) return;
      changeCoupon(res.id);
    })
  };

  return (
    <>
      <Spin spinning={isLoading || isValidating}>
        <Form layout="vertical" form={form} className="flex flex-col gap-10" onFinish={handleFinish}>
          <Form.List name={'holidays'}>{
            (fields) => {
              return (
                <div className="grid grid-cols-3 gap-4">
                  {fields.map(o => (
                    <Form.Item noStyle key={o.key} name={o.name}>
                      <HolidayItem coupons={coupons} name={o.name} onCreateCoupon={onCreateCoupon} />
                    </Form.Item>
                  ))}
                </div>)
            }
          }</Form.List>
          <div className="flex gap-6 justify-end">
            <div className="w-[220px]">
              <Button onClick={onReset} fullWidth>Reset</Button>
            </div>
            <div className="w-[220px]">
              <Button fullWidth primary onClick={() => form.submit()}>
                Save
              </Button>
            </div>
          </div>
        </Form>
      </Spin>
      <ModalCreateCoupon ref={createCouponRef} type="HOLIDAY_AUTO" mutate={mutateCoupons} />
    </>
  );
};

export default HolidayTab;
