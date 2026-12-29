import SecondaryBanner from "@/components/common/SecondaryBanner"
import ProjectTestimonial from "../home-page/ProjectTestimonial"
import OurServices from "./OurServices"
import OurStory from "./OurStory"
import OurValues from "./OurValues"
import WhyChooseOurServices from "@/components/services/WhyChooseOurServices"

const AboutWrapper = () => {
  return (
    <>
        <SecondaryBanner 
            title="Innovation in Real Estate"
            subtitle="Building the Future"
            badge="OUR STORY & HERITAGE"
            imageSrc="/assets/images/banners/About.png"
        />
        <OurStory />
        <OurValues />
        {/* <TeamMember /> */}
        <WhyChooseOurServices />
        <OurServices />
        <ProjectTestimonial autoplay={true} />
    </>
  )
}



export default AboutWrapper
