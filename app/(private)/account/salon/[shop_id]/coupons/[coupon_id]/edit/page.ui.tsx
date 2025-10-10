"use client";
import Button from "@/components/Button";
import { PageHeader } from "@/components/Header/page-header";
import Input from "@/components/Input";
import InputArea from "@/components/Input/Area";
import AutoCompleteInput from "@/components/Input/AutoCompleteInput";
import CurrencyInput from "@/components/Input/CurrencyInput";
import NumberInput from "@/components/Input/NumberInput";
import PercentInput from "@/components/Input/PercentInput";
import RadioGroup from "@/components/RadioGroup";
import Radio from "@/components/RadioGroup/Radio";
import Select from "@/components/Select";
import Switch from "@/components/Switch";
import { promotionLabel } from "@/utils/promotionLabels";
import { Card, DatePicker, Form, FormInstance, Spin } from "antd";
import { Dayjs } from "dayjs";
import { useParams, useRouter } from "next/navigation";
import { IApiEditCouponBodyData, useEditCoupon } from "../../services/editCoupon";
import { useGetCouponDetail } from "../../services/getCouponDetail";
import { COUPON_DISCOUNT_TYPE } from "../../services/getListCouponByShop";
import CouponUpload from "../../ui/coupon-upload";
import CouponUI from "../../ui/CouponUI";
import ExpireDatePicker from "../../ui/ExpireDatePicker";

const classDatePickerCustom =
  "!w-full !py-[6px] !px-[10px] !rounded-[4px] !border !border-border-3 !bg-neutral-3 focus:!border-primary-5 focus:!shadow-btn-secondary !h-[48px]  !text-text-5 !text-lg !font-normal date-picker-custom";

export interface CouponFormValues {
  couponId: string;
  couponCode: string;
  shopId: number;
  imageOption: string;
  sourceType: string;
  activePrint: boolean;
  title: string;
  subTitle: string;
  quantity: number;
  discountValue: number;
  discountType: string;
  startDate: Dayjs;
  endDate: Dayjs;
  description: string;
  image: string;
  promotion: number;
}

function Page() {
  const router = useRouter();

  const { coupon_id = '', shop_id = '' } = useParams();
  const [form] = Form.useForm<CouponFormValues>();
  const { data, isValidating } = useGetCouponDetail(coupon_id as string, form);

  const onBack = () => router.push(`/account/salon/${shop_id}/coupons`);

  const editHooks = useEditCoupon();
  const onFinish = async (values: CouponFormValues) => {
    if (!data?.id) return;
    const shopId = values.shopId;
    if (!shopId) return;

    const body: IApiEditCouponBodyData = {
      couponId: values.couponId,
      activePrint: values.activePrint,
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
    };
    try {
      await editHooks.call(body);
      router.back();
    } catch (error) { }
  };

  return (
    <div>
      <PageHeader
        title={(data?.shopName || '') + " Salon"}
        subtitle="Edit Coupon"
        onBack={onBack}
      />
      <Spin spinning={editHooks.pending || isValidating}>
        <div className="mx-4">
          <Card title={<div className="text-primary-7 text-2xl">Create Coupon</div>}>
            <Form form={form} layout="vertical" onFinish={onFinish} initialValues={{ imageOption: 'default' }}>
              <Form.Item name="couponId" noStyle><input hidden /></Form.Item>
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
                        label="Type"
                        name="sourceType"
                        rules={[
                          { required: true, message: "Please select a type!" },
                        ]}
                      >
                        <Select
                          placeholder="Please select"
                          options={[
                            { value: "TICKET", label: "Ticket" },
                            { value: "ONLINE", label: "Booking Online" },
                            { value: "REVIEW", label: "Review" },
                            { value: "CASH_DISCOUNT", label: "Cash Discount" },
                          ]}
                          disabled
                        />
                      </Form.Item>
                    </div>
                    <div className="flex flex-1 justify-start items-center pt-8">
                      <Form.Item
                        shouldUpdate={(prevValues, currentValues) =>
                          prevValues.type !== currentValues.type
                        }
                        noStyle
                      >
                        {({ getFieldValue }) =>
                          getFieldValue("sourceType") === "ticket" ? (
                            <Form.Item name="activePrint">
                              <Switch label="Active Print Coupon" />
                            </Form.Item>
                          ) : null
                        }
                      </Form.Item>
                    </div>
                  </div>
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
                  <Button fullWidth onClick={onBack}>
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
          </Card>
        </div>
      </Spin>
    </div>
  );
}
export default Page;

const ImageHandler = ({ form }: { form: FormInstance }) => {
  const imageOption = Form.useWatch('imageOption', form);
  if (imageOption === 'upload')
    return (
      <Form.Item noStyle name={'image'}>
        <CouponUpload />
      </Form.Item>
    )
  return (
    <Form.Item noStyle shouldUpdate>
      {({ getFieldsValue }) => {
        const values: CouponFormValues = getFieldsValue();
        return (
          <div className="text-center mb-4">
            <CouponUI data={{
              couponCode: values.couponCode,
              couponName: values.title || 'TITLE',
              description: values.description,
              discountType: values.discountType === 'PERCENT' ? COUPON_DISCOUNT_TYPE.PERCENT : COUPON_DISCOUNT_TYPE.DOLLAR,
              discountValue: values.discountValue || 0,
              endDate: values.endDate?.toString(),
            }} />
          </div>
        );
      }}
    </Form.Item>
  )
}