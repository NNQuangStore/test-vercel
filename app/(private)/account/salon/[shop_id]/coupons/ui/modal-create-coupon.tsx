import Button from '@/components/Button';
import Input from '@/components/Input';
import InputArea from '@/components/Input/Area';
import AutoCompleteInput from '@/components/Input/AutoCompleteInput';
import CurrencyInput from '@/components/Input/CurrencyInput';
import NumberInput from '@/components/Input/NumberInput';
import PercentInput from '@/components/Input/PercentInput';
import Modal from '@/components/Modal';
import RadioGroup from '@/components/RadioGroup';
import Radio from '@/components/RadioGroup/Radio';
import Select from '@/components/Select';
import { promotionLabel } from '@/utils/promotionLabels';
import { generateRandomNumberCode } from '@/utils/random';
import { DatePicker, Form, Spin } from 'antd';
import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { useSalonContext } from '../../../services/useDetailContext';
import { IApiCreateCouponBodyData, useCreateCoupon } from '../services/createCoupon';
import { COUPON_DISCOUNT_TYPE } from '../services/getListCouponByShop';
import ExpireDatePicker from './ExpireDatePicker';
import ImageHandler from './image-handler';
import { CouponFormValues } from '../[coupon_id]/edit/page.ui';
const classDatePickerCustom: string =
  "!w-full !py-[6px] !px-[10px] !rounded-[4px] !border !border-border-3 !bg-neutral-3 focus:!border-primary-5 focus:!shadow-btn-secondary !h-[48px]  !text-text-5 !text-lg !font-normal date-picker-custom";

