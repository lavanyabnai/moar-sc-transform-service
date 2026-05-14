"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiAddCircleFill } from "react-icons/ri";

import { cn } from "@/lib/utils";

import { useGetProjects } from "@/features/projects/api/use-get-projects";
import { ProjectAvatar } from "@/features/projects/components/project-avatar";
import { useWorkspaceId } from "@/features/workspaces/hooks/use-workspace-id";
import { useCreateProjectModal } from "@/features/projects/hooks/use-create-project-modal";

export const Projects = () => {
  const pathname = usePathname();
  const { open } = useCreateProjectModal();
  const workspaceId = useWorkspaceId();
  const { data } = useGetProjects({ workspaceId });

  return (
    <div className="flex flex-col gap-0.5">
      {data?.documents.map((project) => {
        const href = `/workspaces/${workspaceId}/projects/${project.$id}`;
        const isActive = pathname === href;

        return (
          <Link href={href} key={project.$id}>
            <div
              className={cn(
                "flex items-center gap-3 px-2 py-2 rounded-lg cursor-pointer text-neutral-500 hover:bg-white/70 transition-all",
                isActive && "bg-white shadow-sm text-neutral-900"
              )}
            >
              <ProjectAvatar image={project.imageUrl} name={project.name} />
              <span className="text-sm font-medium truncate">{project.name}</span>
            </div>
          </Link>
        );
      })}
      <button
        onClick={open}
        className="flex items-center gap-3 px-2 py-2 rounded-lg text-neutral-400 hover:bg-white/70 transition-all text-sm font-medium"
      >
        <div className="flex shrink-0 items-center justify-center size-7 rounded-md bg-neutral-200">
          <RiAddCircleFill className="size-4 text-neutral-500" />
        </div>
        Add project
      </button>
    </div>
  );
};
