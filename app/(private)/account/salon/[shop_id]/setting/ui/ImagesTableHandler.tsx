'use client'
import Icon from '@/assets/icons';
import Button from '@/components/Button';
import CheckBox from '@/components/CheckBox';
import { Avatar, Empty, Form, Image } from 'antd';
import { useParams } from 'next/navigation';
import { forwardRef, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react';
import { useDeleteGallery } from '../services/deleteGallery';
import { checkURLMedia, IGalleryFileItem, IGalleryItem, useGetSalonGallery } from '../services/getGallery';
import { pageLoadingRef } from '@/components/PageLoading';
import { usePublishGallery } from '../services/publishGallery';
import ModalUploadMedia, { useModalUploadMediaRef } from './ModalUpload';
import { useUploadGallery } from '../services/uploadGallery';
import { IStaffItem } from '../../employees/services/getListStaffs';
const MEDIA_SIZE = 150;
type Props = {
  type: 'PENDING' | 'APPROVED';
  staffs: IStaffItem[];
};
type Ref = {
  mutate: () => void;
}
export const useImagesTableHandlerRef = () => useRef<Ref>(null);
const ImagesTableHandler = forwardRef<Ref, Props>(({ type, staffs }, ref) => {
  const uploadRef = useModalUploadMediaRef();
  const { shop_id = '' } = useParams<{ shop_id: string }>();
  const fetchGallery = useGetSalonGallery(shop_id, type);
  const deleteGallery = useDeleteGallery(shop_id);
  const publishGallery = usePublishGallery(shop_id);
  const uploadGallery = useUploadGallery(shop_id);

  const dataList = useMemo(() => {
    if (type === 'PENDING') return staffs.map(o => {
      const gallery = fetchGallery.data?.find(gal => gal.staffId?.toString() === o.id?.toString());
      if (gallery) return gallery;

      return ({
        avatar: o.urlImage,
        staffId: o.id,
        details: [],
        staffName: o.firstName,
        status: 'PENDING',
      } as IGalleryItem);
    });
    return fetchGallery.data;
  }, [staffs, fetchGallery.data, type]);

  const onDelete = async (galleryIds: number[]) => {
    pageLoadingRef.current?.open();
    try {
      await deleteGallery.call(galleryIds);
      await fetchGallery.mutate();
    } catch (error) {
    } finally {
      pageLoadingRef.current?.close();
    }
  };
  const onPublish = async (galleryIds: number[]) => {
    pageLoadingRef.current?.open();
    try {
      await publishGallery.call(galleryIds);
      await fetchGallery.mutate();
    } catch (error) {
    } finally {
      pageLoadingRef.current?.close();
    }
  };
  const onUpload: StaffItemProps['onUpload'] = (staffId) => uploadRef.current?.open(staffId);

  const handleUploadFile = async (staffId: number, file: File) => {
    pageLoadingRef.current?.open();
    const formData = new FormData();
    formData.append('file', file);
    try {
      await uploadGallery.call({ staffId, formData });
      await fetchGallery.mutate();
    } catch (error) {
    } finally {
      pageLoadingRef.current?.close();
    }
  };

  useImperativeHandle(ref, () => ({
    mutate: () => fetchGallery.mutate(),
  }))
  return (
    <div className="flex flex-col gap-8 pt-8 px-2">
      {!fetchGallery.isLoading && !dataList?.length && <Empty />}
      {
        dataList?.map(o => (
          <div key={o.staffId} className="flex flex-col">
            <StaffItem data={o} type={type} onDelete={onDelete} onPublish={onPublish} onUpload={onUpload} />
          </div>
        ))
      }
      <ModalUploadMedia ref={uploadRef} onUploadFile={handleUploadFile} />
    </div>
  )
})
ImagesTableHandler.displayName = 'ImagesTableHandler';
export default ImagesTableHandler;
type StaffItemProps = {
  data?: IGalleryItem,
  type: 'PENDING' | 'APPROVED',
  onUpload?: (staffId: number) => void,
  onPublish?: (galleryIds: number[]) => void;
  onDelete?: (galleryIds: number[]) => void;
};
const StaffItem = ({ data, type, onDelete = () => undefined, onPublish = () => undefined, onUpload = () => undefined }: StaffItemProps) => {
  const [selection, setSelection] = useState<number[]>([]);
  const [mode, setMode] = useState<'publish' | 'remove' | null>(null);
  const onClick = (o: IGalleryFileItem) => () => {
    if (!mode) return;
    const temp = [...selection];
    const idx = selection.indexOf(o.galleryId);
    if (idx !== -1) {
      temp.splice(idx, 1);
    } else {
      temp.push(o.galleryId);
    }
    setSelection(temp);
  };

  const onCancel = () => {
    setMode(null);
    setSelection([]);
  }

  const Actions = useCallback(() => {
    if (!data?.details?.length) return null;
    if (mode === 'publish') return (
      <>
        <Button onClick={onCancel} icon='close' neutral>Cancel</Button>
        <Button disabled={!selection.length}
          onClick={() => {
            onPublish(selection);
            onCancel();
          }}
          icon='publish' primary >Accept</Button>
      </>
    )
    if (mode === 'remove') return (
      <>
        <Button onClick={onCancel} icon='close' neutral>Cancel</Button>
        <Button disabled={!selection.length} onClick={() => {
          onDelete(selection);
          onCancel();
        }} icon='delete' danger>Accept</Button>
      </>
    )
    if (type === 'PENDING')
      return <>
        <Button disabled={!data?.details.length} onClick={() => setMode('remove')} icon='delete' danger >Delete</Button>
        <Button onClick={() => data?.staffId ? onUpload(data?.staffId) : null} success icon='import'>Upload</Button>
        <Button disabled={!data?.details.length} onClick={() => setMode('publish')} icon='publish' primary >Publish</Button>
      </>
    if (type === 'APPROVED')
      return <>
        <Button onClick={() => setMode('remove')} icon='delete' danger >Delete</Button>
      </>
    return null;
  }, [mode, type, selection, data?.details]);

  return (
    <div className="flex flex-col items-start bg-[#fff] relative pt-[36px] pb-4">
      <div className="flex py-1 px-2 items-center gap-2 rounded-[100px] bg-[#fff] pr-4 absolute top-[-24px]">
        <Avatar src={data?.avatar || 'fail'} alt={data?.staffName || ''} size={48} >{data?.staffName?.[0] || 'A'}</Avatar>
        <span className="text-[#232F3E] font-poppins text-base not-italic font-medium leading-[137.5%]">{data?.staffName || 'A'}</span>
      </div>
      <div className="flex py-1 px-2 items-center gap-2 rounded-[100px] bg-[#fff] px-4 absolute top-[-24px] right-4">
        <Actions />
      </div>
      {!data?.details?.length && (
        <div className='self-stretch flex justify-center px-4'>
          <Button fullWidth onClick={() => data?.staffId ? onUpload(data?.staffId) : null} success icon='import'>Upload</Button>
        </div>
      )}
      <div className="self-stretch grid gap-2 pl-4" style={{ gridTemplateColumns: `repeat(auto-fill,minmax(${MEDIA_SIZE - 4}px, 1fr))` }}>
        {data?.details.map(o => {
          const typeMedia = checkURLMedia(o.urlImage);
          const active = selection?.includes(o.galleryId);
          return (
            <button onClick={onClick(o)} type='button' key={o.galleryId} className="flex items-center justify-center border rounded-md relative overflow-hidden">
              {
                typeMedia === 'video' ?
                  <>
                    <video src={o?.urlImage} muted style={{ width: MEDIA_SIZE, height: MEDIA_SIZE - 16 }} /> :
                    <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(0, 0, 0, 0.40)' }}>
                      <Icon type='play' />
                    </div>
                    <Image
                      width={MEDIA_SIZE}
                      height={MEDIA_SIZE - 16}
                      style={{ width: MEDIA_SIZE, height: MEDIA_SIZE - 16 }}
                      src={''}
                      alt=''
                      rootClassName='!absolute !inset-0'
                      className='!opacity-0'
                      preview={{
                        destroyOnClose: true,
                        imageRender: () => (
                          <video
                            muted
                            key={o?.urlImage + data.staffId + type}
                            width="auto"
                            style={{ height: '70vh', width: 'auto' }}
                            controls
                            autoPlay
                            src={o?.urlImage}
                          />
                        ),
                        toolbarRender: () => null,
                      }}
                    />
                  </>
                  :
                  <Image
                    alt={o.urlImage}
                    width={MEDIA_SIZE}
                    height={MEDIA_SIZE - 16}
                    style={{ width: MEDIA_SIZE, height: MEDIA_SIZE - 16 }}
                    src={o?.urlImage}
                  />
              }

              {!!mode && <div className="absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(0, 0, 0, 0.30)' }}>
                <CheckBox checked={!!active} className='absolute right-2 bottom-2' />
              </div>}
            </button>
          )
        })}
      </div>
    </div>
  )
}