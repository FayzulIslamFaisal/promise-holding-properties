import type { Metadata } from "next";
import MediaCenterWrapper from "@/components/media-center/MediaCenterWrapper";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogService } from "@/services";
import type { Blog } from "@/types/api";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Real Estate Insights & Market Guides",
  description:
    "Read guides on land share investment, gated communities in Dhaka, property documentation, and Bangladesh real estate trends from Promise Assets.",
  path: "/insights",
  image: "/assets/images/banners/media-banner.jpg",
});

export const revalidate = 300;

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

  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />
      <MediaCenterWrapper blogs={blogs} />
    </>
  );
};

export default InsightsPage;
