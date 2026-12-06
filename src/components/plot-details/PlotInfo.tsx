"use client";

// components/plot-details/PlotInfo.tsx
import { useState } from "react";
import {
  MapPin,
  Building2,
  Ruler,
  Layers3,
  Compass,
  ArrowLeftRight,
  Activity,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { PlotDetail } from "@/data/dummyPlots";
import { Building } from "@/types/api";

interface PlotInfoProps {
  plot: PlotDetail;
  building?: Building;
}

interface PropertyDetail {
  icon: React.ReactNode;
  label: string;
  value: string;
}

const DETAILS_CHAR_LIMIT = 250;

const isValidImageUrl = (url?: string | null): url is string =>
  Boolean(url && !url.includes("avatar-demo.png") && !url.includes("placeholder.png"));

const stripHtmlTags = (html: string): string =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&rsquo;|&#39;|&apos;/gi, "'")
    .replace(/&lsquo;/gi, "'")
    .replace(/&ldquo;|&rdquo;|&quot;/gi, '"')
    .replace(/&ndash;/gi, "-")
    .replace(/&mdash;/gi, "-")
    .replace(/\s+/g, " ")
    .trim();

const truncateText = (text: string, limit: number): string => {
  if (text.length <= limit) return text;
  const sliced = text.slice(0, limit);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced).trimEnd() + "...";
};

