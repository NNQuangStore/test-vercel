// sms-sending-out.tsx
import Button from "@/components/Button";
import CheckBox from "@/components/CheckBox";
import MoneyTypeInput from "@/components/Input/MoneyType";
import Select from "@/components/Select";
import SelectMultiple from "@/components/Select/Multiple";
import Switch from "@/components/Switch";
import { Form } from "antd";
import { uniqueId } from "lodash";
import React, { useState } from "react";
import ProductForm, { Product } from "./product-form";

interface SMSSendingOutProps {
  form: any;
  productsForm: Product[];
}

const SMSSendingOut: React.FC<SMSSendingOutProps> = ({form, productsForm = [] }) => {
  const [products, setProducts] = useState<Product[]>(productsForm);
  const addProduct = () => {
    const newProduct: Product = {
      id: uniqueId(),
      isHotProduct: false,
      productName: "",
      unit: 0,
      originalPrice: 0,
      discountedPrice: 0,
    };
    const newProducts = [...products, newProduct];
    setProducts(newProducts);
  };

  return (
    <div className="p-6 bg-gray-100 rounded-lg">
      <h2 className="text-xl font-bold">SMS Sending Out</h2>
      <p className="pt-2 mb-4 text-secondary-3">
        We will group and send out by
      </p>
      <div className="flex items-center mb-4">
        <Form.Item name="bookingDeposit" noStyle>
          <Switch labelOn="Booking Deposit" labelOff="Booking Deposit" />
        </Form.Item>
        <Form.Item
          shouldUpdate={(prevValues, currentValues) =>
            prevValues.bookingDeposit !== currentValues.bookingDeposit
          }
        >
          {({ getFieldValue }) =>
            getFieldValue("bookingDeposit") ? (
              <div className="ml-3">
                <MoneyTypeInput />
              </div>
            ) : null
          }
        </Form.Item>
      </div>
      <div className="flex gap-6">
        <div className="mb-4 w-1/2">
          <Form.Item
            name="customerGroup"
            rules={[
              { required: true, message: "Please select a customer group" },
            ]}
          >
            <SelectMultiple
              label="Customer Group"
              options={[
                { value: "all", label: "All Customer" },
                { value: "vip", label: "VIP Group" },
                { value: "student", label: "Student Group" },
                { value: "senior", label: "Senior Group" },
                { value: "new", label: "New Customer" },
                { value: "birthday", label: "Birthday" },
              ]}
            />
          </Form.Item>
        </div>
        <div className="mb-4 w-1/2">
          <Form.Item
            name="period"
            rules={[{ required: true, message: "Please select a period" }]}
          >
            <Select
              label="Period of time the customer has not returned"
              options={[
                { value: "1 week", label: "1 week" },
                { value: "2 week", label: "2 week" },
                { value: "3 week", label: "3 week" },
                { value: "4 week", label: "4 week" },
              ]}
            />
          </Form.Item>
        </div>
      </div>
      <div className="flex flex-col -mt-4 pt-2 border-t-2 border-t-icon-1">
        <Form.Item name="productAttachment" valuePropName="checked" noStyle>
          <div className="flex flex-nowrap">
            <CheckBox />
            <h2 className="text-xl font-bold ml-2">Product Attachment</h2>
          </div>
        </Form.Item>
        <p className="py-2 mb-4 text-secondary-3">
          Show salon product list after successful appointment
        </p>
      </div>
      <Form.Item
        shouldUpdate={(prevValues, currentValues) =>
          prevValues.productAttachment !== currentValues.productAttachment
        }
      >
        {({ getFieldValue }) =>
          getFieldValue("productAttachment") ? (
            <div>
              <div className="flex justify-between mb-4">
                <div className="w-1/2 pr-2">
                  <Form.Item
                    name="shippingAddress"
                    rules={[
                      {
                        required: true,
                        message: "Please select a shipping address",
                      },
                    ]}
                  >
                    <Select
                      label="Shipping Address"
                      options={[
                        { value: "pickup", label: "Pickup in Store" },
                        {
                          value: "delivery",
                          label: "Customer delivery addresses",
                        },
                      ]}
                    />
                  </Form.Item>
                </div>
                <div className="w-1/2 pl-2">
                  <Form.Item
                    name="estimatedTimeOfArrival"
                    rules={[
                      {
                        required: true,
                        message: "Please select an estimated time of arrival",
                      },
                    ]}
                  >
                    <Select
                      label="Estimated Time of Arrival"
                      options={[
                        { value: "7 days", label: "Within 7 days" },
                        { value: "14 days", label: "Within 14 days" },
                      ]}
                    />
                  </Form.Item>
                </div>
              </div>
              <div className="flex w-full flex-nowrap overflow-x-auto gap-6">
                {products.map((product) => (
                  <ProductForm key={product.id} product={product}/>
                ))}
              </div>
              <Button outline secondary onClick={addProduct}>
                Add More Products
              </Button>
            </div>
          ) : null
        }
      </Form.Item>
    </div>
  );
};

export default SMSSendingOut;
