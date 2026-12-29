import type {
  ChooseService,
  FaqItem,
  HowItWorks,
  OurService,
  Project,
} from "@/types/api";

export type ServiceCategory =
  | "All"
  | "Development"
  | "Land & Investment"
  | "Consultancy"
  | "Property Management";

export interface EnrichedService {
  id: number | string;
  title: string;
  category: Exclude<ServiceCategory, "All">;
  icon: string;
  description: string;
  highlights: string[];
}

export interface HeroSlideItem {
  id: string;
  keyClass: "residential" | "commercial" | "city" | "hospitality";
  title: string;
  badgeNote?: string;
  image: string;
  alt: string;
  objectPositionClass: string;
}

export interface FeaturedProjectItem {
  id: number | string;
  name: string;
  type: string;
  location: string;
  status: string;
  image: string;
  slug: string;
}

export interface ValueItem {
  id: number | string;
  title: string;
  icon: string;
  description: string;
}

export interface ProcessStepItem {
  id: number | string;
  title: string;
  description: string;
}

export interface FaqEntry {
  id: number | string;
  question: string;
  answer: string;
}

const SERVICE_BASE_URL =
  "https://spider.promiseassets.com/storage/media/promise-asset/our-services/";
const VALUE_BASE_URL =
  "https://spider.promiseassets.com/storage/media/promise-asset/choose-services/";

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "All",
  "Development",
  "Land & Investment",
  "Consultancy",
  "Property Management",
];

export const FALLBACK_SERVICES: EnrichedService[] = [
  {
    id: 1,
    title: "Housing Development",
    category: "Development",
    icon: `${SERVICE_BASE_URL}icon.9460.png`,
    description:
      "Modern, thoughtfully designed homes built around the needs of families.",
    highlights: [
      "Residential planning and architectural design",
      "Structural construction and finishing",
      "Project coordination through handover",
    ],
  },
  {
    id: 2,
    title: "City Development",
    category: "Development",
    icon: `${SERVICE_BASE_URL}city%20development.2067.png`,
    description:
      "Master-planned communities with organized infrastructure and livable public spaces.",
    highlights: [
      "Master planning and infrastructure coordination",
      "Roads, drainage and green space planning",
      "Community facilities and access planning",
    ],
  },
  {
    id: 3,
    title: "Commercial Development",
    category: "Development",
    icon: `${SERVICE_BASE_URL}Hotel%20Development.7125.png`,
    description:
      "Commercial spaces planned around business, retail and lifestyle needs.",
    highlights: [
      "Commercial development planning",
      "Retail, office and lifestyle space concepts",
      "Development coordination tailored to the site",
    ],
  },
  {
    id: 4,
    title: "Hotel & Resort Development",
    category: "Development",
    icon: `${SERVICE_BASE_URL}resort-development.6565.png`,
    description:
      "Hospitality destinations designed to balance guest experience, function and place.",
    highlights: [
      "Hotel planning and functional layouts",
      "Resort concepts aligned with site surroundings",
      "Development and construction coordination",
    ],
  },
  {
    id: 5,
    title: "Land Share Opportunities",
    category: "Land & Investment",
    icon: `${SERVICE_BASE_URL}Land%20Share%20Opportunities.1328.png`,
    description:
      "Explore structured shared-ownership opportunities in eligible developments.",
    highlights: [
      "Project-specific land share information",
      "Booking and documentation guidance",
      "Payment and development terms subject to the project agreement",
    ],
  },
  {
    id: 6,
    title: "Land Sales & Acquisition",
    category: "Land & Investment",
    icon: `${SERVICE_BASE_URL}Land%20Sales%20&%20Purchasing.5756.png`,
    description:
      "Support for land transactions, from initial review to documentation.",
    highlights: [
      "Land identification and acquisition support",
      "Title and transaction document review",
      "Coordination of sale and purchase processes",
    ],
  },
  {
    id: 7,
    title: "Joint Venture Development",
    category: "Land & Investment",
    icon: `${SERVICE_BASE_URL}Joint-Venture%20Property%20Development.3953.png`,
    description:
      "Partner with landowners to evaluate and develop suitable properties.",
    highlights: [
      "Initial land and development feasibility",
      "Project planning and partnership discussion",
      "Agreed development responsibilities",
    ],
  },
  {
    id: 8,
    title: "Real Estate Solutions",
    category: "Land & Investment",
    icon: `${SERVICE_BASE_URL}Real%20Estate%20Solutions.7308.png`,
    description:
      "Practical guidance for buyers and investors exploring property options.",
    highlights: [
      "Property requirement consultation",
      "Project and ownership option review",
      "Transaction guidance",
    ],
  },
  {
    id: 9,
    title: "Architectural & Engineering Solutions",
    category: "Consultancy",
    icon: `${SERVICE_BASE_URL}Architectural%20&%20Structural%20Layout%20Design.2095.png`,
    description:
      "Architectural floor plans and structural layouts tailored to project requirements.",
    highlights: [
      "Conceptual architectural planning",
      "Structural layout coordination",
      "Residential and commercial design support",
    ],
  },
  {
    id: 10,
    title: "Legal & Documentation Support",
    category: "Consultancy",
    icon: `${SERVICE_BASE_URL}Legal%20Verification%20&%20Property%20Documentation.3226.png`,
    description:
      "Assistance with property documentation and relevant approval processes.",
    highlights: [
      "Land document verification support",
      "Registration and approval coordination",
      "Project-specific legal paperwork review",
    ],
  },
  {
    id: 11,
    title: "Property & Facility Management",
    category: "Property Management",
    icon: `${SERVICE_BASE_URL}Property%20Management%20&%20Community%20Maintenance.7314.png`,
    description:
      "Ongoing support for security, utilities and shared spaces after handover.",
    highlights: [
      "Common area and facility upkeep",
      "Utility and security coordination",
      "Community maintenance support",
    ],
  },
];

