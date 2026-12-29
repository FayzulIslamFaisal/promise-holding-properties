import type { Metadata } from "next";
import RelatedProjectWrapper from "@/components/related-project/RelatedProjectWrapper";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "All Related Real Estate Projects",
  description:
    "Browse Promise Assets Limited's complete portfolio of residential plot developments, apartments, and coastal hospitality destinations.",
  path: "/all-related-projects",
  image: "/assets/images/banners/related-projects-banner.jpg",
  noIndex: true,
});

const AllRelatedProjectPage = () => {
  return <RelatedProjectWrapper />;
};

export default AllRelatedProjectPage;
