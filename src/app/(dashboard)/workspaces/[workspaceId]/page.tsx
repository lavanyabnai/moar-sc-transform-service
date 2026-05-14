import { redirect } from "next/navigation";

interface WorkspaceIdPageProps {
  params: { workspaceId: string };
}

export default function WorkspaceIdPage({ params }: WorkspaceIdPageProps) {
  redirect(`/workspaces/${params.workspaceId}/controlKpi/supplyChain`);
}