export const FALLBACK_FEATURED_PROJECTS: FeaturedProjectItem[] = [
  {
    id: 1,
    name: "Promise Haven City",
    type: "Residential Development",
    location: "Uttara Uttar Khan, Dhaka",
    status: "Running",
    image:
      "https://spider.promiseassets.com/storage/media/promise-asset/projects/1.1358.png",
    slug: "promise-haven-city-7238",
  },
  {
    id: 2,
    name: "Promise Heights",
    type: "Residential Development",
    location: "Kallyanpur, Dhaka",
    status: "Running",
    image:
      "https://spider.promiseassets.com/storage/media/promise-asset/projects/WhatsApp%20Image%202026-08-04%20at%2012.25.26%20PM.6963.jpeg",
    slug: "promise-heights-76597",
  },
  {
    id: 3,
    name: "The Promise Hotel & Resort",
    type: "Hospitality Development",
    location: "Inani, Cox’s Bazar",
    status: "Upcoming",
    image: "/assets/images/projects/promise-resort-hero.jpg",
    slug: "the-promise-resort-44891",
  },
];

export const FALLBACK_VALUES: ValueItem[] = [
  {
    id: 1,
    title: "Legal Due Diligence",
    icon: `${VALUE_BASE_URL}Legally%20Compliant%20&%20Safe.7904.png`,
    description: "Property documentation and regulatory review.",
  },
  {
    id: 2,
    title: "Transparent Transactions",
    icon: `${VALUE_BASE_URL}trust.8800.png`,
    description: "Clear communication on project terms and processes.",
  },
  {
    id: 3,
    title: "Quality Construction",
    icon: `${VALUE_BASE_URL}hassle%20free%20development.1295.png`,
    description: "Attention to design, materials and execution.",
  },
  {
    id: 4,
    title: "Experienced Professionals",
    icon: `${VALUE_BASE_URL}Expert%20Management%20Team.2980.png`,
    description: "Coordinated planning and development expertise.",
  },
  {
    id: 5,
    title: "Project Delivery Focus",
    icon: `${VALUE_BASE_URL}Timely%20Project%20Delivery.4248.png`,
    description: "Structured milestones and progress oversight.",
  },
  {
    id: 6,
    title: "Sustainable Development",
    icon: `${VALUE_BASE_URL}Eco-Friendly%20Environment.8063.png`,
    description: "Thoughtful land use and community planning.",
  },
];

export const FALLBACK_STEPS: ProcessStepItem[] = [
  {
    id: 1,
    title: "Consultation & Requirements",
    description:
      "We begin by understanding your objective, property requirements and preferred type of development or ownership. Our team helps identify relevant options.",
  },
  {
    id: 2,
    title: "Planning & Feasibility",
    description:
      "We assess the site and project requirements, explore design and development possibilities, and discuss the scope and feasibility.",
  },
  {
    id: 3,
    title: "Legal & Documentation",
    description:
      "Relevant property records, approvals and agreements are reviewed and coordinated in line with the requirements of the selected project.",
  },
  {
    id: 4,
    title: "Development & Execution",
    description:
      "The project team coordinates architectural design, construction phases and progress oversight according to the approved scope.",
  },
  {
    id: 5,
    title: "Handover & Support",
    description:
      "Following required inspections and project completion, handover is coordinated along with applicable documentation and after-sales support.",
  },
];

