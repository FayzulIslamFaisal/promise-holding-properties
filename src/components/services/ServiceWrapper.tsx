import { companyServiceService, projectService } from "@/services";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildFaqSchema } from "@/lib/seo";
import ServicesPageClient from "./ServicesPageClient";
import {
  buildEnrichedServices,
  buildFaqs,
  buildFeaturedProjects,
  buildHeroSlides,
  buildProcessSteps,
  buildValues,
} from "./servicesData";

const ServiceWrapper = async () => {
  const [servicesRes, projectsRes, valuesRes, stepsRes, faqsRes] =
    await Promise.allSettled([
      companyServiceService.getOurServices(),
      projectService.getProjects(),
      companyServiceService.getChooseServices(),
      companyServiceService.getHowItWorks(),
      companyServiceService.getFaqs(),
    ]);

  const apiServices =
    servicesRes.status === "fulfilled" ? servicesRes.value.data || [] : [];
  const apiProjects =
    projectsRes.status === "fulfilled" ? projectsRes.value.data || [] : [];
  const apiValues =
    valuesRes.status === "fulfilled" ? valuesRes.value.data || [] : [];
  const apiSteps =
    stepsRes.status === "fulfilled" ? stepsRes.value.data || [] : [];
  const apiFaqs =
    faqsRes.status === "fulfilled" ? faqsRes.value.data || [] : [];

  const resolvedFaqs = buildFaqs(apiFaqs);

  return (
    <>
      <JsonLd data={buildFaqSchema(resolvedFaqs)} />
      <ServicesPageClient
        heroSlides={buildHeroSlides(apiProjects)}
        services={buildEnrichedServices(apiServices)}
        featuredProjects={buildFeaturedProjects(apiProjects)}
        values={buildValues(apiValues)}
        steps={buildProcessSteps(apiSteps)}
        faqs={resolvedFaqs}
      />
    </>
  );
};

export default ServiceWrapper;
