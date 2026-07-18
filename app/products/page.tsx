"use client";
import { useState } from "react";
import { LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import products from "@/lib/data/products";
import { useFilterStore } from "@/stores/filterStore";
import ProductGrid from "@/components/listing/ProductGrid";
import FilterSidebar from "@/components/listing/FilterSidebar";
import SortDropdown from "@/components/listing/SortDropdown";
import Pagination from "@/components/listing/Pagination";

const PER_PAGE = 6;

export default function ProductsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { categories, priceRange, colors, sizes, minRating, sortBy } = useFilterStore();

  const filtered = products.filter((p) => {
    if (categories.length && !categories.includes(p.category)) return false;
    if (p.price < priceRange[0] || p.price > priceRange[1]) return false;
    if (colors.length && !p.colors.some((c) => colors.includes(c.name))) return false;
    if (sizes.length && !p.sizes.some((s) => sizes.includes(s.value) && s.available)) return false;
    if (minRating && p.rating < minRating) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "newest") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / PER_PAGE);
  const paginated = sorted.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-poppins">All Products</h1>
          <p className="text-neutral-500 text-sm mt-1">{filtered.length} products</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden flex items-center gap-2 border border-brand-gray px-3 py-2 rounded-lg text-sm"
          >
            <SlidersHorizontal size={16} />
            Filters
          </button>
          <SortDropdown />
          <div className="hidden sm:flex border border-brand-gray rounded-lg overflow-hidden">
            <button
              onClick={() => setView("grid")}
              className={`p-2 transition-colors ${view === "grid" ? "bg-brand-black text-white" : "hover:bg-brand-gray"}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 transition-colors ${view === "list" ? "bg-brand-black text-white" : "hover:bg-brand-gray"}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-8">
        <FilterSidebar
          mobileOpen={mobileFiltersOpen}
          onMobileClose={() => setMobileFiltersOpen(false)}
        />
        <div className="flex-1 min-w-0">
          <ProductGrid products={paginated} view={view} />
          <Pagination page={page} totalPages={totalPages} onChange={(p) => { setPage(p); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
        </div>
      </div>
    </div>
  );
}
