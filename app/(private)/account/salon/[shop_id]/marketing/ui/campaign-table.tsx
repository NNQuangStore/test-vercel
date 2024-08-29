import ArrowDown from "@/assets/icons/arrowDown";
import Table, { ITableAction } from "@/components/Table";
import { colorsSet } from "@/tailwind.config";
import { PaginationProps, Spin } from "antd";
import Dropdown from "antd/es/dropdown";
import React, { useMemo } from "react";
import { MenuInfo } from "rc-menu/lib/interface";
import { IApiGetCampaignsParams, ICampaignItem, useGetCampaigns } from "../services/getCampaigns";
import { useDeleteCampaign } from "../services/deleteCampaign";
import useConfirmModal from "@/components/Modal/ConfirmModal/useConfirmModal";
import { setPageLoading } from "@/components/PageLoading";
import { useRouter } from "next/navigation";
import { useUpdateStatusCampaign } from "../services/updateStatusCampaign";
import { formatMoney } from "@/utils/format";

interface SmsCampainTableProps {
  shopId: string;
  page: number;
  size: number;
  title: string;
  status: string | null;
  type: 'SMS' | 'EMAIL';
  onChangePagination?: PaginationProps['onChange'];
}
export enum ECampaignStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  SENT = 'SENT',
  DELETED = 'DELETED'
}

export const statusOptions = {
  [ECampaignStatus.SENT]: {
    label: "Sent",
    colorClass: "blue",
    color: colorsSet["secondary-3"],
    background: colorsSet["primary-bg-1"],
  },
  [ECampaignStatus.PENDING]: {
    label: "Pending",
    colorClass: "orange",
    color: colorsSet["waring-6"],
    background: colorsSet["waring-5"],
  },

  [ECampaignStatus.APPROVED]: {
    label: "Approved",
    colorClass: "approved",
    color: colorsSet["success-1"],
    background: colorsSet["success-5"],
  },
};

export const dropdownItems = Object.keys(statusOptions).map((status) => ({
  label: statusOptions[status as keyof typeof statusOptions].label,
  key: status,
  style: {
    color: statusOptions[status as keyof typeof statusOptions].color,
    background: statusOptions[status as keyof typeof statusOptions].background,
    fontWeight: "500",
    margin: "2px 0px",
  },
}));
interface TableSoftFetchPagingProps extends IApiGetCampaignsParams {
  shopId: string;
};

export const TableSoftFetchPaging = ({ shopId, ...params }: TableSoftFetchPagingProps) => {
  useGetCampaigns(shopId, params);
  return null;
};

const CampaignTable: React.FC<SmsCampainTableProps> = ({
  shopId,
  onChangePagination = () => undefined,
  ...params
}) => {
  const router = useRouter();
  const [modalRef, modalContext] = useConfirmModal();
  const { data: response, mutate, isLoading } = useGetCampaigns(shopId, params);
  const deleteHooks = useDeleteCampaign(shopId);
  const updateStatusHooks = useUpdateStatusCampaign(shopId);

  const campaigns: ICampaignItem[] = useMemo(() => response?.campaigns || [], [response]);

  const onDelete = (record: ICampaignItem) => {
    modalRef.current?.openModal({
      title: 'Are you sure want to delete this campaign?',
      subTitle: `Campaign: ${record.title}`,
      okText: 'Yes',
      cancelText: 'No',
      onConfirm: async () => {
        setPageLoading(true);
        try {
          const res = await deleteHooks.call(record.id);
          if (res) mutate();
        } catch (error) {
        } finally {
          setPageLoading(false);
        }
      },
    });
  };
  const handleMenuClick = (record: ICampaignItem) => (e: MenuInfo) => {
    const newStatus = e.key as "Sent" | "Pending" | "Cancel";
    modalRef.current?.openModal({
      title: 'Are you sure want to change status this campaign?',
      subTitle: `Campaign: ${record.title}`,
      okText: 'Yes',
      cancelText: 'No',
      onConfirm: async () => {
        setPageLoading(true);
        try {
          const res = await updateStatusHooks.call({ campaignId: record.id, status: newStatus });
          if (res) mutate();
        } catch (error) {
        } finally {
          setPageLoading(false);
        }
      },
    });
  };

  const columns = useMemo(() => [
    { title: "Title", dataIndex: "title", key: "title", width: 250 },
    {
      title: "Promotion",
      dataIndex: "promotion",
      key: "promotion",
      width: 200,
    },
    { title: "Customer", dataIndex: "totalCustomer", key: "totalCustomer", width: 200 },
    {
      title: params.type === 'SMS' ? "SMS Quantity" : "Email Quantity",
      dataIndex: "totalSms",
      key: "totalSms",
      width: 250,
    },
    {
      title: "Total Cost",
      dataIndex: "totalCost",
      key: "totalCost",
      width: 200,
      render: (value: number) => formatMoney(value),
    },
    {
      title: "Created Date",
      dataIndex: "createdDate",
      key: "createdDate",
      width: 250,
    },
    { title: "Send Time", dataIndex: "sendTime", key: "sendTime", width: 250 },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (status: keyof typeof statusOptions, record: ICampaignItem) => (
        <Dropdown
          menu={{ items: dropdownItems, onClick: handleMenuClick(record) }}
          trigger={["click"]}
        >
          <div
            className={`tag ${statusOptions[status].colorClass} flex justify-between w-[120px]`}
          >
            <span className="flex-1 text-center">{statusOptions[status].label}</span> <ArrowDown />
          </div>
        </Dropdown>
      ),
    },
  ], []);

  const actions: ITableAction<ICampaignItem>[] = useMemo(() => [
    {
      type: "edit",
      onClick: (record) => {
        if (params.type === 'SMS') {
          router.push(`/account/salon/${shopId}/marketing/${record.id}/sms-campaign`);
          return;
        }
        router.push(`/account/salon/${shopId}/marketing/${record.id}/email-campaign`);
      },
    },
    {
      type: "delete",
      onClick: (record) => onDelete(record),
    },
  ], [shopId]);

  const pagination = useMemo(
    () => ({
      total: response?.total,
      onChange: onChangePagination,
    }),
    [response?.total, onChangePagination]
  );

  return (
    <div className="py-4">
      <Spin spinning={isLoading}>
        <Table
          data={campaigns}
          scroll={{ x: 1500 }}
          columns={columns}
          actions={actions}
          rowKey="id"
          pagination={pagination}
        />
      </Spin>
      {modalContext}
    </div>
  );
};

export default CampaignTable;
