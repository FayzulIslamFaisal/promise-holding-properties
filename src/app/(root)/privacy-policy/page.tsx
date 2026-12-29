import type { Metadata } from "next";
import PrivacyPolicyContent from "./PrivacyPolicyContent";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy | Promise Assets",
  description:
    "Read the Privacy Policy of Promise Assets Limited explaining how we collect, use, store, and safeguard customer and inquiry information.",
  path: "/privacy-policy",
  image: "/assets/images/banners/privacy-policy-banner-v2.jpg",
  absoluteTitle: true,
});

const PrivacyPolicyPage = () => {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ])}
      />
      <PrivacyPolicyContent />
    </>
  );
};

export default PrivacyPolicyPage;
