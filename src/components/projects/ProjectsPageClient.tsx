"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { LayoutGrid, List, MapPin, Search } from "lucide-react";
import { useSettings } from "@/providers/SettingsProvider";
import { ContactActionDialog } from "@/components/services/ServicesDialogs";
import ProjectsHeroSlider from "./ProjectsHeroSlider";
import { ProjectDetailDialog } from "./ProjectDialogs";
import {
  getCategoryLabel,
  PROJECT_BANNER_FALLBACK,
  PROJECT_CATEGORIES,
  type PortfolioProjectItem,
  type ProjectCategoryId,
  type ProjectHeroSlide,
  type ProjectRegionItem,
  type ProjectStatusValue,
} from "./projectsData";

interface ProjectsPageClientProps {
  portfolioProjects: PortfolioProjectItem[];
  heroSlides: ProjectHeroSlide[];
  featuredProjects: PortfolioProjectItem[];
  regions: ProjectRegionItem[];
  resortPhoto: string;
  initialStatusFilter?: "all" | ProjectStatusValue;
}

function CategoryIcon({ id }: { id: ProjectCategoryId }) {
  switch (id) {
    case "all":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[25px] w-[25px] fill-none stroke-current stroke-[1.55] md:h-[30px] md:w-[30px]">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case "housing":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[25px] w-[25px] fill-none stroke-current stroke-[1.55] md:h-[30px] md:w-[30px]" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 10 9-7 9 7v10H3z" />
          <path d="M9 20v-7h6v7" />
        </svg>
      );
    case "share":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[25px] w-[25px] fill-none stroke-current stroke-[1.55] md:h-[30px] md:w-[30px]" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18M5 21V9l6-4v16M11 21V3h8v18M15 7h1m-1 4h1m-1 4h1M7 12h1m-1 4h1" />
        </svg>
      );
    case "apartment":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[25px] w-[25px] fill-none stroke-current stroke-[1.55] md:h-[30px] md:w-[30px]" strokeLinecap="round" strokeLinejoin="round">
          <rect x="5" y="3" width="14" height="18" rx="1" />
          <path d="M8 7h2m4 0h2m-8 4h2m4 0h2m-8 4h2m4 0h2M10 21v-3h4v3" />
        </svg>
      );
    case "commercial":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[25px] w-[25px] fill-none stroke-current stroke-[1.55] md:h-[30px] md:w-[30px]" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18M5 21V6h14v15M3 6h18l-2-3H5L3 6ZM7 10h10M7 14h10M10 21v-4h4v4" />
        </svg>
      );
    case "resort":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[25px] w-[25px] fill-none stroke-current stroke-[1.55] md:h-[30px] md:w-[30px]" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 20h18M6 20V6h12v14M8 9h2m4 0h2m-8 4h2m4 0h2m-6 7v-3h4v3M4 6h16M9 3h6" />
        </svg>
      );
    case "construction":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[25px] w-[25px] fill-none stroke-current stroke-[1.55] md:h-[30px] md:w-[30px]" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18M7 21V3h3v18M4 5h17l-4-2H7m10 2v7m-2 0h4v3h-4zM7 9l3 4-3 4" />
        </svg>
      );
  }
}

function getStatusBadgeClasses(status: ProjectStatusValue): string {
  switch (status) {
    case "Running":
      return "bg-[#edf6eb] text-[#245d36]";
    case "Upcoming":
      return "bg-[#f9efdb] text-[#7c571f]";
    case "Completed":
      return "bg-[#e7f1fa] text-[#1d4e78]";
    default:
      return "bg-[#f4f3ed] text-[#625e55]";
  }
}

