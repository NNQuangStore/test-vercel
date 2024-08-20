import { HomeLinks } from "@/components/HomeLinks";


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