const PlotInfo = ({ plot, building }: PlotInfoProps) => {
  const [isDetailsExpanded, setIsDetailsExpanded] = useState(false);

  const buildingImageCandidates = [
    building?.future_image,
    building?.banner_image,
    building?.building_gallery?.[0]?.image,
  ];

  const displayImage =
    buildingImageCandidates.find(isValidImageUrl) ||
    building?.future_image ||
    building?.banner_image ||
    plot.image ||
    "/assets/images/placeholder.png";

  const displayAlt = building?.building_name || plot.name;

  const plainDetails = building?.details ? stripHtmlTags(building.details) : "";
  const shouldTruncateDetails = plainDetails.length > DETAILS_CHAR_LIMIT;
  const truncatedDetails = shouldTruncateDetails
    ? truncateText(plainDetails, DETAILS_CHAR_LIMIT)
    : plainDetails;

  const propertyDetails: PropertyDetail[] = [];

  if (plot.type) {
    propertyDetails.push({
      icon: <Building2 className="w-5 h-5" />,
      label: "Type",
      value: plot.type,
    });
  }
  if (plot.sizeSqft) {
    const decVal = (plot.sizeSqft / 435.6).toFixed(2);
    propertyDetails.push({
      icon: <Ruler className="w-5 h-5" />,
      label: "Plot Area",
      value: `${plot.sizeSqft.toLocaleString()} sqft (${decVal} dec)`,
    });
  } else if (plot.size) {
    propertyDetails.push({
      icon: <Ruler className="w-5 h-5" />,
      label: "Plot Area",
      value: plot.size,
    });
  }
  if (plot.plotNo) {
    propertyDetails.push({
      icon: <Layers3 className="w-5 h-5" />,
      label: "Plot No",
      value: plot.plotNo,
    });
  }
  if (plot.facing) {
    propertyDetails.push({
      icon: <Compass className="w-5 h-5" />,
      label: "Facing",
      value: plot.facing,
    });
  }
  if (plot.roadSize) {
    propertyDetails.push({
      icon: <ArrowLeftRight className="w-5 h-5" />,
      label: "Road Width",
      value: plot.roadSize,
    });
  }
  const plotPriceRate = plot.pricePerSqft || plot.totalPrice;

  if (plotPriceRate) {
    propertyDetails.push({
      icon: <Activity className="w-5 h-5" />,
      label: "Price",
      value: `${plotPriceRate.toLocaleString()} BDT / sqft`,
    });
  }
  if (plot.status) {
    propertyDetails.push({
      icon: <Activity className="w-5 h-5" />,
      label: "Status",
      value: plot.status,
    });
  }
  
  // Add Building Details to AT A GLANCE Grid if present
  if (building) {
    if (building.building_name) {
      propertyDetails.push({
        icon: <Building2 className="w-5 h-5" />,
        label: "Building Name",
        value: building.building_name,
      });
    }
    if (building.building_type) {
      propertyDetails.push({
        icon: <Layers3 className="w-5 h-5" />,
        label: "Building Type",
        value: building.building_type,
      });
    }
    if (building.building_area_sqft) {
      const decVal = (building.building_area_sqft / 435.6).toFixed(2);
      propertyDetails.push({
        icon: <Ruler className="w-5 h-5" />,
        label: "Building Area",
        value: `${building.building_area_sqft.toLocaleString()} sqft (${decVal} dec)`,
      });
    }
  }

  return (
    <section className="px-4">
      <div className="container mx-auto sectionSpaceBorder">
        <div className="grid col-span-1 lg:grid-cols-2 gap-6 ">
          {/* Left Side - Image */}
          <div className="relative overflow-hidden rounded-xl group h-[500px] lg:h-full">
            <div className="absolute inset-0 rounded-xl bg-[var(--brand-dark)]/20  group-hover:bg-[var(--brand-dark)]/10 dark:bg-primary/20  dark:group-hover:bg-primary/10 transition-opacity duration-700 z-1" />
            <div className="relative w-full h-full group-hover:scale-110 transition-transform duration-700 rounded-xl">
              <Image
                src={displayImage}
                alt={displayAlt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 rounded-xl "
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <Card className="p-4 lg:p-8 flex flex-col justify-center border-primary/20 shadow-xl dark:shadow-md bg-white dark:bg-[var(--brand-dark)] h-full relative">
            <div className="space-y-4">
              {/* Header Section */}
              <div className="space-y-4 animate-slide-up">
                <h2 className="text-3xl lg:text-4xl font-bold dark:text-white text-[var(--brand-dark)]  ">
                  {building?.building_name ? building.building_name : plot.name}
                </h2>
                {plot.description && (
                  <p className="text-base text-black dark:text-white leading-relaxed">
                    {plot.description}
                  </p>
                )}
                {building?.details && (
                  <div className="pt-2 space-y-2">
                    {shouldTruncateDetails && !isDetailsExpanded ? (
                      <p className="text-sm text-black dark:text-white leading-relaxed">
                        {truncatedDetails}
                      </p>
                    ) : (
                      <div
                        className="prose dark:prose-invert max-w-none text-sm text-black dark:text-white leading-relaxed [&_*]:!text-black dark:[&_*]:!text-white [&_strong]:!text-primary dark:[&_strong]:!text-primary [&_a]:!text-primary dark:[&_a]:!text-primary"
                        dangerouslySetInnerHTML={{ __html: building.details }}
                      />
                    )}
                    {shouldTruncateDetails && (
                      <button
                        type="button"
                        onClick={() => setIsDetailsExpanded((prev) => !prev)}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline cursor-pointer"
                      >
                        <span>{isDetailsExpanded ? "Show Less" : "Read More"}</span>
                        {isDetailsExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>
                    )}
                  </div>
                )}
                {plot.location && (
                  <div className="flex items-center gap-3">
                    <MapPin className="w-6 h-6 dark:text-white text-[var(--brand-dark)] flex-shrink-0" />
                    <span className="text-sm dark:text-white text-[var(--brand-dark)]">{plot.location}</span>
                  </div>
                )}
              </div>

              {/* AT A GLANCE Section */}
              {propertyDetails.length > 0 && (
                <div
                  className="space-y-6 animate-scale-in"
                  style={{ animationDelay: "0.2s" }}
                >
                  <h3 className="text-xl font-semibold dark:text-white text-[var(--brand-dark)] uppercase ">
                    Plot & Building Details
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 lg:gap-4">
                    {propertyDetails.map((detail, index) => (
                      <div
                        key={index}
                        className="group/item flex items-center gap-2 lg:gap-4 p-4 rounded-xl bg-[var(--brand-dark)]/5 dark:bg-white/5 border border-primary/20 hover:border-primary/60 hover:bg-primary/10 transition-all duration-300 hover:transform hover:translate-x-1"
                        style={{ animationDelay: `${0.1 * index}s` }}
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover/item:bg-primary/20 transition-all duration-300">
                          {detail.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium darkLight-text-color transition-colors duration-300">
                            {detail.label}
                          </p>
                          {detail.label === "Map" && plot.googleMapLink ? (
                            <a 
                              href={plot.googleMapLink} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="font-semibold text-primary hover:underline transition-colors duration-300"
                            >
                              {detail.value}
                            </a>
                          ) : (
                            <p className="font-semibold darkLight-text-color transition-colors duration-300">
                              {detail.value}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PlotInfo;
