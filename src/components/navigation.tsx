"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  GoServer,
} from "react-icons/go";
import { LiaBroadcastTowerSolid } from "react-icons/lia";
import { FaChartArea } from "react-icons/fa";

import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { TbCheckupList } from "react-icons/tb";
import { FaBalanceScale } from "react-icons/fa";
import { TiShoppingCart } from "react-icons/ti";

import { cn } from "@/lib/utils";

const routes = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: FaChartArea,
    activeIcon: FaChartArea,
  },
  {
    label: "StockBot",
    href: "/chat",
    icon: LiaBroadcastTowerSolid,
    activeIcon: LiaBroadcastTowerSolid,
  },
  {
    label: "Control Tower",
    href: "/incidents",
    icon: LiaBroadcastTowerSolid,
    activeIcon: LiaBroadcastTowerSolid,
  },
  {
    label: "Track & Trace",
    href: "/track",
    icon: GoServer,
    activeIcon: GoServer,
  },
  {
    label: "Order Management",
    href: "/ordermange",
    icon: TiShoppingCart,
    activeIcon: TiShoppingCart,
  },
  {
    label: "Order Fulfillment",
    href: "/orderfulfill",
    icon: TbCheckupList,
    activeIcon: TbCheckupList,
  },
  {
    label: "CleanSheet",
    href: "/transTruck",
    icon: FaBalanceScale,
    activeIcon: FaBalanceScale,
  }
];

export const Navigation = () => {
  const workspaceId = useWorkspaceId();
  const pathname = usePathname();

  return (
    <ul className="flex flex-col gap-0.5">
      {routes.map((item) => {
        const fullHref = `/workspaces/${workspaceId}${item.href}`;
        const isActive = pathname === fullHref;
        const Icon = isActive ? item.activeIcon : item.icon;

        return (
          <Link key={item.href} href={fullHref}>
            <div
              className={cn(
                "flex items-center gap-3 px-2 py-2 rounded-lg text-neutral-500 hover:bg-white/70 transition-all",
                isActive && "bg-white shadow-sm text-neutral-900"
              )}
            >
              <div
                className={cn(
                  "flex shrink-0 items-center justify-center size-7 rounded-md",
                  isActive ? "bg-blue-500" : "bg-neutral-200"
                )}
              >
                <Icon
                  className={cn(
                    "size-4",
                    isActive ? "text-white" : "text-neutral-500"
                  )}
                />
              </div>
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          </Link>
        );
      })}
    </ul>
  );
};
