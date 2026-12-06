import { blogService } from "@/services";
import { Blog } from "@/types/api";
import InsightsSectionClient from "./InsightsSectionClient";

const InsightsSection = async () => {
  let blogs: Blog[] = [];

  try {
    const response = await blogService.getBlogs({ per_page: 10 });
    if (response?.status === "success" && response.data?.blogs) {
      blogs = response.data.blogs;
    }
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
  }

  return <InsightsSectionClient blogs={blogs} />;
};

export default InsightsSection;
