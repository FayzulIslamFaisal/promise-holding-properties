import { Metadata } from "next";
import CareerWrapper from "@/components/career-page/CareerWrapper";
import { careerService } from "@/services";
import type { CareerJob } from "@/types/api";

export const metadata: Metadata = {
  title: "Careers | Promise Holding Properties",
  description: "Join the team at Promise Holding Properties. Explore our open positions, learn about our vibrant company culture, benefits, and start your real estate career in Bangladesh today.",
};

export const dynamic = "force-dynamic";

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
    <CareerWrapper
      initialJobs={initialJobs}
      initialDepartments={initialDepartments}
      initialJobTypes={initialJobTypes}
    />
  );
};

export default CareerPage;
