"use client";
import React from "react";
import SecondaryBanner from "@/components/common/SecondaryBanner";
import WhyJoinUs from "./WhyJoinUs";
import HiringProcess from "./HiringProcess";
import OpenPositions from "./OpenPositions";
import type { CareerJob } from "@/types/api";

interface CareerWrapperProps {
  initialJobs: CareerJob[];
  initialDepartments: string[];
  initialJobTypes: string[];
}

const CareerWrapper: React.FC<CareerWrapperProps> = ({
  initialJobs,
  initialDepartments,
  initialJobTypes,
}) => {
  return (
    <>
      <SecondaryBanner
        title="Build Your Future With Us"
        subtitle="Careers at Promise Assets"
        badge="JOIN OUR TEAM"
        imageSrc="/assets/images/banners/career-banner.jpg"
      />
      <OpenPositions
        initialJobs={initialJobs}
        initialDepartments={initialDepartments}
        initialJobTypes={initialJobTypes}
      />
      <WhyJoinUs />
      <HiringProcess />
    </>
  );
};

export default CareerWrapper;
