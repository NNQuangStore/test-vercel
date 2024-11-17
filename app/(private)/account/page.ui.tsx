'use client'
import Button from "@/components/Button";
import Input from "@/components/Input";
import Select from "@/components/Select";
import NewAccount from "./ui/NewAccount";
import { useState, useTransition } from "react";
import TableAccount, { TableSoftFetchPaging, TableTotal } from "./ui/TableAccount";
import { Form, Layout, PaginationProps } from "antd";
const { Content } = Layout;

const options = [
  { value: 'active', label: 'Active' },
  { value: 'locked', label: 'Locked' },
]
export default function Page() {
  const [pageIndex, setPageIndex] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [keyword, setKeyword] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const [form] = Form.useForm();

  const onChangePagination: PaginationProps['onChange'] = (page, size) => {
    startTransition(() => {
      setPageIndex(page);
      setPageSize(size);
    });
  };

  const handleFinish = (values: { keyword: string, status: string }) => {
    setKeyword(values.keyword || null);
  };

  return (
    <Layout>
      <Content className="bg-primary-bg-0 flex-col gap-6 px-5 pt-5">
        <div className="mb-5 flex justify-between items-center">
          <div className='text-2xl text-text-5 font-normal capitalize'>
            Account Summary (<TableTotal keyword={keyword} pageSize={pageSize} page={pageIndex} />)
          </div>
          <div className="flex gap-6 items-center">
            <NewAccount />
          </div>
        </div>
        <div className="bg-neutral-1 px-[16px] py-[24px] flex flex-col gap-4">
          <Form form={form} onFinish={handleFinish}>
            <>
              <div className="flex gap-6">
                <div className="w-full">
                  <Form.Item name={'keyword'} noStyle>
                    <Input placeholder='Business name, phone or email' suffixIcon="searchIcon" />
                  </Form.Item>
                </div>
                <div className="w-full">
                  <Form.Item name={'status'} noStyle>
                    <Select placeholder='All Status' options={options} />
                  </Form.Item>
                </div>
                <div className="min-w-36">
                  <Button type="submit" fullWidth secondary>Search</Button>
                </div>
              </div>
            </>
          </Form>
          <TableAccount keyword={keyword} pageSize={pageSize} page={pageIndex} onChangePagination={onChangePagination} />
          <div style={{ display: 'none' }}><TableSoftFetchPaging keyword={keyword} pageSize={pageSize} page={pageIndex + 1} /></div>
        </div>
      </Content>
    </Layout>
  )
}