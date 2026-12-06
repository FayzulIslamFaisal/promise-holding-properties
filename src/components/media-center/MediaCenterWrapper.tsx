import SecondaryBanner from "@/components/common/SecondaryBanner";
import MediaCenterContent from "./MediaCenterContent";
import type { Blog } from "@/types/api";

interface MediaCenterWrapperProps {
  blogs?: Blog[];
}

const MediaCenterWrapper: React.FC<MediaCenterWrapperProps> = ({ blogs = [] }) => {
  return (
    <>
      <SecondaryBanner
        title="Insights"
        subtitle="Latest Market Analysis & Updates"
        badge="PRESS & MARKET INSIGHTS"
        imageSrc="/assets/images/banners/media-banner.jpg"
      />
      <MediaCenterContent blogs={blogs} />
    </>
  );
};

export default MediaCenterWrapper;
