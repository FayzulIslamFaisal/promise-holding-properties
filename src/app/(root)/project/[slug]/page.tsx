import { Metadata } from "next";
import ProjectPlotsWrapper from "@/components/plots-list/ProjectPlotsWrapper";
import PromiseResortDetails, {
  PROMISE_RESORT_METADATA,
  PROMISE_RESORT_SLUG,
} from "@/components/project-details/PromiseResortDetails";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";
import { projectService } from "@/services";
import { PlotDetail } from "@/data/dummyPlots";
import { ProjectDetail, ApiPlot } from "@/types/api";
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
    const res = await projectService.getProjectPlots(slug);
    const project = res.data;
    if (!project) {
      return buildMetadata({
        title: "Project Not Found",
        description: "The requested real estate project could not be found.",
        path: `/project/${slug}`,
        noIndex: true,
      });
    }

    return buildMetadata({
      title: `${project.project_name} | Plots & Property Details`,
      description: `Explore residential plots, sizes, pricing, and location details in ${project.project_name}${project.project_location ? ` at ${project.project_location}` : ""} by Promise Assets Limited.`,
      path: `/project/${slug}`,
      image: project.project_image || "/assets/images/banners/projects-banner.jpg",
    });

  } catch {
    return buildMetadata({
      title: "Project Not Found",
      description: "The requested real estate project could not be found.",
      path: `/project/${slug}`,
      noIndex: true,
    });
  }
}


export const dynamic = "force-dynamic";

interface SlugProps {
  params: { slug: string; }
}

const ProjectDetailsPage = async ({
  params,
}: {
  params: Promise<SlugProps['params']>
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
  let plots: PlotDetail[] = [];

  try {
    const res = await projectService.getProjectPlots(slug);
    const plotsData = res.data;

    if (plotsData) {
      project = {
        id: plotsData.id,
        project_name: plotsData.project_name,
        project_location: plotsData.project_location,
        google_map_link: plotsData.google_map_link,
        project_image: plotsData.project_image,
        buildings: [],
      };

      plots = (plotsData.plots || []).map((plot: ApiPlot) => ({
        id: String(plot.id),
        name: plot.name || `${plotsData.project_name} - Plot ${plot.plot_no}`,
        slug: plot.slug,
        projectSlug: plotsData.project_slug || slug,
        location: plot.location || plotsData.project_location,
        type: plot.type || "",
        size: plot.size || `${plot.land_area.toLocaleString()} sqft`,
        sizeSqft: plot.land_area,
        plotNo: plot.plot_no,
        roadSize: plot.road_size || plot.roadSize || "",
        facing: plot.facing || "",
        status: (plot.status || "") as PlotDetail['status'],
        pricePerSqft: plot.price_per_sqft || plot.pricePerSqft || plot.price || 0,
        totalPrice: plot.price || plot.total_price || plot.totalPrice || 0,
        description: plot.description || "",
        image: plot.image,
        gallery: plot.gallery || (plot.image ? [plot.image] : []),
        features: plot.features || [],
        googleMapLink: plot.google_map_link || plot.googleMapLink || plotsData.google_map_link,
      }));
    }
  } catch (error) {
    console.error("Error fetching project details and plots:", error);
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
        ])}
      />
      <ProjectPlotsWrapper project={project} plots={plots} projectSlug={slug} />
    </>
  );
}

export default ProjectDetailsPage;
