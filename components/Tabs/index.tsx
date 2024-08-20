import React, { useMemo } from "react";
import { ConfigProvider, Tabs as TabsAntd, TabsProps } from "antd";
import TabsTabLabel from "./TabsTabLabel";
import { ITypeIconTabs } from "./icons";
import { colorsSet } from "@/tailwind.config";

export type ItemCustomTabsProps = {
  key: string;
  label: React.ReactNode;
  children: React.ReactNode;
  icon?: ITypeIconTabs;
};

interface Props extends Omit<TabsProps, "items"> {
  items: ItemCustomTabsProps[];
}

const Tabs: React.FC<Props> = ({ items, ...props }) => {
  const itemsConvert: TabsProps["items"] = useMemo(
    () =>
      items?.map((item) => ({
        ...item,
        label: (
          <TabsTabLabel
            label={item.label || ""}
            icon={item?.icon}
            isActive={item.key === props.activeKey}
          />
        ),
        icon: null,
      })),
    [items, props.activeKey]
  );

  return (
    <ConfigProvider
      theme={{
        components: {
          Tabs: {
            horizontalItemGutter: 0,
            inkBarColor: colorsSet["secondary-3"],
            itemSelectedColor: colorsSet["secondary-3"],
            horizontalMargin: "0 0 24px 0",
          },
        },
      }}
    >
      <TabsAntd className="antd-tabs-custom" {...props} items={itemsConvert} />
    </ConfigProvider>
  );
};

export default Tabs;
