"use client";
import { useState, useEffect } from "react";
import { notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import products from "@/lib/data/products";
import { reviews } from "@/lib/data/reviews";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import { useCartStore } from "@/stores/cartStore";
import { formatPrice } from "@/lib/utils";
import { ProductColor } from "@/types";

import ImageGallery from "@/components/product/ImageGallery";
import ColorSelector from "@/components/product/ColorSelector";
import SizeSelector from "@/components/product/SizeSelector";
import QuantitySelector from "@/components/product/QuantitySelector";
import AddToCartButton from "@/components/product/AddToCartButton";
import ProductFeatures from "@/components/product/ProductFeatures";
import ProductAccordion from "@/components/product/ProductAccordion";
import ReviewSection from "@/components/product/ReviewSection";
import RelatedProducts from "@/components/product/RelatedProducts";
import RecentlyViewed from "@/components/product/RecentlyViewed";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PriceDisplay from "@/components/ui/PriceDisplay";
import StarRating from "@/components/ui/StarRating";

interface PageProps {
  params: { slug: string };
}

export default function ProductDetailPage({ params }: PageProps) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const { addItem, openCart } = useCartStore();
  const { addProduct } = useRecentlyViewed();

  useEffect(() => {
    addProduct(product);
  }, [product.id]);

  const handleColorChange = (color: ProductColor) => {
    setSelectedColor(color);
    setSelectedSize(null);
  };

  const handleSizeChange = (size: string) => {
    setSelectedSize(size);
    setSizeError(false);
  };

  const related = products.filter((p) => p.id !== product.id).slice(0, 6);

  const cartItem = {
    id: product.id,
    name: product.name,
    price: product.price,
    originalPrice: product.originalPrice,
    image: selectedColor.images[0],
    color: selectedColor.name,
    size: selectedSize ?? "",
    slug: product.slug,
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Men", href: "/products?gender=men" },
            { label: "Shoes", href: "/products" },
            { label: product.name },
          ]}
        />

        {/* Main layout */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Gallery */}
          <ImageGallery
            images={selectedColor.images}
            productName={product.name}
            badges={product.badges}
          />

          {/* Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-brand-accent font-medium mb-1">{product.brand}</p>
              <h1 className="text-3xl font-bold font-poppins leading-tight">{product.name}</h1>
              <div className="flex items-center gap-3 mt-2">
                <StarRating rating={product.rating} size={16} />
                <a
                  href="#reviews"
                  className="text-sm text-neutral-500 hover:text-brand-black transition-colors"
                >
                  ({product.reviewCount} reviews)
                </a>
              </div>
            </div>

            <div>
              <PriceDisplay
                price={product.price}
                originalPrice={product.originalPrice}
                discount={product.discount}
                size="lg"
              />
              <p className="text-xs text-neutral-400 mt-1">Inclusive of all taxes</p>
            </div>

            <p className="text-sm text-neutral-600 leading-relaxed">
              {product.description.split("\n\n")[0]}
            </p>

            <ColorSelector
              colors={product.colors}
              selected={selectedColor.name}
              onChange={handleColorChange}
            />

            <SizeSelector
              sizes={product.sizes}
              selected={selectedSize}
              onChange={handleSizeChange}
              error={sizeError}
            />

            <QuantitySelector quantity={quantity} onChange={setQuantity} />

            <AddToCartButton
              item={cartItem}
              selectedSize={selectedSize}
              onSizeError={() => setSizeError(true)}
              quantity={quantity}
            />

            <ProductFeatures features={product.features} />

            <ProductAccordion
              description={product.description}
              specifications={product.specifications}
            />
          </div>
        </div>

        {/* Reviews */}
        <ReviewSection
          reviews={reviews}
          rating={product.rating}
          reviewCount={product.reviewCount}
        />

        {/* Related */}
        <RelatedProducts products={related} />

        {/* Recently Viewed */}
        <RecentlyViewed />
      </div>

      {/* Sticky mobile bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-brand-gray px-4 py-3 z-20 flex items-center gap-3">
        <div>
          <p className="font-bold text-lg font-poppins">{formatPrice(product.price)}</p>
          {product.originalPrice && (
            <p className="text-xs text-neutral-400 line-through">{formatPrice(product.originalPrice)}</p>
          )}
        </div>
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            if (!selectedSize) { setSizeError(true); window.scrollTo({ top: 400, behavior: "smooth" }); return; }
            addItem({ ...cartItem, size: selectedSize, quantity });
            openCart();
          }}
          className="flex-1 flex items-center justify-center gap-2 bg-brand-black text-white py-3.5 rounded-xl font-semibold text-sm"
        >
          <ShoppingBag size={18} />
          Add to Cart
        </motion.button>
      </div>
    </>
  );
}
