import InsightWrapper from "@/components/insight/InsightWrapper";
import { blogService, projectService } from "@/services";
import type { Project } from "@/types/api";
import { Metadata } from "next";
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

    return {
      title: blog.seo_content?.meta_title || blog.title,
      description: blog.seo_content?.meta_description || blog.short_description,
      keywords: blog.seo_content?.meta_keywords,
      openGraph: {
        title: blog.title,
        description: blog.short_description,
        images: [blog.banner || blog.card_image || ""],
        type: "article",
        publishedTime: blog.created_at,
      },
    };
  } catch {
    return {
      title: "Blog Not Found",
    };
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

    return <InsightWrapper blog={blogResult.value.data} relatedProjects={relatedProjects} />;
  } catch (error) {
    console.error("Error loading blog details:", error);
    return notFound();
  }
};

export default InsightPage;
