"use client";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useFilterStore } from "@/stores/filterStore";

const categories = ["shoes", "clothing", "accessories"];
const colorOptions = [
  { name: "Black", hex: "#111111" },
  { name: "White", hex: "#f5f5f5" },
  { name: "Navy", hex: "#1e3a5f" },
  { name: "Red", hex: "#dc2626" },
  { name: "Gray", hex: "#6b7280" },
  { name: "Green", hex: "#16a34a" },
];
const sizeOptions = ["US 6", "US 7", "US 8", "US 9", "US 10", "US 11", "US 12", "US 13"];

interface FilterSidebarProps {
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export default function FilterSidebar({ mobileOpen, onMobileClose }: FilterSidebarProps) {
  const {
    categories: selCats,
    priceRange,
    colors: selColors,
    sizes: selSizes,
    minRating,
    setCategories,
    setPriceRange,
    setColors,
    setSizes,
    setMinRating,
    clearAll,
  } = useFilterStore();

  const toggleItem = <T,>(arr: T[], item: T, setter: (v: T[]) => void) => {
    setter(arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]);
  };

  const content = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold font-poppins">Filters</h3>
        <button onClick={clearAll} className="text-xs text-brand-accent hover:underline">
          Clear All
        </button>
      </div>

      {/* Category */}
      <div>
        <p className="text-sm font-medium mb-3">Category</p>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={selCats.includes(cat)}
                onChange={() => toggleItem(selCats, cat, setCategories)}
                className="w-4 h-4 rounded border-neutral-300 accent-brand-black"
              />
              <span className="text-sm capitalize">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div>
        <p className="text-sm font-medium mb-3">
          Price: ${priceRange[0]} – ${priceRange[1]}
        </p>
        <input
          type="range"
          min={0}
          max={500}
          value={priceRange[1]}
          onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
          className="w-full accent-brand-black"
        />
      </div>

      {/* Colors */}
      <div>
        <p className="text-sm font-medium mb-3">Color</p>
        <div className="flex flex-wrap gap-2">
          {colorOptions.map((c) => (
            <button
              key={c.name}
              title={c.name}
              onClick={() => toggleItem(selColors, c.name, setColors)}
              className={`w-7 h-7 rounded-full border-2 transition-all ${
                selColors.includes(c.name)
                  ? "border-brand-black ring-2 ring-brand-black ring-offset-1"
                  : "border-neutral-200"
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <p className="text-sm font-medium mb-3">Size</p>
        <div className="grid grid-cols-3 gap-1.5">
          {sizeOptions.map((s) => (
            <button
              key={s}
              onClick={() => toggleItem(selSizes, s, setSizes)}
              className={`py-1.5 text-xs rounded-lg border transition-all ${
                selSizes.includes(s)
                  ? "border-brand-black bg-brand-black text-white"
                  : "border-neutral-200 hover:border-neutral-400"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div>
        <p className="text-sm font-medium mb-3">Min Rating</p>
        <div className="space-y-1.5">
          {[4, 3, 2].map((r) => (
            <label key={r} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={minRating === r}
                onChange={() => setMinRating(r)}
                className="accent-brand-black"
              />
              <span className="text-sm">{r}+ stars</span>
            </label>
          ))}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="rating"
              checked={minRating === 0}
              onChange={() => setMinRating(0)}
              className="accent-brand-black"
            />
            <span className="text-sm">All ratings</span>
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:block w-56 flex-shrink-0">{content}</aside>

      {/* Mobile bottom sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40 lg:hidden"
              onClick={onMobileClose}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed bottom-0 left-0 right-0 bg-white z-50 rounded-t-2xl p-5 max-h-[85vh] overflow-y-auto lg:hidden"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold font-poppins">Filters</h3>
                <button onClick={onMobileClose} className="p-1.5 rounded-full hover:bg-brand-gray">
                  <X size={18} />
                </button>
              </div>
              {content}
              <button
                onClick={onMobileClose}
                className="mt-6 w-full bg-brand-black text-white py-3.5 rounded-xl font-semibold text-sm"
              >
                Apply Filters
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
