import type { MetadataRoute } from "next";
import { blogService, projectService } from "@/services";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/project`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/services`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/landowner`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/insights`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/career`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-conditions`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const dynamicEntries: MetadataRoute.Sitemap = [];
  const seenUrls = new Set(staticRoutes.map((entry) => entry.url));

  const addEntry = (entry: MetadataRoute.Sitemap[number]) => {
    if (!seenUrls.has(entry.url)) {
      seenUrls.add(entry.url);
      dynamicEntries.push(entry);
    }
  };

  try {
    const [projectsRes, blogsRes] = await Promise.allSettled([
      projectService.getProjects(),
      blogService.getBlogs({ per_page: 100 }),
    ]);

    if (projectsRes.status === "fulfilled" && projectsRes.value?.data) {
      const projects = projectsRes.value.data;

      const plotResults = await Promise.allSettled(
        projects
          .filter((p) => Boolean(p.slug?.trim()))
          .map(async (project) => {
            addEntry({
              url: `${SITE_URL}/project/${project.slug}`,
              lastModified: now,
              changeFrequency: "weekly",
              priority: 0.85,
            });

            if (project.slug === "the-promise-resort-44891") {
              return;
            }

            try {
              const plotsRes = await projectService.getProjectPlots(project.slug);
              const plots = plotsRes.data?.plots || [];
              for (const plot of plots) {
                if (plot.slug?.trim()) {
                  addEntry({
                    url: `${SITE_URL}/project/${project.slug}/plot/${plot.slug}`,
                    lastModified: now,
                    changeFrequency: "weekly",
                    priority: 0.7,
                  });
                }
              }
            } catch {
              // Skip plots if project has no active plots endpoint response
            }
          })
      );
      void plotResults;
    }

    if (blogsRes.status === "fulfilled" && blogsRes.value?.data?.blogs) {
      const addBlogs = (blogs: typeof blogsRes.value.data.blogs) => {
        for (const blog of blogs) {
          if (!blog.slug?.trim()) continue;
          const modified = blog.updated_at || blog.created_at;
          addEntry({
            url: `${SITE_URL}/insights/${blog.slug}`,
            lastModified: modified ? new Date(modified) : now,
            changeFrequency: "monthly",
            priority: 0.75,
          });
        }
      };

      addBlogs(blogsRes.value.data.blogs);

      const lastPage = blogsRes.value.data.last_page || 1;
      if (lastPage > 1) {
        const remainingPages = await Promise.allSettled(
          Array.from({ length: lastPage - 1 }, (_, i) =>
            blogService.getBlogs({ per_page: 100, page: i + 2 })
          )
        );
        for (const pageRes of remainingPages) {
          if (pageRes.status === "fulfilled" && pageRes.value?.data?.blogs) {
            addBlogs(pageRes.value.data.blogs);
          }
        }
      }
    }
  } catch (err) {
    console.error("Sitemap generation warning:", err);
  }

  return [...staticRoutes, ...dynamicEntries];
}
