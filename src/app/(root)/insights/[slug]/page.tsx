import { Metadata } from "next";
import InsightWrapper from "@/components/insight/InsightWrapper";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogService, projectService } from "@/services";
import type { Project } from "@/types/api";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildMetadata,
} from "@/lib/seo";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Generate dynamic metadata for SEO
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const response = await blogService.getBlogBySlug(slug);
    const blog = response.data;
    if (!blog) {
      return buildMetadata({
        title: "Article Not Found",
        description: "The requested insight article could not be found.",
        path: `/insights/${slug}`,
        noIndex: true,
      });
    }

    return buildMetadata({
      title: blog.seo_content?.meta_title || blog.title,
      description: blog.seo_content?.meta_description || blog.short_description,
      path: `/insights/${slug}`,
      image: blog.banner || blog.card_image || "/assets/images/banners/media-banner.jpg",
      keywords: blog.seo_content?.meta_keywords,
      type: "article",
      publishedTime: blog.created_at,
      modifiedTime: blog.updated_at || blog.created_at,
    });
  } catch {
    return buildMetadata({
      title: "Article Not Found",
      description: "The requested insight article could not be found.",
      path: `/insights/${slug}`,
      noIndex: true,
    });
  }
}

const InsightPage = async ({ params }: PageProps) => {
  const { slug } = await params;

  try {
    const [blogResult, projectsResult] = await Promise.allSettled([
      blogService.getBlogBySlug(slug),
      projectService.getProjects(),
    ]);

    if (blogResult.status !== "fulfilled" || !blogResult.value || blogResult.value.status !== "success") {
      return notFound();
    }

    const relatedProjects: Project[] =
      projectsResult.status === "fulfilled" && projectsResult.value?.status === "success"
        ? (projectsResult.value.data || []).slice(0, 4)
        : [];

    return (
      <>
        <JsonLd
          data={[
            buildBreadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
              { name: blogResult.value.data.title, path: `/insights/${slug}` },
            ]),
            buildArticleSchema(blogResult.value.data, slug),
          ]}
        />
        <InsightWrapper blog={blogResult.value.data} relatedProjects={relatedProjects} />
      </>
    );
  } catch (error) {
    console.error("Error loading blog details:", error);
    return notFound();
  }
};

export default InsightPage;
