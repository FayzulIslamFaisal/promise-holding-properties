import type { Project } from "@/types/api";
import { normalizeUrl } from "@/components/services/servicesData";

export type ProjectCategoryId =
  | "all"
  | "housing"
  | "share"
  | "apartment"
  | "commercial"
  | "resort"
  | "construction";

export type ProjectStatusValue =
  | "Running"
  | "Upcoming"
  | "Completed"
  | "Not listed";

export interface ProjectCategoryMeta {
  id: ProjectCategoryId;
  label: string;
}

export interface ProjectFieldItem {
  label: string;
  value: string;
}

export interface PortfolioProjectItem {
  id: string;
  slug?: string;
  name: string;
  category: Exclude<ProjectCategoryId, "all">;
  location: string;
  region: string;
  status: ProjectStatusValue;
  photo: string;
  illustrative: boolean;
  fields: [ProjectFieldItem, ProjectFieldItem];
  description: string;
  link?: string;
  isLive: boolean;
}

export interface ProjectHeroSlide {
  id: string;
  category: Exclude<ProjectCategoryId, "all">;
  categoryLabel: string;
  title: string;
  location: string;
  photo: string;
  illustrative: boolean;
  link?: string;
}

export interface ProjectRegionItem {
  region: string;
  subLocations: string;
}

export const PROJECT_BANNER_FALLBACK = "/assets/images/banners/projects-banner.jpg";

export const PROJECT_CATEGORIES: ProjectCategoryMeta[] = [
  { id: "all", label: "All Projects" },
  { id: "housing", label: "Housing" },
  { id: "share", label: "Land Share" },
  { id: "apartment", label: "Apartment" },
  { id: "commercial", label: "Commercial" },
  { id: "resort", label: "Hotel & Resort" },
  { id: "construction", label: "Construction" },
];

export function getCategoryLabel(id: ProjectCategoryId): string {
  return PROJECT_CATEGORIES.find((c) => c.id === id)?.label || "";
}

const STATIC_CONCEPT_PROJECTS: PortfolioProjectItem[] = [
  {
    id: "signature",
    name: "Promise Signature Tower",
    category: "share",
    location: "Uttarkhan, Dhaka",
    region: "Dhaka",
    status: "Not listed",
    photo:
      "https://cdn.prod.website-files.com/61fb85453338edc395fb4415/631ef9444f23e82399cb2e0f_20220421-ANANTA_TOWER%201%20edit.jpg",
    illustrative: true,
    fields: [
      { label: "Ownership", value: "Land shares" },
      { label: "Development", value: "Apartment building" },
    ],
    description:
      "A land-share based apartment development concept. Share details, development agreement and availability should be confirmed with the Promise Assets team. The image is illustrative, not an actual project rendering.",
    isLive: false,
  },
  {
    id: "trade",
    name: "Promise Trade Center",
    category: "commercial",
    location: "Diabari, Uttara, Dhaka",
    region: "Dhaka",
    status: "Not listed",
    photo:
      "https://media.assettype.com/resident/2025-11-18/o8gbnzrt/Picture1.jpg?ar=40%3A21&auto=format%2Ccompress&enlarge=true&mode=crop&ogImage=true&overlay=false&overlay_position=bottom&overlay_width=100&w=1200",
    illustrative: true,
    fields: [
      { label: "Property type", value: "Commercial" },
      { label: "Space", value: "Retail & business" },
    ],
    description:
      "A commercial development concept for business and lifestyle in Diabari. The image is illustrative while the approved project image and live listing are pending.",
    isLive: false,
  },
  {
    id: "construction",
    name: "Construction Project",
    category: "construction",
    location: "Location to be confirmed",
    region: "unspecified",
    status: "Not listed",
    photo:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=85",
    illustrative: true,
    fields: [
      { label: "Project type", value: "Construction" },
      { label: "Scope", value: "Building development" },
    ],
    description:
      "A showcase for the Construction Projects category. Contact our engineering and project advisory team for active construction timelines and site schedules.",
    isLive: false,
  },
];

