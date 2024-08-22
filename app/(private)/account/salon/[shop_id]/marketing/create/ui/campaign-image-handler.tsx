import { Form, FormInstance } from "antd";
import React from "react";
import { COUPON_DISCOUNT_TYPE } from "../../../coupons/services/getListCouponByShop";
import { SmsCouponFormValues } from "../sms-campaign/page";
import CouponUpload from "../../../coupons/ui/coupon-upload";
import SmsCampaignCouponUI from "./CampaignCouponUI";
const CampaignImageHandler = ({ form }: { form: FormInstance }) => {
  const imageOption = Form.useWatch("imageOption", form);
  if (imageOption === "upload")
    return (
      <Form.Item noStyle name={"image"}>
        <CouponUpload />
      </Form.Item>
    );
  return (
    <Form.Item noStyle shouldUpdate>
      {({ getFieldsValue }) => {
        const values: SmsCouponFormValues = getFieldsValue();
        return (
          <div className="text-center mb-4">
            <SmsCampaignCouponUI
              data={{
                couponCode: values.couponCode,
                title: values.titleCoupon || "TITLE",
                subtitle: values.subtitleCoupon || "SUBTITLE",
                textCoupon: values.textCoupon,
                promotionType:
                  values.discountType === "PERCENT"
                    ? COUPON_DISCOUNT_TYPE.PERCENT
                    : COUPON_DISCOUNT_TYPE.DOLLAR,
                promotion: values.discountValue || 0,
                expiresDate: values.expiresDateCoupon?.toString(),
              }}
            />
          </div>
        );
      }}
    </Form.Item>
  );
};

export default CampaignImageHandler;
