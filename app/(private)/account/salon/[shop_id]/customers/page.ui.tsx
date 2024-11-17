"use client";
import Icon from "@/assets/icons";
import Button from "@/components/Button";
import { PaginationProps } from "antd";
import { useParams, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import AddGroupButton from "./ui/AddGroupButton";
import CustomerTable, { CustomerTableNextPage } from "./ui/CustomerTable";
import DeleteButton from "./ui/DeleteButton";
import SendPromotion from "./ui/SendPromotion";
import { PageHeader } from "@/components/Header/page-header";
import { useSalonContext } from "../../services/useDetailContext";

export default function Page() {
  const router = useRouter();
  const { shop_id = "" } = useParams();
  const salonContext = useSalonContext();

  const [page, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [extendParams, setExtendParams] = useState<{
    endTime?: string;
    keyWord?: string;
    startTime?: string;
  }>({});
  const [, startTransition] = useTransition();

  const onChangePagination: PaginationProps['onChange'] = (page, size) => {
    startTransition(() => {
      setPageIndex(page);
      setPageSize(size);
    });
  };
  const onBack = () => router.push(`/account/salon/${shop_id}`);
  return (
    <div className="bg-primary-bg-0">
      <PageHeader
        title={(salonContext.data?.companyName || '') + " Salon"}
        subtitle="Coupons"
        onBack={onBack}
        rightConponent={
          <div className="flex gap-6 flex-wrap pr-5">
            <DeleteButton />
            <AddGroupButton />
            <SendPromotion />
            <Button icon="export" secondary>
              Export
            </Button>
            <Button icon="import" secondary>
              Import
            </Button>
            <Button icon="download" secondary outline>
              Template
            </Button>
          </div>
        }
      />
      <CustomerTable
        shopId={shop_id as string}
        page={page} pageSize={pageSize} onChangePagination={onChangePagination}
        keyWord={extendParams.keyWord}
        startTime={extendParams.startTime}
        endTime={extendParams.endTime}
        setExtendParams={setExtendParams}
      />
      <CustomerTableNextPage
        shopId={shop_id as string} page={page + 1} pageSize={pageSize}
        keyWord={extendParams.keyWord}
        startTime={extendParams.startTime}
        endTime={extendParams.endTime}
      />
    </div>
  );
}