export const FALLBACK_FAQS: FaqEntry[] = [
  {
    id: 1,
    question: "What services does Promise Assets provide?",
    answer:
      "Our services span housing and city development, hospitality development, land acquisition and share opportunities, joint ventures, architectural and legal support, and property management.",
  },
  {
    id: 2,
    question: "How can I partner with Promise Assets as a landowner?",
    answer:
      "Contact our team through the Landowner or Contact page. We can discuss the site, your goals and project feasibility before considering a development partnership.",
  },
  {
    id: 3,
    question: "What property investment opportunities are available?",
    answer:
      "Explore our current projects on the Projects page. Ownership structures, pricing, payment schedules and eligibility vary by project. Our team can provide the relevant documents and current terms.",
  },
  {
    id: 4,
    question: "Does Promise Assets provide legal and documentation support?",
    answer:
      "Yes, the service portfolio includes legal verification and property documentation support. Specific documents and approval requirements depend on the property and project.",
  },
  {
    id: 5,
    question: "How can I schedule a consultation or site visit?",
    answer:
      "Use the consultation or Book Site Visit button to reach the contact page, call our hotline, or email the team to discuss your preferred date and project.",
  },
  {
    id: 6,
    question: "Does Promise Assets provide after-sales services?",
    answer:
      "The portfolio includes property and community maintenance support. The exact facilities, responsibilities and service terms are set by the relevant project agreement.",
  },
];

function inferCategory(title: string): Exclude<ServiceCategory, "All"> {
  const t = title.toLowerCase();
  if (
    t.includes("architect") ||
    t.includes("structural") ||
    t.includes("engineering") ||
    t.includes("legal") ||
    t.includes("documentation") ||
    t.includes("consult")
  ) {
    return "Consultancy";
  }
  if (
    t.includes("facility") ||
    t.includes("maintenance") ||
    t.includes("property management") ||
    t.includes("community")
  ) {
    return "Property Management";
  }
  if (
    t.includes("land") ||
    t.includes("joint") ||
    t.includes("venture") ||
    t.includes("share") ||
    t.includes("investment") ||
    t.includes("solution") ||
    t.includes("sales") ||
    t.includes("purchas")
  ) {
    return "Land & Investment";
  }
  return "Development";
}

function findMatchedMockService(title: string): EnrichedService | undefined {
  const normalized = title.toLowerCase().trim();
  const exact = FALLBACK_SERVICES.find(
    (s) => s.title.toLowerCase() === normalized
  );
  if (exact) return exact;

  // Match keyword similarities between backend seed titles and mockup service labels
  if (normalized.includes("housing")) return FALLBACK_SERVICES[0];
  if (normalized.includes("city")) return FALLBACK_SERVICES[1];
  if (normalized.includes("commercial") || normalized.includes("hotel development"))
    return FALLBACK_SERVICES[2];
  if (normalized.includes("resort")) return FALLBACK_SERVICES[3];
  if (normalized.includes("share")) return FALLBACK_SERVICES[4];
  if (normalized.includes("sales") || normalized.includes("purchas") || normalized.includes("acqui"))
    return FALLBACK_SERVICES[5];
  if (normalized.includes("joint")) return FALLBACK_SERVICES[6];
  if (normalized.includes("real estate solution")) return FALLBACK_SERVICES[7];
  if (normalized.includes("architect") || normalized.includes("structural"))
    return FALLBACK_SERVICES[8];
  if (normalized.includes("legal") || normalized.includes("document"))
    return FALLBACK_SERVICES[9];
  if (normalized.includes("maintenance") || normalized.includes("management"))
    return FALLBACK_SERVICES[10];

  return undefined;
}

export function normalizeUrl(url?: string | null, fallback = ""): string {
  const raw = (url || "").trim();
  if (!raw) return fallback;
  try {
    return encodeURI(decodeURI(raw));
  } catch {
    return encodeURI(raw);
  }
}

export function buildEnrichedServices(apiServices: OurService[]): EnrichedService[] {
  if (!apiServices || apiServices.length === 0) {
    return FALLBACK_SERVICES;
  }

  return apiServices.map((item) => {
    const matched = findMatchedMockService(item.title);
    const category = matched?.category ?? inferCategory(item.title);
    const highlights = matched?.highlights ?? [
      "Tailored requirement assessment and planning",
      "Transparent documentation and milestone coordination",
      "Dedicated advisory support through delivery",
    ];

    return {
      id: item.id,
      title: item.title,
      category,
      icon: normalizeUrl(item.icon, matched?.icon || FALLBACK_SERVICES[0].icon),
      description: item.description || matched?.description || "",
      highlights,
    };
  });
}

