"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useSettings } from "@/providers/SettingsProvider";
import ServicesHeroSlider from "./ServicesHeroSlider";
import {
  ContactActionDialog,
  ServiceDetailDialog,
} from "./ServicesDialogs";
import {
  SERVICE_CATEGORIES,
  type EnrichedService,
  type FaqEntry,
  type FeaturedProjectItem,
  type HeroSlideItem,
  type ProcessStepItem,
  type ServiceCategory,
  type ValueItem,
} from "./servicesData";

interface ServicesPageClientProps {
  heroSlides: HeroSlideItem[];
  services: EnrichedService[];
  featuredProjects: FeaturedProjectItem[];
  values: ValueItem[];
  steps: ProcessStepItem[];
  faqs: FaqEntry[];
}

const ServicesPageClient = ({
  heroSlides,
  services,
  featuredProjects,
  values,
  steps,
  faqs,
}: ServicesPageClientProps) => {
  const settings = useSettings();
  const rawPhone = settings?.general_settings?.site_phone;
  const phone =
    rawPhone && rawPhone.toLowerCase() !== "admin" && /\d/.test(rawPhone)
      ? rawPhone
      : "09647 444 444";
  const email = settings?.general_settings?.site_email || "info@promiseassets.com";

  const INITIAL_VALUES_COUNT = 4;
  const INITIAL_FAQS_COUNT = 5;

  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("All");
  const [selectedStep, setSelectedStep] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [showAllValues, setShowAllValues] = useState(false);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [activeServiceDialog, setActiveServiceDialog] =
    useState<EnrichedService | null>(null);
  const [contactSubject, setContactSubject] = useState<string | null>(null);

  const stepButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const filteredServices =
    selectedCategory === "All"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  const activeStep = steps[selectedStep] || steps[0];

  const handleOpenContact = (subject: string) => {
    setActiveServiceDialog(null);
    setContactSubject(subject);
  };

  const handleStepKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
    total: number
  ) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    let next = selectedStep;
    if (e.key === "Home") next = 0;
    else if (e.key === "End") next = total - 1;
    else next = (selectedStep + (e.key === "ArrowRight" ? 1 : -1) + total) % total;

    setSelectedStep(next);
    stepButtonRefs.current[next]?.focus();
  };

  return (
    <div className="bg-white text-[#222321] antialiased transition-colors dark:bg-[#20221f] dark:text-[#f5f4ee]">
      {/* Hero Section */}
      <section className="overflow-hidden bg-[#242723] px-4 text-white">
        <div className="container mx-auto grid grid-cols-1 items-center gap-[25px] py-[25px] pb-[30px] md:grid-cols-2 md:gap-[27px] md:py-[38px] lg:min-h-[560px] lg:grid-cols-[minmax(0,0.93fr)_minmax(0,1.07fr)] lg:gap-[clamp(26px,2.9vw,40px)] lg:py-[55px] lg:pb-[64px]">
          <div className="py-[5px]">
            <nav
              aria-label="Breadcrumb"
              className="mb-7 flex items-center gap-[13px] text-[13px] text-[#d5d6cd] lg:mb-10"
            >
              <Link href="/" className="transition-colors hover:text-[#c3a45d]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span>Services</span>
            </nav>

            <p className="mb-[17px] flex items-center gap-[9px] text-[12px] font-extrabold leading-[1.5] tracking-[0.145em] text-[#d6b773]">
              <span aria-hidden="true" className="block h-[2px] w-[25px] bg-current" />
              <span>OUR EXPERTISE</span>
            </p>

            <h1 className="m-0 text-[clamp(2.8rem,11vw,4rem)] font-extrabold leading-[1.02] tracking-[-0.035em] md:text-[clamp(2.6rem,5.3vw,4.1rem)] lg:text-[clamp(3rem,5.4vw,5.4rem)]">
              Building spaces.
              <br />
              Creating <em className="not-italic text-[#d6b773]">lasting value.</em>
            </h1>

            <p className="mt-[19px] mb-6 max-w-[490px] text-[16px] leading-[1.65] text-[#c6c9bf] lg:mt-[26px] lg:mb-[30px] lg:text-[18px]">
              From land acquisition to landmark developments, we deliver
              comprehensive real estate solutions for every stage of your
              journey.
            </p>

            <div className="flex flex-wrap gap-2 sm:gap-3">
              <a
                href="#services"
                className="inline-flex min-h-[49px] items-center justify-center rounded-[7px] border border-transparent bg-[#c3a45d] px-4 py-3 text-[14px] font-bold leading-[1.25] text-[#171713] transition-all hover:-translate-y-0.5 hover:bg-[#dec27c] sm:px-[21px] sm:py-[14px]"
              >
                Explore Our Services
              </a>
              <button
                type="button"
                onClick={() => handleOpenContact("Talk to our experts")}
                className="inline-flex min-h-[49px] cursor-pointer items-center justify-center rounded-[7px] border border-[#77786e] bg-transparent px-4 py-3 text-[14px] font-bold leading-[1.25] text-white transition-all hover:-translate-y-0.5 hover:bg-white/10 sm:px-[21px] sm:py-[14px]"
              >
                Talk to Our Experts
              </button>
            </div>
          </div>

          <ServicesHeroSlider slides={heroSlides} />
        </div>
      </section>

      {/* What We Do Intro */}
      <section className="px-4 py-[42px] md:py-[55px] lg:py-[73px]">
        <div className="container mx-auto grid grid-cols-1 items-end gap-[18px] md:grid-cols-[1fr_0.9fr] md:gap-[30px] lg:gap-[70px]">
          <div>
            <p className="mb-[17px] flex items-center gap-[9px] text-[12px] font-extrabold leading-[1.5] tracking-[0.145em] text-[#8b6c2e] dark:text-[#e0c580]">
              <span aria-hidden="true" className="block h-[2px] w-[25px] bg-current" />
              <span>WHAT WE DO</span>
            </p>
            <h2 className="m-0 text-[clamp(2.05rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.035em]">
              Real estate expertise,
              <br />
              under one roof.
            </h2>
          </div>

          <p className="m-0 max-w-[540px] text-[16px] leading-[1.65] text-[#626660] dark:text-[#c3c5bb] md:text-[18px]">
            We bring development, property advisory, land partnerships and ongoing
            support together—helping buyers, investors and landowners make
            informed decisions.
          </p>
        </div>
      </section>

      {/* Dynamic Services Section */}
      <section
        id="services"
        className="scroll-mt-[90px] bg-[#f7f7f4] px-4 py-[46px] transition-colors dark:bg-[#292b27] md:py-[65px] lg:py-[88px]"
      >
        <div className="container mx-auto">
          <div className="mb-[22px] flex flex-col justify-between gap-4 md:mb-[30px] md:flex-row md:items-end md:gap-8">
            <div>
              <p className="mb-[17px] flex items-center gap-[9px] text-[12px] font-extrabold leading-[1.5] tracking-[0.145em] text-[#8b6c2e] dark:text-[#e0c580]">
                <span aria-hidden="true" className="block h-[2px] w-[25px] bg-current" />
                <span>OUR SERVICES</span>
              </p>
              <h2 className="m-0 text-[clamp(2.05rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.035em]">
                Explore our solutions.
              </h2>
            </div>

            <p className="m-0 max-w-[385px] text-[16px] leading-[1.65] text-[#626660] dark:text-[#c3c5bb] md:mb-1">
              Find the right service for your property goals.
            </p>
          </div>

          <div className="my-5 flex flex-col justify-between gap-3 border-b border-[#e3e4de] pb-4 dark:border-[#44473f] md:mt-8 md:mb-[26px] md:flex-row md:items-center">
            <div
              className="flex flex-nowrap gap-2 overflow-x-auto pb-2.5 md:flex-wrap md:overflow-visible md:pb-0"
              role="group"
              aria-label="Filter services"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                const label = category === "All" ? "All Services" : category;

                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={[
                      "cursor-pointer whitespace-nowrap rounded-[5px] border px-4 py-[10px] text-[14px] font-semibold transition-all duration-200",
                      isSelected
                        ? "border-[#222321] bg-[#222321] text-white dark:border-[#f5f4ee] dark:bg-[#f5f4ee] dark:text-[#20221f]"
                        : "border-[#e3e4de] bg-white text-[#222321] hover:border-[#c3a45d] hover:text-[#8b6c2e] dark:border-[#44473f] dark:bg-[#20221f] dark:text-[#f5f4ee] dark:hover:border-[#c3a45d] dark:hover:text-[#e0c580]",
                    ].join(" ")}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <span
              className="whitespace-nowrap text-[13px] text-[#626660] dark:text-[#c3c5bb]"
              aria-live="polite"
            >
              {filteredServices.length}{" "}
              {filteredServices.length === 1 ? "service" : "services"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-[15px] md:grid-cols-2 md:gap-[18px] lg:grid-cols-3">
            {filteredServices.map((service) => (
              <article
                key={service.id}
                className="relative flex min-h-0 flex-col rounded-[9px] border border-[#e3e4de] bg-white p-[22px] transition-all duration-200 hover:-translate-y-1 hover:border-[#c3a45d] hover:shadow-[0_16px_50px_rgba(33,35,30,0.07)] dark:border-[#44473f] dark:bg-[#20221f] md:min-h-[255px] lg:p-7"
              >
                <div className="mb-[22px] flex items-center justify-between gap-[14px]">
                  <div className="grid h-[59px] w-[59px] shrink-0 place-items-center rounded-[7px] border border-[#4c5146] bg-[#353a33] p-[10px]">
                    <Image
                      src={service.icon}
                      alt=""
                      width={39}
                      height={39}
                      unoptimized
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <span className="text-right text-[11px] font-extrabold uppercase tracking-[0.055em] text-[#8b6c2e] dark:text-[#e0c580]">
                    {service.category}
                  </span>
                </div>

                <h3 className="m-0 mb-[10px] text-[1.32rem] font-bold leading-[1.25] tracking-[-0.035em]">
                  {service.title}
                </h3>

                <p className="m-0 mb-[18px] text-[15px] leading-[1.55] text-[#626660] dark:text-[#c3c5bb]">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveServiceDialog(service)}
                  className="mt-auto cursor-pointer self-start border-0 border-b border-current bg-transparent px-0 pt-0 pb-1 text-left text-[14px] font-bold text-[#8b6c2e] transition-opacity hover:opacity-80 dark:text-[#e0c580]"
                >
                  Explore Service
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Featured Projects */}
      <section
        id="projects"
        className="scroll-mt-[90px] px-4 py-[46px] md:py-[65px] lg:py-[88px]"
      >
        <div className="container mx-auto">
          <div className="mb-[22px] flex flex-col justify-between gap-4 md:mb-[30px] md:flex-row md:items-end md:gap-8">
            <div>
              <p className="mb-[17px] flex items-center gap-[9px] text-[12px] font-extrabold leading-[1.5] tracking-[0.145em] text-[#8b6c2e] dark:text-[#e0c580]">
                <span aria-hidden="true" className="block h-[2px] w-[25px] bg-current" />
                <span>FEATURED PROJECTS</span>
              </p>
              <h2 className="m-0 text-[clamp(2.05rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.035em]">
                Our vision in development.
              </h2>
            </div>

            <Link
              href="/project"
              className="self-start border-b border-current pb-1 text-[14px] font-bold text-[#8b6c2e] transition-opacity hover:opacity-80 dark:text-[#e0c580] md:self-auto"
            >
              View all projects
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-[15px] md:grid-cols-3 md:gap-5">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="group relative overflow-hidden rounded-[8px] border border-[#e3e4de] bg-white dark:border-[#44473f] dark:bg-[#20221f]"
              >
                <Link
                  href={`/project/${project.slug}`}
                  className="relative block h-[300px] overflow-hidden bg-[#d5d5cc] md:h-[235px] lg:h-[295px]"
                >
                  <Image
                    src={project.image}
                    alt={`${project.name} project visualization`}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-400 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 rounded-[4px] bg-[#21231f] px-[10px] py-[6px] text-[12px] font-bold text-white">
                    {project.status}
                  </span>
                </Link>

                <div className="p-[18px] lg:p-6">
                  <span className="text-[12px] font-bold uppercase tracking-[0.07em] text-[#8b6c2e] dark:text-[#e0c580]">
                    {project.type}
                  </span>
                  <h3 className="my-1.5 text-[1.32rem] font-bold leading-[1.25] tracking-[-0.035em]">
                    {project.name}
                  </h3>
                  <p className="m-0 mb-[18px] text-[14px] text-[#626660] dark:text-[#c3c5bb]">
                    {project.location}
                  </p>
                  <Link
                    href={`/project/${project.slug}`}
                    className="inline-block border-b border-current pb-1 text-[14px] font-bold text-[#8b6c2e] transition-opacity hover:opacity-80 dark:text-[#e0c580]"
                  >
                    View Project Details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dynamic Values / Why Promise Assets */}
      <section className="bg-[#252824] px-4 py-[46px] text-white md:py-[65px] lg:py-[88px]">
        <div className="container mx-auto grid grid-cols-1 items-center gap-[25px] md:gap-[35px] lg:grid-cols-[1fr_1.4fr] lg:gap-[65px]">
          <div>
            <p className="mb-[17px] flex items-center gap-[9px] text-[12px] font-extrabold leading-[1.5] tracking-[0.145em] text-[#d6b773]">
              <span aria-hidden="true" className="block h-[2px] w-[25px] bg-current" />
              <span>WHY PROMISE ASSETS</span>
            </p>
            <h2 className="m-0 mb-5 text-[clamp(2.05rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.035em]">
              Built on trust.
              <br />
              Driven by excellence.
            </h2>
            <p className="mb-4 text-[16px] leading-[1.65] text-[#bec5b9]">
              Our approach is rooted in thoughtful planning, responsible
              development and clear communication.
            </p>
            <button
              type="button"
              onClick={() => handleOpenContact("Discuss your property needs")}
              className="mt-[10px] inline-flex min-h-[49px] cursor-pointer items-center justify-center rounded-[7px] border border-transparent bg-[#c3a45d] px-[21px] py-[14px] text-[14px] font-bold text-[#171713] transition-all hover:-translate-y-0.5 hover:bg-[#dec27c]"
            >
              Discuss Your Needs
            </button>
          </div>

          <div>
            <div id="values-grid" className="grid grid-cols-1 md:grid-cols-2">
              {values.map((val, idx) => {
                const isExtraCollapsed = !showAllValues && idx >= INITIAL_VALUES_COUNT;
                return (
                  <article
                    key={val.id}
                    hidden={isExtraCollapsed}
                    className={
                      isExtraCollapsed
                        ? "hidden"
                        : "flex gap-[15px] border-t border-[#4d5048] px-0 py-[25px] md:px-[17px]"
                    }
                  >
                    <div className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-[6px] border border-[#5c6251] bg-[#4a4d41] p-2">
                      <Image
                        src={val.icon}
                        alt=""
                        width={26}
                        height={26}
                        unoptimized
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="mt-[3px] mb-2 text-[16px] font-bold leading-[1.25] tracking-normal text-white">
                        {val.title}
                      </h3>
                      <p className="m-0 text-[14px] leading-[1.45] text-[#bec5b9]">
                        {val.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            {values.length > INITIAL_VALUES_COUNT && (
              <div className="mt-4 border-t border-[#4d5048] pt-5 md:px-[17px]">
                <button
                  type="button"
                  aria-expanded={showAllValues}
                  aria-controls="values-grid"
                  onClick={() => setShowAllValues((prev) => !prev)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-[7px] border border-[#77786e] bg-transparent px-5 py-2.5 text-[14px] font-bold text-[#e0c580] transition-all hover:border-[#c3a45d] hover:bg-white/10"
                >
                  {showAllValues
                    ? "Show Fewer"
                    : `Show All (${values.length})`}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Dynamic Development Process */}
      <section
        id="process"
        className="scroll-mt-[90px] bg-[#f7f7f4] px-4 py-[46px] transition-colors dark:bg-[#292b27] md:py-[65px] lg:py-[88px]"
      >
        <div className="container mx-auto">
          <div className="mb-[22px] flex flex-col justify-between gap-4 md:mb-[30px] md:flex-row md:items-end md:gap-8">
            <div>
              <p className="mb-[17px] flex items-center gap-[9px] text-[12px] font-extrabold leading-[1.5] tracking-[0.145em] text-[#8b6c2e] dark:text-[#e0c580]">
                <span aria-hidden="true" className="block h-[2px] w-[25px] bg-current" />
                <span>OUR DEVELOPMENT PROCESS</span>
              </p>
              <h2 className="m-0 text-[clamp(2.05rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.035em]">
                From vision to reality.
              </h2>
            </div>

            <p className="m-0 max-w-[385px] text-[16px] leading-[1.65] text-[#626660] dark:text-[#c3c5bb] md:mb-1">
              A structured approach, from the first conversation to handover.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Development process"
            onKeyDown={(e) => handleStepKeyDown(e, steps.length)}
            className="mt-[22px] mb-[18px] grid grid-cols-1 gap-[7px] md:mt-8 md:grid-cols-5 md:gap-3"
          >
            {steps.map((step, idx) => {
              const isSelected = idx === selectedStep;
              const numLabel = String(idx + 1).padStart(2, "0");

              return (
                <button
                  key={step.id}
                  ref={(el) => {
                    stepButtonRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`step-tab-${idx}`}
                  aria-controls="step-detail"
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedStep(idx)}
                  className={[
                    "flex min-h-[65px] cursor-pointer items-center gap-[15px] rounded-[7px] border p-[13px] text-left text-[14px] font-bold leading-[1.35] transition-colors md:block md:min-h-[122px] md:px-[14px] md:py-5",
                    isSelected
                      ? "border-[#252824] bg-[#252824] text-white"
                      : "border-[#e3e4de] bg-white text-[#222321] hover:border-[#c3a45d] dark:border-[#44473f] dark:bg-[#20221f] dark:text-[#f5f4ee] dark:hover:border-[#c3a45d]",
                  ].join(" ")}
                >
                  <span
                    className={[
                      "m-0 block text-[22px] font-extrabold md:mb-[13px] md:text-[24px]",
                      isSelected
                        ? "text-[#d5b770]"
                        : "text-[#8b6c2e] dark:text-[#e0c580]",
                    ].join(" ")}
                  >
                    {numLabel}
                  </span>
                  <span>{step.title}</span>
                </button>
              );
            })}
          </div>

          {activeStep && (
            <div
              id="step-detail"
              role="tabpanel"
              tabIndex={0}
              aria-labelledby={`step-tab-${selectedStep}`}
              className="grid grid-cols-[auto_1fr] items-center gap-[14px] rounded-[8px] border border-[#e3e4de] bg-white p-[22px] dark:border-[#44473f] dark:bg-[#20221f] md:grid-cols-[auto_1fr_auto] md:gap-[27px] md:p-[30px]"
            >
              <div className="text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold leading-none tracking-[-0.07em] text-[#c3a45d]">
                {String(selectedStep + 1).padStart(2, "0")}
              </div>
              <div>
                <h3 className="m-0 text-[1.32rem] font-bold leading-[1.25] tracking-[-0.035em]">
                  {activeStep.title}
                </h3>
                <p className="mt-[9px] mb-0 max-w-[730px] text-[16px] leading-[1.65] text-[#626660] dark:text-[#c3c5bb]">
                  {activeStep.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  selectedStep === steps.length - 1
                    ? handleOpenContact("Talk to our team")
                    : setSelectedStep((prev) => prev + 1)
                }
                className="col-start-2 inline-flex min-h-[49px] cursor-pointer items-center justify-center justify-self-start rounded-[7px] border border-transparent bg-[#242622] px-[21px] py-[14px] text-[14px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#353832] dark:bg-[#c3a45d] dark:text-[#171713] dark:hover:bg-[#dec27c] md:col-start-auto"
              >
                {selectedStep === steps.length - 1 ? "Talk to Our Team" : "Next Step"}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Dynamic FAQ */}
      <section
        id="faq"
        className="scroll-mt-[90px] px-4 py-[46px] md:py-[65px] lg:py-[88px]"
      >
        <div className="container mx-auto grid grid-cols-1 gap-6 md:grid-cols-[0.75fr_1.25fr] md:gap-[30px] lg:gap-[60px]">
          <div>
            <p className="mb-[17px] flex items-center gap-[9px] text-[12px] font-extrabold leading-[1.5] tracking-[0.145em] text-[#8b6c2e] dark:text-[#e0c580]">
              <span aria-hidden="true" className="block h-[2px] w-[25px] bg-current" />
              <span>FREQUENTLY ASKED QUESTIONS</span>
            </p>
            <h2 className="m-0 text-[clamp(2.05rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.035em]">
              How can we help?
            </h2>
            <p className="mt-[18px] mb-4 text-[16px] leading-[1.65] text-[#626660] dark:text-[#c3c5bb]">
              Answers to common questions about our services and development
              approach.
            </p>
            <button
              type="button"
              onClick={() => handleOpenContact("Ask a question")}
              className="cursor-pointer border-0 border-b border-current bg-transparent px-0 pt-0 pb-1 text-left text-[14px] font-bold text-[#8b6c2e] transition-opacity hover:opacity-80 dark:text-[#e0c580]"
            >
              Speak with our team
            </button>
          </div>

          <div>
            <div id="faq-list">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                const isExtraCollapsed = !showAllFaqs && idx >= INITIAL_FAQS_COUNT;
                return (
                  <div
                    key={faq.id}
                    hidden={isExtraCollapsed}
                    className={
                      isExtraCollapsed
                        ? "hidden"
                        : [
                            "border-b border-[#e3e4de] dark:border-[#44473f]",
                            idx === 0 ? "border-t" : "",
                          ].join(" ")
                    }
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-5 border-0 bg-transparent py-[18px] text-left text-[16px] font-semibold leading-[1.35] text-inherit md:py-[23px] md:text-[17px]"
                    >
                      <span>{faq.question}</span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-[23px] font-normal leading-none text-[#8b6c2e] dark:text-[#e0c580]"
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    <p
                      hidden={!isOpen}
                      className={
                        isOpen
                          ? "m-0 pr-7 pb-[19px] text-[15px] leading-[1.65] text-[#626660] dark:text-[#c3c5bb]"
                          : "hidden"
                      }
                    >
                      {faq.answer}
                    </p>
                  </div>
                );
              })}
            </div>

            {faqs.length > INITIAL_FAQS_COUNT && (
              <div className="mt-6">
                <button
                  type="button"
                  aria-expanded={showAllFaqs}
                  aria-controls="faq-list"
                  onClick={() => setShowAllFaqs((prev) => !prev)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-[7px] border border-[#e3e4de] bg-white px-5 py-2.5 text-[14px] font-bold text-[#8b6c2e] transition-all hover:border-[#c3a45d] hover:bg-[#f7f7f4] dark:border-[#44473f] dark:bg-[#20221f] dark:text-[#e0c580] dark:hover:border-[#c3a45d] dark:hover:bg-[#292b27]"
                >
                  {showAllFaqs
                    ? "Show Fewer Questions"
                    : `Show All Questions (${faqs.length})`}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[#393c35] bg-[#252824] px-4 text-white">
        <div className="container mx-auto flex flex-col justify-between gap-6 py-[42px] md:flex-row md:items-center md:gap-[50px] md:py-[68px]">
          <div>
            <p className="mb-[17px] flex items-center gap-[9px] text-[12px] font-extrabold leading-[1.5] tracking-[0.145em] text-[#d6b773]">
              <span aria-hidden="true" className="block h-[2px] w-[25px] bg-current" />
              <span>LET&rsquo;S BUILD SOMETHING TOGETHER</span>
            </p>
            <h2 className="m-0 text-[clamp(2.05rem,4vw,3.4rem)] font-bold leading-[1.12] tracking-[-0.035em]">
              Your vision.
              <br />
              Our expertise.
            </h2>
            <p className="mt-[18px] mb-0 max-w-[580px] text-[16px] leading-[1.65] text-[#c4c9bf]">
              Whether you are a landowner, investor or property buyer,
              let&rsquo;s discuss your next step.
            </p>
          </div>

          <div className="grid min-w-0 gap-3 md:min-w-[245px]">
            <button
              type="button"
              onClick={() => handleOpenContact("Request a consultation")}
              className="inline-flex min-h-[49px] cursor-pointer items-center justify-center rounded-[7px] border border-transparent bg-[#c3a45d] px-[21px] py-[14px] text-[14px] font-bold text-[#171713] transition-all hover:-translate-y-0.5 hover:bg-[#dec27c]"
            >
              Request a Consultation
            </button>
            <Link
              href="/contact"
              className="inline-flex min-h-[49px] items-center justify-center rounded-[7px] border border-[#77786e] bg-transparent px-[21px] py-[14px] text-[14px] font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              Contact Us
            </Link>
            <a
              href={`tel:${phone.replace(/\s+/g, "")}`}
              className="text-center text-[17px] font-bold text-[#d9be7b] transition-opacity hover:opacity-85"
            >
              {phone}
            </a>
          </div>
        </div>
      </section>

      {/* Modals */}
      <ServiceDetailDialog
        service={activeServiceDialog}
        onClose={() => setActiveServiceDialog(null)}
        onDiscuss={handleOpenContact}
      />

      <ContactActionDialog
        subject={contactSubject}
        phone={phone}
        email={email}
        onClose={() => setContactSubject(null)}
      />
    </div>
  );
};

export default ServicesPageClient;
