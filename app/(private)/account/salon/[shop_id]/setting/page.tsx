import dynamic from "next/dynamic";

const SettingTabs = dynamic(() => import('./ui/Tabs'), {
  loading: () => <p>Loading...</p>,
});
export default function Page() {
  return <SettingTabs />;
};
