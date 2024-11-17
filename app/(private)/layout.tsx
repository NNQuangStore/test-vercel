import dynamic from "next/dynamic";
const HomeLinks = dynamic(() => import('@/components/HomeLinks'), { ssr: false });

export default function PrivateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col min-h-screen">
      <HomeLinks />
      {children}
    </div>
  )
}