function inferProjectType(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes("resort") || lower.includes("hotel")) {
    return "Hospitality Development";
  }
  if (lower.includes("commercial") || lower.includes("plaza") || lower.includes("tower")) {
    return "Commercial Development";
  }
  return "Residential Development";
}

function formatStatus(status?: string): string {
  if (!status) return "Running";
  const trimmed = status.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase();
}

export function buildFeaturedProjects(apiProjects: Project[]): FeaturedProjectItem[] {
  if (!apiProjects || apiProjects.length === 0) {
    return FALLBACK_FEATURED_PROJECTS;
  }

  return apiProjects.slice(0, 3).map((project) => {
    const isResort = project.slug === "the-promise-resort-44891";
    const imageUrl = normalizeUrl(
      project.thumbnail || project.image,
      isResort
        ? "/assets/images/projects/promise-resort-hero.jpg"
        : "/assets/images/projects/promise-resort-masterplan.jpg"
    );

    return {
      id: project.id,
      name: project.name,
      type: inferProjectType(project.name),
      location: project.location,
      status: formatStatus(project.product_status),
      image: imageUrl,
      slug: project.slug,
    };
  });
}

export function buildHeroSlides(apiProjects: Project[]): HeroSlideItem[] {
  const bySlug = new Map(apiProjects.map((p) => [p.slug, p]));
  const heightsImg = normalizeUrl(
    bySlug.get("promise-heights-76597")?.image ||
      bySlug.get("promise-heights-76597")?.thumbnail,
    "https://spider.promiseassets.com/storage/media/promise-asset/projects/WhatsApp%20Image%202026-08-04%20at%2012.25.26%20PM.6963.jpeg"
  );
  const cityImg = normalizeUrl(
    bySlug.get("promise-haven-city-7238")?.image ||
      bySlug.get("promise-haven-city-7238")?.thumbnail,
    "https://spider.promiseassets.com/storage/media/promise-asset/projects/1.1358.png"
  );
  const resortImg = normalizeUrl(
    bySlug.get("the-promise-resort-44891")?.image ||
      bySlug.get("the-promise-resort-44891")?.thumbnail,
    "/assets/images/projects/promise-resort-hero.jpg"
  );

  return [
    {
      id: "residential",
      keyClass: "residential",
      title: "Residential Development",
      image: heightsImg,
      alt: "Promise Heights residential building visualization",
      objectPositionClass: "object-[center_40%]",
    },
    {
      id: "commercial",
      keyClass: "commercial",
      title: "Commercial Development",
      badgeNote: "Illustrative image",
      image:
        "https://images.unsplash.com/photo-1559171667-74fe3499b5ba?auto=format&fit=crop&w=900&q=85",
      alt: "Illustrative modern glass-fronted shopping center",
      objectPositionClass: "object-[center_45%]",
    },
    {
      id: "city",
      keyClass: "city",
      title: "Land & City Development",
      image: cityImg,
      alt: "Promise Haven City development visualization",
      objectPositionClass: "object-[center_31%]",
    },
    {
      id: "hospitality",
      keyClass: "hospitality",
      title: "Hotel & Resort Development",
      image: resortImg,
      alt: "The Promise Hotel & Resort architectural visualization",
      objectPositionClass: "object-[right_35%]",
    },
  ];
}

export function buildValues(apiValues: ChooseService[]): ValueItem[] {
  if (!apiValues || apiValues.length === 0) {
    return FALLBACK_VALUES;
  }

  return apiValues.map((v, idx) => ({
    id: v.id || idx + 1,
    title: v.title,
    icon: normalizeUrl(v.icon, FALLBACK_VALUES[idx % FALLBACK_VALUES.length].icon),
    description: v.description,
  }));
}

export function buildProcessSteps(apiSteps: HowItWorks[]): ProcessStepItem[] {
  if (!apiSteps || apiSteps.length === 0) {
    return FALLBACK_STEPS;
  }

  return apiSteps.map((s, idx) => ({
    id: s.id || idx + 1,
    title: s.title,
    description: s.description,
  }));
}

export function buildFaqs(apiFaqs: FaqItem[]): FaqEntry[] {
  if (!apiFaqs || apiFaqs.length === 0) {
    return FALLBACK_FAQS;
  }

  return apiFaqs.map((f, idx) => ({
    id: f.id || idx + 1,
    question: f.question,
    answer: f.answer,
  }));
}
