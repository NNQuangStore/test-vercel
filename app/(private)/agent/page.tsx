'use client'
import Button from "@/components/Button";
import DatePicker from "@/components/DatePicker";
import Input from "@/components/Input";
import { Form, Layout, PaginationProps } from "antd";
import TableAgent, { TableTotal } from "./ui/TableAgent";
import { useState, useTransition } from "react";
import NewAgent from "./ui/NewAgent";
const { Content } = Layout;

export default function Page() {
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [keyword, setKeyword] = useState<string | null>(null);
  const [startTime, setStartTime] = useState<string | null>(null);
  const [endTime, setEndTime] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const [form] = Form.useForm();
  const onChangePagination: PaginationProps['onChange'] = (page, size) => {
    startTransition(() => {
      setPageIndex(page);
      setPageSize(size);
    });
  };
  const handleFinish = (values: any) => {
    startTransition(() => {
      setKeyword(values.keyword || null);
      setStartTime(values.startTime ? values.startTime.format('YYYY-MM-DD') : null);
      setEndTime(values.endTime ? values.endTime.format('YYYY-MM-DD') : null);
    });
  };

  return (
    <Layout>
      <Content className="bg-primary-bg-0 flex-col gap-6 px-5 pt-5">
        <div className="mb-5 flex justify-between items-center">
          <div className='text-2xl text-text-5 font-normal capitalize'>
            Agent Management (
            <TableTotal
              keyword={keyword}
              pageSize={pageSize}
              page={pageIndex}
              startTime={startTime}
              endTime={endTime}
            />)
          </div>
          <div className="flex gap-6 items-center">
            <NewAgent />
          </div>
        </div>
        <div className="bg-neutral-1 px-[16px] py-[24px] flex flex-col gap-4">
          <Form form={form} onFinish={handleFinish}>
            <>
              <div className="flex gap-6">
                <div className="w-full">
                  <Form.Item name={'keyword'} noStyle>
                    <Input placeholder='Agent Name, Phone or Email' suffixIcon="searchIcon" />
                  </Form.Item>
                </div>
                <div className="w-full">
                  <Form.Item name={'startTime'} noStyle>
                    <DatePicker format={'MM-DD-YYYY'} placeholder='Register Date From' suffixIcon="searchIcon" />
                  </Form.Item>
                </div>
                <div className="w-full">
                  <Form.Item name={'endTime'} noStyle>
                    <DatePicker format={'MM-DD-YYYY'} placeholder='Register Date To' suffixIcon="searchIcon" />
                  </Form.Item>
                </div>
                <div className="min-w-36">
                  <Button type="submit" fullWidth secondary>Search</Button>
                </div>
              </div>
            </>
          </Form>
          <TableAgent
            keyword={keyword}
            pageSize={pageSize}
            page={pageIndex}
            startTime={startTime}
            endTime={endTime}
            onChangePagination={onChangePagination}
          />
        </div>
      </Content>
    </Layout>
  )
}
