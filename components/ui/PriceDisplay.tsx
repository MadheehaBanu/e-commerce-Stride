import { formatPrice } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  discount?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function PriceDisplay({
  price,
  originalPrice,
  discount,
  size = "md",
  className,
}: PriceDisplayProps) {
  const sizes = {
    sm: { sale: "text-base font-semibold", original: "text-sm", badge: "text-xs" },
    md: { sale: "text-2xl font-bold", original: "text-base", badge: "text-xs" },
    lg: { sale: "text-3xl font-bold", original: "text-lg", badge: "text-sm" },
  };

  return (
    <div className={cn("flex items-center gap-3 flex-wrap", className)}>
      <span className={cn("text-brand-black font-poppins", sizes[size].sale)}>
        {formatPrice(price)}
      </span>
      {originalPrice && (
        <span className={cn("text-neutral-400 line-through", sizes[size].original)}>
          {formatPrice(originalPrice)}
        </span>
      )}
      {discount && (
        <span className={cn("bg-red-100 text-red-600 font-semibold px-2 py-0.5 rounded", sizes[size].badge)}>
          {discount}% OFF
        </span>
      )}
    </div>
  );
}
