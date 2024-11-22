"use client";
import { colorsSet } from "@/tailwind.config";
import { Layout } from "antd";
import { useParams, useRouter } from "next/navigation";
import SubBarHeader from "./ui/sub-bar-header";
import SubBarSalonInfo from "./ui/sub-bar-salon-info";
import SubBarIncomeInfo from "./ui/sub-bar-income-info";
import Statistics, { mockupDataStatistic } from "./ui/statistics";
import EmployeeList from "./ui/employee-list";
import { formatPhoneNumber } from "@/utils/format";
import useConfirmModal from "@/components/Modal/ConfirmModal/useConfirmModal";
import { useDeleteSalon } from "../../services/deleteSalonAccount";
import EditSalon, { useEditSalonDetailRef } from "./ui/edit";
import { useSalonContext } from "../../services/useDetailContext";
import { setPageLoading } from "@/components/PageLoading";
import EmployeeTable from "../employees/ui/EmployeeTable";

export default function Page() {
  const { shop_id = "" } = useParams<{ shop_id: string }>();
  const { data, mutate } = useSalonContext();
  const router = useRouter();
  const modalEditRef = useEditSalonDetailRef();
  const [modalRef, modalContext] = useConfirmModal();
  const deleteSalon = useDeleteSalon();
  const onBack = () => data?.accountId ? router.push(`/account/${data?.accountId}`) : router.push('/accounts');
  const onEditSalon = () => modalEditRef.current?.open(data?.uuid || '', data);

  const onDeleteSalon = () => modalRef.current?.openModal({
    title: 'Are you sure want to delete this salon?',
    subTitle: `Salon: ${data?.companyName}`,
    okText: 'Yes',
    cancelText: 'No',
    onConfirm: async () => {
      setPageLoading(true);
      try {
        await deleteSalon.call(data?.uuid || '')
      } catch (error) {
      } finally {
        setPageLoading(false);
      }
    },
  });

  const onNavigateToSetting = () => {
    router.push(`/account/salon/${shop_id}/setting`);
  };

  const onCopyLink = (type: 'scheduler' | 'booking' | 'gift-card' | 'web-staff') => {
    if (!data) return;
    let link = '';
    switch (type) {
      case 'scheduler':
        link = `https://schedule.ontiloo.com/${data.apiKey}`;
        break;
      case 'booking':
        link = `https://booking.ontiloo.com/${data.apiKey}`;
        break;
      case 'web-staff':
        link = `https://staff.ontiloo.com`;
        break;
      case 'gift-card':
        link = `https://gift.ontiloo.com/store/${data.apiKey}`;
        break;
      default:
        break;
    }
    if (!link) return;
    navigator.clipboard.writeText(link);
    window.open(link, '_blank');
  };

  return (
    <Layout style={{ height: 'calc(100vh - 65px)' }}>
      <Layout.Sider
        width={430}
        style={{
          backgroundColor: colorsSet["salon-sub-sibar-bg"],
          padding: "16px",
          overflowY: "auto"
        }}
      >
        {/* Sub-bar components */}
        <SubBarHeader
          onBack={onBack}
          name={((data?.companyName || '') + ' Salon') || '--'}
          detail={((data?.companyName || '') + ' Salon') || '--'}
        />
        <SubBarSalonInfo
          name={data?.companyName || '--'}
          phone={formatPhoneNumber(data?.phone)}
          email={data?.email || '--'}
          address={[data?.address, data?.city, data?.state, data?.zip].filter(o => !!o).join(', ')}
          onDelete={onDeleteSalon}
          onSetting={onNavigateToSetting}
          onEdit={onEditSalon}
          onCopyLink={onCopyLink}
        />
        <SubBarIncomeInfo
          totalIncome={259765.24}
          cardFee={1000000}
          creditCard={2000000}
          cash={1000000}
          giftCard={1000000}
          loyalty={2000000}
          other={1229898}
        />
      </Layout.Sider>
      <Layout.Content style={{ flex: "1", overflowY: "auto" }}>
        <div className="p-4">
          <Statistics
            shopId={shop_id}
            // @ts-ignore
            statisticsData={mockupDataStatistic}
            onAddCustomer={() => undefined}
            onChangeDateRangePicker={() => undefined}
          />
          <EmployeeTable shopId={shop_id} />
        </div>
      </Layout.Content>
      {modalContext}
      <EditSalon mutate={mutate} ref={modalEditRef} />
    </Layout>
  );
}
