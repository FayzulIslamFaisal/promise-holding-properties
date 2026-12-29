import type { Metadata } from "next";
import AgentListWrapper from "@/components/agent-list/AgentListWrapper";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Property Advisors & Agents",
  description:
    "Connect with Promise Assets Limited's property advisors in Dhaka for residential plots, land shares, documentation guidance, and site visits.",
  path: "/agent-list",
  image: "/assets/images/banners/agents-banner.jpg",
  noIndex: true,
});

const AgentListPage = () => {
  return <AgentListWrapper />;
};

export default AgentListPage;
