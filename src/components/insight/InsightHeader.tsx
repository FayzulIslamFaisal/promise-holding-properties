import { Calendar, Eye, Tag } from 'lucide-react';

interface InsightHeaderProps {
  date: string;
  shortDescription?: string;
  tags?: string;
  views?: number;
}

const InsightHeader: React.FC<InsightHeaderProps> = ({
  date,
  shortDescription,
  tags,
  views,
}) => {
  const formattedDate = new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const primaryTag = tags?.split(',')[0]?.trim();

  return (
    <div className="mb-8">
      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-5">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" aria-hidden="true" />
          <time dateTime={date} className="darkLight-text-color font-medium">
            {formattedDate}
          </time>
        </div>

        <div className="flex items-center gap-1.5 text-xs darkLight-text-color/80">
          <span>By Promise Assets Editorial Team</span>
        </div>

        {primaryTag && (
          <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider">
            <Tag className="w-3 h-3" />
            <span>{primaryTag}</span>
          </div>
        )}

        {views !== undefined && (
          <div className="flex items-center gap-1.5 text-xs darkLight-text-color/75">
            <Eye className="w-3.5 h-3.5 text-primary" />
            <span>{views.toLocaleString()} views</span>
          </div>
        )}
      </div>

      {shortDescription && (
        <p className="text-base md:text-lg darkLight-text-color font-medium leading-relaxed italic border-l-4 border-primary pl-4">
          {shortDescription}
        </p>
      )}
    </div>
  );
};

export default InsightHeader;
