import HeroSlider from "./HeroSlider";
import InsightsSection from "./InsightsSection";
import ProjectTabViews from "./ProjectTabViews";
import ProjectTestimonial from "./ProjectTestimonial";
import ProjectVideoThumbnail from "./ProjectVideoThumbnail";

const HomePageWrapper = ({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) => {
  return (
    <>
      <HeroSlider />
      <ProjectTabViews searchParams={searchParams} />
      <ProjectVideoThumbnail />
      <ProjectTestimonial autoplay={true} />
      <InsightsSection />
    </>
  );
};

export default HomePageWrapper;
