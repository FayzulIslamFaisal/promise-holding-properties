import type { Metadata } from "next";
import HomePageWrapper from "@/components/home-page/HomePageWrapper";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_SEO_DESCRIPTION,
  DEFAULT_SEO_TITLE,
  buildMetadata,
} from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: DEFAULT_SEO_TITLE,
  description: DEFAULT_SEO_DESCRIPTION,
  path: "/",
  image: DEFAULT_OG_IMAGE,
  absoluteTitle: true,
});

export const dynamic = "force-dynamic";

const HomePage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const params = await searchParams;
  return <HomePageWrapper searchParams={params} />;
};

export default HomePage;
