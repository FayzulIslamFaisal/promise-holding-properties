import { Metadata } from "next";
import ProjectDetailWrapper from "@/components/project-details/ProjectDetailWrapper";
import { projectService } from "@/services";
import { ProjectDetail } from "@/types/api";
import PromiseResortDetails, {
  PROMISE_RESORT_METADATA,
  PROMISE_RESORT_SLUG,
} from "@/components/project-details/PromiseResortDetails";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (slug === PROMISE_RESORT_SLUG) {
    return PROMISE_RESORT_METADATA;
  }

  try {
    const res = await projectService.getProjectDetails(slug);
    const project = res.data;
    if (!project) return { title: "Project Not Found" };
    return {
      title: `${project.project_name} | Details`,
    };
  } catch {
    return { title: "Project Details" };
  }
}

export const dynamic = "force-dynamic";

const ProjectDetailsPage = async ({
  params,
}: {
  params: Promise<Props['params']>
}) => {
  const { slug } = await params;

  if (slug === PROMISE_RESORT_SLUG) {
    return <PromiseResortDetails />;
  }

  let project: ProjectDetail | undefined;

  try {
    const res = await projectService.getProjectDetails(slug);
    project = res.data;
  } catch (error) {
    console.error("Error fetching project details:", error);
  }

  if (!project) {
    notFound();
  }

  return (
    <ProjectDetailWrapper project={project} />
  );
}

export default ProjectDetailsPage;
