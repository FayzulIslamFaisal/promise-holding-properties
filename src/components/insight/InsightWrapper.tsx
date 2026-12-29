import SecondaryBanner from "@/components/common/SecondaryBanner";
import InsightHeader from "./InsightHeader";
import InsightTableOfContents, { type TocItem } from "./InsightTableOfContents";
import InsightRelatedProjects from "./InsightRelatedProjects";
import type { Blog, Project } from "@/types/api";

interface InsightWrapperProps {
  blog: Blog;
  relatedProjects?: Project[];
}

const decodeBasicEntities = (text: string): string =>
  text
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&rsquo;|&#39;|&apos;/gi, "'")
    .replace(/&lsquo;/gi, "'")
    .replace(/&ldquo;|&rdquo;|&quot;/gi, '"')
    .replace(/&ndash;/gi, "-")
    .replace(/&mdash;/gi, "-");

const extractTocAndInjectIds = (html: string): { processedHtml: string; tocItems: TocItem[] } => {
  if (!html) return { processedHtml: "", tocItems: [] };

  const tocItems: TocItem[] = [];
  const usedIds = new Set<string>();

  const processedHtml = html.replace(
    /<h([1-3])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (fullMatch, levelStr: string, attrs: string, innerHtml: string) => {
      const plainText = decodeBasicEntities(innerHtml.replace(/<[^>]*>/g, " "))
        .replace(/\s+/g, " ")
        .trim();

      if (!plainText) return fullMatch;

      const level = Number(levelStr) === 1 ? 2 : Number(levelStr);
      const outputLevel = Number(levelStr) === 1 ? "2" : levelStr;
      const existingIdMatch = attrs.match(/\bid\s*=\s*["']([^"']+)["']/i);
      const baseSlug = plainText
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .slice(0, 60);

      let id = existingIdMatch?.[1] || baseSlug || `section-${tocItems.length + 1}`;
      let suffix = 1;
      while (usedIds.has(id)) {
        id = `${baseSlug || "section"}-${suffix}`;
        suffix++;
      }
      usedIds.add(id);

      tocItems.push({ id, text: plainText, level });

      // Ensure heading has scroll-mt-28 and the deterministic id
      let updatedAttrs = attrs;
      if (!existingIdMatch) {
        updatedAttrs = ` id="${id}"${updatedAttrs}`;
      }
      if (/\bclass\s*=\s*["']/i.test(updatedAttrs)) {
        updatedAttrs = updatedAttrs.replace(
          /\bclass\s*=\s*(["'])/i,
          'class=$1scroll-mt-28 '
        );
      } else {
        updatedAttrs = `${updatedAttrs} class="scroll-mt-28"`;
      }

      return `<h${outputLevel}${updatedAttrs}>${innerHtml}</h${outputLevel}>`;
    }
  );

  return { processedHtml, tocItems };
};

const InsightWrapper: React.FC<InsightWrapperProps> = ({ blog, relatedProjects = [] }) => {
  const { processedHtml, tocItems } = extractTocAndInjectIds(blog.description || "");
  const hasToc = tocItems.length > 0;
  const hasRelatedProjects = relatedProjects.length > 0;

  const mainColSpan =
    hasToc && hasRelatedProjects
      ? "lg:col-span-6"
      : hasToc || hasRelatedProjects
        ? "lg:col-span-9"
        : "lg:col-span-12 max-w-4xl mx-auto";

  return (
    <>
      <SecondaryBanner
        title={blog.title}
        subtitle="Insight & Analysis"
        imageSrc={blog.banner || blog.card_image || ""}
      />

      <section className="px-4">
        <div className="container mx-auto sectionSpaceBorder">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Sidebar: Table of Contents */}
            {hasToc && (
              <div className="lg:col-span-3 order-1 lg:sticky lg:top-24">
                <InsightTableOfContents items={tocItems} />
              </div>
            )}

            {/* Center: Article Content */}
            <article className={`${mainColSpan} order-2 min-w-0`}>
              <InsightHeader
                date={blog.created_at}
                shortDescription={blog.short_description}
                tags={blog.tags}
                views={blog.view_count}
              />

              <div
                className="prose prose-lg dark:prose-invert max-w-none darkLight-text-color mt-6 space-y-4 text-left"
                dangerouslySetInnerHTML={{ __html: processedHtml }}
              />
            </article>

            {/* Right Sidebar: Related Projects */}
            {hasRelatedProjects && (
              <div className="lg:col-span-3 order-3 lg:sticky lg:top-24">
                <InsightRelatedProjects projects={relatedProjects} />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
};

export default InsightWrapper;
