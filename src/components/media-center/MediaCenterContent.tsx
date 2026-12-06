"use client";
import { InsightCard } from '@/components/home-page/InsightCard';
import { Blog } from '@/types/api';

interface MediaCenterContentProps {
  blogs?: Blog[];
}

const MediaCenterContent: React.FC<MediaCenterContentProps> = ({ blogs = [] }) => {
  return (
    <section className="px-4 dark:bg-[var(--bg-body)] bg-white">
      <div className="container mx-auto">
        {blogs.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sectionSpaceBorder">
            {blogs.map((blog) => (
              <InsightCard
                key={blog.id}
                id={blog.slug}
                title={blog.title}
                category={blog.tags?.split(',')[0] || "Blog"}
                date={new Date(blog.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                image={blog.card_image || blog.banner}
                excerpt={blog.short_description}
                views={blog.view_count}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-[var(--custom-text-muted)]">
            No insights found.
          </div>
        )}
      </div>
    </section>
  );
};

export default MediaCenterContent;
