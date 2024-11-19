'use client'
import Button from '@/components/Button';
import Modal from '@/components/Modal';
import { Form } from 'antd';
import Image from 'next/image';
import React, { forwardRef, InputHTMLAttributes, useImperativeHandle, useRef, useState } from 'react';
function formatBytes(bytes: number, decimals = 2) {
  if (!+bytes) return '0 Bytes'

  const k = 1024
  const dm = decimals < 0 ? 0 : decimals
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']

  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`
}

const MAX_SIZE_IMAGE = 8000000;
type Props = {
  onUploadFile: (staffId: number, targetFile: File) => void;
};
type Ref = {
  open: (staffId: number) => void;
};

export const useModalUploadMediaRef = () => useRef<Ref>(null);
export const globalModalUploadMediaRef = React.createRef<Ref>();
const ModalUploadMedia = forwardRef<Ref, Props>(({ onUploadFile }, ref) => {
  const [form] = Form.useForm();
  const [open, setOpen] = useState(false);
  const onClose = () => setOpen(false);
  const onFinish = (values: any) => {
    const data = values as { staffId: number, file: FileUploadType };
    onUploadFile(data.staffId, data.file.origin);
    onClose();
  };

  useImperativeHandle(ref, () => ({
    open: (staffId) => {
      form.resetFields();
      form.setFieldValue('staffId', staffId);
      setOpen(true);
    }
  }));
  return (
    <Modal destroyOnClose width={'auto'} classNames={{ content: '!p-4' }} open={open} onClose={onClose}>
      <Form form={form} onFinish={onFinish}>
        <Form.Item noStyle name={'staffId'} />
        <div className="flex flex-col gap-4">
          <Form.Item noStyle name={'file'}>
            <DraggerUpload />
          </Form.Item>
          <Form.Item shouldUpdate noStyle>
            {({ getFieldValue }) => {
              const file = getFieldValue('file');
              return <Button disabled={!file || file?.size > MAX_SIZE_IMAGE} fullWidth success icon='import' type='submit'>Upload</Button>
            }}
          </Form.Item>
        </div>
      </Form>
    </Modal>
  )
})
ModalUploadMedia.displayName = 'ModalUploadMedia';
export default ModalUploadMedia;

type FileUploadType = {
  source: any,
  type: string, name: string, size: number;
  origin: File;
};
const DraggerUpload = ({ value: file, onChange: setFile = () => undefined }: { value?: FileUploadType | null, onChange?: (value: FileUploadType | null) => void }) => {

  const onChangeFile: InputHTMLAttributes<HTMLInputElement>['onChange'] = (e) => {
    const _file = e?.target?.files?.[0];
    if (!_file) return;
    setFile(null);
    if (!_file.type.includes('video/')) {
      const reader = new FileReader();

      reader.addEventListener("load", function (e) {
        const readerTarget = e.target;
        setFile({ source: readerTarget?.result, type: _file.type, name: _file.name, size: _file?.size, origin: _file });
      });
      reader.readAsDataURL(_file);
    } else {
      const videourl = URL.createObjectURL(_file);
      setFile({ source: videourl, type: _file.type, name: _file.name, size: _file?.size, origin: _file });
    }
  }

  return (
    <>
      <label className="picture" htmlFor="picture__input">
        <span className="picture__image">{file ? (
          <>
            {file.type.includes('video/') ?
              <video src={file.source} style={{ height: '70vh', width: 'auto' }} muted autoPlay /> :
              <Image alt={"upload"} src={file.source} width={'1000'} height={'1000'} style={{ height: '70vh', width: 'auto' }} />}
            <div style={{ color: file?.size > MAX_SIZE_IMAGE ? '#f00' : '#1D2129' }}>{file?.size > MAX_SIZE_IMAGE ? <span>Exceed size of {file?.type.includes('video/') ? 'video' : 'image'}: </span> : <span>Size: </span>} {formatBytes(Math.round(file?.size))}/{Math.round(MAX_SIZE_IMAGE / 1e+6)}MB</div>
          </>
        ) : <div className='bg-[#ddd] flex items-center justify-center text-[#aaa]' style={{
          aspectRatio: '16 /9', height: 400, width: 400,
        }}>
          <span>Click to upload new media</span>
        </div>}</span>
      </label>
      <input
        onChange={onChangeFile} type="file" name="picture__input" id="picture__input"
        accept="image/png, image/jpeg, video/*"
        className='opacity-0 absolute'
      />
    </>
  )
}
