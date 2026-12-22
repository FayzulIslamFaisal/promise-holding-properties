"use client";

import { usePathname } from "next/navigation";
import { Landmark, ShieldCheck, Clock, TrendingUp } from "lucide-react";
import TrustStrip, { TrustStripItem } from "../common/TrustStrip";

const HIDDEN_PATHS = new Set([
  "/project/the-promise-resort-44891",
  "/project/the-promise-resort-44891/details",
]);

const featureItems: TrustStripItem[] = [
  {
    icon: Landmark,
    label: "Government & RAJUK Approved",
  },
  {
    icon: ShieldCheck,
    label: "100% Legal & Clear Title",
  },
  {
    icon: Clock,
    label: "On-Time Project Handover",
  },
  {
    icon: TrendingUp,
    label: "High Return on Investment",
  },
];

const CompanyFeatures = () => {
  const pathname = usePathname();

  if (pathname && HIDDEN_PATHS.has(pathname)) {
    return null;
  }

  return <TrustStrip items={featureItems} />;
};

export default CompanyFeatures;
