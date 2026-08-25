import { getProjectByToken } from "@/data/queries/getProjectByToken";
import { ClientOnboardView } from "@/components/project-onboarding/ClientOnboardView";

interface OnboardPageProps {
  params: Promise<{ token: string }>;
}

export default async function OnboardTokenPage({ params }: OnboardPageProps) {
  const { token } = await params;
  const project = await getProjectByToken(token);

  return <ClientOnboardView initialProject={project || null} token={token} />;
}
