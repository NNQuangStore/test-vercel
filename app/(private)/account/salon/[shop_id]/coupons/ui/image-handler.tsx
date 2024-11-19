import { Form, FormInstance } from 'antd';
import React from 'react'
import CouponUpload from './coupon-upload';
import CouponUI from './CouponUI';
import { COUPON_DISCOUNT_TYPE } from '../services/getListCouponByShop';
import { CouponFormValues } from '../[coupon_id]/edit/page.ui';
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

export default ImageHandler;