const ProjectsPageClient = ({
  portfolioProjects,
  heroSlides,
  featuredProjects,
  regions,
  resortPhoto,
  initialStatusFilter = "all",
}: ProjectsPageClientProps) => {
  const settings = useSettings();
  const rawPhone = settings?.general_settings?.site_phone;
  const phone =
    rawPhone && rawPhone.toLowerCase() !== "admin" && /\d/.test(rawPhone)
      ? rawPhone
      : "09647 444 444";
  const email =
    settings?.general_settings?.site_email || "info@promiseassets.com";

  const [category, setCategory] = useState<ProjectCategoryId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | ProjectStatusValue>(
    initialStatusFilter
  );
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeProject, setActiveProject] =
    useState<PortfolioProjectItem | null>(null);
  const [contactSubject, setContactSubject] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return portfolioProjects.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (locationFilter !== "all" && p.region !== locationFilter) return false;
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (!q) return true;

      const searchable = [
        p.name,
        p.location,
        getCategoryLabel(p.category),
        ...p.fields.flatMap((f) => [f.label, f.value]),
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(q);
    });
  }, [portfolioProjects, category, locationFilter, statusFilter, searchQuery]);

  const handleResetFilters = () => {
    setCategory("all");
    setSearchQuery("");
    setLocationFilter("all");
    setStatusFilter("all");
  };

  const handleRegionExplore = (region: string) => {
    setCategory("all");
    setSearchQuery("");
    setStatusFilter("all");
    setLocationFilter(region);
    const section = document.getElementById("projects");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenEnquire = (subject: string) => {
    setActiveProject(null);
    setContactSubject(subject);
  };

  const markImageFailed = (key: string) => {
    setFailedImages((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
  };

  return (
    <div className="bg-white text-[#252620] antialiased transition-colors dark:bg-[#20221f] dark:text-[#f5f4ee]">
      {/* Hero Section */}
      <section
        aria-label="Project portfolio showcase"
        className="overflow-hidden bg-[#242622] px-4 text-white"
      >
        <div className="container mx-auto grid grid-cols-1 items-stretch gap-6 py-[25px] md:grid-cols-[1fr_1.2fr] md:gap-8 md:py-[38px] lg:min-h-[565px] lg:grid-cols-[0.88fr_1.38fr] lg:gap-10 lg:py-[34px]">
          <div className="flex flex-col items-start justify-center py-2 md:py-4">
            <nav
              aria-label="Breadcrumb"
              className="mb-[25px] flex gap-[11px] text-[13px] leading-[1.4] text-[#c1c3b8] md:mb-[35px] lg:mb-[43px]"
            >
              <Link href="/" className="transition-colors hover:text-[#e2c17e]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Projects</span>
            </nav>

            <p className="mb-[15px] flex items-center gap-[10px] text-[12px] font-extrabold tracking-[0.13em] text-[#d9b675]">
              <span aria-hidden="true" className="block h-[2px] w-[29px] bg-current" />
              <span>OUR REAL ESTATE PORTFOLIO</span>
            </p>

            <h1 className="m-0 text-[2.7rem] font-extrabold leading-[1.03] tracking-[-0.05em] sm:text-[clamp(2.8rem,6vw,4.3rem)] lg:text-[clamp(3.1rem,4.7vw,5rem)]">
              Building Spaces.
              <br />
              <em className="not-italic text-[#d7b576]">
                Creating
                <br className="hidden lg:inline" /> Possibilities.
              </em>
            </h1>

            <p className="mt-[17px] mb-[21px] max-w-[440px] text-[15px] leading-[1.7] text-[#d0d1c7] md:mt-[25px] md:mb-[28px] md:text-[17px]">
              Discover thoughtfully planned places to live, work, invest and
              experience, across our diverse real estate portfolio.
            </p>

            <div className="flex flex-wrap gap-2 sm:gap-[11px]">
              <a
                href="#projects"
                className="inline-flex min-h-[43px] items-center justify-center rounded-[5px] border border-transparent bg-[#c5a361] px-[14px] py-[13px] text-[13px] font-bold leading-[1.25] text-[#171713] transition-all hover:-translate-y-0.5 hover:bg-[#dec27c] sm:min-h-[49px] sm:px-[21px] sm:py-[14px] sm:text-[14px]"
              >
                Explore Projects
              </a>
              <button
                type="button"
                onClick={() => handleOpenEnquire("Speak with our project team")}
                className="inline-flex min-h-[43px] cursor-pointer items-center justify-center rounded-[5px] border border-[#77786e] bg-transparent px-[14px] py-[13px] text-[13px] font-bold leading-[1.25] text-white transition-all hover:-translate-y-0.5 hover:bg-white/10 sm:min-h-[49px] sm:px-[21px] sm:py-[14px] sm:text-[14px]"
              >
                Talk to Our Team
              </button>
            </div>
          </div>

          <ProjectsHeroSlider slides={heroSlides} />
        </div>
      </section>

      {/* Portfolio Filter & Grid */}
      <section
        id="projects"
        className="scroll-mt-[95px] bg-white px-4 py-[52px] transition-colors dark:bg-[#20221f] lg:py-[78px]"
      >
        <div className="container mx-auto">
          <div className="mb-[25px] flex flex-col items-start justify-between gap-3 md:mb-[34px] md:flex-row md:items-end md:gap-[30px]">
            <div>
              <p className="mb-[15px] flex items-center gap-[10px] text-[12px] font-extrabold tracking-[0.13em] text-[#927035] dark:text-[#e0c580]">
                <span aria-hidden="true" className="block h-[2px] w-[29px] bg-current" />
                <span>DISCOVER OUR DEVELOPMENTS</span>
              </p>
              <h2 className="m-0 text-[2.2rem] font-bold leading-[1.12] tracking-[-0.035em] md:text-[clamp(2.1rem,3.7vw,3.4rem)]">
                Our <span className="text-[#927035] dark:text-[#e0c580]">Projects</span>
              </h2>
            </div>

            <p className="m-0 max-w-[385px] text-[16px] text-[#626660] dark:text-[#c3c5bb]">
              Explore our opportunities by project type, location and development
              status.
            </p>
          </div>

          {/* Category Tabs */}
          <div
            role="group"
            aria-label="Filter project category"
            className="mb-6 grid grid-cols-3 overflow-hidden rounded-[12px] border border-[#e6e6df] bg-white shadow-[0_10px_36px_rgba(37,39,32,0.04)] dark:border-[#44473f] dark:bg-[#20221f] md:grid-cols-4 lg:grid-cols-7"
          >
            {PROJECT_CATEGORIES.map((cat, idx) => {
              const isSelected = category === cat.id;
              const tabLabel =
                cat.id === "all" ? cat.label : `${cat.label} Projects`;
              const isLastMobile = idx === PROJECT_CATEGORIES.length - 1;

              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setCategory(cat.id)}
                  className={[
                    "flex cursor-pointer flex-col items-center justify-center gap-2 border-0 border-r border-b border-[#e6e6df] px-2 py-4 text-center text-[12px] font-bold leading-[1.25] transition-colors dark:border-[#44473f] md:min-h-[79px] lg:min-h-[100px] lg:border-b-0 lg:text-[13px]",
                    isLastMobile
                      ? "col-span-3 min-h-[54px] flex-row border-r-0 border-b-0 md:col-span-1 md:min-h-[79px] md:flex-col md:border-r md:border-b-0 lg:last:border-r-0"
                      : "min-h-[79px]",
                    isSelected
                      ? "bg-[#292d26] text-[#e7c78c]"
                      : "bg-transparent text-[#626660] hover:bg-[#f6f6f2] hover:text-[#927035] dark:text-[#c3c5bb] dark:hover:bg-[#292b27] dark:hover:text-[#e0c580]",
                  ].join(" ")}
                >
                  <CategoryIcon id={cat.id} />
                  <span>{tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Search & Dropdown Filters */}
          <div className="grid grid-cols-1 items-center gap-2.5 rounded-[12px] border border-[#e6e6df] bg-[#f6f6f2] p-2.5 dark:border-[#44473f] dark:bg-[#292b27] sm:grid-cols-2 md:gap-3 md:p-3.5 lg:grid-cols-[1.35fr_0.9fr_0.9fr_auto]">
            <div className="flex min-h-[50px] items-center gap-[9px] rounded-[7px] border border-[#e6e6df] bg-white px-[13px] dark:border-[#44473f] dark:bg-[#20221f] sm:col-span-2 lg:col-span-1">
              <Search
                className="h-5 w-5 shrink-0 text-[#626660] dark:text-[#c3c5bb]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search project name..."
                aria-label="Search project name"
                className="w-full min-w-0 border-0 bg-transparent text-[14px] text-[#252620] outline-none placeholder:text-[#626660] dark:text-[#f5f4ee] dark:placeholder:text-[#c3c5bb]"
              />
            </div>

            <div className="flex min-h-[50px] min-w-0 items-center justify-between gap-[7px] rounded-[7px] border border-[#e6e6df] bg-white pr-2.5 pl-3 dark:border-[#44473f] dark:bg-[#20221f] sm:justify-start">
              <label
                htmlFor="project-location-filter"
                className="whitespace-nowrap text-[12px] font-semibold text-[#626660] dark:text-[#c3c5bb]"
              >
                Location
              </label>
              <select
                id="project-location-filter"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="min-w-[145px] flex-1 cursor-pointer border-0 bg-transparent py-2.5 pr-3 pl-0.5 text-[13px] font-bold text-[#252620] outline-none dark:bg-[#20221f] dark:text-[#f5f4ee] sm:min-w-0"
              >
                <option value="all">All locations</option>
                {regions.map((item) => (
                  <option key={item.region} value={item.region}>
                    {item.region}
                  </option>
                ))}
                <option value="unspecified">To be confirmed</option>
              </select>
            </div>

            <div className="flex min-h-[50px] min-w-0 items-center justify-between gap-[7px] rounded-[7px] border border-[#e6e6df] bg-white pr-2.5 pl-3 dark:border-[#44473f] dark:bg-[#20221f] sm:justify-start">
              <label
                htmlFor="project-status-filter"
                className="whitespace-nowrap text-[12px] font-semibold text-[#626660] dark:text-[#c3c5bb]"
              >
                Project status
              </label>
              <select
                id="project-status-filter"
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as "all" | ProjectStatusValue)
                }
                className="min-w-[145px] flex-1 cursor-pointer border-0 bg-transparent py-2.5 pr-3 pl-0.5 text-[13px] font-bold text-[#252620] outline-none dark:bg-[#20221f] dark:text-[#f5f4ee] sm:min-w-0"
              >
                <option value="all">All statuses</option>
                <option value="Running">Running</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Completed">Completed</option>
                <option value="Not listed">Not listed</option>
              </select>
            </div>

            <button
              type="button"
              onClick={handleResetFilters}
              className="cursor-pointer justify-self-start border-0 bg-transparent px-[7px] py-2.5 text-[14px] font-bold text-[#927035] transition-opacity hover:opacity-80 dark:text-[#e0c580] sm:col-span-2 sm:justify-self-end lg:col-span-1 lg:justify-self-auto"
            >
              Reset filters
            </button>
          </div>

          {/* Count + Grid/List Toggle */}
          <div className="mt-6 mb-[17px] flex items-center justify-between">
            <p
              aria-live="polite"
              className="m-0 text-[14px] font-semibold text-[#626660] dark:text-[#c3c5bb]"
            >
              Showing {filteredProjects.length} of {portfolioProjects.length}{" "}
              projects
            </p>

            <div
              role="group"
              aria-label="Project layout"
              className="flex gap-1"
            >
              <button
                type="button"
                aria-label="Grid layout"
                aria-pressed={viewMode === "grid"}
                onClick={() => setViewMode("grid")}
                className={[
                  "grid h-9 w-[38px] cursor-pointer place-items-center rounded-[5px] border border-[#e6e6df] transition-colors dark:border-[#44473f]",
                  viewMode === "grid"
                    ? "bg-[#2b3028] text-[#e9c98e]"
                    : "bg-white text-[#626660] dark:bg-[#20221f] dark:text-[#c3c5bb]",
                ].join(" ")}
              >
                <LayoutGrid className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="List layout"
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
                className={[
                  "grid h-9 w-[38px] cursor-pointer place-items-center rounded-[5px] border border-[#e6e6df] transition-colors dark:border-[#44473f]",
                  viewMode === "list"
                    ? "bg-[#2b3028] text-[#e9c98e]"
                    : "bg-white text-[#626660] dark:bg-[#20221f] dark:text-[#c3c5bb]",
                ].join(" ")}
              >
                <List className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Cards Grid / List */}
          {filteredProjects.length > 0 ? (
            <div
              className={
                viewMode === "list"
                  ? "grid grid-cols-1 gap-[23px]"
                  : "grid grid-cols-1 gap-[17px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-[23px]"
              }
            >
              {filteredProjects.map((project) => {
                const imgSrc = failedImages[`card-${project.id}`]
                  ? PROJECT_BANNER_FALLBACK
                  : project.photo;
                const statusBadgeLabel =
                  project.status === "Not listed"
                    ? "Details pending"
                    : project.status;

                return (
                  <article
                    key={project.id}
                    className={[
                      "group min-w-0 overflow-hidden rounded-[13px] border border-[#e6e6df] bg-white shadow-[0_7px_28px_rgba(32,35,27,0.04)] transition-all duration-200 hover:-translate-y-[3px] hover:shadow-[0_14px_35px_rgba(32,35,27,0.11)] dark:border-[#44473f] dark:bg-[#20221f]",
                      viewMode === "list"
                        ? "flex flex-col md:grid md:grid-cols-[minmax(250px,36%)_1fr]"
                        : "flex flex-col",
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "relative overflow-hidden bg-[#f6f6f2] dark:bg-[#292b27]",
                        viewMode === "list"
                          ? "h-[220px] md:h-full md:min-h-[240px]"
                          : "h-[238px] sm:h-[220px] lg:h-[237px]",
                      ].join(" ")}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={imgSrc}
                        alt={
                          project.illustrative
                            ? `${getCategoryLabel(project.category)} illustrative image`
                            : project.name
                        }
                        loading="lazy"
                        onError={() => markImageFailed(`card-${project.id}`)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                      />
                      <span
                        className={`absolute top-3.5 left-3.5 rounded-[5px] px-2.5 py-[7px] text-[12px] font-bold leading-[1.2] ${getStatusBadgeClasses(
                          project.status
                        )}`}
                      >
                        {statusBadgeLabel}
                      </span>
                      {project.illustrative && (
                        <span className="absolute top-3.5 right-3.5 rounded-[5px] bg-[#161b17]/75 px-2.5 py-[7px] text-[12px] font-bold leading-[1.2] text-white">
                          Illustrative
                        </span>
                      )}
                    </div>

                    <div
                      className={
                        viewMode === "list"
                          ? "flex flex-1 flex-col p-5 md:p-[25px]"
                          : "flex flex-1 flex-col p-[18px] lg:p-[21px]"
                      }
                    >
                      <p className="m-0 mb-2 text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#927035] dark:text-[#e0c580]">
                        {getCategoryLabel(project.category)}
                      </p>

                      <h3 className="m-0 mb-2 text-[1.4rem] font-bold leading-[1.23] tracking-[-0.03em]">
                        {project.link ? (
                          <Link
                            href={project.link}
                            className="transition-colors hover:text-[#927035] dark:hover:text-[#e0c580]"
                          >
                            {project.name}
                          </Link>
                        ) : (
                          project.name
                        )}
                      </h3>

                      <div className="mb-[19px] flex items-start gap-1.5 text-[14px] text-[#626660] dark:text-[#c3c5bb]">
                        <MapPin
                          className="mt-0.5 h-[18px] w-[18px] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{project.location}</span>
                      </div>

                      <div className="mb-[19px] grid grid-cols-2 gap-[13px] border-y border-[#e6e6df] py-[14px] dark:border-[#44473f]">
                        {project.fields.map((field) => (
                          <span
                            key={field.label}
                            className="flex min-w-0 flex-col gap-[3px]"
                          >
                            <small className="text-[12px] text-[#626660] dark:text-[#c3c5bb]">
                              {field.label}
                            </small>
                            <strong className="text-[14px] font-bold leading-[1.35] text-[#252620] dark:text-[#f5f4ee]">
                              {field.value}
                            </strong>
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className={[
                          "mt-auto min-h-[44px] cursor-pointer rounded-[6px] border border-[#e6e6df] bg-transparent text-[14px] font-bold text-[#252620] transition-colors hover:border-[#c5a361] hover:bg-[#c5a361] hover:text-[#181a15] dark:border-[#44473f] dark:text-[#f5f4ee] dark:hover:border-[#c5a361] dark:hover:text-[#181a15]",
                          viewMode === "list"
                            ? "w-full md:w-auto md:self-start md:px-5"
                            : "w-full",
                        ].join(" ")}
                      >
                        View Project Details
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-[10px] border border-dashed border-[#e6e6df] px-4 py-[65px] text-center dark:border-[#44473f]">
              <h3 className="m-0 mb-2 text-[1.32rem] font-bold">
                No matching projects
              </h3>
              <p className="mb-4 text-[#626660] dark:text-[#c3c5bb]">
                Try another category, location or search term.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex min-h-[49px] cursor-pointer items-center justify-center rounded-[7px] border border-transparent bg-[#c5a361] px-[21px] py-[14px] text-[14px] font-bold text-[#171713] transition-all hover:bg-[#dec27c]"
              >
                Show all projects
              </button>
            </div>
          )}

          <p className="mt-6 mb-0 max-w-[750px] text-[12px] text-[#626660] dark:text-[#c3c5bb]">
            Project photos are from Promise Assets Limited where available.
            Images marked &ldquo;Illustrative&rdquo; are sample visuals only;
            availability and project-specific details require confirmation.
          </p>
        </div>
      </section>

      {/* Featured Spotlight Section */}
      <section className="bg-[#f6f6f2] px-4 py-[52px] transition-colors dark:bg-[#292b27] lg:py-[70px]">
        <div className="container mx-auto">
          <div className="mb-[25px] flex flex-col items-start justify-between gap-3 md:mb-[34px] md:flex-row md:items-end md:gap-[30px]">
            <div>
              <p className="mb-[15px] flex items-center gap-[10px] text-[12px] font-extrabold tracking-[0.13em] text-[#927035] dark:text-[#e0c580]">
                <span aria-hidden="true" className="block h-[2px] w-[29px] bg-current" />
                <span>PROJECT SPOTLIGHT</span>
              </p>
              <h2 className="m-0 text-[2.2rem] font-bold leading-[1.12] tracking-[-0.035em] md:text-[clamp(2.1rem,3.7vw,3.4rem)]">
                Featured <span className="text-[#927035] dark:text-[#e0c580]">Projects</span>
              </h2>
            </div>

            <p className="m-0 max-w-[385px] text-[16px] text-[#626660] dark:text-[#c3c5bb]">
              Explore selected developments from the current portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
            {featuredProjects.map((project) => {
              const imgSrc = failedImages[`feat-${project.id}`]
                ? PROJECT_BANNER_FALLBACK
                : project.photo;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="group relative block min-h-[270px] w-full cursor-pointer overflow-hidden rounded-[12px] border-0 bg-[#485045] text-left text-white md:min-h-[290px] lg:min-h-[345px]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imgSrc}
                    alt={project.name}
                    loading="lazy"
                    onError={() => markImageFailed(`feat-${project.id}`)}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.045]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(0deg,rgba(18,27,20,0.91),transparent_86%)]"
                  />
                  <div className="absolute right-[27px] bottom-[25px] left-[27px] z-10">
                    <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-[#eed099]">
                      {getCategoryLabel(project.category)}
                    </span>
                    <h3 className="my-2 text-[1.65rem] font-bold leading-[1.12] tracking-[-0.035em] text-white">
                      {project.name}
                    </h3>
                    <p className="m-0 text-[14px] text-[#f5f3ec]">
                      {project.location}
                    </p>
                    <b className="mt-3.5 inline-block text-[13px] font-bold text-[#e6c37d]">
                      Explore project details
                    </b>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Location Discovery Section */}
      <section className="px-4 py-[52px] lg:py-[77px]">
        <div className="container mx-auto grid grid-cols-1 items-center gap-[26px] md:grid-cols-2 md:gap-[55px]">
          <div>
            <p className="mb-[15px] flex items-center gap-[10px] text-[12px] font-extrabold tracking-[0.13em] text-[#927035] dark:text-[#e0c580]">
              <span aria-hidden="true" className="block h-[2px] w-[29px] bg-current" />
              <span>FIND YOUR LOCATION</span>
            </p>
            <h2 className="m-0 mb-[17px] text-[2.2rem] font-bold leading-[1.12] tracking-[-0.035em] md:text-[clamp(2.1rem,3.7vw,3.4rem)]">
              Across <span className="text-[#927035] dark:text-[#e0c580]">Bangladesh</span>
            </h2>
            <p className="m-0 max-w-[430px] text-[16px] text-[#626660] dark:text-[#c3c5bb]">
              Discover projects across Dhaka and the coastal destination of
              Cox&rsquo;s Bazar.
            </p>

            <div className="mt-6 grid gap-[11px]">
              {regions.map((item) => (
                <button
                  key={item.region}
                  type="button"
                  onClick={() => handleRegionExplore(item.region)}
                  className="flex w-full cursor-pointer items-center gap-[13px] rounded-[9px] border border-[#e6e6df] bg-white p-[15px] text-left text-[#252620] transition-colors hover:border-[#b3975a] hover:bg-[#f6f6f2] dark:border-[#44473f] dark:bg-[#20221f] dark:text-[#f5f4ee] dark:hover:border-[#c5a361] dark:hover:bg-[#292b27]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[7px] bg-[#eee3ca] text-[#83642d] dark:bg-[#353a33] dark:text-[#e0c580]">
                    <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="flex flex-1 flex-col gap-0.5">
                    <strong className="text-[15px] font-bold">{item.region}</strong>
                    <small className="text-[12px] leading-[1.4] text-[#626660] dark:text-[#c3c5bb]">
                      {item.subLocations}
                    </small>
                  </span>
                  <b className="text-[12px] font-bold text-[#927035] dark:text-[#e0c580]">
                    Explore
                  </b>
                </button>
              ))}
            </div>
          </div>

          <div className="relative h-[260px] overflow-hidden rounded-[12px] bg-[#32372e] md:h-[300px] lg:h-[350px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={failedImages["location-photo"] ? PROJECT_BANNER_FALLBACK : resortPhoto}
              alt="The Promise Hotel & Resort project visualization"
              loading="lazy"
              onError={() => markImageFailed("location-photo")}
              className="h-full w-full object-cover"
            />
            <div className="absolute right-0 bottom-0 left-0 bg-[linear-gradient(transparent,rgba(20,25,20,0.9))] px-6 pt-[50px] pb-[23px] text-white">
              <strong className="block text-[20px] leading-[1.25]">
                One portfolio. Multiple possibilities.
              </strong>
              <small className="mt-[5px] block text-[13px] text-white/90">
                Residential, commercial and hospitality developments.
              </small>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[#393c35] bg-[#252824] px-4 text-white">
        <div className="container mx-auto flex flex-col justify-between gap-6 py-[42px] md:flex-row md:items-center md:gap-[50px] md:py-[68px]">
          <div>
            <p className="mb-[17px] flex items-center gap-[9px] text-[12px] font-extrabold tracking-[0.145em] text-[#d6b773]">
              <span aria-hidden="true" className="block h-[2px] w-[25px] bg-current" />
              <span>FIND YOUR NEXT OPPORTUNITY</span>
            </p>
            <h2 className="m-0 text-[clamp(2.05rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.035em]">
              Let&rsquo;s find the right
              <br />
              project for you.
            </h2>
            <p className="mt-[18px] mb-0 max-w-[580px] text-[16px] leading-[1.65] text-[#c4c9bf]">
              Speak with our team for project details, documentation or a site
              visit.
            </p>
          </div>

          <div className="grid min-w-0 gap-3 md:min-w-[245px]">
            <button
              type="button"
              onClick={() => handleOpenEnquire("Book a site visit")}
              className="inline-flex min-h-[49px] cursor-pointer items-center justify-center rounded-[7px] border border-transparent bg-[#c3a45d] px-[21px] py-[14px] text-[14px] font-bold text-[#171713] transition-all hover:-translate-y-0.5 hover:bg-[#dec27c]"
            >
              Book a Site Visit
            </button>
            <Link
              href="/contact"
              className="inline-flex min-h-[49px] items-center justify-center rounded-[7px] border border-[#77786e] bg-transparent px-[21px] py-[14px] text-[14px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              Contact Us
            </Link>
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="text-center text-[17px] font-bold text-[#d9be7b] transition-opacity hover:opacity-85"
            >
              {phone}
            </a>
          </div>
        </div>
      </section>

      {/* Modals */}
      <ProjectDetailDialog
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onEnquire={handleOpenEnquire}
      />

      <ContactActionDialog
        subject={contactSubject}
        phone={phone}
        email={email}
        onClose={() => setContactSubject(null)}
      />
    </div>
  );
};

export default ProjectsPageClient;
