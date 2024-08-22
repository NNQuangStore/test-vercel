import React, { useState } from "react";
import SmsCampainToolBar from "./sms-campaign-tool-bar";
import SmsCampainTable, { mockCampaignTable } from "./sms-campaign-table";
import { PageHeader } from "@/components/Header/page-header";
import { useParams, useRouter } from "next/navigation";

interface SmsCampaignTabProps {}
export const SmsCampaignTab: React.FC<SmsCampaignTabProps> = () => {
  const { shop_id = '' } = useParams();
  const route = useRouter();
  const onCreate = () => {
    route.push(`/account/salon/${shop_id}/marketing/create/sms-campaign`);
  }
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  
  return (
      <div className="bg-white">
        <h2 className="text-xl font-semibold mb-4">SMS Campaign</h2>
        <SmsCampainToolBar
          onSearch={console.log}
          onDelete={() => undefined}
          onCreate={onCreate}
        />
        <SmsCampainTable data={mockCampaignTable} onSelectedRowKeys={setSelectedRowKeys}/>
      </div>
  );
};
