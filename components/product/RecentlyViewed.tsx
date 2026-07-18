"use client";
import { useRecentlyViewed } from "@/hooks/useRecentlyViewed";
import RelatedProducts from "./RelatedProducts";

export default function RecentlyViewed() {
  const { viewed } = useRecentlyViewed();
  if (!viewed.length) return null;
  return <RelatedProducts products={viewed} title="Recently Viewed" />;
}
