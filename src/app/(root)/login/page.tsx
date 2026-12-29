import type { Metadata } from "next";
import LeftSide from "@/components/auth/LeftSide";
import RightSide from "@/components/auth/RightSide";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Customer Login",
  description:
    "Access your Promise Assets customer dashboard to manage your property interests and site visit inquiries.",
  path: "/login",
  noIndex: true,
});

export default function AuthPage() {
  return (
    <div className="min-h-[calc(100vh-100px)] flex">
      <LeftSide />
      <RightSide />
    </div>
  );
}
