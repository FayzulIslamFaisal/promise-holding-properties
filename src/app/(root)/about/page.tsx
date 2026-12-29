import type { Metadata } from "next";
import AboutWrapper from "@/components/about-page/AboutWrapper";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Promise Assets Limited",
  description:
    "Learn about Promise Assets Limited—our mission, core values, transparent land development process, and experienced real estate team in Dhaka.",
  path: "/about",
  image: "/assets/images/banners/About.png",
});

export const revalidate = 300;

const AboutPage = () => {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <AboutWrapper />
    </>
  );
};

export default AboutPage;
