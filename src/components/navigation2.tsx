"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SettingsIcon, UsersIcon } from "lucide-react";
import { GoCheckCircle, GoCheckCircleFill, GoHome, GoHomeFill } from "react-icons/go";

import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";

import { cn } from "@/lib/utils";

const routes = [
  {
    label: "Task Manager",
    href: "",
    icon: GoHome,
    activeIcon: GoHomeFill,
  },
  {
    label: "My Tasks",
    href: "/tasks",
    icon: GoCheckCircle,
    activeIcon: GoCheckCircleFill,
  },
  {
    label: "Alert Config",
    href: "/createEvent",
    icon: GoCheckCircle,
    activeIcon: GoCheckCircleFill,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: SettingsIcon,
    activeIcon: SettingsIcon,
  },
  {
    label: "Members",
    href: "/members",
    icon: UsersIcon,
    activeIcon: UsersIcon,
  },
];

export const Navigation2 = () => {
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
