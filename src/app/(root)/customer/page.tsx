import type { Metadata } from "next";
import CustomerEnquiryWrapper from "@/components/customer/CustomerEnquiryWrapper";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Customer Enquiry Portal",
  description:
    "Submit your property inquiry to Promise Assets Limited and connect with our advisory team.",
  path: "/customer",
  noIndex: true,
});

const CustomerEnquiryPage = () => {
  return <CustomerEnquiryWrapper />;
};

export default CustomerEnquiryPage;
