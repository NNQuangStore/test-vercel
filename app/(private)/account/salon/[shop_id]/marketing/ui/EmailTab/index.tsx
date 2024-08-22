import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";
import EmailCampaignTable, { mockCampaignData } from "./email-campaign-table";
import EmailCampaignToolBar from "./email-campaign-tool-bar";

interface EmailCampaignTabProps {}
export const EmailCampaignTab: React.FC<EmailCampaignTabProps> = () => {
  const { shop_id = '' } = useParams();
  const route = useRouter();
  const onCreate = () => {
    route.push(`/account/salon/${shop_id}/marketing/create/email-campaign`);
  }
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

  return (
      <div className="bg-white">
        <h2 className="text-xl font-semibold mb-4">Email Campaign</h2>
        <EmailCampaignToolBar
          onSearch={console.log}
          onDelete={() => undefined}
          onCreate={onCreate}
        />
        <EmailCampaignTable data={mockCampaignData} onSelectedRowKeys={setSelectedRowKeys}/>
      </div>
  );
};
