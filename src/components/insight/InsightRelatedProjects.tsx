"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Building2, MapPin, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Project } from "@/types/api";

interface InsightRelatedProjectsProps {
  projects: Project[];
}

const getBadgeClass = (status?: string) => {
  switch (status?.toLowerCase()) {
    case "running":
      return "bg-primary text-black";
    case "upcoming":
      return "bg-blue-500 text-white";
    case "complete":
      return "bg-emerald-600 text-white";
    default:
      return "bg-gray-600 text-white";
  }
};

const InsightRelatedProjects: React.FC<InsightRelatedProjectsProps> = ({ projects }) => {
  if (!projects || projects.length === 0) return null;

  return (
    <aside>
      <div className="rounded-2xl border border-primary/20 bg-white dark:bg-[var(--brand-dark)] shadow-lg overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-primary/15 bg-primary/5">
          <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--brand-dark)] dark:text-white">
            <Building2 className="w-4 h-4 text-primary" />
            Related Projects
          </h3>
        </div>

        <div className="p-3 space-y-3 max-h-[calc(100vh-11rem)] overflow-y-auto">
          {projects.map((project) => (
            <Link
              key={project.id}
              href={`/project/${project.slug}`}
              className="group flex gap-3 p-2.5 rounded-xl border border-primary/15 bg-[var(--brand-dark)]/[0.02] dark:bg-white/[0.03] hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
            >
              <div className="relative w-20 h-24 shrink-0 rounded-lg overflow-hidden bg-black/10">
                <Image
                  src={project.thumbnail || project.image || "/assets/images/placeholder.png"}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="flex flex-col justify-between min-w-0 flex-1 py-0.5">
                <div>
                  {project.product_status && (
                    <Badge
                      className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-full border-0 mb-1.5 ${getBadgeClass(
                        project.product_status
                      )}`}
                    >
                      {project.product_status}
                    </Badge>
                  )}
                  <h4 className="text-sm font-bold text-[var(--brand-dark)] dark:text-white group-hover:text-primary transition-colors line-clamp-2 leading-snug">
                    {project.name}
                  </h4>
                </div>

                {project.location && (
                  <p className="flex items-center gap-1 text-xs text-[var(--brand-dark)]/70 dark:text-white/70 mt-1 truncate">
                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span className="truncate">{project.location}</span>
                  </p>
                )}
              </div>
            </Link>
          ))}

          <Link
            href="/project"
            className="mt-2 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-primary text-black hover:bg-primary/90 font-bold text-xs uppercase tracking-wider transition-colors"
          >
            <span>Explore All Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </aside>
  );
};

export default InsightRelatedProjects;
