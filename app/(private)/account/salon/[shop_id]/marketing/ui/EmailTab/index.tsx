import { useParams, useRouter } from "next/navigation";
import React, { useState, useTransition } from "react";
import CampaignToolBar, { CampaignToolBarProps } from "../campaign-tool-bar";
import CampaignTable from "../campaign-table";
import { PaginationProps } from "antd";

interface EmailCampaignTabProps { }
export const EmailCampaignTab: React.FC<EmailCampaignTabProps> = () => {
  const { shop_id = '' } = useParams();
  const shopId = shop_id as string;
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [keyword, setKeyword] = useState<string>('');
  const [status, setStatus] = useState<string | null>('');
  const [, startTransition] = useTransition();

  const route = useRouter();
  const onCreate = () => {
    route.push(`/account/salon/${shop_id}/marketing/create/email-campaign`);
  }

  const handleSearch: CampaignToolBarProps['onSearch'] = (value) => {
    startTransition(() => {
      setKeyword(value.title);
      setStatus(value.status);
    });
  }

  const onChangePagination: PaginationProps['onChange'] = (page, size) => {
    startTransition(() => {
      setPageIndex(page);
      setPageSize(size);
    });
  };

  return (
    <div className="bg-white">
      <h2 className="text-xl font-semibold mb-4">Email Campaign</h2>
      <CampaignToolBar type="EMAIL" onSearch={handleSearch} onCreate={onCreate} />
      <CampaignTable
        type="EMAIL"
        page={pageIndex} size={pageSize} shopId={shopId} status={status} title={keyword}
        onChangePagination={onChangePagination}
      />
    </div>
  );
};
