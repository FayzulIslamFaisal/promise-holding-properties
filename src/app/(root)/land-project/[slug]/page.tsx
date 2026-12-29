import { Metadata } from "next";
import { notFound } from "next/navigation";
import LandProjectDetailWrapper from "@/components/land-project/LandProjectDetailWrapper";
import LandProjectDetailWithMapWrapper from "@/components/land-project/LandProjectDetailWithMapWrapper";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";
import { projectService } from "@/services";
import { ProjectDetail } from "@/types/api";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    if (slug === "demo" || slug === "demo-map") {
      const { dummyLandProject } = await import("@/data/dummyLandProject");
      return buildMetadata({
        title: `${dummyLandProject.project_name} | Land Project`,
        description: `Demo land project preview for ${dummyLandProject.project_name} in ${dummyLandProject.project_location}.`,
        path: `/land-project/${slug}`,
        image: dummyLandProject.project_image,
        noIndex: true,
      });
    }

    const res = await projectService.getProjectDetails(slug);
    const project = res.data;
    if (!project) {
      return buildMetadata({
        title: "Land Project Not Found",
        description: "The requested land project could not be found.",
        path: `/land-project/${slug}`,
        noIndex: true,
      });
    }

    return buildMetadata({
      title: `${project.project_name} | Land Development`,
      description: `Explore land plots, location, and development specifications for ${project.project_name}${project.project_location ? ` in ${project.project_location}` : ""} by Promise Assets Limited.`,
      path: `/land-project/${slug}`,
      image: project.project_image || "/assets/images/banners/projects-banner.jpg",
    });

  } catch {
    return buildMetadata({
      title: "Land Project Not Found",
      description: "The requested land project could not be found.",
      path: `/land-project/${slug}`,
      noIndex: true,
    });
  }
}


export const dynamic = "force-dynamic";

interface SlugProps {
  params: { slug: string; }
}

const LandProjectDetailsPage = async({
  params,
}: {
  params: Promise<SlugProps['params']>
}) => {
  const { slug } = await params;
  
  let project: ProjectDetail | undefined;
  
  try {
    if (slug === 'demo' || slug === 'demo-map') {
      const { dummyLandProject } = await import("@/data/dummyLandProject");
      project = dummyLandProject;
    } else {
      const res = await projectService.getProjectDetails(slug);
      project = res.data;
    }
  } catch (error) {
    console.error("Error fetching project details:", error);
  }

  if (!project && slug !== "demo" && slug !== "demo-map") {
    notFound();
  }

  return (
    <>
      {project && slug !== "demo" && slug !== "demo-map" && (
        <JsonLd
          data={buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/project" },
            { name: project.project_name, path: `/land-project/${slug}` },
          ])}
        />
      )}
      {slug === 'demo-map' ? (
        <LandProjectDetailWithMapWrapper project={project} />
      ) : (
        <LandProjectDetailWrapper project={project} />
      )}
    </>
  );
}

export default LandProjectDetailsPage;
