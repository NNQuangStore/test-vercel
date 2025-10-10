"use client";

import IcHeaderAccountSummary from "@/assets/icons/icHeaderAccountSummary";
import IcHeaderAgentManagement from "@/assets/icons/icHeaderAgentManagement";
import IcHeaderDashBoard from "@/assets/icons/icHeaderDashBoard";
import IcHeaderSmsManager from "@/assets/icons/icHeaderSmsManager";
import { colorsSet } from "@/tailwind.config";
import { Layout, Popover } from "antd";
import clsx from "clsx";
import { Poppins } from "next/font/google";
import Image from "next/image";
import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import ProfileImage from "./ui/profileimage";
import PageLoading, { pageLoadingRef } from "../PageLoading";
import Button from "../Button";
import { getCookie, getCookies } from "cookies-next";

const { Header } = Layout;

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: "600",
});

type LinkProps = {
  href?: string;
  active?: boolean;
  label?: string;
};

const Link = ({ href = "", active = false, label = "" }: LinkProps) => {
  return (
    <NextLink
      className={clsx(
        "text-lg font-semibold not-italic uppercase text-white",
        poppins.className
      )}
      href={href}
    >
      {label}
    </NextLink>
  );
};

enum Role {
  ADMIN = '0',
  AGENT = '1'
}

const navigationItems = [
  {
    label: "Dashboard",
    href: "/",
    icon: (active: boolean, hover: boolean) => (
      <IcHeaderDashBoard
        fill={active || hover ? colorsSet["text-1"] : "white"}
      />
    ),
    role: [Role.ADMIN, Role.AGENT]
  },
  {
    label: "Account Summary",
    href: "/account",
    icon: (active: boolean, hover: boolean) => (
      <IcHeaderAccountSummary
        fill={active || hover ? colorsSet["text-1"] : "white"}
      />
    ),
    role: [Role.ADMIN, Role.AGENT]
  },
  {
    label: "Agent Management",
    href: "/agent",
    icon: (active: boolean, hover: boolean) => (
      <IcHeaderAgentManagement
        fill={active || hover ? colorsSet["text-1"] : "white"}
      />
    ),
    role: [Role.ADMIN]
  },
  {
    label: "SMS Manager",
    href: "/sms",
    icon: (active: boolean, hover: boolean) => (
      <IcHeaderSmsManager
        fill={active || hover ? colorsSet["text-1"] : "white"}
      />
    ),
    role: [Role.ADMIN]
  },
];

const convertName = (name: string) => {
  return name.split(/(?=[A-Z])/).join(" ");
};

export function HomeLinks() {
  const pathname = usePathname();
  const router = useRouter();
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const cookies = getCookies();
  const role = (cookies?.role as Role) || Role.AGENT;

  const name = convertName(cookies?.fullName || 'User');

  const onLogout = async () => {
    pageLoadingRef.current?.open();
    try {
      const res = await fetch("api/logout", { method: "POST" });
      if (res.ok) {
        window.location.href = location.origin;
      }
    } catch (error) { } finally {
      pageLoadingRef.current?.close();
    }
  };

  const initials = useMemo(
    () =>
      name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase(),
    [name]
  );

  return (
    <>
      <Header className="!bg-gradient-to-r bg-[#002952] sticky top-0 z-[1000] !px-4" style={{ height: 'unset' }}>
        <div className="mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/images/logo.svg"
              alt="Logo"
              width={48}
              height={48}
              className=""
            />
            <nav className="flex">
              <ul className="flex justify-start flex-nowrap ">
                {navigationItems.map((item, index) => {
                  const { icon } = item;
                  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                  const isHovered = hoverIndex === index;
                  const isVisible = item.role.includes(role);
                  if (!isVisible) return null;

                  return (
                    <NextLink
                      key={item.href}
                      className={`flex items-center justify-center min-w-fit opacity-80 text-[#F0F6FC] text-lg mr-2 p-2 hover:text-text-1 hover:bg-[#ffffff23] ${isActive
                        ? "!text-text-1 border-b-3 border-b-[#F06548] [&>a]:text-white opacity-100 bg-[#ffffff23]"
                        : ""
                        } relative group
                ${pathname === item.href && "text-text-5"}
                `}
                      href={item.href}
                      onMouseEnter={() => setHoverIndex(index)}
                      onMouseLeave={() => setHoverIndex(null)}

                    >
                      <div className="lg:mr-2">{icon(isActive, isHovered)}</div>
                      <div className="max-lg:hidden"> {item.label}</div>
                      {/* Animation Border Bottom */}
                      <div
                        className={`${!(isActive) &&
                          "absolute bottom-0 left-0 h-[3px] bg-[#F06548] w-0 group-hover:w-full transition-all duration-300 origin-left"
                          }`}
                      />
                    </NextLink>
                  );
                })}
                <li className="hidden items-center mr-2 p-4 [&>a]:text-white max-[900px]:flex">
                  <Popover trigger={"click"} overlayStyle={{ padding: 0 }} overlayInnerStyle={{ padding: 0 }} content={<div className="flex flex-col p-2 w-[200px]"><Button onClick={onLogout}>Logout</Button></div>}>
                    <Button ghost>
                      <div className="flex items-center">
                        <ProfileImage
                          imageLoaded
                          initials={initials}
                          className="mr-2"
                        />
                        <p className="text-lg font-semibold not-italic uppercase text-white">{name}</p>
                      </div>
                    </Button>
                  </Popover>
                </li>
              </ul>
            </nav>
          </div>

          {/* User Info */}
          <div className="flex items-center mr-2 py-2 [&>a]:text-white max-[900px]:hidden">
            <Popover trigger={"click"} overlayStyle={{ padding: 0 }} overlayInnerStyle={{ padding: 0 }} content={<div className="flex flex-col p-2 w-[200px]"><Button onClick={onLogout}>Logout</Button></div>}>
              <Button ghost>
                <div className="flex items-center">
                  <ProfileImage
                    imageLoaded
                    initials={initials}
                    className="mr-2"
                  />
                  <p className="text-lg font-semibold not-italic uppercase text-white">{name}</p>
                </div>
              </Button>
            </Popover>
          </div>
        </div>
      </Header>
      <PageLoading ref={pageLoadingRef} />
    </>
  );
}

export default HomeLinks;
