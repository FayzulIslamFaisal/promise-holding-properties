import type { Metadata } from "next";
import CareerWrapper from "@/components/career-page/CareerWrapper";
import { JsonLd } from "@/components/seo/JsonLd";
import { careerService } from "@/services";
import type { CareerJob } from "@/types/api";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Careers at Promise Assets Limited",
  description:
    "Explore open career roles in real estate sales, engineering, architecture, and operations at Promise Assets Limited in Dhaka, Bangladesh.",
  path: "/career",
  image: "/assets/images/banners/career-banner.jpg",
});

export const revalidate = 300;

const CareerPage = async () => {
  let initialJobs: CareerJob[] = [];
  let initialDepartments: string[] = [];
  let initialJobTypes: string[] = [];

  try {
    const response = await careerService.getJobs();
    if (response?.status === "success" && response.data) {
      initialJobs = response.data.jobs || [];
      initialDepartments = response.data.departments || [];
      initialJobTypes = response.data.job_types || [];
    }
  } catch (error) {
    console.error("Failed to fetch career jobs:", error);
  }

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/career" },
        ])}
      />
      <CareerWrapper
        initialJobs={initialJobs}
        initialDepartments={initialDepartments}
        initialJobTypes={initialJobTypes}
      />
    </>
  );
};

export default CareerPage;
