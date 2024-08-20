import React, { useState } from "react";
import { Upload, Form, message } from "antd";
import Input from "@/components/Input";
import CheckBox from "@/components/CheckBox";
import UploadImg from "./upload-image";
import Button from "@/components/Button";
import Close from "@/assets/icons/close";

export interface Product {
  id: string | number;
  isHotProduct: boolean;
  productName: string;
  unit: number;
  originalPrice: number;
  discountedPrice: number;
}

export const mockProducts: Product[] = [
  {
    id: 1,
    isHotProduct: false,
    productName: "",
    unit: 0,
    originalPrice: 0,
    discountedPrice: 0,
  },
  {
    id: 2,
    isHotProduct: false,
    productName: "",
    unit: 0,
    originalPrice: 0,
    discountedPrice: 0,
  },
  {
    id: 3,
    isHotProduct: false,
    productName: "",
    unit: 0,
    originalPrice: 0,
    discountedPrice: 0,
  },
];

interface ProductFormProps {
  product: Product;
}

const ProductForm: React.FC<ProductFormProps> = ({ product }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [fileList, setFileList] = useState<any[]>([]);

  const handleUploadChange = (info: any) => {
    if (info.file.status === "done") {
      const url = URL.createObjectURL(info.file.originFileObj);
      setImageUrl(url);
      setFileList(info.fileList);
      message.success(`${info.file.name} file uploaded successfully`);
    } else if (info.file.status === "error") {
      message.error(`${info.file.name} file upload failed.`);
    }
  };

  const handleRemoveImage = () => {
    setImageUrl(null);
    setFileList([]);
  };
  const normFile = (e: any) => {
    if (Array.isArray(e)) {
        return e;
    }
    return e && e.fileList;
};
  return (
    <div className="bg-gray-50 p-4 rounded-lg mb-4 shadow-sm">
      <div className="flex justify-center">
        <Form.Item
          name={["products", product.id, "image"]}
          valuePropName="fileList"
          getValueFromEvent={normFile}
        >
          <Upload
            name="avatar"
            listType="picture"
            className="w-full"
            showUploadList={false}
            maxCount={1}
            onChange={handleUploadChange}
            fileList={fileList}
          >
            <UploadImg imageUrl={imageUrl} />
          </Upload>
          {imageUrl && (
            <div className="absolute top-1 right-1 shadow-sm" onClick={handleRemoveImage}>
              <Close />
            </div>
          )}
        </Form.Item>
      </div>
      <Form.Item
        name={["products", product.id, "isHotProduct"]}
        valuePropName="checked"
        initialValue={product.isHotProduct}
      >
        <CheckBox checked={product.isHotProduct} label="Hot Product?" />
      </Form.Item>
      <div className="flex gap-6">
        <div className="mb-4 flex-1">
          <Form.Item
            name={["products", product.id, "productName"]}
            rules={[{ required: true, message: "Please enter product name" }]}
            initialValue={product.productName}
          >
            <Input
              required
              label="Product Name"
              placeholder="Please enter..."
            />
          </Form.Item>
        </div>
        <div className="mb-4 flex-1">
          <Form.Item
            name={["products", product.id, "unit"]}
            rules={[{ required: true, message: "Please enter unit" }]}
            initialValue={product.unit}
          >
            <Input required label="Unit" placeholder="0" />
          </Form.Item>
        </div>
      </div>
      <div className="flex gap-6">
        <div className="mb-4 flex-1">
          <Form.Item
            name={["products", product.id, "originalPrice"]}
            rules={[{ required: true, message: "Please enter original price" }]}
            initialValue={product.originalPrice}
          >
            <Input required label="Original Price" placeholder="$0.00" />
          </Form.Item>
        </div>
        <div className="mb-4 flex-1">
          <Form.Item
            name={["products", product.id, "discountedPrice"]}
            initialValue={product.discountedPrice}
          >
            <Input label="Discounted Price" placeholder="$0.00" />
          </Form.Item>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;
