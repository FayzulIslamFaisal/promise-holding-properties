import type { Metadata } from "next";
import AllProjectWrapper from "@/components/projects/AllProjectWrapper";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Residential & Hospitality Projects",
  description:
    "Explore Promise Assets Limited's residential plots, apartment buildings, and coastal resort developments across Dhaka and Inani, Cox's Bazar.",
  path: "/project",
  image: "/assets/images/banners/projects-banner.jpg",
});

export const dynamic = "force-dynamic";

const ProjectPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const params = await searchParams;
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/project" },
        ])}
      />
      <AllProjectWrapper searchParams={params} />
    </>
  );
};

export default ProjectPage;
