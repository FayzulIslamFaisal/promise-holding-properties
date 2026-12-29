"use client";

import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import NextImage from 'next/image';
import { Project } from '@/types/api';

interface ProjectCardProps {
  project: Project;
  className?: string;
}

const getBadgeClass = (status: string | undefined) => {
  switch (status?.toLowerCase()) {
    case 'running':
      return '!bg-primary !text-white';
    case 'upcoming':
      return '!bg-blue-500 !text-white';
    case 'complete':
      return '!bg-green-500 !text-white';
    default:
      return '!bg-gray-500 !text-white';
  }
};

const ProjectCard = ({ project, className }: ProjectCardProps) => {
  const badgeClass = getBadgeClass(project.product_status);

  return (
    <motion.article
      className={`relative aspect-[2/3] w-full max-w-[380px] mx-auto overflow-hidden rounded-xl cursor-pointer group/card ${className || ""}`}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <NextImage
          src={project.thumbnail || project.image || "/assets/images/placeholder.png"}
          alt={`${project.name} - ${project.location}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 group-hover/card:scale-110"
        />
      </div>

      {/* Clean Bottom Gradient for Caption Readability */}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#081713d9_0%,#12201b4d_34%,transparent_56%)] transition-opacity duration-300" />

      {/* Content Overlay */}
      <div className="relative z-10 flex h-full flex-col justify-between text-white pointer-events-none">
        {/* Top: Category Badge */}
        <div className="flex justify-start pt-6 ps-6">
          <Badge
            className={`px-3 py-1.5 text-sm font-medium rounded-full shadow-xl border-0 z-10 capitalize ${badgeClass}`}
          >
            {project.product_status || "Project"}
          </Badge>
        </div>

        {/* Bottom: Project Info */}
        <div className="space-y-4 p-6 transform transition-transform duration-300 group-hover/card:-translate-y-2">
          <div>
            <h3 className="text-white text-2xl font-bold leading-tight drop-shadow-sm mb-1">
              {project.name}
            </h3>
            <div className="flex items-center space-x-2 text-white/90 drop-shadow-sm">
              <MapPin size={16} className="text-white/90" aria-hidden="true" />
              <span className="text-sm font-medium">{project.location}</span>
            </div>
          </div>

          <Link
            href={`/project/${project.slug}`}
            aria-label={`View project details for ${project.name}`}
            className="pointer-events-auto inline-flex h-10 w-full items-center justify-center bg-white/15 backdrop-blur-[2px] text-white hover:bg-white/95 hover:!text-primary transition-all duration-300 rounded-lg font-bold tracking-wider group/btn shadow-lg border border-white/25 text-sm px-4"
          >
            View Project Details
            <ArrowRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Hover Shadow Effect */}
      <div
        className="absolute inset-0 rounded-xl shadow-card-hover opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 pointer-events-none"
      />
    </motion.article>
  );
};

export default ProjectCard;
