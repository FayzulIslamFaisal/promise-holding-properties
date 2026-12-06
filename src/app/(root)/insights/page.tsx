import { Metadata } from "next";
import MediaCenterWrapper from "@/components/media-center/MediaCenterWrapper";
import { blogService } from "@/services";
import type { Blog } from "@/types/api";

export const metadata: Metadata = {
  title: "Insights",
  description: "Stay updated with the latest insights, events, and market news from Promise Assets.",
};

export const dynamic = "force-dynamic";

const InsightsPage = async () => {
  let blogs: Blog[] = [];

  try {
    const response = await blogService.getBlogs({ per_page: 12 });
    if (response?.status === "success" && response.data?.blogs) {
      blogs = response.data.blogs;
    }
  } catch (error) {
    console.error("Failed to fetch blogs:", error);
  }

  return <MediaCenterWrapper blogs={blogs} />;
};

export default InsightsPage;