export function normalizeProjectStatus(raw?: string | null): ProjectStatusValue {
  const s = (raw || "").trim().toLowerCase();
  if (s === "running") return "Running";
  if (s === "upcoming") return "Upcoming";
  if (s === "complete" || s === "completed") return "Completed";
  return "Not listed";
}

export function normalizeInitialStatusFilter(
  raw?: string | string[]
): "all" | ProjectStatusValue {
  const val = Array.isArray(raw) ? raw[0] : raw;
  const s = (val || "").trim().toLowerCase();
  if (s === "running") return "Running";
  if (s === "upcoming") return "Upcoming";
  if (s === "complete" || s === "completed") return "Completed";
  return "all";
}

function inferProjectCategory(
  project: Project
): Exclude<ProjectCategoryId, "all"> {
  const slug = project.slug.toLowerCase();
  const name = project.name.toLowerCase();

  if (slug.includes("resort") || name.includes("resort") || name.includes("hotel")) {
    return "resort";
  }
  if (slug.includes("height") || name.includes("apartment") || name.includes("height")) {
    return "apartment";
  }
  if (slug.includes("commercial") || slug.includes("trade") || name.includes("commercial") || name.includes("plaza")) {
    return "commercial";
  }
  if (slug.includes("share") || name.includes("share")) {
    return "share";
  }
  if (slug.includes("construction") || name.includes("construction")) {
    return "construction";
  }
  return "housing";
}

function inferProjectRegion(location?: string | null): string {
  const loc = (location || "").trim();
  if (!loc) return "unspecified";
  const lower = loc.toLowerCase();
  if (lower.includes("cox")) return "Cox’s Bazar";
  if (lower.includes("dhaka") || lower.includes("uttara") || lower.includes("kallyanpur") || lower.includes("mirpur")) {
    return "Dhaka";
  }
  const parts = loc.split(",").map((p) => p.trim()).filter(Boolean);
  return parts[parts.length - 1] || "unspecified";
}

function buildKnownProjectDetails(
  project: Project,
  category: Exclude<ProjectCategoryId, "all">
): Pick<PortfolioProjectItem, "fields" | "description" | "name"> {
  const slug = project.slug.toLowerCase();
  if (slug.includes("haven")) {
    return {
      name: project.name || "Promise Haven City",
      fields: [
        { label: "Property type", value: "Residential plots" },
        { label: "Plot size", value: "View available plots" },
      ],
      description: `A planned residential development in ${project.location || "Uttara Uttarkhan, Dhaka"}. Explore the live project page for the latest plot, site and availability information.`,
    };
  }
  if (slug.includes("height")) {
    return {
      name: project.name || "Promise Heights",
      fields: [
        { label: "Property type", value: "Apartments" },
        { label: "Location", value: "Kallyanpur, Dhaka" },
      ],
      description: `A residential project in ${project.location || "Kallyanpur, Dhaka"}. Visit the live project page for current project-specific details and availability.`,
    };
  }
  if (slug.includes("resort")) {
    return {
      name: project.name || "The Promise Hotel & Resort",
      fields: [
        { label: "Development", value: "Hotel & resort" },
        { label: "Facilities", value: "View project" },
      ],
      description: `A coastal hospitality development in ${project.location || "Inani, Cox’s Bazar"}. Visit the live project page to explore current project information and masterplan specifications.`,
    };
  }

  return {
    name: project.name,
    fields: [
      { label: "Category", value: getCategoryLabel(category) },
      { label: "Status", value: normalizeProjectStatus(project.product_status) },
    ],
    description: `${project.name} in ${project.location || "Bangladesh"} by Promise Assets Limited. Open the project page for full plot specifications and availability.`,
  };
}

