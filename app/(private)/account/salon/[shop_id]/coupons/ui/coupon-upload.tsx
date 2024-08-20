'use client'
import Button from '@/components/Button';
import { DeleteOutlined, LoadingOutlined, UploadOutlined } from '@ant-design/icons';
import { GetProp, Upload, UploadProps } from 'antd';
import Image from 'next/image';
import { useState } from 'react';

type FileType = Parameters<GetProp<UploadProps, 'beforeUpload'>>[0];

const getBase64 = (img: FileType, callback: (url: string) => void) => {
  const reader = new FileReader();
  reader.addEventListener('load', () => callback(reader.result as string));
  reader.readAsDataURL(img);
};
const beforeUpload = (file: FileType) => {
  return true;
};
type CouponUploadProps = {
  value?: string;
  onChange?: (value: string) => void;
};
const CouponUpload = ({ value: imageUrl = '', onChange: setImageUrl = () => undefined }: CouponUploadProps) => {
  const [loading, setLoading] = useState(false);

  const handleChange: UploadProps['onChange'] = (info) => {
    setLoading(true);
    getBase64(info.file.originFileObj as FileType, (url) => {
      setLoading(false);
      setImageUrl(url);
    });
  };

  const uploadButton = (
    <button style={{ border: 0, background: 'none' }} type="button">
      {loading ? <LoadingOutlined style={{ fontSize: 25 }} /> : <UploadOutlined style={{ fontSize: 25 }} />}
      <div className='text-black text-normal text-[20px]' style={{ marginTop: 8 }}>Upload</div>
    </button>
  );

  return (
    <Upload
      name="avatar"
      listType="picture-card"
      className="coupon-uploader border-0"
      showUploadList={false}
      beforeUpload={beforeUpload}
      onChange={handleChange}
      accept="image/*"
    >
      {imageUrl ? <Image src={imageUrl} alt="avatar" width={300} height={300} style={{ height: '100%', width: '100%' }} /> : uploadButton}
      {imageUrl && <Button className='absolute' icon='deleteGray' onClick={e => [e.stopPropagation(), setImageUrl('')]} outline primary />}
    </Upload>
  )
};


export default CouponUpload;
