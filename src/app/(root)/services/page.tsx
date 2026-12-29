import type { Metadata } from "next";
import ServiceWrapper from "@/components/services/ServiceWrapper";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Real Estate & Property Services",
  description:
    "Explore housing, city, commercial & resort development, land share investment, legal documentation, and facility management by Promise Assets Limited.",
  path: "/services",
  image: "/assets/images/banners/Services.png",
});

export const revalidate = 300;

const ServicesPage = () => {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <ServiceWrapper />
    </>
  );
};

export default ServicesPage;
