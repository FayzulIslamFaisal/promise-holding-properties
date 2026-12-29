"use client";
import React, { useMemo, useState } from "react";
import {
  Search,
  MapPin,
  Clock,
  Briefcase,
  Calendar,
  ChevronDown,
  Users,
} from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../ui/accordion";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import SectionTitle from "../common/SectionTitle";
import ApplicationModal from "./ApplicationModal";
import type { CareerJob } from "@/types/api";

interface OpenPositionsProps {
  initialJobs: CareerJob[];
  initialDepartments: string[];
  initialJobTypes: string[];
}

const OpenPositions: React.FC<OpenPositionsProps> = ({
  initialJobs,
  initialDepartments,
  initialJobTypes,
}) => {
  const [selectedDept, setSelectedDept] = useState("All");
  const [selectedType, setSelectedType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState<{ id: number | null; title: string }>({
    id: null,
    title: "",
  });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const departments = useMemo(() => {
    const derived =
      initialDepartments.length > 0
        ? initialDepartments
        : Array.from(new Set(initialJobs.map((j) => j.department)));
    return ["All", ...derived];
  }, [initialDepartments, initialJobs]);

  const jobTypes = useMemo(() => {
    const derived =
      initialJobTypes.length > 0
        ? initialJobTypes
        : Array.from(new Set(initialJobs.map((j) => j.job_type)));
    return ["All", ...derived];
  }, [initialJobTypes, initialJobs]);

  const filteredJobs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return initialJobs.filter((job) => {
      const matchesDept = selectedDept === "All" || job.department === selectedDept;
      const matchesType = selectedType === "All" || job.job_type === selectedType;
      const matchesSearch =
        !query ||
        job.title.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query) ||
        job.department.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query);
      return matchesDept && matchesType && matchesSearch;
    });
  }, [initialJobs, selectedDept, selectedType, searchQuery]);

  const openApplyModal = (id: number | null, title: string) => {
    setSelectedJob({ id, title });
    setIsModalOpen(true);
  };

  return (
    <section className="px-4 py-16 darkLight-body-bg-color">
      <div className="container mx-auto sectionSpaceBorder pb-16">
        <SectionTitle
          title="Open Opportunities"
          subtitle="Explore our current roles and take the first step towards a rewarding career at Promise Assets."
          border_b={false}
        />

        {/* Filter Toolbar */}
        <div className="flex flex-col gap-6 mt-12 bg-primary/5 p-6 rounded-2xl border border-primary/20 backdrop-blur-md">
          <div className="flex flex-col lg:flex-row items-center gap-4">
            {/* Search Input */}
            <div className="relative w-full lg:flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary/70 h-5 w-5" />
              <Input
                type="text"
                aria-label="Search job titles, keywords, or locations"
                placeholder="Search job titles, keywords, locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 bg-black/20 border-primary/20 darkLight-text-color focus-visible:ring-primary focus-visible:border-primary/50 h-12 w-full text-base"
              />
            </div>

            {/* Job Type Dropdown Filter */}
            <div className="relative w-full lg:w-48">
              <select
                aria-label="Filter open positions by job type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full h-12 bg-black/20 border border-primary/20 hover:border-primary/40 rounded-lg px-4 text-sm font-semibold darkLight-text-color focus:outline-none focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
              >
                {jobTypes.map((type) => (
                  <option key={type} value={type} className="bg-[var(--bg-body)] text-foreground">
                    Type: {type}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-primary/70 h-4 w-4 pointer-events-none" />
            </div>
          </div>

          {/* Department Quick Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs uppercase tracking-wider font-bold darkLight-text-color/60 mr-2">
              Departments:
            </span>
            {departments.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  selectedDept === dept
                    ? "bg-primary text-black font-bold border border-primary"
                    : "bg-primary/10 border border-primary/20 text-black/70 dark:text-white/80 hover:bg-primary/20 hover:border-primary/40"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Listings Accordion */}
        <div className="mt-8">
          {filteredJobs.length > 0 ? (
            <Accordion type="single" collapsible className="space-y-4">
              {filteredJobs.map((job) => (
                <AccordionItem
                  key={job.id}
                  value={String(job.id)}
                  className="bg-primary/5 border border-primary/15 rounded-2xl overflow-hidden px-6 transition-all duration-300"
                >
                  <AccordionTrigger className="hover:no-underline py-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between text-left w-[95%] gap-4">
                      <div>
                        <span className="text-[10px] bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full uppercase tracking-wider font-extrabold">
                          {job.department}
                        </span>
                        <h3 className="text-lg md:text-xl font-bold darkLight-text-color tracking-wide mt-2">
                          {job.title}
                        </h3>
                      </div>

                      {/* Meta Tags */}
                      <div className="flex flex-wrap gap-4 text-xs font-semibold darkLight-text-color/70">
                        <span className="flex items-center gap-1.5">
                          <Clock className="h-4 w-4 text-primary" />
                          {job.job_type}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-primary" />
                          {job.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Briefcase className="h-4 w-4 text-primary" />
                          {job.experience}
                        </span>
                        {job.vacancies && job.vacancies > 1 && (
                          <span className="flex items-center gap-1.5">
                            <Users className="h-4 w-4 text-primary" />
                            {job.vacancies} Openings
                          </span>
                        )}
                      </div>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="pt-2 pb-6 border-t border-primary/10">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
                      {/* Left: Description & Responsibilities */}
                      <div className="lg:col-span-2 space-y-6">
                        <div>
                          <h4 className="text-md font-bold darkLight-text-color tracking-wide mb-2">
                            Job Description
                          </h4>
                          <p className="text-sm darkLight-text-color/80 leading-relaxed whitespace-pre-line">
                            {job.description}
                          </p>
                        </div>

                        {job.responsibilities && job.responsibilities.length > 0 && (
                          <div>
                            <h4 className="text-md font-bold darkLight-text-color tracking-wide mb-2">
                              Job Responsibilities
                            </h4>
                            <ul className="list-disc list-inside space-y-1.5 text-sm darkLight-text-color/80">
                              {job.responsibilities.map((resp, idx) => (
                                <li key={idx} className="leading-relaxed">
                                  {resp}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>

                      {/* Right: Requirements & Apply */}
                      <div className="space-y-6 bg-black/10 p-6 rounded-xl border border-primary/10">
                        {job.requirements && job.requirements.length > 0 && (
                          <div>
                            <h4 className="text-md font-bold darkLight-text-color tracking-wide mb-2">
                              Requirements
                            </h4>
                            <ul className="list-disc list-inside space-y-1.5 text-xs darkLight-text-color/80">
                              {job.requirements.map((req, idx) => (
                                <li key={idx} className="leading-relaxed">
                                  {req}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {job.deadline && (
                          <div className="text-xs darkLight-text-color/70 flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-primary" />
                            <span>
                              Deadline:{" "}
                              <strong className="darkLight-text-color">
                                {new Date(job.deadline).toLocaleDateString("en-US", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </strong>
                            </span>
                          </div>
                        )}

                        <div className="border-t border-primary/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <span className="text-xs font-semibold darkLight-text-color/50 block">
                              Salary Structure
                            </span>
                            <span className="text-sm font-bold text-primary">
                              {job.salary_range || "Negotiable"}
                            </span>
                          </div>
                          <Button
                            onClick={() => openApplyModal(job.id, job.title)}
                            className="bg-primary text-black hover:bg-primary/80 hover:text-black font-bold tracking-wide rounded-lg cursor-pointer px-6 w-full sm:w-auto"
                          >
                            Apply For Role
                          </Button>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <div className="text-center py-12 bg-primary/5 rounded-2xl border border-primary/20">
              <Calendar className="h-12 w-12 text-primary/40 mx-auto mb-4" />
              <p className="text-lg font-bold darkLight-text-color">
                No matching open positions found
              </p>
              <p className="text-sm darkLight-text-color/60 mt-1 max-w-md mx-auto">
                Adjust your filters, search keywords, or send a general application.
              </p>
            </div>
          )}
        </div>

        {/* General Application Callout */}
        <div className="mt-16 bg-gradient-to-r from-primary/10 via-primary/20 to-primary/10 p-8 rounded-3xl border border-primary/30 text-center relative overflow-hidden max-w-3xl mx-auto">
          <div className="absolute -left-16 -bottom-16 w-36 h-36 bg-primary/5 rounded-full blur-xl" />
          <div className="absolute -right-16 -top-16 w-36 h-36 bg-primary/5 rounded-full blur-xl" />

          <h3 className="text-xl md:text-2xl font-bold darkLight-text-color tracking-wide mb-2">
            Don&apos;t see a role matching your skill set?
          </h3>
          <p className="text-sm darkLight-text-color/80 max-w-xl mx-auto mb-6 leading-relaxed font-medium">
            We are always on the lookout for passionate innovators. Send us a general application and we will keep you in mind for future openings!
          </p>
          <Button
            onClick={() => openApplyModal(null, "General Application")}
            className="bg-primary text-black hover:bg-primary/85 hover:text-black font-bold tracking-wide px-8 py-2.5 rounded-xl cursor-pointer"
          >
            Submit General Application
          </Button>
        </div>
      </div>

      {/* Shared Application Modal Form */}
      {isModalOpen && (
        <ApplicationModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          jobId={selectedJob.id}
          jobTitle={selectedJob.title}
        />
      )}
    </section>
  );
};

export default OpenPositions;
