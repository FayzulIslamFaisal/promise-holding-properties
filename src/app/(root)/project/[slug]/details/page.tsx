import { Metadata } from "next";
import ProjectDetailWrapper from "@/components/project-details/ProjectDetailWrapper";
import PromiseResortDetails, {
  PROMISE_RESORT_METADATA,
  PROMISE_RESORT_SLUG,
} from "@/components/project-details/PromiseResortDetails";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";
import { projectService } from "@/services";
import { ProjectDetail } from "@/types/api";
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
    if (!project) {
      return buildMetadata({
        title: "Project Not Found",
        description: "The requested project details could not be found.",
        path: `/project/${slug}/details`,
        noIndex: true,
      });
    }
    return buildMetadata({
      title: `${project.project_name} | Architecture & Unit Details`,
      description: `Review architectural layouts, building specifications, unit areas, and location details for ${project.project_name}${project.project_location ? ` in ${project.project_location}` : ""}.`,
      path: `/project/${slug}/details`,
      image: project.project_image || "/assets/images/banners/projects-banner.jpg",
    });
  } catch {
    return buildMetadata({
      title: "Project Details",
      description: "Explore building details and unit specifications from Promise Assets Limited.",
      path: `/project/${slug}/details`,
    });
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
    return (
      <>
        <JsonLd
          data={buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/project" },
            { name: "The Promise Hotel & Resort", path: `/project/${PROMISE_RESORT_SLUG}` },
          ])}
        />
        <PromiseResortDetails />
      </>
    );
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
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/project" },
          { name: project.project_name, path: `/project/${slug}` },
          { name: "Details", path: `/project/${slug}/details` },
        ])}
      />
      <ProjectDetailWrapper project={project} />
    </>
  );
}

export default ProjectDetailsPage;