type Ref = {
  open: (onCreated: (res: any) => void, mutate?: () => void) => void;
  close: () => void;
};
type Props = {
  type: string;
  mutate?: () => void;
};
export const useModalCreateCoupon = () => useRef<Ref>(null);
const ModalCreateCoupon = forwardRef<Ref, Props>(({ type, mutate = () => undefined }, ref) => {
  const context = useSalonContext();
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);
  const [form] = Form.useForm<CouponFormValues>();
  const callBack = useRef<(res: any) => void>(() => undefined);
  const mutateRef = useRef<() => void>(() => undefined);
  const createHooks = useCreateCoupon(context.data?.id?.toString() || '');

  const onFinish = async (values: CouponFormValues) => {
    if (!context.data?.id) return;
    const shopId = values.shopId || context.data.id;
    if (!shopId) return;

    const body: IApiCreateCouponBodyData = {
      activePrint: false,
      couponCode: values.couponCode,
      description: values.description,
      discountType: values.discountType !== "PERCENT" ? COUPON_DISCOUNT_TYPE.DOLLAR : COUPON_DISCOUNT_TYPE.PERCENT,
      discountValue: +values.discountValue,
      startDate: values.startDate.format('MM-DD-YYYY'),
      endDate: values.endDate.format('MM-DD-YYYY'),
      image: values.imageOption === 'default' ? '' : values.image?.replace(/^data:image\/\w+;base64,/, ''),
      quantity: +values.quantity,
      shopId,
      subTitle: values.subTitle,
      title: values.title,
      sourceType: type,
    };
    try {
      const res = await createHooks.call(body);
      callBack.current(res);
      mutate();
      mutateRef.current();
      handleClose();
    } catch (error) { }
  };

  useImperativeHandle(ref, () => ({
    open: (cb, mutate?: () => void) => {
      callBack.current = cb;
      if (mutate)
        mutateRef.current = mutate;
      form.resetFields();
      setOpen(true);
    },
    close: () => handleClose(),
  }))
  return (
    <Modal closable={false} width={1400} open={open} onClose={handleClose}>
      <Spin spinning={createHooks.pending}>
        <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ imageOption: 'default', activePrint: false, sourceType: 'ticket', couponCode: generateRandomNumberCode(10), shopId: context.data?.id, discountType: 'PERCENT', description: `+ For your next visit only\n+ Valid from Monday - Thursdays\n+ Can not combine with any other offers` }}>
          <Form.Item name="couponCode" noStyle><input hidden /></Form.Item>
          <Form.Item name="shopId" noStyle><input hidden /></Form.Item>
          <div className="flex gap-8">
            <div className="flex w-[300px] flex-col items-center">
              <div className="mb-4">
                <ImageHandler form={form} />
              </div>
              {/* Radio buttons for image selection */}
              <Form.Item name="imageOption" initialValue="default">
                <RadioGroup>
                  <Radio value={"default"} label="Default Image" />
                  <Radio value={"upload"} label="Upload Image" />
                </RadioGroup>
              </Form.Item>


            </div>

            <div className="flex flex-1 flex-col">
              <div className="flex space-x-4">
                <div className="flex-1 ">
                  <Form.Item
                    label="Title"
                    name="title"
                    rules={[
                      { required: true, message: "Please enter the title!" },
                    ]}
                  >
                    <AutoCompleteInput placeholder="Please enter" options={promotionLabel} />
                  </Form.Item>
                </div>
                <div className="flex-1 ">
                  <Form.Item label="Sub Title" name="subTitle">
                    <Input placeholder="Please enter" />
                  </Form.Item>
                </div>
              </div>
              <div className="flex space-x-4">
                <div className="flex-1 ">
                  <Form.Item
                    label="Coupon Quantity"
                    name="quantity"
                    rules={[
                      {
                        required: true,
                        message: "Please enter the coupon quantity!",
                      },
                    ]}
                  >
                    <NumberInput placeholder="Please enter" />
                  </Form.Item>
                </div>
                <div className="flex-1 ">
                  <Form.Item
                    label="Promotion"
                    name={'promotion'}
                    rules={[{ required: true, message: "Please enter promotion value!", }]}
                  >
                    <div className="flex flex-1">
                      <Form.Item shouldUpdate noStyle >
                        {({ getFieldValue }) => {
                          const discountType = getFieldValue('discountType');
                          if (discountType === 'DOLLAR')
                            return <CurrencyInput hiddenError required className='flex-1' name={'discountValue'} placeholder='$0.00' />
                          return <PercentInput hiddenError required className='flex-1' name={'discountValue'} placeholder="0%" />
                        }}
                      </Form.Item>
                      <Select
                        className="min-w-[130px]"
                        name={'discountType'}
                        options={[
                          { label: 'MONEY', value: 'DOLLAR' },
                          { label: 'PERCENT', value: 'PERCENT' },
                        ]}
                      />
                    </div>
                  </Form.Item>
                </div>
              </div>
              <div className="flex space-x-4">
                <div className="flex-1 ">
                  <Form.Item
                    label="Start Date"
                    name="startDate"
                    rules={[
                      {
                        required: true,
                        message: "Please select the start date!",
                      },
                    ]}
                  >
                    <DatePicker
                      format="MM-DD-YYYY"
                      placeholder="MM-DD-YYYY"
                      inputReadOnly
                      showToday={false}
                      className={classDatePickerCustom}
                    />
                  </Form.Item>
                </div>
                <div className="flex-1 ">
                  <Form.Item shouldUpdate noStyle>
                    {({ getFieldValue }) => (
                      <Form.Item
                        label="Expires Date"
                        name="endDate"
                        rules={[
                          {
                            required: true,
                            message: "Please select the expiry date!",
                          },
                        ]}
                      >
                        <ExpireDatePicker startDate={getFieldValue('startDate')} />
                      </Form.Item>
                    )}
                  </Form.Item>
                </div>
              </div>
              <Form.Item
                label="Text Coupon"
                name="description"
                rules={[
                  {
                    required: true,
                    message: "Please enter the text coupon!",
                  },
                ]}
              >
                <InputArea placeholder="Please enter" />
              </Form.Item>
            </div>
          </div>
          <div className="flex justify-end mt-6">
            <div className="w-44 mx-3">
              <Button fullWidth onClick={handleClose}>
                Cancel
              </Button>
            </div>
            <div className="w-44">
              <Button primary fullWidth type="submit">
                Create Coupon
              </Button>
            </div>
          </div>
        </Form>
      </Spin>
    </Modal>
  )
})
ModalCreateCoupon.displayName = 'ModalCreateCoupon';
export default ModalCreateCoupon;
