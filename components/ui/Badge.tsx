import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "sale" | "new" | "default";
  className?: string;
}

export default function Badge({ children, variant = "default", className }: BadgeProps) {
  const variants = {
    sale: "bg-red-500 text-white",
    new: "bg-brand-black text-white",
    default: "bg-brand-gray text-brand-black",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 text-xs font-semibold uppercase tracking-wide rounded",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
