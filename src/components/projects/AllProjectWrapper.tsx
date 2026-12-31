import { projectService } from "@/services";
import type { Project } from "@/types/api";
import ProjectsPageClient from "./ProjectsPageClient";
import {
  buildFeaturedSpotlightProjects,
  buildLocationSummary,
  buildPortfolioProjects,
  buildProjectHeroSlides,
  normalizeInitialStatusFilter,
} from "./projectsData";

interface Props {
  searchParams?: { [key: string]: string | string[] | undefined };
}

const AllProjectWrapper = async ({ searchParams }: Props) => {
  let apiProjects: Project[] = [];

  try {
    const res = await projectService.getProjects();
    apiProjects = res.data || [];
  } catch (error) {
    console.error("Error fetching projects:", error);
  }

  const portfolioProjects = buildPortfolioProjects(apiProjects);
  const heroSlides = buildProjectHeroSlides(portfolioProjects);
  const featuredProjects = buildFeaturedSpotlightProjects(portfolioProjects);
  const regions = buildLocationSummary(portfolioProjects);
  const resortProject = portfolioProjects.find((p) => p.category === "resort");

  return (
    <ProjectsPageClient
      portfolioProjects={portfolioProjects}
      heroSlides={heroSlides}
      featuredProjects={featuredProjects}
      regions={regions}
      resortPhoto={
        resortProject?.photo || "/assets/images/projects/promise-resort-hero.jpg"
      }
      initialStatusFilter={normalizeInitialStatusFilter(
        searchParams?.product_status
      )}
    />
  );
};

export default AllProjectWrapper;
