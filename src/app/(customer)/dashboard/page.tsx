import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Customer Dashboard",
  description:
    "View and manage your property interests and inquiries on Promise Assets Limited.",
  path: "/dashboard",
  noIndex: true,
});

const DashboardPage = () => {
  return <div>Dashboard</div>;
};

export default DashboardPage;
