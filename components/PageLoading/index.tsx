'use client'
import React, { forwardRef, useImperativeHandle, useState } from 'react'
import Modal from '../Modal';
import Loading from './Loading';
type Ref = {
  open: () => void;
  close: () => void;
  setOpen: (value: boolean) => void;
};

export const pageLoadingRef = React.createRef<Ref>();
export const setPageLoading = (value: boolean) => pageLoadingRef.current?.setOpen(value);
const PageLoading = forwardRef<Ref>(({ }, ref) => {
  const [open, setOpen] = useState(false);
  useImperativeHandle(ref, () => ({
    open: () => setOpen(true),
    close: () => setOpen(false),
    setOpen: (value: boolean) => setOpen(value),
  }));
  if (!open) return null;
  return (
    <Modal open closable={false} width={300} classNames={{
      content: '!bg-transparent !shadow-none opacity-70',
      body: 'flex items-center justify-center'
    }} ><Loading /></Modal>
  )
})

export const LoadingUI = () => <Modal open closable={false} width={300} classNames={{
  content: '!bg-transparent !shadow-none opacity-70',
  body: 'flex items-center justify-center'
}} ><Loading /></Modal>;
PageLoading.displayName = 'PageLoading';
export default PageLoading;