export function buildPortfolioProjects(
  apiProjects: Project[]
): PortfolioProjectItem[] {
  const liveItems: PortfolioProjectItem[] = (apiProjects || []).map((project) => {
    const category = inferProjectCategory(project);
    const details = buildKnownProjectDetails(project, category);
    const fallbackImg =
      category === "resort"
        ? "/assets/images/projects/promise-resort-hero.jpg"
        : PROJECT_BANNER_FALLBACK;

    return {
      id: project.slug || `project-${project.id}`,
      slug: project.slug,
      name: details.name,
      category,
      location: project.location || "Dhaka, Bangladesh",
      region: inferProjectRegion(project.location),
      status: normalizeProjectStatus(project.product_status),
      photo: normalizeUrl(project.thumbnail || project.image, fallbackImg),
      illustrative: false,
      fields: details.fields,
      description: details.description,
      link: `/project/${project.slug}`,
      isLive: true,
    };
  });

  if (liveItems.length === 0) {
    return [
      {
        id: "haven",
        slug: "promise-haven-city-7238",
        name: "Promise Haven City",
        category: "housing",
        location: "Uttara Uttarkhan, Dhaka",
        region: "Dhaka",
        status: "Running",
        photo: PROJECT_BANNER_FALLBACK,
        illustrative: false,
        fields: [
          { label: "Property type", value: "Residential plots" },
          { label: "Plot size", value: "View available plots" },
        ],
        description:
          "A planned residential development in Uttarkhan. Explore the live project page for the latest plot, site and availability information.",
        link: "/project/promise-haven-city-7238",
        isLive: true,
      },
      ...STATIC_CONCEPT_PROJECTS,
    ];
  }

  const liveCategories = new Set(liveItems.map((p) => p.category));
  const merged = [...liveItems];

  for (const concept of STATIC_CONCEPT_PROJECTS) {
    if (!liveCategories.has(concept.category)) {
      merged.push(concept);
    }
  }

  return merged;
}

export function buildProjectHeroSlides(
  portfolioProjects: PortfolioProjectItem[]
): ProjectHeroSlide[] {
  const order: Exclude<ProjectCategoryId, "all">[] = [
    "housing",
    "share",
    "apartment",
    "commercial",
    "resort",
    "construction",
  ];

  const slides: ProjectHeroSlide[] = [];

  for (const cat of order) {
    const match = portfolioProjects.find((p) => p.category === cat);
    if (!match) continue;
    slides.push({
      id: match.id,
      category: cat,
      categoryLabel: getCategoryLabel(cat),
      title:
        cat === "housing"
          ? `${match.name} — Build Your Future`
          : match.name,
      location:
        cat === "housing"
          ? match.location || "Residential land & plots"
          : match.location,
      photo: match.photo,
      illustrative: match.illustrative,
      link: match.link,
    });
  }

  return slides;
}

export function buildFeaturedSpotlightProjects(
  portfolioProjects: PortfolioProjectItem[]
): PortfolioProjectItem[] {
  const live = portfolioProjects.filter((p) => p.isLive);
  if (live.length >= 2) {
    const haven = live.find((p) => p.category === "housing");
    const resort = live.find((p) => p.category === "resort");
    if (haven && resort && haven.id !== resort.id) {
      return [haven, resort];
    }
    return live.slice(0, 2);
  }
  return portfolioProjects.slice(0, 2);
}

export function buildLocationSummary(
  portfolioProjects: PortfolioProjectItem[]
): ProjectRegionItem[] {
  const regionMap = new Map<string, Set<string>>();

  for (const project of portfolioProjects) {
    if (project.region === "unspecified") continue;
    if (!regionMap.has(project.region)) {
      regionMap.set(project.region, new Set());
    }
    const areaPart = project.location.split(",")[0]?.trim();
    if (areaPart && areaPart.toLowerCase() !== project.region.toLowerCase()) {
      regionMap.get(project.region)!.add(areaPart);
    }
  }

  return Array.from(regionMap.entries()).map(([region, areas]) => ({
    region,
    subLocations: Array.from(areas).join(" · ") || region,
  }));
}
