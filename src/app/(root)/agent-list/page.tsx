import type { Metadata } from "next";
import AgentListWrapper from "@/components/agent-list/AgentListWrapper";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbSchema, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Property Advisors & Agents",
  description:
    "Connect with Promise Assets Limited's property advisors in Dhaka for residential plots, land shares, documentation guidance, and site visits.",
  path: "/agent-list",
  image: "/assets/images/banners/agents-banner.jpg",
});

const AgentListPage = () => {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Agents", path: "/agent-list" },
        ])}
      />
      <AgentListWrapper />
    </>
  );
};

export default AgentListPage;
