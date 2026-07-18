"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Zap, Heart } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/stores/cartStore";
import { CartItem } from "@/types";

interface AddToCartButtonProps {
  item: Omit<CartItem, "quantity">;
  selectedSize: string | null;
  onSizeError: () => void;
  quantity: number;
}

export default function AddToCartButton({
  item,
  selectedSize,
  onSizeError,
  quantity,
}: AddToCartButtonProps) {
  const [loading, setLoading] = useState(false);
  const [wishlist, setWishlist] = useState(false);
  const { addItem, openCart } = useCartStore();

  const handleAddToCart = async () => {
    if (!selectedSize) {
      onSizeError();
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    addItem({ ...item, size: selectedSize, quantity });
    setLoading(false);
    openCart();
    toast.success("Added to cart!", {
      description: item.name,
      action: { label: "View Cart", onClick: openCart },
    });
  };

  const handleBuyNow = async () => {
    if (!selectedSize) {
      onSizeError();
      return;
    }
    addItem({ ...item, size: selectedSize, quantity });
    toast.success("Proceeding to checkout...");
  };

  return (
    <div className="space-y-3">
      <div className="flex gap-3">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 bg-brand-black text-white py-4 rounded-xl font-semibold text-sm hover:bg-neutral-800 transition-colors disabled:opacity-70"
        >
          {loading ? (
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            <ShoppingBag size={18} />
          )}
          {loading ? "Adding..." : "Add to Cart"}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            setWishlist(!wishlist);
            toast.success(wishlist ? "Removed from wishlist" : "Added to wishlist!");
          }}
          className={`p-4 rounded-xl border transition-all ${
            wishlist
              ? "border-red-500 bg-red-50 text-red-500"
              : "border-brand-gray hover:border-neutral-400 text-neutral-500"
          }`}
        >
          <Heart size={18} className={wishlist ? "fill-red-500" : ""} />
        </motion.button>
      </div>
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={handleBuyNow}
        className="w-full flex items-center justify-center gap-2 border border-brand-black text-brand-black py-4 rounded-xl font-semibold text-sm hover:bg-brand-black hover:text-white transition-colors"
      >
        <Zap size={18} />
        Buy Now
      </motion.button>
    </div>
  );
}
