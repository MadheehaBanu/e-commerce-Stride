import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface StarRatingProps {
  rating: number;
  max?: number;
  size?: number;
  interactive?: boolean;
  onChange?: (rating: number) => void;
  className?: string;
}

export default function StarRating({
  rating,
  max = 5,
  size = 16,
  interactive,
  onChange,
  className,
}: StarRatingProps) {
  return (
    <div className={cn("flex items-center gap-0.5", className)}>
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < Math.floor(rating);
        const partial = !filled && i < rating;
        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => onChange?.(i + 1)}
            className={cn("relative", interactive && "cursor-pointer hover:scale-110 transition-transform")}
          >
            <Star
              size={size}
              className={cn(
                filled ? "fill-amber-400 text-amber-400" : "fill-none text-neutral-300",
                partial && "fill-amber-400 text-amber-400"
              )}
              style={partial ? { clipPath: `inset(0 ${100 - (rating % 1) * 100}% 0 0)` } : undefined}
            />
            {partial && (
              <Star
                size={size}
                className="absolute inset-0 fill-none text-neutral-300"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
