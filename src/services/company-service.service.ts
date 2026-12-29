import { apiClient } from "@/lib/api-client";
import type { ApiResponse, OurService, HowItWorks, FaqItem, ChooseService } from "@/types/api";

export const companyServiceService = {
  /** Get all active services */
  async getOurServices() {
    return apiClient.get<ApiResponse<OurService[]>>("/our-services", {
      next: { revalidate: 300 },
    });
  },

  /** Get How It Works steps */
  async getHowItWorks() {
    return apiClient.get<ApiResponse<HowItWorks[]>>("/how-it-works", {
      next: { revalidate: 300 },
    });
  },

  /** Get all active FAQs */
  async getFaqs() {
    return apiClient.get<ApiResponse<FaqItem[]>>("/faqs", {
      next: { revalidate: 300 },
    });
  },

  /** Get Choose Services */
  async getChooseServices() {
    return apiClient.get<ApiResponse<ChooseService[]>>("/choose-services", {
      next: { revalidate: 300 },
    });
  },
};
