"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Product } from "@/types";
import { useCartStore } from "@/stores/cartStore";
import { formatPrice } from "@/lib/utils";
import StarRating from "@/components/ui/StarRating";
import Badge from "@/components/ui/Badge";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const { addItem, openCart } = useCartStore();

  const mainImage = product.colors[0]?.images[0] ?? "";
  const hoverImage = product.colors[0]?.images[1] ?? mainImage;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const firstAvailable = product.sizes.find((s) => s.available);
    if (!firstAvailable) { toast.error("Out of stock"); return; }
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      originalPrice: product.originalPrice,
      image: mainImage,
      color: product.colors[0]?.name ?? "",
      size: firstAvailable.value,
      quantity: 1,
      slug: product.slug,
    });
    openCart();
    toast.success("Added to cart!", { description: product.name });
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group"
    >
      <Link href={`/products/${product.slug}`}>
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-brand-offwhite mb-3">
          <Image
            src={hovered ? hoverImage : mainImage}
            alt={product.name}
            fill
            className="object-cover transition-all duration-500"
          />

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
            {product.isNew && <Badge variant="new">New</Badge>}
            {product.onSale && <Badge variant="sale">Sale</Badge>}
          </div>

          {/* Quick add */}
          <motion.button
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
            transition={{ duration: 0.2 }}
            onClick={handleQuickAdd}
            className="absolute bottom-3 left-3 right-3 bg-white text-brand-black py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-lg hover:bg-brand-black hover:text-white transition-colors"
          >
            <ShoppingBag size={14} />
            Quick Add
          </motion.button>
        </div>

        <div className="space-y-1">
          <div className="flex items-start justify-between gap-2">
            <p className="font-medium text-sm line-clamp-1">{product.name}</p>
          </div>
          <div className="flex items-center gap-1.5">
            <StarRating rating={product.rating} size={12} />
            <span className="text-xs text-neutral-400">({product.reviewCount})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-neutral-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          {/* Color dots */}
          <div className="flex gap-1.5 pt-0.5">
            {product.colors.slice(0, 5).map((c) => (
              <div
                key={c.name}
                title={c.name}
                className="w-3 h-3 rounded-full border border-neutral-200"
                style={{ backgroundColor: c.hex }}
              />
            ))}
            {product.colors.length > 5 && (
              <span className="text-xs text-neutral-400">+{product.colors.length - 5}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
