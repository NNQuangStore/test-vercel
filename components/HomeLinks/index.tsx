"use client";

import IcHeaderAccountSummary from "@/assets/icons/icHeaderAccountSummary";
import IcHeaderAgentManagement from "@/assets/icons/icHeaderAgentManagement";
import IcHeaderDashBoard from "@/assets/icons/icHeaderDashBoard";
import IcHeaderSmsManager from "@/assets/icons/icHeaderSmsManager";
import { colorsSet } from "@/tailwind.config";
import { Layout } from "antd";
import clsx from "clsx";
import { Poppins } from "next/font/google";
import Image from "next/image";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import ProfileImage from "./ui/profileimage";
import PageLoading, { pageLoadingRef } from "../PageLoading";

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

const navigationItems = [
  {
    label: "Dashboard",
    href: "/",
    icon: (active: boolean, hover: boolean) => (
      <IcHeaderDashBoard
        fill={active || hover ? colorsSet["text-5"] : "white"}
      />
    ),
  },
  {
    label: "Account Summary",
    href: "/account",
    icon: (active: boolean, hover: boolean) => (
      <IcHeaderAccountSummary
        fill={active || hover ? colorsSet["text-5"] : "white"}
      />
    ),
  },
  {
    label: "Agent Management",
    href: "/agent",
    icon: (active: boolean, hover: boolean) => (
      <IcHeaderAgentManagement
        fill={active || hover ? colorsSet["text-5"] : "white"}
      />
    ),
  },
  {
    label: "SMS Manager",
    href: "/sms",
    icon: (active: boolean, hover: boolean) => (
      <IcHeaderSmsManager
        fill={active || hover ? colorsSet["text-5"] : "white"}
      />
    ),
  },
];

export function HomeLinks() {
  const pathname = usePathname();
  const [imageLoaded, setImageLoaded] = useState(true);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const name = "Danny"; // Replace with the user's name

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
      <Header className="!bg-gradient-to-r from-[#05BECD] via-[#2A90D5] to-[#7C2BE7] sticky top-0 z-[1000]">
        <div className=" mx-auto flex items-center justify-between">
          <div className="flex items-center">
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={48}
              height={48}
              className="h-8 mr-4"
            />
            <nav className="flex">
              <ul className="flex justify-start flex-nowrap ">
                {navigationItems.map((item, index) => {
                  const { icon } = item;
                  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                  const isHovered = hoverIndex === index;
                  return (
                    <NextLink
                      key={item.href}
                      className={`flex items-center justify-center min-w-fit opacity-80 text-[#F0F6FC] text-lg mr-2 p-2 hover:text-text-5 hover:bg-[#ffffff23] ${isActive
                        ? "text-text-5 border-b-3 border-b-[#F06548] [&>a]:text-white opacity-100 bg-[#ffffff23]"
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
                  <ProfileImage
                    imageLoaded={imageLoaded}
                    src="/profile.jpg"
                    initials={initials}
                    className="mr-2"
                  />
                  <Link label={name} />
                </li>
              </ul>
            </nav>
          </div>

          {/* User Info */}
          <div className="flex items-center mr-2 p-4 [&>a]:text-white max-[900px]:hidden">
            <ProfileImage
              imageLoaded={imageLoaded}
              src="/profile.jpg"
              initials={initials}
              className="mr-2"
            />
            <Link label={name} />
          </div>
        </div>
      </Header>
      <PageLoading ref={pageLoadingRef} />
    </>
  );
}
