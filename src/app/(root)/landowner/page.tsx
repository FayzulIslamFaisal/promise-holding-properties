import type { Metadata } from "next";
import LandownerWrapper from "@/components/landowner/LandownerWrapper";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Landowner Joint Venture Partnership",
  description:
    "Partner with Promise Assets Limited for transparent joint venture land development, architectural planning, and shared value across Dhaka.",
  path: "/landowner",
  image: "/assets/images/banners/Landowner.png",
});

const LandownerPage = () => {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Landowner", path: "/landowner" },
        ])}
      />
      <LandownerWrapper />
    </>
  );
};

export default LandownerPage;
