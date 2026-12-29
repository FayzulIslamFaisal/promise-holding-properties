
import { Calendar, ArrowRight, Eye } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';

interface InsightCardProps {
  id: string;
  title: string;
  category: string;
  date: string;
  image: string;
  excerpt?: string;
  readTime?: string;
  views?: number;
  featured?: boolean;
  className?: string;
}

export const InsightCard: React.FC<InsightCardProps> = ({
  id,
  title,
  category,
  date,
  image,
  excerpt,
  views,
  featured,
  className = '',
}) => {
  return (
    <Card className={`relative overflow-hidden aspect-[2/3] group rounded-xl shadow-2xl py-0 ${className}`}>
      {/* Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={image}
          alt={title || id}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#081713d9_0%,#12201b4d_34%,transparent_56%)] transition-opacity duration-500" />
      </div>

      {/* Overlay content */}
      <div className="relative z-1 flex flex-col justify-between h-full p-6">
        {/* Top badges */}
        <div className="flex justify-between items-start">
          <Badge className="bg-primary/90 dark:bg-[var(--brand-dark)]/90 text-white backdrop-blur-sm border-0">
            {category}
          </Badge>
          {featured && (
            <Badge className="bg-[var(--brand-dark)]/90 text-white backdrop-blur-sm border-0">
              Featured
            </Badge>
          )}
        </div>

        {/* Middle content */}
        <div className="mt-auto">
          <div className="flex items-center gap-2 text-sm mb-2">
            <Calendar className="w-4 h-4 text-white" />
            <span className="text-white">{date}</span>
          </div>

          <h3 className="2xl:text-2xl lg:text-lg md:text-md text-base font-bold dark:text-white/80 text-white mb-2 line-clamp-2 transition-colors duration-300 group-hover:text-white">
            {title}
          </h3>

          {excerpt && (
            <p className="text-white/80 text-sm mb-4 line-clamp-3 transition-colors duration-300 group-hover:text-white">
              {excerpt}
            </p>
          )}
        </div>

        {/* Bottom info + button */}
        <div className="flex justify-between items-end">
          <div className="flex gap-2 text-sm">
            {views !== undefined && (
              <div className="flex items-center gap-1 dark:bg-[var(--brand-dark)] bg-primary text-white px-2 py-1 rounded-full backdrop-blur-sm">
                <Eye className="w-3 h-3" />
                <span>{views.toLocaleString()}</span>
              </div>
            )}
          </div>

          <Link
            href={`/insights/${id}`}
            aria-label={`Read article: ${title}`}
            className="btn-glow-accent"
          >
            <span className="mr-2">Read More</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/button:translate-x-1 animate-pulse" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  );
};

