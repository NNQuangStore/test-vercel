import dynamic from "next/dynamic";

const SettingTabs = dynamic(() => import('./ui/Tabs'), {
  loading: () => <p>Loading...</p>,
  ssr: false,
});
export default function Page() {
  return <SettingTabs />;
};
