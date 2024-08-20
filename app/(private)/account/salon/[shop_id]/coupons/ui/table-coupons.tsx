import { setPageLoading } from "@/components/PageLoading";
import Switch from "@/components/Switch";
import Table, { ITableAction } from "@/components/Table";
import { formatMoney } from "@/utils/format";
import { PaginationProps } from "antd";
import { ColumnsType } from "antd/es/table/interface";
import moment from "moment";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ISalonDetailResData } from "../../../services/getSalonDetail";
import { useDeleteCoupon } from "../services/deleteCoupon";
import { IApiGetListCouponsParams, useGetListCouponByShop } from "../services/getListCouponByShop";
import { usePendingCoupon } from "../services/pendingCoupon";
import ActiveCouponsModal, { useActiveCouponsModalRef } from "./active-coupon-modal";
import CopyCouponsModal, { useCopyCouponsModalRef } from "./copy-coupon-modal";
import DeleteCouponModal from "./delete-coupon-modal";

export interface IUICouponDataItem {
  key: string;
  couponTitle: string;
  couponSubtitle: string;
  textCoupon?: string;
  type: string;
  promotion: string;
  printedQuantity: string;
  couponUsed: number;
  startDate: string;
  expiredDate: string;
  status: string;
}

export const NextPageTableCoupons = (params: IApiGetListCouponsParams) => {
  useGetListCouponByShop(params.shopId, params);
  return null;
}
interface TableCouponsProps extends IApiGetListCouponsParams {
  salonDetail: ISalonDetailResData | null | undefined;
  selectedItemsId: (values: React.Key[]) => void;
  onChangePagination?: PaginationProps['onChange'];
}

const TableCoupons: React.FC<TableCouponsProps> = ({
  salonDetail,
  selectedItemsId,
  onChangePagination = () => undefined,
  ...params
}) => {
  const activeCouponRef = useActiveCouponsModalRef();
  const copyCouponRef = useCopyCouponsModalRef();
  const { data: response, isLoading, mutate } = useGetListCouponByShop(salonDetail?.id, params);
  const router = useRouter();
  const { shop_id = "" } = useParams();
  const [deleteData, setDeleteData] = useState<string>();
  const deleteHooks = useDeleteCoupon(params);
  const pendingHooks = usePendingCoupon();

  const coupons = useMemo(() => {
    const today = moment();
    return response?.coupons.map(o => ({
      couponTitle: o.couponName || '--',
      couponSubtitle: o.subTitle || '--',
      printedQuantity: `${o.totalPrint ? o.totalPrint : 0} | ${o.quantity || 0}`,
      couponUsed: o.totalUsed || 0,
      expiredDate: `${moment(o.endDate).diff(today, 'day')} days`,
      status: o.status,
      promotion: `${o.discountType === 0 ? (o.discountValue.toLocaleString() + '%') : (formatMoney(o.discountValue))}`,
      startDate: moment(o.startDate).format('MM-DD-YYYY'),
      type: o.sourceType,
      key: o.id?.toString() || '',
    } as IUICouponDataItem))
  }, [response]);

  const handleDelete = async () => {
    if (!deleteData) return;
    setDeleteData(undefined);
    setPageLoading(true);
    try {
      const res = await deleteHooks.call(deleteData);
      if (res) mutate();
    } catch (error) {
    } finally {
      setPageLoading(false);
    }
  };
  const updatePendingCoupon = async (id: string) => {
    setPageLoading(true);
    try {
      await pendingHooks.call(id);
      await mutate();
    } catch (error) {
    } finally {
      setPageLoading(false);
    }
  };
  const handleActiveStatus = (record: IUICouponDataItem, val: boolean) => {
    if (!record) return false;
    if (!val) {
      updatePendingCoupon(record.key);
      return true;
    }
    const coupon = response?.coupons.find(o => o.id.toString() === record.key);
    if (!coupon) return false;
    activeCouponRef.current?.open(coupon);
    return false;
  };

  const actions: ITableAction<IUICouponDataItem>[] = useMemo(() => [
    {
      type: "edit",
      withLink: (record) => ({
        pathname: `/account/salon/${shop_id}/coupons/${record.key}/edit`,
        query: params,
      }),
    },
    {
      type: "delete",
      onClick(record) {
        setDeleteData(record.key);
      },
    },
    {
      type: "statistics",
      onClick(record) {
        router.push(`/account/salon/${shop_id}/coupons/${record.key}`);
      },
    },
    {
      type: "copy",
      onClick(record) {
        const coupon = response?.coupons.find(o => o.id.toString() === record.key);
        if (!coupon) return;
        copyCouponRef.current?.open(coupon);
      },
    },
  ], [params, response?.coupons]);

  const headers: ColumnsType<IUICouponDataItem> = useMemo(() => [
    {
      title: "Coupon Title",
      dataIndex: "couponTitle",
      key: "couponTitle",
    },
    {
      title: "Type",
      dataIndex: "type",
      key: "type",
    },
    {
      title: "Promotion",
      dataIndex: "promotion",
      key: "promotion",
    },
    {
      title: "Printed Quantity",
      dataIndex: "printedQuantity",
      key: "printedQuantity",
    },
    {
      title: "Coupon Used",
      dataIndex: "couponUsed",
      key: "couponUsed",
    },
    {
      title: "Start Date",
      dataIndex: "startDate",
      key: "startDate",
    },
    {
      title: "Expired Date",
      dataIndex: "expiredDate",
      key: "expiredDate",
    },
    {
      title: "Status",
      dataIndex: "status",
      render(value, record) {
        return (
          <SwitchValue
            key={record.key + value + record.expiredDate}
            defaultValue={value === "ACTIVE"}
            onChange={(val) => handleActiveStatus(record, val)}
          />
        );
      },
    },
  ], [response?.coupons]);

  const pagination = useMemo(() => ({
    total: response?.total, onChange: onChangePagination,

  }), [response?.total, onChangePagination]);
  return (
    <>
      <div className="flex flex-1 flex-col bg-white rounded-sm px-4 py-0 mx-5">
        <h2 className="text-xl font-semibold my-6">Coupons ({response?.total})</h2>
        <Table
          loading={isLoading}
          data={coupons}
          scroll={{ x: 1250 }}
          actions={actions}
          columns={headers}
          pagination={pagination}
        />
      </div>
      <CopyCouponsModal
        ref={copyCouponRef}
        mutate={mutate}
      />
      <DeleteCouponModal
        visible={!!deleteData}
        onCancel={() => setDeleteData(undefined)}
        onDelete={handleDelete}
      />
      <ActiveCouponsModal
        ref={activeCouponRef}
        mutate={mutate}
      />
    </>
  );
};

export default TableCoupons;

const SwitchValue = ({ defaultValue, onChange }: { defaultValue: boolean, onChange: (value: boolean) => boolean; }) => {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  const handleOnChange = (_val: boolean) => {
    const accept = onChange(_val);
    if (!accept) return;
    setValue(_val);
  };

  return (
    <Switch
      value={value}
      labelOn="Active"
      labelOff="Pending"
      onChange={handleOnChange}
    />
  )
}