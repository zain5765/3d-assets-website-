import { Star } from "lucide-react";
import { formatRating, formatReviewCount } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ProductRatingProps {
  rating: number;
  reviewCount: number;
  className?: string;
}

export function ProductRating({
  rating,
  reviewCount,
  className,
}: ProductRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.3;

  return (
    <div
      className={cn("flex flex-wrap items-center gap-3", className)}
      aria-label={`Rated ${formatRating(rating)} out of 5 from ${formatReviewCount(reviewCount)} reviews`}
    >
      <div className="flex items-center gap-0.5" aria-hidden>
        {Array.from({ length: 5 }).map((_, index) => {
          const filled = index < fullStars || (index === fullStars && hasHalf);
          return (
            <Star
              key={index}
              size={14}
              strokeWidth={1.5}
              className={filled ? "fill-bronze text-bronze" : "text-line-strong"}
            />
          );
        })}
      </div>
      <p className="text-sm text-fog-soft" aria-hidden>
        <span className="font-medium text-fog">{formatRating(rating)}</span>
        <span className="text-muted">
          {" "}
          · {formatReviewCount(reviewCount)} reviews
        </span>
      </p>
    </div>
  );
}
