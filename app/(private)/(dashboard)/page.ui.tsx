"use client";

import { Layout } from "antd";
import dayjs, { Dayjs } from "dayjs";
import { useState } from "react";
import { useGetDashboardSummary } from "./services/getDashboardSummary";
import Income from "./ui/income";
import Stats from "./ui/stats";
import TableTop from "./ui/tabletop";
const { Content, Footer } = Layout;

export default function Page() {
  const [params, setParams] = useState({ startTime: dayjs().startOf('month').format('MM-DD-YYYY'), endTime: dayjs().endOf('month').format('MM-DD-YYYY') });
  const { data } = useGetDashboardSummary(params);

  const onChangeDate = (startDate: Dayjs, endDate: Dayjs) => {
    setParams({ startTime: startDate.format('MM-DD-YYYY'), endTime: endDate.format('MM-DD-YYYY') });
  };

  return (
    <Layout>
      <Content className="p-4">
        <Stats data={data} onChangeDate={onChangeDate} />
        <div className="flex flex-wrap">
          <Income data={data} />
          <TableTop data={data} />
        </div>
      </Content>
      <Footer className="text-center">Copyright ©2024. All rights reserved</Footer>
    </Layout>
  );
}
