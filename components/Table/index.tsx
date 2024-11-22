"use client";
import {
  TableProps,
  Table as TableAnt,
  ConfigProvider,
  TablePaginationConfig,
} from "antd";
import React, { useMemo, useState } from "react";
import Button from "../Button";
import { Poppins } from "next/font/google";
import { colorsSet } from "@/tailwind.config";
import SelectRowPerPage from "./SelectRowPerPage";
import Link from "next/link";

const poppins = Poppins({
  subsets: ["latin"],
  display: "auto",
  weight: "400",
});

enum TableActionEnum {
  edit = "edit",
  delete = "delete",
  pinCode = "pinCode",
  sms = "sms",
  extendSms = "extendSms",
  statistics = "statistics",
  copy = "copy",
  visible = "visible",
  custom = "custom",
  calendar = "calendar",
}
type TypeActionKeys = keyof typeof TableActionEnum;

export type ITableAction<ModalRecord = any> = {
  withLink?: (record: ModalRecord) => { pathname: string; query?: any };
  params?: string;
  type: TypeActionKeys;
  onClick?: (record: ModalRecord) => void; // Updated to include onClick handler
  component?: (record: ModalRecord) => React.ReactNode;
};

export type RowPerPageOption = {
  label: string;
  value: string | number;
};

const tableTheme = {
  components: {
    Pagination: {
      borderRadius: 4,
      colorText: colorsSet["neutral-7"],
      fontWeightStrong: 400,
      fontSize: 14,
      colorBgContainer: colorsSet["neutral-4"],
      colorPrimary: "white",
      colorPrimaryHover: "white",
      itemActiveBg: colorsSet["secondary-3"],
    },
  },
};
const rowClassName = (_: unknown, index: number) =>
  index % 2 === 0 ? "bg-white" : "bg-neutral-3";
interface Props extends TableProps {
  data?: TableProps["dataSource"];
  columns?: TableProps["columns"];
  pagination?: TableProps["pagination"];
  scroll?: TableProps["scroll"];
  actions?: ITableAction[];
  rowSelection?: TableProps["rowSelection"];
  rowKey?: TableProps["rowKey"];
}

const Table = ({
  data,
  columns,
  actions,
  pagination,
  scroll,
  rowSelection,
  rowKey,
  ...props
}: Props) => {
  const [currentPageSize, setCurrentPageSize] = useState(10);

  const renderAction = (
    { type, onClick, withLink, component }: ITableAction,
    record: any
  ) => {
    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation(); // Correctly stop event propagation
      onClick && onClick(record);
    };

    if (withLink && type === "edit") {
      const { pathname, query } = withLink(record);
      return (
        <Link href={{ pathname, query }}>
          <Button ghost icon="edit" />
        </Link>
      );
    }

    switch (type) {
      case "edit":
        return <Button ghost icon="edit" onClick={handleClick} />;
      case "delete":
        return <Button danger icon="delete" onClick={handleClick} />;
      case "visible":
        return <Button success icon="show" onClick={handleClick} />;
      case "pinCode":
        return <Button neutral icon="password" onClick={handleClick} />;
      case "sms":
        return <Button purple icon="sms" onClick={handleClick} />;
      case "extendSms":
        return <Button purple icon="extendSms" onClick={handleClick} />;
      case "copy":
        return <Button purple icon="copy" onClick={handleClick} />;
      case "statistics":
        return <Button neutral icon="report" onClick={handleClick} />;
      case "calendar":
        return <Button neutral icon="calendar" onClick={handleClick} />;
      case "custom":
        return component ? component(record) : null;
      default:
        return null;
    }
  };

  const _columns: TableProps["columns"] = useMemo(() => {
    if (!actions) return columns;
    return columns?.concat([
      {
        title: "Actions",
        render: (_: any, record: any) => {
          return (
            <div className="flex gap-1 items-center">
              {actions.map((o) => (
                <React.Fragment key={o.type}>
                  {renderAction(o, record)}
                </React.Fragment>
              ))}
            </div>
          );
        },
      },
    ]);
  }, [columns, actions]);

  const combinedPaginationConfig = useMemo(() => {
    if (pagination === false) return false;
    const basePaginationConfig: TablePaginationConfig = {
      pageSize: currentPageSize,
      showTotal: (total: number) => (
        <SelectRowPerPage
          total={total}
          currentPageSize={currentPageSize}
          setCurrentPageSize={(_size) => {
            if (currentPageSize !== _size) {
              const onChangeSize = (pagination as TablePaginationConfig)
                ?.onChange;
              if (onChangeSize) {
                onChangeSize(1, _size as number);
              }
            }
            setCurrentPageSize(_size);
          }}
        />
      ),
      position: ["bottomRight"],
      locale: {
        items_per_page: "Displaying",
      },
      onShowSizeChange(_current, size) {
        setCurrentPageSize(size);
      },
      showSizeChanger: false,
    };

    return { ...basePaginationConfig, ...pagination };
  }, [currentPageSize, setCurrentPageSize, pagination]);

  return (
    <ConfigProvider theme={tableTheme}>
      <TableAnt
        {...props}
        rootClassName="ant-table-custom"
        className={poppins.className}
        dataSource={data}
        columns={_columns}
        pagination={combinedPaginationConfig}
        scroll={scroll}
        rowClassName={rowClassName}
        rowSelection={rowSelection}
        rowKey={rowKey}
      />
    </ConfigProvider>
  );
};

export default Table;
