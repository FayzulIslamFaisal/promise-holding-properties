"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";
import {
  getCategoryLabel,
  PROJECT_BANNER_FALLBACK,
  type PortfolioProjectItem,
} from "./projectsData";

interface ProjectDetailDialogProps {
  project: PortfolioProjectItem | null;
  onClose: () => void;
  onEnquire: (subject: string) => void;
}

export const ProjectDetailDialog = ({
  project,
  onClose,
  onEnquire,
}: ProjectDetailDialogProps) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const displaySrc = imgFailed ? PROJECT_BANNER_FALLBACK : project.photo;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-dialog-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 grid place-items-center bg-[#101410]/75 p-3.5 backdrop-blur-[2px]"
    >
      <div className="relative max-h-[92vh] w-full max-w-[680px] overflow-y-auto rounded-[13px] bg-white text-[#252620] shadow-[0_20px_100px_rgba(0,0,0,0.4)] dark:border dark:border-[#44473f] dark:bg-[#20221f] dark:text-[#f5f4ee]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project detail"
          className="absolute top-3 right-3 z-10 grid h-[34px] w-[34px] cursor-pointer place-items-center rounded-full border-0 bg-[#161b17]/75 text-[24px] leading-none text-white transition-colors hover:bg-[#161b17]"
        >
          ×
        </button>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={displaySrc}
          alt={project.illustrative ? "Illustrative image" : project.name}
          onError={() => setImgFailed(true)}
          className="h-[200px] w-full bg-[#f6f6f2] object-cover dark:bg-[#292b27] sm:h-[250px]"
        />

        <div className="p-[22px] sm:p-7">
          <p className="m-0 mb-2 text-[12px] font-extrabold uppercase tracking-[0.09em] text-[#927035] dark:text-[#e0c580]">
            {getCategoryLabel(project.category)}
            {project.illustrative ? " • Illustrative image" : ""}
          </p>

          <h2
            id="project-dialog-title"
            className="mt-2 mb-3 text-[1.75rem] font-bold leading-[1.12] tracking-[-0.035em] sm:text-[2rem]"
          >
            {project.name}
          </h2>

          <div className="mb-[19px] flex items-start gap-1.5 text-[14px] text-[#626660] dark:text-[#c3c5bb]">
            <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0" aria-hidden="true" />
            <span>{project.location}</span>
          </div>

          <p className="mb-4 text-[15px] leading-[1.65] text-[#626660] dark:text-[#c3c5bb]">
            {project.description}
          </p>

          <div className="my-5 grid grid-cols-2 gap-[13px] border-y border-[#e6e6df] py-[14px] dark:border-[#44473f]">
            {project.fields.map((field) => (
              <span key={field.label} className="flex min-w-0 flex-col gap-[3px]">
                <small className="text-[12px] text-[#626660] dark:text-[#c3c5bb]">
                  {field.label}
                </small>
                <strong className="text-[14px] font-bold leading-[1.35] text-[#252620] dark:text-[#f5f4ee]">
                  {field.value}
                </strong>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-2.5">
            {project.link && (
              <Link
                href={project.link}
                onClick={onClose}
                className="inline-flex min-h-[49px] items-center justify-center rounded-[7px] border border-transparent bg-[#c5a361] px-[21px] py-[14px] text-[14px] font-bold text-[#171713] transition-all hover:-translate-y-0.5 hover:bg-[#dec27c]"
              >
                Open Live Project
              </Link>
            )}
            <button
              type="button"
              onClick={() => onEnquire(`Enquire about ${project.name}`)}
              className={[
                "inline-flex min-h-[49px] cursor-pointer items-center justify-center rounded-[7px] px-[21px] py-[14px] text-[14px] font-bold transition-all hover:-translate-y-0.5",
                project.link
                  ? "border border-[#e6e6df] bg-white text-[#252620] hover:border-[#c5a361] dark:border-[#44473f] dark:bg-[#20221f] dark:text-[#f5f4ee]"
                  : "border border-transparent bg-[#c5a361] text-[#171713] hover:bg-[#dec27c]",
              ].join(" ")}
            >
              Enquire About Project
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
