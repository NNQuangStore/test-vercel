"use client";
import { useParams, useRouter } from "next/navigation";
import { useGetAccountDetail } from "../services/getAccountDetail";
import { IAccountSalonItem, useGetAccountSalons } from "../salon/services/getAccountSalons";
import { useLockAccount } from "../services/lockAccount";
import { useDeleteAccount } from "../services/deleteAccount";
import UpdateAccount, { useUpdateAccountRef } from "../ui/UpdateAccount";
import Button from "@/components/Button";
import NewSalon from "./ui/NewSalon";
import EditSalonDetail, { useEditSalonDetailRef } from "./ui/EditSalon";
import { useDeleteSalon } from "../salon/services/deleteSalonAccount";
import useConfirmModal from "@/components/Modal/ConfirmModal/useConfirmModal";
import Icon from "@/assets/icons";
import Table from "@/components/Table";
import { Alert, Layout } from "antd";
import { PageHeader } from "@/components/Header/page-header";
import { setPageLoading } from "@/components/PageLoading";
import TooltipIconButton from "./ui/TooltipIconButton";
import { formatMoney } from "@/utils/format";
import moment from "moment";
const { Content } = Layout;
export default function Page() {
  const editSalonRef = useEditSalonDetailRef();
  const updateRef = useUpdateAccountRef();
  const params = useParams();
  const [modalRef, modalContext] = useConfirmModal();
  const account_id = params.account_id as string;
  const router = useRouter();
  const { data: accountDetail } = useGetAccountDetail(account_id);
  const { data: salons, isLoading } = useGetAccountSalons(account_id);
  const lockAccount = useLockAccount();
  const deleteAccount = useDeleteAccount();
  const deleteSalon = useDeleteSalon(account_id);
  const onBack = () => router.push("/account");
  const onDelete = () => {
    if (!accountDetail) return;
    modalRef.current?.openModal({
      title: "Are you sure want to delete this account?",
      subTitle: `Account: ${accountDetail.email}`,
      okText: "Yes",
      cancelText: "No",
      onConfirm: async () => {
        setPageLoading(true);
        try {
          await deleteAccount.call(account_id);
        } catch (error) {
        } finally {
          setPageLoading(false);
        }
      },
    });
  };

  const onDeleteSalon = (o: IAccountSalonItem) => {
    modalRef.current?.openModal({
      title: "Are you sure want to delete this salon?",
      subTitle: `Salon: ${o.companyName}`,
      okText: "Yes",
      cancelText: "No",
      onConfirm: async () => {
        setPageLoading(true);
        try {
          await deleteSalon.call(o.uuid);
        } catch (error) {
        } finally {
          setPageLoading(false);
        }
      },
    });
  };

  const onEdit = (record: IAccountSalonItem) => {
    editSalonRef.current?.open(record?.uuid, accountDetail ? { firstName: accountDetail?.firstName, lastName: accountDetail?.lastName } : undefined);
  };
  const onViewDetailSalon = (o: IAccountSalonItem) => router.push(`/account/salon/${o.apiKey}`);

  const onCopyLink = (record: IAccountSalonItem, type: 'scheduler' | 'booking' | 'gift-card' | 'web-staff') => () => {
    let link = '';
    switch (type) {
      case 'scheduler':
        link = `https://schedule.ontiloo.com/${record.apiKey}`;
        break;
      case 'booking':
        link = `https://booking.ontiloo.com/v2/${record.apiKey}`;
        break;
      case 'web-staff':
        link = `https://staff.ontiloo.com`;
        break;
      case 'gift-card':
        link = `https://gift.ontiloo.com/store/${record.apiKey}`;
        break;
      default:
        break;
    }
    if (!link) return;
    navigator.clipboard.writeText(link);
    window.open(link, '_blank');
  };


  return (
    <Layout>
      <Content className="bg-primary-bg-0">
        <PageHeader title={"Account Summary"} subtitle="View Detail" onBack={onBack} />
        <div className="px-5">
          <div className="rounded-[5px] px-6 py-6 bg-primary-5 shadow-custom border-[1px] border-solid border-neutral-5">
            <div className="flex justify-between -m-1">
              <div className="flex items-start gap-2 flex-grow m-1">
                <Icon type="largeAccountIcon" />
                <div className="flex flex-col gap-1">
                  <div className="text-text-1 text-2xl font-semibold">{`${accountDetail?.firstName || ""} ${accountDetail?.lastName || ""}`}</div>
                  <div className="text-text-2">{accountDetail?.phone || ""}</div>
                  <div className="text-text-2">{accountDetail?.email || ""}</div>
                </div>
              </div>
              <div className="flex gap-8 flex-grow m-1 h-fit">
                <div className="flex flex-col gap-2">
                  <div className="flex gap-2 items-center">
                    <div className="text-text-1 text-2xl">Total Revenue</div>
                    <div className="rounded-[2px] bg-primary-bg-2 p-1 flex items-center justify-center text-primary-5">24h</div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <div className="text-text-1 text-2xl font-semibold">{formatMoney(0)}</div>
                    <div className="px-1 py-[2px] flex gap-1 items-center rounded-[5px] bg-success-1">
                      <Icon type="increaseIcon" />
                      <div className="text-success-5 text-base font-medium">0%</div>
                    </div>
                  </div>
                </div>
                <div className="divide-solid border-r-[1px] border-border-3" />
                <div className="flex flex-col gap-2">
                  <div className="flex gap-2 items-center">
                    <div className="text-text-1 text-2xl">Total Staff&lsquo;s Salary</div>
                    <div className="rounded-[2px] bg-primary-bg-2 p-1 flex items-center justify-center text-primary-5">24h</div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <div className="text-text-1 text-2xl font-semibold">{formatMoney(0)}</div>
                    <div className="px-1 py-[2px] flex gap-1 items-center rounded-[5px] bg-error-1">
                      <Icon type="decreaseIcon" />
                      <div className="text-success-5 text-base font-medium">0%</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex gap-4 flex-grow m-1 flex-wrap items-end">
                <div className="flex-1" />
                <Button icon="lock" outline onClick={() => lockAccount.call(account_id)}>
                  Lock Account
                </Button>
                <Button icon="deleteGray" outline onClick={onDelete}>
                  Delete Account
                </Button>
                <Button secondary icon="edit" onClick={() => updateRef.current?.open(+(accountDetail?.id || ""))}>
                  Edit Information
                </Button>
                <NewSalon accountId={account_id} />
              </div>
            </div>
          </div>
          <div className="px-6 py-8 flex flex-col gap-6 bg-neutral-2 border-[1px] border-solid border-neutral-5 shadow-custom">
            <div className="text-text-5 text-2xl font-bold">Account&lsquo;s Salons</div>
            <div>
              <Table
                loading={isLoading}
                pagination={false}
                data={salons || []}
                rowKey={(record) => record?.uuid}
                actions={[
                  { type: "edit", onClick: onEdit },
                  { type: "delete", onClick: onDeleteSalon },
                ]}
                columns={[
                  {
                    title: "Salon Name",
                    dataIndex: "companyName",
                    className: "text-link",
                    render: (value, record) => (
                      <button className="text-link hover:underline" onClick={() => onViewDetailSalon(record)}>
                        {value}
                      </button>
                    ),
                  },
                  { title: "Phone", dataIndex: "phone" },
                  { title: "Email", dataIndex: "email" },
                  { title: "Address", dataIndex: "address" },
                  {
                    title: "Created Date",
                    dataIndex: "createDate",
                    render: val => <>{val ? moment(val).format('MM-DD-YYYY') : '--'}</>
                  },
                  {
                    title: "SMS Balance",
                    dataIndex: "sms",
                    className: "text-bold",
                    render(value) {
                      return <div>{formatMoney(value)}</div>;
                    },
                  },
                  {
                    title: "Copy Online Link",
                    dataIndex: "online_code",
                    className: "text-bold",
                    render(value, record) {
                      return (
                        <div className="flex items-center gap-4">
                          <TooltipIconButton onClick={onCopyLink(record, 'scheduler')} type="calendarIconSecondary" tooltipText="Schedule Book" />
                          <TooltipIconButton onClick={onCopyLink(record, 'booking')} type="calendarCustomerIconSecondary" tooltipText="Customer Book" />
                          <TooltipIconButton onClick={onCopyLink(record, 'gift-card')} type="giftCardIconSecondary" tooltipText="Gift Card Online" />
                          <TooltipIconButton onClick={onCopyLink(record, 'web-staff')} type="adminMobileIconSecondary" tooltipText="Admin Mobile Web" />
                        </div>
                      );
                    },
                  },
                ]}
              />
            </div>
          </div>
          {accountDetail && <UpdateAccount accounts={[accountDetail]} ref={updateRef} />}
          {accountDetail && <EditSalonDetail accountId={account_id} ref={editSalonRef} />}
          {modalContext}
        </div>
      </Content>
    </Layout>
  );
}
