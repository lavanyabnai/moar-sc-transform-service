"use client";

import Image from "next/image";
import Link from "next/link";

import { Suspense } from "react";

import { UserButton } from "@/features/auth/components/user-button";
import { WorkspaceSwitcherHeader } from "./workspace-switcherHeader";
import { MobileSidebar } from "./mobile-sidebar";
import { GlobalSearch } from "./global-search";

import {
  TowerControl,
  Boxes,
  PackageCheck,
  Warehouse,
  HandCoins,
  Banknote,
  Truck,
  Bell,
  Sparkles,
  // Database,
} from "lucide-react";

import { MegaDropdownCategories } from "@/components/mega-dropdown-categories";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";


export const HeaderBlue = () => {
  const workspaceId = useWorkspaceId();

  const categories = [
    {
      category: "Supply Chain Modules",
      items: [
        {
          name: "Fashion Control Tower",
          description: "Supply & Demand Balancing",
          shortDescription: "Supply & Demand Balancing",
          to: `/workspaces/${workspaceId}/controlKpi/supplyChain`,
          icon: TowerControl,
          iconBackground: "bg-violet-100",
          iconForeground: "text-violet-700",
          highlight: true,
        },
        {
          name: "Inventory",
          description: "Inventory",
          shortDescription: "Inventory",
          to: `/workspaces/${workspaceId}/inventory/dashboard`,
          icon: Boxes,
          iconBackground: "bg-blue-100",
          iconForeground: "text-blue-700",
        },
        // {
        //   name: "Orders",
        //   description: "Customer order management & allocation",
        //   shortDescription: "Order Management",
        //   to: `/workspaces/${workspaceId}/orders/home`,
        //   icon: PackageCheck,
        //   iconBackground: "bg-emerald-100",
        //   iconForeground: "text-emerald-700",
        // },
        {
          name: "Warehousing",
          description: "Distribution center operations",
          shortDescription: "Distribution Center Ops",
          to: `/workspaces/${workspaceId}/warehouse/control`,
          icon: Warehouse,
          iconBackground: "bg-purple-100",
          iconForeground: "text-purple-700",
        },
        {
          name: "Procurement",
          description: "Vendor & supplier management",
          shortDescription: "Vendor Management",
          to: `/workspaces/${workspaceId}/procure/procureGov`,
          icon: HandCoins,
          iconBackground: "bg-orange-100",
          iconForeground: "text-orange-700",
        },
        // {
        //   name: "Finance",
        //   description: "Manage finance",
        //   shortDescription: "Finance Management",
        //   to: `/workspaces/${workspaceId}/financeRoute/finance`,
        //   icon: Banknote,
        //   iconBackground: "bg-yellow-100",
        //   iconForeground: "text-yellow-700",
        // },
        // {
        //   name: "Transportation",
        //   description: "Manage transportation",
        //   shortDescription: "Transportation Management",
        //   to: `/workspaces/${workspaceId}/transport/alerts`,
        //   icon: Truck,
        //   iconBackground: "bg-indigo-100",
        //   iconForeground: "text-indigo-700",
        // },
        //  {
        //   name: "SupplyChain Data Platform",
        //   description: "Data Writeback",
        //   shortDescription: "Data Writeback",
        //   to: `/workspaces/${workspaceId}/supplyChainData`,
        //   icon: Database,
        //   iconBackground: "bg-teal-100",
        //   iconForeground: "text-teal-700",
        // },
      ],
    },
    // {
    //   category: "Digital Twin",
    //   items: [
    //     {
    //       name: "OTIF Control Tower",
    //       description: "OTIF Control Tower",
    //       shortDescription: "OTIF Control Tower",
    //       to: `/workspaces/${workspaceId}/controlKpi/supplyChain`,
    //       icon: TowerControl,
    //       iconBackground: "bg-violet-100",
    //       iconForeground: "text-violet-700",
    //     },
    //     {
    //       name: "Warehouse CT",
    //       description: "Warehouse Control Tower",
    //       shortDescription: "Warehouse CT",
    //       to: `/workspaces/${workspaceId}/warehouse/control`,
    //       icon: Warehouse,
    //       iconBackground: "bg-blue-100",
    //       iconForeground: "text-blue-700",
    //     },
    //     {
    //       name: "Procurement CT",
    //       description: "Procurement Control Tower",
    //       shortDescription: "Procurement CT",
    //       to: `/workspaces/${workspaceId}/procure/procureGov`,
    //       icon: HandCoins,
    //       iconBackground: "bg-orange-100",
    //       iconForeground: "text-orange-700",
    //     },
    //     {
    //       name: "Transportation CT",
    //       description: "Transportation Control Tower",
    //       shortDescription: "Transportation CT",
    //       to: `/workspaces/${workspaceId}/transport/alerts`,
    //       icon: Truck,
    //       iconBackground: "bg-green-100",
    //       iconForeground: "text-green-700",
    //     },
    //     {
    //       name: "Supply Chain Data Platform",
    //       description: "Data Writeback",
    //       shortDescription: "Data Writeback",
    //       to: `/workspaces/${workspaceId}/supplyChainData`,
    //       icon: Database,
    //       iconBackground: "bg-teal-100",
    //       iconForeground: "text-teal-700",
    //     },
    //   ],
    // },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="py-2 px-6 flex items-center justify-between bg-white border-b border-gray-200">
        <div className="flex items-center gap-x-3">
          <MobileSidebar />
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/assets/moar-logo.png"
              alt="MOAR logo"
              width={80}
              height={32}
              className="object-contain"
            />
            <span className="hidden lg:block text-sm font-medium text-gray-500">RunwayOS</span>
          </Link>
        </div>
        <GlobalSearch />
        <div className="flex items-center gap-2">
          <Suspense
            fallback={
              <div className="w-40 h-9 bg-neutral-200 rounded-md animate-pulse"></div>
            }
          >
            <WorkspaceSwitcherHeader />
          </Suspense>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-indigo-50 text-indigo-600 text-sm font-medium hover:bg-indigo-100 transition-colors">
            <Sparkles className="h-4 w-4" />
            Ask
          </button>
          <button className="p-1.5 rounded-md text-gray-500 hover:bg-gray-100 transition-colors">
            <Bell className="h-5 w-5" />
          </button>
          <UserButton />
          <MegaDropdownCategories categories={categories} />
        </div>
      </nav>
    </header>
  );
};
