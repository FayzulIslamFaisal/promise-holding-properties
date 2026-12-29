import { apiClient } from "@/lib/api-client";
import type {
  ApiResponse,
  CareerApplicationResponse,
  CareerJob,
  CareerJobsResponse,
  CareerSearchParams,
} from "@/types/api";

export const careerService = {
  /**
   * Get all active career job postings and filter options
   */
  async getJobs(params?: CareerSearchParams) {
    const query = new URLSearchParams();

    if (params?.department && params.department !== "All") {
      query.append("department", params.department);
    }

    if (params?.type && params.type !== "All") {
      query.append("type", params.type);
    }

    if (params?.search) {
      query.append("search", params.search);
    }

    const queryString = query.toString() ? `?${query.toString()}` : "";
    return apiClient.get<ApiResponse<CareerJobsResponse>>(`/careers/jobs${queryString}`, {
      next: { revalidate: 300 },
    });
  },

  /**
   * Get a single career job posting by slug
   */
  async getJobBySlug(slug: string) {
    return apiClient.get<ApiResponse<CareerJob>>(`/careers/jobs/${slug}`);
  },

  /**
   * Submit a job or general career application (multipart/form-data)
   */
  async submitApplication(formData: FormData) {
    return apiClient.post<ApiResponse<CareerApplicationResponse>>(
      "/careers/apply",
      formData
    );
  },
};
