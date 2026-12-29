import type { HeaderBanner, Project } from "@/types/api";
import { bannerService, projectService } from "@/services";
import HeroSliderClient from "./HeroSliderClient";

function resolveBannerHref(
  slug: string | null | undefined,
  activeProjects: Project[]
): string {
  if (!slug) return "/project";
  const normalized = slug.trim();
  if (!normalized) return "/project";

  // Direct match against live projects
  const matchingProject = activeProjects.find(
    (p) => p.slug === normalized
  );
  if (matchingProject) {
    return `/project/${matchingProject.slug}`;
  }

  // Map promotional CMS banner slugs cleanly to existing valid routes
  const lower = normalized.toLowerCase();
  if (lower.includes("resort") || lower.includes("hotel")) {
    const resort = activeProjects.find((p) => p.slug.includes("resort"));
    return `/project/${resort?.slug || "the-promise-resort-44891"}`;
  }
  if (lower.includes("height") || lower.includes("apartment")) {
    const heights = activeProjects.find((p) => p.slug.includes("height"));
    return heights ? `/project/${heights.slug}` : "/project";
  }
  if (lower.includes("city") || lower.includes("housing") || lower.includes("haven")) {
    const haven = activeProjects.find((p) => p.slug.includes("haven"));
    return haven ? `/project/${haven.slug}` : "/project";
  }
  if (lower.includes("land-share") || lower.includes("share")) {
    return "/services#services";
  }
  if (lower.includes("solution")) {
    return "/services";
  }
  if (lower.includes("land")) {
    return "/project";
  }

  return "/project";
}

const HeroSlider = async () => {
  const [bannersRes, projectsRes] = await Promise.allSettled([
    bannerService.getHeaderBanners(),
    projectService.getProjects(),
  ]);

  const rawBanners: HeaderBanner[] =
    bannersRes.status === "fulfilled" ? bannersRes.value.data || [] : [];
  const activeProjects: Project[] =
    projectsRes.status === "fulfilled" ? projectsRes.value.data || [] : [];

  const banners = rawBanners.map((banner) => ({
    ...banner,
    href: resolveBannerHref(banner.slug, activeProjects),
  }));

  return <HeroSliderClient banners={banners} />;
};

export default HeroSlider;
